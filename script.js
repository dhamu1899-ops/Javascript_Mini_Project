const API = "https://fakestoreapi.com/products";

let products = [];
let filteredProducts = [];
let cart = [];

const productContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const cartCount = document.getElementById("cart-count");

const loader = document.getElementById("loader");
const errorMsg = document.getElementById("error");

// FETCH PRODUCTS
fetch(API)
  .then(res => res.json())
  .then(data => {
    loader.style.display = "none";
    products = data;
    filteredProducts = data;
    displayProducts(data);
  })
  .catch(() => {
    loader.style.display = "none";
    errorMsg.textContent = "❌ Failed to load products";
  });

// DISPLAY PRODUCTS
function displayProducts(data) {
  productContainer.innerHTML = "";

  data.map(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}">
      <h4>${product.title.substring(0, 50)}</h4>
      <p>💰 $${product.price}</p>
      <p>⭐ ${product.rating.rate}</p>
      <p>${product.category}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    productContainer.appendChild(card);
  });
}

// SEARCH
searchInput.addEventListener("input", () => {
  filterProducts();
});

// CATEGORY FILTER
categorySelect.addEventListener("change", () => {
  filterProducts();
});

function filterProducts() {
  const search = searchInput.value.toLowerCase();
  const category = categorySelect.value;

  filteredProducts = products.filter(p => {
    return (
      p.title.toLowerCase().includes(search) &&
      (category === "all" || p.category === category)
    );
  });

  displayProducts(filteredProducts);
}

// SORTING
document.getElementById("lowHigh").addEventListener("click", () => {
  filteredProducts.sort((a, b) => a.price - b.price);
  displayProducts(filteredProducts);
});

document.getElementById("highLow").addEventListener("click", () => {
  filteredProducts.sort((a, b) => b.price - a.price);
  displayProducts(filteredProducts);
});

// ADD TO CART
function addToCart(id) {
  const item = products.find(p => p.id === id);

  const existing = cart.find(c => c.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCart();
}

// UPDATE CART
function updateCart() {
  cartCount.textContent = cart.length;

  const cartItems = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");

  cartItems.innerHTML = "";

  cart.map(item => {
    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <span>${item.title} (x${item.qty})</span>
      <span>$${item.price * item.qty}</span>
      <button onclick="removeItem(${item.id})">❌</button>
    `;

    cartItems.appendChild(div);
  });

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  totalEl.textContent = "Total: $" + total.toFixed(2);
}

// REMOVE ITEM
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}