import { commitTypes } from "./data.js";

// Selects DOM elements
const commitForm = document.getElementById("commit-form");

const typeSelect = document.getElementById("type");
const descriptionInput = document.getElementById("description");
const scopeInput = document.getElementById("scope");
const bodyInput = document.getElementById("body");
const footerInput = document.getElementById("footer");

const commitOutput = document.getElementById("commit-output");

// Builds the dropdown for commit type
for (const commitType of commitTypes) {
  const option = document.createElement("option");

  option.value = commitType.type;
  option.textContent = commitType.type;

  typeSelect.append(option);
}

// Creates the commit message
function generateCommitMessage(type, scope, description, body, footer) {
  let commitMessage = "";

  if (scope) {
    commitMessage = `${type}(${scope}): ${description}`;
  } else {
    commitMessage = `${type}: ${description}`;
  }

  if (body) {
    commitMessage = commitMessage + `\n\n${body}`;
  }

  if (footer) {
    commitMessage = commitMessage + `\n\n${footer}`;
  }

  return commitMessage;
}

// Handles the submit event
function handleSubmit(event) {
  event.preventDefault();

  const commitMessage = generateCommitMessage(
    typeSelect.value,
    scopeInput.value,
    descriptionInput.value,
    bodyInput.value,
    footerInput.value,
  );

  commitOutput.textContent = commitMessage;
}

// Event listeners
commitForm.addEventListener("submit", handleSubmit);
