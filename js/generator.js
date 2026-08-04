export function generateCommitMessage(type, scope, description, body, footer) {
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
