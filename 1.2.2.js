const filter = document.getElementById("categoryFilter");
const products = document.querySelectorAll(".product");

filter.addEventListener("change", function () {
  const selected = filter.value;

  products.forEach(product => {
    const category = product.getAttribute("data-category");
    if (selected === "all" || selected === category) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
});