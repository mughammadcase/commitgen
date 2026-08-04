import { commitTypes } from "./data.js";

const typeSelect = document.getElementById("type");

for (const commitType of commitTypes) {
  const option = document.createElement("option");

  option.value = commitType.type;
  option.textContent = commitType.type;

  typeSelect.append(option);
}
