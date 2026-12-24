# Mastering Developer Tools

A hands-on learning repository for exploring Chrome DevTools and essential tools used in modern software development.

## Project overview

This project documents practical, beginner-friendly workflows for inspecting and debugging websites. It combines short explanations, keyboard shortcuts, step-by-step exercises, and a small working example. It is intended for practice rather than as a claim that a particular browser or application has passed a test.

## Objectives

- Understand the browser tools used to inspect and improve web applications.
- Practice debugging HTML, CSS, JavaScript, network traffic, performance, memory, storage, and security.
- Learn a repeatable process for diagnosing frontend problems.
- Record observations and screenshots from your own environment.

## Tools explored

- Chrome/Chromium DevTools: Elements, Console, Sources, Network, Performance, Memory, Application, Security, and Lighthouse.
- React Developer Tools.
- Postman.
- Visual Studio Code debugger.
- Git and Git hosting tools.

## Learning outcomes

After completing the exercises, you should be able to inspect DOM and CSS changes, read console output, pause JavaScript at breakpoints, analyze requests and responses, profile rendering and runtime work, investigate storage and caches, understand common security warnings, and run an evidence-based Lighthouse audit.

## Project structure

```text
mastering-developer-tools/
├── README.md
├── 01-Elements/
├── 02-Console/
├── 03-Sources/
├── 04-Network/
├── 05-Performance/
├── 06-Memory/
├── 07-Application/
├── 08-Security/
├── 09-Lighthouse/
├── 10-Other-Developer-Tools/
├── practical-examples/
└── screenshots/
```

## Getting started

1. Open `practical-examples/index.html` in Chrome (or serve the folder with a local web server).
2. Open DevTools with `F12` or `Ctrl+Shift+I` (`Cmd+Option+I` on macOS).
3. Work through each topic folder in numerical order.
4. Add observations and screenshots after running each exercise.
5. Do not copy a result between machines or projects: document only findings you actually reproduce.

## Practical task checklist

- [ ] Inspect HTML and DOM with Elements.
- [ ] Edit CSS temporarily and verify the rendered result.
- [ ] Trigger console logs and errors.
- [ ] Set a breakpoint and inspect the call stack.
- [ ] Analyze GET, POST, PUT, and DELETE requests.
- [ ] Record and analyze a Performance trace.
- [ ] Take a heap snapshot and investigate retained objects.
- [ ] Inspect cookies and browser storage.
- [ ] Review HTTPS/certificate information and security warnings.
- [ ] Run Lighthouse and record observations.
- [ ] Inspect React components (if React is available).
- [ ] Reproduce a request in Postman.
- [ ] Debug a VS Code launch configuration.
- [ ] Practice Git diff, blame, and history workflows.

## Screenshots

The [screenshots/README.md](screenshots/README.md) file lists suggested captures. Replace each placeholder with an image and a short description of what you observed. Never include secrets, private tokens, customer data, or personal information in screenshots.

## Placeholder policy

This repository intentionally contains no invented test results, API responses, or Lighthouse scores. Sections labeled **My finding** or **Placeholder** must be completed from your own run.
