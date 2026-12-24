# Sources

The Sources panel displays page scripts and lets you pause execution, inspect values, and move through code.

## Purpose

- Find JavaScript source files.
- Pause execution at important lines or events.
- Inspect variables and the call stack.
- Step through code to locate incorrect behavior.

## Breakpoints

A breakpoint pauses execution at a location. In Sources:

1. Open the script containing the target function.
2. Click a line number to set a line breakpoint.
3. Trigger the related page action.
4. Inspect paused scope and watch expressions.

Other breakpoint types include conditional breakpoints and DOM breakpoints. Right-click a DOM node in Elements and choose a break-on option to pause when that subtree changes.

## Call stack

The call stack shows which active functions led to the paused location, with the newest/current frame usually at the top. Select a frame to inspect its scope and source location.

## Step controls

- **Step over:** execute the current line and pause at the next line in the same/current frame; do not enter a called function.
- **Step into:** enter a called function if the current line calls one.
- **Step out:** finish the remaining current function and pause in the caller.
- **Continue:** resume until the next breakpoint.

## Watch expressions

Add expressions such as `count`, `items.length`, or `event.target.id`. Values are re-evaluated when execution pauses.

Use expressions only for debugging; avoid expressions with side effects, and do not enter secrets or unsafe code.

## Practical example

1. Open Sources and locate `script.js`.
2. Set a breakpoint inside `updateStatus`.
3. Click a page button.
4. Inspect the call stack and scope.
5. Add a watch expression for `statusText`.
6. Step over, step into, and step out as appropriate.
7. Continue and verify the page output.

## Useful shortcuts

- Open DevTools: `F12`.
- Pause/resume: `F8` (browser-dependent).
- Step over: `F10`.
- Step into: `F11`.
- Step out: `Shift+F11`.
- Search in all Sources files: `Ctrl+Shift+F` (`Cmd+Option+F`).

## Practical steps

1. Add a breakpoint.
2. Reload or trigger code.
3. Inspect local variables and the call stack.
4. Add a watch.
5. Use each stepping control at least once.

**My finding — Sources:** `[Placeholders: breakpoint line, call stack observation, step behavior, screenshot.]`
