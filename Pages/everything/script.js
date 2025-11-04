const api = "http://localhost:3002/product";
const card_body = document.querySelector("#card_body");

document.addEventListener("DOMContentLoaded", loadProducts);

async function loadProducts() {
  try {
    const response = await fetch(api);
    const data = await response.json();
    const boughtProducts = JSON.parse(localStorage.getItem("bought")) || [];

    data.forEach(product => {
      // ✅ Show only available products
      if (product.stock > 0 && !boughtProducts.includes(product.id)) {
        const card = document.createElement("a");
        card.href = `../product_details/index.html?id=${product.id}`;
        card.classList.add("card");

        const img = document.createElement("img");
        const title = document.createElement("h4");
        const price = document.createElement("div");

        img.src = `http://localhost:3002/uploads/${product.image}`;
        title.textContent = product.title;
        price.textContent = `₹${product.price}`;

        img.classList.add("card_img");

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(price);

        card_body.appendChild(card);
      }
    });
  } catch (err) {
    console.error("Error loading products:", err);
  }
}
