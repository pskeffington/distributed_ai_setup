"""Single-host, two-rank CPU DDP gradient equivalence fixture."""
import os
import torch
import torch.distributed as dist
from torch.nn.parallel import DistributedDataParallel as DDP


def main():
    torch.set_num_threads(1)
    dist.init_process_group('gloo')
    try:
        rank, world = dist.get_rank(), dist.get_world_size()
        assert world == 2, 'two ranks required'
        model = torch.nn.Linear(1, 1, bias=False, dtype=torch.float64)
        with torch.no_grad():
            model.weight.fill_(2.0)
        wrapped = DDP(model)
        x = torch.tensor([[1.0], [2.0], [3.0]], dtype=torch.float64)
        y = torch.tensor([[0.0], [1.0], [1.0]], dtype=torch.float64)
        local_x, local_y = (x[:1], y[:1]) if rank == 0 else (x[1:], y[1:])
        # DDP averages ranks: scale summed loss by world/global sample count.
        loss = ((wrapped(local_x) - local_y)**2).sum() * world / len(x)
        loss.backward()
        reference = 2 * (x * (2*x-y)).mean()
        torch.testing.assert_close(model.weight.grad.squeeze(), reference)
        if rank == 0:
            print(f'torch={torch.__version__} backend=gloo ranks={world}')
            print(f'ddp_gradient={model.weight.grad.item():.12f} reference={reference.item():.12f}')
            print('PASS: unequal shard sizes; sample-weighted gradient equivalence')
    finally:
        dist.destroy_process_group()


if __name__ == '__main__':
    main()
