export function displayCommit(element, commitMessage) {
  element.textContent = commitMessage;
}

const EMPTY_STATE_MESSAGE = "Generated commit will appear here...";
export const TOAST_DURATION = 2000;

export function showEmptyState(element) {
  element.textContent = EMPTY_STATE_MESSAGE;
}

export function showToast(toast, message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, TOAST_DURATION);
}

export function disableButton(button) {
  button.disabled = true;
}

export function enableButton(button) {
  button.disabled = false;
}
