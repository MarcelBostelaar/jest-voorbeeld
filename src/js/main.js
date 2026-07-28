import { sum, multiply } from "./math.js";

function renderResult() {
  const output = document.getElementById("output");
  if (!output) {
    return;
  }

  const total = sum(2, 3);
  const product = multiply(4, 5);
  output.textContent = `sum(2, 3) = ${total} | multiply(4, 5) = ${product}`;
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", renderResult);
}

export { renderResult };
