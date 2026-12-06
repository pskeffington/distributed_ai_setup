-- Sequential state-machine smoke fixture; no broker or concurrency test.
BEGIN;
DO $$
DECLARE
  j uuid := '00000000-0000-4000-8000-000000000001';
  t uuid := '00000000-0000-4000-8000-000000000002';
  a uuid := '00000000-0000-4000-8000-000000000003';
  b uuid := '00000000-0000-4000-8000-000000000004';
  r uuid := '00000000-0000-4000-8000-000000000005';
  x bigint; y bigint; conflict_seen boolean := false;
BEGIN
  IF admit_job(j,t,'fixture',repeat('a',64),2) IS DISTINCT FROM j THEN RAISE EXCEPTION 'admission'; END IF;
  IF admit_job(r,t,'fixture',repeat('a',64),2) IS DISTINCT FROM j THEN RAISE EXCEPTION 'dedup'; END IF;
  BEGIN
    PERFORM admit_job(r,t,'fixture',repeat('b',64),2);
  EXCEPTION WHEN SQLSTATE '22023' THEN conflict_seen := true;
  END;
  IF NOT conflict_seen THEN RAISE EXCEPTION 'missing conflict'; END IF;
  x := claim_job(j,a,1,60);
  IF x IS DISTINCT FROM 1 OR claim_job(j,b,1,60) IS NOT NULL THEN RAISE EXCEPTION 'claim'; END IF;
  -- Privileged fixture deliberately simulates expiry without sleeping.
  UPDATE jobs SET lease_until=clock_timestamp()-interval '1 second' WHERE job_id=j;
  IF NOT expire_job(j) THEN RAISE EXCEPTION 'expiry'; END IF;
  IF claim_job(j,a,1,60) IS NOT NULL THEN RAISE EXCEPTION 'stale generation'; END IF;
  y := claim_job(j,b,2,60);
  IF y IS DISTINCT FROM 2 THEN RAISE EXCEPTION 'fence'; END IF;
  IF commit_job(j,a,x,r,repeat('c',64)) THEN RAISE EXCEPTION 'stale commit'; END IF;
  IF NOT commit_job(j,b,y,r,repeat('c',64)) THEN RAISE EXCEPTION 'valid commit'; END IF;
  IF commit_job(j,b,y,r,repeat('d',64)) THEN RAISE EXCEPTION 'double commit'; END IF;
  IF (SELECT count(*) FROM outbox WHERE job_id=j) <> 2 THEN RAISE EXCEPTION 'outbox'; END IF;
  RAISE NOTICE 'sequential ledger fixture passed';
END $$;
ROLLBACK;
