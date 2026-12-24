"use strict";

const title = document.querySelector("#page-title");
const status = document.querySelector("#status");
const items = document.querySelector("#items");
let itemCount = 1;

function setStatus(message) {
  status.textContent = message;
  console.log("Status updated:", message);
}

document.querySelector("#change-title").addEventListener("click", () => {
  title.textContent = "The heading was changed";
  setStatus("Heading changed.");
});

document.querySelector("#add-item").addEventListener("click", () => {
  itemCount += 1;
  const item = document.createElement("li");
  item.textContent = `Added item ${itemCount}`;
  items.append(item);
  setStatus(`Added item ${itemCount}.`);
});

document.querySelector("#log-message").addEventListener("click", () => {
  console.info("A sample console message");
  setStatus("A console message was written.");
});

document.querySelector("#create-error").addEventListener("click", () => {
  console.error("Example console error");
  setStatus("An example error was written. Inspect Console.");
  // Deliberately trigger a ReferenceError for debugging practice.
  thisFunctionDoesNotExist();
});

function updateStatus(statusText) {
  setStatus(statusText);
  const debugValue = statusText.length;
  console.debug("Debug value:", debugValue);
  return debugValue;
}

document.querySelector("#trigger-debug").addEventListener("click", () => {
  updateStatus("Debug function triggered.");
});
