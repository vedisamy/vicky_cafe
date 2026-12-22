/*
  VICKY CAFE - menu and ordering configuration
  1) Replace CAFE_WHATSAPP with the cafe's WhatsApp number.
     Use country code + number, digits only. Example: 919876543210
  2) Edit MENU below to change names, prices and categories.
*/
const CAFE_WHATSAPP = "919999999999"; // REPLACE with Vicky Cafe WhatsApp number

const MENU = [
  {id:1,name:"Special Tea",category:"Tea & Coffee",price:15,emoji:"🍵",desc:"Freshly brewed, full of flavour",tag:"BESTSELLER"},
  {id:2,name:"Ginger Tea",category:"Tea & Coffee",price:20,emoji:"🫖",desc:"A warm ginger kick"},
  {id:3,name:"Masala Tea",category:"Tea & Coffee",price:20,emoji:"☕",desc:"Aromatic and comforting"},
  {id:4,name:"Filter Coffee",category:"Tea & Coffee",price:25,emoji:"🥛",desc:"Strong, smooth and classic"},
  {id:5,name:"Black Tea",category:"Tea & Coffee",price:12,emoji:"🍵",desc:"Light and refreshing"},
  {id:6,name:"Samosa",category:"Snacks",price:15,emoji:"🥟",desc:"Crispy outside, tasty inside",tag:"POPULAR"},
  {id:7,name:"Veg Puff",category:"Snacks",price:20,emoji:"🥐",desc:"Flaky pastry with veg filling"},
  {id:8,name:"Onion Bajji",category:"Snacks",price:20,emoji:"🧅",desc:"Hot and crispy tea-time bite"},
  {id:9,name:"Medhu Vadai",category:"Snacks",price:15,emoji:"🍩",desc:"Golden, crispy and soft"},
  {id:10,name:" biscuits",category:"Snacks",price:10,emoji:"🍪",desc:"A crunchy tea-time partner"},
  {id:11,name:"Veg Roll",category:"Snacks",price:30,emoji:"🌯",desc:"A delicious savoury roll"},
  {id:12,name:"Cool Drink",category:"Cool Drinks",price:25,emoji:"🥤",desc:"Chilled and refreshing"},
  {id:13,name:"Lemon Juice",category:"Cool Drinks",price:30,emoji:"🍋",desc:"Fresh citrus refreshment"},
  {id:14,name:"Water Bottle",category:"Cool Drinks",price:20,emoji:"💧",desc:"Stay refreshed"}
];

let cart = {};
let activeCategory = "All";
const $ = (id) => document.getElementById(id);
const money = (amount) => "₹" + amount.toLocaleString("en-IN");

function renderMenu() {
  const query = $("searchInput").value.trim().toLowerCase();
  const items = MENU.filter(item =>
    (activeCategory === "All" || item.category === activeCategory) &&
    (item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query))
  );
  $("menuGrid").innerHTML = items.length ? items.map(item => `
    <article class="menu-card">
      <div class="food-visual">${item.tag ? `<span class="food-tag">${item.tag}</span>` : ""}<span>${item.emoji}</span></div>
      <div class="food-info"><h3>${item.name}</h3><p>${item.desc}</p>
        <div class="food-bottom"><span class="food-price">${money(item.price)}</span>
          <button class="add-btn" data-add="${item.id}">${cart[item.id] ? "ADD MORE +" : "+ ADD"}</button>
        </div>
      </div>
    </article>`).join("") : `<div class="no-results">No menu items found. Try another search.</div>`;
}

function renderCart() {
  const entries = Object.entries(cart).filter(([,qty]) => qty > 0);
  const count = entries.reduce((sum,[,qty]) => sum + qty, 0);
  const total = entries.reduce((sum,[id,qty]) => sum + MENU.find(x => x.id === Number(id)).price * qty, 0);
  $("cartCount").textContent = count;
  $("cartTotal").textContent = money(total);
  $("modalTotal").textContent = money(total);
  $("checkoutButton").disabled = count === 0;
  $("cartItems").innerHTML = entries.length ? entries.map(([id,qty]) => {
    const item = MENU.find(x => x.id === Number(id));
    return `<div class="cart-line"><div class="cart-emoji">${item.emoji}</div><div><h4>${item.name}</h4><small>${money(item.price * qty)}</small></div>
      <div class="qty-control"><button data-minus="${id}" aria-label="Remove one ${item.name}">−</button><span>${qty}</span><button data-plus="${id}" aria-label="Add one ${item.name}">+</button></div></div>`;
  }).join("") : `<div class="empty-cart">Your cart is waiting for something tasty. ☕</div>`;
  renderMenu();
}

