const HLC_LOGICAL_RANGE = 1024;

export interface HybridLogicalClock {
  tick: () => number;
  receive: (remote: number) => number;
}

export function createHybridLogicalClock(initial: number, wallTime: () => number): HybridLogicalClock {
  let last = initial;
  const advance = (floor: number) => {
    last = Math.max(wallTime() * HLC_LOGICAL_RANGE, last + 1, floor);
    return last;
  };
  return { tick: () => advance(-Infinity), receive: (remote) => advance(remote + 1) };
}
