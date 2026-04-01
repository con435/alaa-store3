let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add product to cart
function addToCart(id) {
  if (!products) return alert("Products data not loaded.");
  const product = products.find(p => p.id === id);
  if (!product) return;
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("✅ Added to cart!");
}

// Update cart count in navbar
function updateCartCount() {
  const span = document.getElementById("cart-count");
  if (span) span.innerText = cart.length;
}
updateCartCount();

// Display cart items on Cart page
function displayCart() {
  const container = document.getElementById("cartItems");
  if (!container) return;

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-cart-shopping"></i>
        <p>Your cart is empty</p>
        <a href="products.html" class="btn">Shop Now</a>
      </div>`;
    const totalEl = document.getElementById("total");
    if (totalEl) totalEl.innerText = "0";
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.style.animationDelay = `${index * 0.07}s`;
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${item.price} EGP</p>
      </div>
      <button onclick="removeItem(${index})"><i class="fa-solid fa-trash-can"></i> Remove</button>
    `;
    container.appendChild(div);
  });

  const totalEl = document.getElementById("total");
  if (totalEl) totalEl.innerText = total;
}

if (document.getElementById("cartItems")) displayCart();

// Remove item from cart
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}

// Load product details page
function loadProductDetails() {
  const id = localStorage.getItem("productId");
  if (!products || !id) return;

  const product = products.find(p => p.id == id);
  if (!product) return;

  const container = document.getElementById("productDetails");
  if (!container) return;

  container.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="product-details-info">
      <span class="category-badge">${product.category.replace('_', ' ')}</span>
      <h2>${product.name}</h2>
      <span class="price">${product.price} EGP</span>
      <p>A premium quality product from Alaa Store's exclusive collection. Crafted with care and style in mind.</p>
      <button onclick="addToCart(${product.id})">
        <i class="fa-solid fa-cart-plus"></i> Add to Cart
      </button>
    </div>
  `;
}

if (document.getElementById("productDetails")) loadProductDetails();
