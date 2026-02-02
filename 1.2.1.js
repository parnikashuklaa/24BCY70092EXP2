const textBox = document.getElementById("textBox");
const counter = document.getElementById("counter");

const MAX_WORDS = 150;

textBox.addEventListener("input", function () {
  let text = textBox.value.trim();
  let wordCount = text ? text.split(/\s+/).length : 0;
  counter.textContent = wordCount + "/" + MAX_WORDS + " Words";
});