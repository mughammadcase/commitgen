import { commitTypes } from "./data.js";
import { generateCommitMessage } from "./generator.js";
import { validateForm } from "./validation.js";
import { copyToClipboard } from "./clipboard.js";

// Selects DOM elements
const commitForm = document.getElementById("commit-form");

const typeSelect = document.getElementById("type");
const descriptionInput = document.getElementById("description");
const scopeInput = document.getElementById("scope");
const bodyInput = document.getElementById("body");
const footerInput = document.getElementById("footer");

const commitOutput = document.getElementById("commit-output");
const copyButton = document.getElementById("copy-button");

// Builds the dropdown for commit type
for (const commitType of commitTypes) {
  const option = document.createElement("option");

  option.value = commitType.type;
  option.textContent = commitType.type;

  typeSelect.append(option);
}

// Handles the submit event
function handleSubmit(event) {
  event.preventDefault();

  if (!validateForm(descriptionInput.value)) {
    alert("Description is required.");
    return;
  }

  const commitMessage = generateCommitMessage(
    typeSelect.value,
    scopeInput.value,
    descriptionInput.value,
    bodyInput.value,
    footerInput.value,
  );

  commitOutput.textContent = commitMessage;
}

commitForm.addEventListener("submit", handleSubmit);

// Copy logic
async function handleCopy() {
  await copyToClipboard(commitOutput.textContent);

  alert("Commit copied!");
}

copyButton.addEventListener("click", handleCopy);
