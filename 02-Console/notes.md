# Console

The Console runs JavaScript in the selected page context and displays logs, warnings, errors, and interactive expression results.

## Purpose

- Record application state.
- Test JavaScript expressions.
- Investigate uncaught exceptions and failed code.
- See warning and error details with source links.

## Important features

- Console log levels: `log`, `info`, `warn`, and `error`.
- Stack traces for exceptions.
- Filtered search and log level controls.
- Interactive JavaScript evaluation.
- Preserve log across navigations.
- Console's `$0` can refer to the selected Elements node in supported contexts.

## Demonstrate errors

Open `../practical-examples/index.html` and use DevTools Console:

1. Click **Create Console Error**.
2. Read the error message and source line.
3. Click the source link to open Sources.
4. Evaluate `document.title` and `typeof document`.
5. Trigger the missing-function example only if the page includes it.

Never paste untrusted code or secrets into Console on a real account.

```javascript
console.log("Page loaded");
console.warn("This is a warning");
console.error("Example error");

// Type a variable name or expression in Console:
document.querySelector("#status");
```

## JavaScript error types

- `ReferenceError`: a name is not defined.
- `TypeError`: a value was used in an unsupported way.
- `SyntaxError`: source code cannot be parsed.
- Range or network-related errors may appear with more specific names.

## Useful shortcuts

- Open Console: `Ctrl+Shift+J` (`Cmd+Option+J`).
- Clear Console: `Ctrl+L` in Console (may depend on browser).
- Focus Console: DevTools Console usually can be focused with a click or shortcut.
- Execute expression: `Enter`; insert a newline: `Shift+Enter`.

## Practical steps

1. Clear Console.
2. Click the page buttons that produce logs.
3. Filter for errors.
4. Expand an error and open its source.
5. Enter `1 + 1`, `document.title`, and `document.querySelector("#status")`.

**My finding — Console:** `[Placeholders: error reproduced, message, source line, screenshot.]`
