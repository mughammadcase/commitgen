import { commitTypes } from "./data.js";

// Selects DOM elements
const typeSelect = document.getElementById("type");
const descriptionInput = document.getElementById("description");
const commitForm = document.getElementById("commit-form");
const commitOutput = document.getElementById("commit-output");
const scopeInput = document.getElementById("scope");

// Builds the dropdown for commit type
for (const commitType of commitTypes) {
  const option = document.createElement("option");

  option.value = commitType.type;
  option.textContent = commitType.type;

  typeSelect.append(option);
}

// Creates the commit message
function generateCommitMessage(type, scope, description) {
  if (scope) {
    return `${type}(${scope}): ${description}`;
  }

  return `${type}: ${description}`;
}

// Handles the submit event
function handleSubmit(event) {
  event.preventDefault();

  const commitMessage = generateCommitMessage(
    typeSelect.value,
    scopeInput.value,
    descriptionInput.value,
  );

  commitOutput.textContent = commitMessage;
}

// Event listeners
commitForm.addEventListener("submit", handleSubmit);
