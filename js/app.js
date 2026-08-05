import { commitTypes } from "./data.js";
import { generateCommitMessage, generateGitCommand } from "./generator.js";
import { validateForm } from "./validation.js";
import { copyToClipboard } from "./clipboard.js";
import {
  displayCommit,
  showEmptyState,
  showToast,
  disableButton,
  enableButton,
  TOAST_DURATION,
} from "./ui.js";

// Selects DOM elements
const commitForm = document.getElementById("commit-form");

const typeSelect = document.getElementById("type");
const descriptionInput = document.getElementById("description");
const scopeInput = document.getElementById("scope");
const bodyInput = document.getElementById("body");
const footerInput = document.getElementById("footer");

const commitOutput = document.getElementById("commit-output");
const copyButton = document.getElementById("copy-button");
const toast = document.getElementById("toast");

let gitCommand = "";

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

  updateCommitPreview();
}

commitForm.addEventListener("submit", handleSubmit);

function updateCommitPreview() {
  if (!validateForm(descriptionInput.value)) {
    showEmptyState(commitOutput);
    return;
  }

  const commitMessage = generateCommitMessage(
    typeSelect.value,
    scopeInput.value,
    descriptionInput.value,
    bodyInput.value,
    footerInput.value,
  );

  gitCommand = generateGitCommand(
    typeSelect.value,
    scopeInput.value,
    descriptionInput.value,
    bodyInput.value,
    footerInput.value,
  );

  displayCommit(commitOutput, commitMessage);
}

commitForm.addEventListener("input", updateCommitPreview);

// Copy logic
async function handleCopy() {
  if (!validateForm(descriptionInput.value)) {
    showToast(toast, "Nothing to copy");
    return;
  }

  await copyToClipboard(gitCommand);

  disableButton(copyButton);

  showToast(toast, "Commit copied to clipboard");

  setTimeout(() => {
    enableButton(copyButton);
  }, TOAST_DURATION);
}

copyButton.addEventListener("click", handleCopy);