function addItem(id) { cart[id] = (cart[id] || 0) + 1; renderCart(); showToast("Added to your cart"); }
function changeQty(id, amount) { cart[id] = (cart[id] || 0) + amount; if (cart[id] <= 0) delete cart[id]; renderCart(); }
function openCart() { $("cartDrawer").classList.add("open"); $("cartDrawer").setAttribute("aria-hidden","false"); $("cartBackdrop").classList.add("show"); }
function closeCart() { $("cartDrawer").classList.remove("open"); $("cartDrawer").setAttribute("aria-hidden","true"); $("cartBackdrop").classList.remove("show"); }
function showToast(message) { const toast = $("toast"); toast.textContent = message; toast.classList.add("show"); clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove("show"), 1900); }
function getTotal() { return Object.entries(cart).reduce((sum,[id,qty]) => sum + MENU.find(x => x.id === Number(id)).price * qty, 0); }

$("menuGrid").addEventListener("click", e => { const button = e.target.closest("[data-add]"); if (button) addItem(Number(button.dataset.add)); });
$("cartItems").addEventListener("click", e => {
  const plus = e.target.closest("[data-plus]"), minus = e.target.closest("[data-minus]");
  if (plus) changeQty(Number(plus.dataset.plus), 1);
  if (minus) changeQty(Number(minus.dataset.minus), -1);
});
$("categoryTabs").addEventListener("click", e => {
  const button = e.target.closest("[data-category]"); if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".category").forEach(x => x.classList.toggle("active", x === button));
  renderMenu();
});
$("searchInput").addEventListener("input", renderMenu);
$("cartButton").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("cartBackdrop").addEventListener("click", closeCart);
$("checkoutButton").addEventListener("click", () => {
  if (!Object.keys(cart).length) return;
  $("modalTotal").textContent = money(getTotal());
  $("orderModal").classList.add("show");
  closeCart();
});
$("closeModal").addEventListener("click", () => $("orderModal").classList.remove("show"));
$("orderModal").addEventListener("click", e => { if (e.target === $("orderModal")) $("orderModal").classList.remove("show"); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeCart(); $("orderModal").classList.remove("show"); } });

$("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("customerName").value.trim();
  const phone = $("customerPhone").value.trim();
  const note = $("orderNote").value.trim();
  if (!/^[0-9]{10}$/.test(phone)) { showToast("Please enter a valid 10-digit mobile number."); return; }
  const orderNo = "VC-" + Date.now().toString().slice(-6);
  const lines = Object.entries(cart).filter(([,qty]) => qty > 0).map(([id,qty]) => {
    const item = MENU.find(x => x.id === Number(id));
    return `• ${item.name} x ${qty} = ${money(item.price * qty)}`;
  });
  const message = [
    "*NEW ORDER - VICKY CAFE*",
    `Order No: *${orderNo}*`,
    `Customer: ${name}`,
    `Mobile: ${phone}`,
    "",
    "*Items:*",
    ...lines,
    "",
    `*TOTAL: ${money(getTotal())}*`,
    note ? `Note: ${note}` : "",
    "",
    "Please confirm this order. Thank you!"
  ].filter(Boolean).join("\n");
  if (CAFE_WHATSAPP === "919999999999") {
    alert("Before accepting live orders, update CAFE_WHATSAPP in script.js with Vicky Cafe's real WhatsApp number. Your order message will then open directly in WhatsApp.");
    return;
  }
  const url = `https://wa.me/${CAFE_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  showToast(`Order ${orderNo} prepared. Send it in WhatsApp to confirm.`);
  $("orderModal").classList.remove("show");
  cart = {};
  $("orderForm").reset();
  renderCart();
});

$("year").textContent = new Date().getFullYear();
renderMenu();
renderCart();
