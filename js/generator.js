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

export function generateGitCommand(type, scope, description, body, footer) {
  const header = scope
    ? `${type}(${scope}): ${description}`
    : `${type}: ${description}`;

  let command = `git commit -m "${header}"`;

  if (body) {
    command += ` -m "${body}"`;
  }

  if (footer) {
    command += ` -m "${footer}"`;
  }

  return command;
}
