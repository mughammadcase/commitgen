export function displayCommit(element, commitMessage) {
  element.textContent = commitMessage;
}

const EMPTY_STATE_MESSAGE = "Generated commit will appear here...";
const COPIED_BUTTON_TEXT = "Copied!";
const DEFAULT_BUTTON_TEXT = "Copy Commit";

export function showEmptyState(element) {
  element.textContent = EMPTY_STATE_MESSAGE;
}

export function showCopiedState(button) {
  button.textContent = COPIED_BUTTON_TEXT;
}

export function resetCopyButton(button) {
  button.textContent = DEFAULT_BUTTON_TEXT;
}
