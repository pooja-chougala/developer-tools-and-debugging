# Elements

The Elements panel displays the page's HTML-like DOM and the styles currently applied to selected elements. DOM means the browser's live in-memory representation of the document.

## Purpose

- Locate elements and inspect their structure.
- Understand why CSS is applied or overridden.
- Test HTML and CSS changes before editing source files.
- Diagnose layout and accessibility issues.

## Important features

- DOM tree: expands and collapses nodes.
- Styles pane: shows matched and overridden CSS rules.
- Computed pane: shows final values after cascade and inheritance.
- Event listeners: inspect handlers attached to an element or ancestors.
- Layout/box model: inspect margin, border, padding, and content sizes.
- Accessibility tree: inspect exposed roles and names when available.

## How to inspect HTML, CSS, and DOM

1. Open DevTools and select Elements.
2. Click the element selector (or press `Ctrl+Shift+C`).
3. Click an element on the page.
4. Read the DOM around the selection in the Elements tree.
5. In Styles, inspect matched rules and strike-through overridden declarations.
6. Open Computed to find final values.
7. Double-click text or an attribute to test a temporary DOM edit.

Temporary DevTools edits can disappear on refresh and do not change saved source files.

## Practical example

Inspect the heading in `../practical-examples/index.html`, then:

1. Select the heading.
2. Change its text in the DOM.
3. Add `color: rebeccapurple` in Styles.
4. Check the heading's computed `color`.
5. Use the box model view to compare margin and padding.

## Useful shortcuts

- Open DevTools: `F12` or `Ctrl+Shift+I` (`Cmd+Option+I` on macOS).
- Select an element: `Ctrl+Shift+C` (`Cmd+Shift+C`).
- Toggle DevTools dock: varies by browser; use the DevTools menu.
- Find text in DevTools: `Ctrl+F`.

## Practical steps

1. Reload with DevTools open.
2. Select a button and identify its parent and child nodes.
3. Hide and show it using the visibility or `display` control.
4. Find the CSS rule responsible for font size.
5. Temporarily edit an attribute and explain the result.

**My finding — Elements:** `[Placeholders: element inspected, CSS rule, DOM change, screenshot.]`
