/**
 * Returns true if the commit description contains non-whitespace characters.
 *
 * @param {string} description - The commit description entered by the user.
 * @returns {boolean}
 */
export function validateForm(description) {
  return description.trim() !== "";
}
