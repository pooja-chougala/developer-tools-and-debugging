# Memory

The Memory panel helps investigate JavaScript memory usage and possible leaks.

## Heap snapshots

A heap snapshot shows objects retained in memory at one moment.

1. Open Memory.
2. Select Heap snapshot.
3. Take a baseline snapshot.
4. Perform the suspected action several times.
5. Take another snapshot.
6. Compare relevant object counts and retainers.

Use a reproducible workload and avoid comparing snapshots from unrelated tabs or states.

## Garbage collection

Garbage collection reclaims memory for objects that are no longer reachable. Reachability is typically from roots such as active execution contexts and global objects.

To encourage a collect for investigation, use the trash can or Collect garbage control in supported DevTools views, not as a production performance test. Browser behavior is complex and DevTools controls do not guarantee every object is collectible.

## Memory leaks

A leak is generally a growth or retained object pattern that is not expected for application state. Heap snapshots alone do not prove a leak; compare repeated operations and isolate application behavior.

Common suspects include detached DOM retained by closures, global arrays or maps that never remove entries, listeners not removed, timers not cleared, and caches with no eviction policy.

## Practical steps

1. Create a simple reproducible action.
2. Take snapshot A.
3. Run the action.
4. Collect garbage if appropriate.
5. Take snapshot B.
6. Search for application objects.
7. Inspect retainers to explain why they remain reachable.

**My finding — Memory:** `[baseline, workload, object growth, retainers, snapshot screenshot.]`
