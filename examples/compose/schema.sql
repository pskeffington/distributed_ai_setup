-- Synthetic disposable database only. One-time schema migration.
BEGIN;
CREATE TABLE jobs (
  job_id uuid PRIMARY KEY,
  tenant_id uuid NOT NULL,
  idempotency_key text NOT NULL CHECK (length(idempotency_key) BETWEEN 1 AND 128),
  request_digest text NOT NULL CHECK (request_digest ~ '^[0-9a-f]{64}$'),
  state text NOT NULL DEFAULT 'queued' CHECK (state IN ('queued','running','committed','failed','cancelled')),
  attempt integer NOT NULL DEFAULT 0 CHECK (attempt >= 0),
  max_attempts integer NOT NULL CHECK (max_attempts BETWEEN 1 AND 100),
  fence bigint NOT NULL DEFAULT 0 CHECK (fence >= 0),
  generation bigint NOT NULL DEFAULT 1 CHECK (generation > 0),
  owner_id uuid,
  lease_until timestamptz,
  artifact_id uuid,
  artifact_digest text CHECK (artifact_digest ~ '^[0-9a-f]{64}$'),
  UNIQUE (tenant_id,idempotency_key),
  CHECK (attempt <= max_attempts),
  CHECK ((state = 'running' AND owner_id IS NOT NULL AND lease_until IS NOT NULL)
      OR (state <> 'running' AND owner_id IS NULL AND lease_until IS NULL)),
  CHECK ((state = 'committed' AND artifact_id IS NOT NULL AND artifact_digest IS NOT NULL)
      OR (state <> 'committed' AND artifact_id IS NULL AND artifact_digest IS NULL))
);
CREATE TABLE outbox (
  job_id uuid NOT NULL REFERENCES jobs(job_id),
  generation bigint NOT NULL CHECK (generation > 0),
  created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  published_at timestamptz,
  PRIMARY KEY(job_id,generation)
);
-- Caller must already have authenticated and authorized the tenant.
CREATE FUNCTION admit_job(p_job uuid,p_tenant uuid,p_key text,p_digest text,p_max integer)
RETURNS uuid LANGUAGE plpgsql AS $$
DECLARE j jobs%ROWTYPE;
BEGIN
  INSERT INTO jobs(job_id,tenant_id,idempotency_key,request_digest,max_attempts)
    VALUES(p_job,p_tenant,p_key,p_digest,p_max)
    ON CONFLICT (tenant_id,idempotency_key) DO NOTHING RETURNING * INTO j;
  IF FOUND THEN
    INSERT INTO outbox(job_id,generation) VALUES(j.job_id,j.generation);
  ELSE
    SELECT * INTO STRICT j FROM jobs WHERE tenant_id=p_tenant AND idempotency_key=p_key;
    IF j.request_digest IS DISTINCT FROM p_digest OR j.max_attempts IS DISTINCT FROM p_max THEN
      RAISE EXCEPTION 'idempotency conflict' USING ERRCODE='22023';
    END IF;
  END IF;
  RETURN j.job_id;
END $$;
CREATE FUNCTION claim_job(p_job uuid,p_worker uuid,p_generation bigint,p_seconds integer)
RETURNS bigint LANGUAGE plpgsql AS $$
DECLARE j jobs%ROWTYPE; t timestamptz;
BEGIN
  IF p_worker IS NULL OR p_generation IS NULL OR p_generation < 1 OR p_seconds IS NULL OR p_seconds NOT BETWEEN 1 AND 3600 THEN
    RAISE EXCEPTION 'invalid lease';
  END IF;
  SELECT * INTO STRICT j FROM jobs WHERE job_id=p_job FOR UPDATE;
  t := clock_timestamp();
  IF j.state <> 'queued' OR j.generation IS DISTINCT FROM p_generation OR j.attempt >= j.max_attempts THEN RETURN NULL; END IF;
  UPDATE jobs SET state='running',attempt=attempt+1,fence=fence+1,owner_id=p_worker,
    lease_until=t+make_interval(secs=>p_seconds) WHERE job_id=p_job RETURNING fence INTO j.fence;
  RETURN j.fence;
END $$;
-- Artifact existence, scope and digest must be independently verified before invocation.
CREATE FUNCTION commit_job(p_job uuid,p_worker uuid,p_fence bigint,p_artifact uuid,p_digest text)
RETURNS boolean LANGUAGE plpgsql AS $$
DECLARE j jobs%ROWTYPE; t timestamptz;
BEGIN
  SELECT * INTO STRICT j FROM jobs WHERE job_id=p_job FOR UPDATE;
  t := clock_timestamp();
  IF j.state <> 'running' OR j.owner_id IS DISTINCT FROM p_worker
    OR j.fence IS DISTINCT FROM p_fence OR j.lease_until <= t THEN RETURN false; END IF;
  UPDATE jobs SET state='committed',artifact_id=p_artifact,artifact_digest=p_digest,
    owner_id=NULL,lease_until=NULL WHERE job_id=p_job;
  RETURN true;
END $$;
-- Expiry and new notification are atomic. A scheduler invokes this for bounded batches.
CREATE FUNCTION expire_job(p_job uuid) RETURNS boolean LANGUAGE plpgsql AS $$
DECLARE j jobs%ROWTYPE; t timestamptz;
BEGIN
  SELECT * INTO STRICT j FROM jobs WHERE job_id=p_job FOR UPDATE;
  t := clock_timestamp();
  IF j.state <> 'running' OR j.lease_until > t THEN RETURN false; END IF;
  IF j.attempt >= j.max_attempts THEN
    UPDATE jobs SET state='failed',owner_id=NULL,lease_until=NULL WHERE job_id=p_job;
  ELSE
    UPDATE jobs SET state='queued',owner_id=NULL,lease_until=NULL,generation=generation+1
      WHERE job_id=p_job RETURNING generation INTO j.generation;
    INSERT INTO outbox(job_id,generation) VALUES(p_job,j.generation);
  END IF;
  RETURN true;
END $$;
-- Only the schema owner can invoke functions initially. Provision restricted roles later.
REVOKE ALL ON FUNCTION admit_job(uuid,uuid,text,text,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION claim_job(uuid,uuid,bigint,integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION commit_job(uuid,uuid,bigint,uuid,text) FROM PUBLIC;
REVOKE ALL ON FUNCTION expire_job(uuid) FROM PUBLIC;
COMMIT;
