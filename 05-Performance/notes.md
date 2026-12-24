# Performance

The Performance panel records browser activity over time, including scripting, rendering, painting, layout, and network-related work.

## Purpose

- Find which tasks consume time.
- Identify long tasks and repeated work.
- Compare CPU and rendering behavior.
- Form evidence-based hypotheses for optimization.

## Practical recording

1. Close or disable unrelated tabs to reduce noise.
2. Open Performance.
3. Select a performance profile or CPU throttling option if useful.
4. Start recording.
5. Perform one reproducible interaction.
6. Stop recording.
7. Zoom on the timeline and select regions.
8. Use the main-thread, network, and bottom-up/call-tree views.

## Identifying bottlenecks

- Look for long main-thread tasks.
- Check for many forced/repeated layouts or paints.
- Inspect self time versus total time in a flame chart or bottom-up view.
- Compare traces before and after a change.
- Consider network, JavaScript, rendering, third-party code, and hardware differences.

Common causes include excessive DOM updates, expensive selectors or loops, frequent style reads after writes, large images, and unnecessary rerenders. Confirm from a trace rather than assuming.

## Useful shortcuts

- Start/stop recording: DevTools Performance controls or `Ctrl+E` (browser-dependent).
- Zoom timeline: mouse wheel or trackpad.
- Pan timeline: left/right drag behavior varies.

## Practical steps

1. Record a known interaction.
2. Mark a start and end by performing it once.
3. Locate the longest task.
4. Open its call stack or associated source.
5. State a hypothesis.
6. Change code and record again.
7. Compare observations without claiming a number until measured.

**My trace:** `[Pages/actions recorded, throttling, bottleneck observed, source, screenshot.]`
**My before/after finding:** `[No invented percentages or scores.]`
