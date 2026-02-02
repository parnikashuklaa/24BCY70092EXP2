const box = document.getElementById("canvasBox");
let drawing = false; 

box.addEventListener("mousedown", () => {
  drawing = true;
});
box.addEventListener("mouseup", () => {
  drawing = false;
});
box.addEventListener("mouseleave", () => {
  drawing = false;
});
box.addEventListener("mousemove", function(event) {
  if (!drawing) return; 

  const rect = box.getBoundingClientRect();

  const dot = document.createElement("div");
  dot.classList.add("dot");

  dot.style.left = event.clientX - rect.left + "px";
  dot.style.top = event.clientY - rect.top + "px";

  box.appendChild(dot);
});
