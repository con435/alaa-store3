const products = [
  // ===== Perfume =====
  { id: 1, name: "Rose Perfume", price: 500, category: "perfume", image: "https://i.pinimg.com/1200x/84/40/38/8440389504e3371b90b8a00b52be5264.jpg" },
  { id: 2, name: "scandle Perfume", price: 600, category: "perfume", image: "https://i.pinimg.com/1200x/79/b3/37/79b337cf499e5b7be9eb772e4428d558.jpg" },
  { id: 3, name: "Jasmine Perfume", price: 550, category: "perfume", image: "https://i.pinimg.com/1200x/d7/8f/08/d78f08d8d6092045a61919c300d266fa.jpg" },
  { id: 4, name: "Vanilla Perfume", price: 650, category: "perfume", image: "https://i.pinimg.com/736x/6d/f0/60/6df060a1247029e6c0ba3d7eec6d70f3.jpg" },
  { id: 5, name: "Prada perfume", price: 700, category: "perfume", image: "https://i.pinimg.com/1200x/a1/36/03/a13603733bb03392e7dd51dcf228a2ba.jpg" },
  { id: 6, name: "Jean Paul Gaultie", price: 750, category: "perfume", image: "https://i.pinimg.com/1200x/62/b2/ee/62b2ee15dd7226f1768a91b036624691.jpg" },

  // ===== Accessories =====
  { id: 7, name: "Gold Necklace", price: 1200, category: "accessories", image: "https://i.pinimg.com/736x/d0/bd/b7/d0bdb7e5cfd56c801ed218286eebf994.jpg" },
  { id: 8, name: "Silver Earrings", price: 800, category: "accessories", image: "https://i.pinimg.com/1200x/9e/db/d6/9edbd624bef0ac7fb8525ac453080b79.jpg" },
  { id: 9, name: "Stylish Bracelet", price: 900, category: "accessories", image: "https://i.pinimg.com/736x/ec/87/f8/ec87f8846301ce887fa2ba7ebf1c0f60.jpg" },
  { id: 10, name: "Leather Watch", price: 1500, category: "accessories", image: "https://i.pinimg.com/1200x/f1/48/25/f14825b2e72ca03266ba7d2bcc7d11cb.jpg" },
  { id: 11, name: "Sunglasses", price: 700, category: "accessories", image: "https://i.pinimg.com/736x/11/a8/20/11a82077cf029278b5345deaa60e5769.jpg" },
  { id: 12, name: "Fashion Ring", price: 600, category: "accessories", image: "https://i.pinimg.com/736x/f3/b2/f0/f3b2f05fcbfa95de8d4c1db8f1213ccd.jpg" },

  // ===== Body Splash =====
  { id: 13, name: "Victoria's Secret Bare Vanilla", price: 300, category: "body_splash", image: "https://i.pinimg.com/736x/99/bb/ab/99bbabaf4f26e8bdc9eb3917d9b9225b.jpg" },
  { id: 14, name: "Mystic Orchid ", price: 350, category: "body_splash", image: "https://i.pinimg.com/1200x/54/74/b4/5474b499daf835b982348d02dad64279.jpg" },
  { id: 15, name: "body splash deleite", price: 320, category: "body_splash", image: "https://i.pinimg.com/736x/5c/dd/2f/5cdd2f6ee87921ac3c04ff5f44fde005.jpg" },
  { id: 16, name: "Lavender Body Splash", price: 340, category: "body_splash", image: "https://i.pinimg.com/736x/fa/99/1a/fa991a5ce8c00fa48e88d129064e65b5.jpg" },
  { id: 17, name: "Vanilla Body Splash", price: 360, category: "body_splash", image: "https://i.pinimg.com/736x/49/b0/39/49b039760202d750611601d263ee8dbd.jpg" },
  { id: 18, name: "Strawberry fragrance mists", price: 380, category: "body_splash", image: "https://i.pinimg.com/736x/1a/41/81/1a4181f257d7c52c8464fe705d7cf1fa.jpg" },

  // ===== Nails =====
  { id: 19, name: "Press-on Nails", price: 250, category: "nails", image: "https://i.pinimg.com/1200x/bb/64/dc/bb64dc132c95fc84f2876ec22711c2d9.jpg" },
  { id: 20, name: "Glitter Nail Kit", price: 300, category: "nails", image: "https://i.pinimg.com/1200x/df/e4/c0/dfe4c0d8840ea289a4e9e83d0c9210ba.jpg" },
  { id: 21, name: "Matte Nail Colors", price: 280, category: "nails", image: "https://i.pinimg.com/1200x/9d/7e/ce/9d7ecef06038ab37106ecaa658d4c719.jpg" },
  { id: 22, name: "French Tip Kit", price: 320, category: "nails", image: "https://i.pinimg.com/736x/a3/e6/c1/a3e6c18339c4098ba2cf3cfd080c69e5.jpg" },
  { id: 23, name: "Gel Nail Set", price: 350, category: "nails", image: "https://i.pinimg.com/736x/c4/77/4c/c4774cefae6115b972f265189a7450ec.jpg" },
  { id: 24, name: "Sparkle Nail Polishes", price: 300, category: "nails", image: "https://i.pinimg.com/736x/b8/25/d3/b825d3c5bdd308e4e732e54e8281ecb4.jpg" },
];
function displayProducts(list, containerId="productsList") {
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML = "";
  list.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <img src="${p.image}" onclick="viewProduct(${p.id})">
        <h3>${p.name}</h3>
        <p>${p.price} EGP</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

function filterProducts(cat) {
  if(cat === "all") return displayProducts(products);
  displayProducts(products.filter(p=>p.category===cat));
}

if(document.getElementById("featuredProducts")){
  displayProducts(products.slice(0,3), "featuredProducts");
}

function viewProduct(id){
  localStorage.setItem("productId", id);
  window.location="detils.html";
}