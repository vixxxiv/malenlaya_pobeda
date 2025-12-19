
/* Маленькая победа — общий JS: меню, корзина, время */
const MENU = [
  // Pasta
  {id:"p1", cat:"Паста", name:"Паста Альфредо с курицей", price: 590, prep: 18,
    desc:"Сливочный соус, курица, пармезан и зелень.", img:"img/pasta-alfredo.jpg"},
  {id:"p2", cat:"Паста", name:"Паста с томатами и базиликом", price: 520, prep: 14,
    desc:"Классика: томаты, чеснок, базилик, оливковое масло.", img:"img/pasta-tomato.jpg"},
  // Soups
  {id:"s1", cat:"Супы", name:"Овощной суп с травами", price: 360, prep: 12,
    desc:"Лёгкий бульон, сезонные овощи и зелень.", img:"img/soup-veg.jpg"},
  {id:"s2", cat:"Супы", name:"Крем‑суп из грибов", price: 410, prep: 15,
    desc:"Нежный крем‑суп со сливками и гренками.", img:"img/soup-mushroom.jpg"},
  // Salads
  {id:"sa1", cat:"Салаты", name:"Салат с зеленью и ягодами", price: 420, prep: 10,
    desc:"Микс салатов, свежие ягоды, лёгкая заправка.", img:"img/salad-berries.jpg"},
  {id:"sa2", cat:"Салаты", name:"Салат с авокадо и кунжутом", price: 490, prep: 11,
    desc:"Авокадо, огурец, кунжут, цитрусовая нотка.", img:"img/salad-avocado.jpg"},
  // Bakery
  {id:"b1", cat:"Выпечка", name:"Круассан сливочный", price: 190, prep: 8,
    desc:"Тёплый, слоёный, с ароматом масла.", img:"img/croissant.jpg"},
  {id:"b2", cat:"Выпечка", name:"Булочка с корицей", price: 210, prep: 9,
    desc:"С корицей и сахарной глазурью.", img:"img/cinnamon-bun.jpg"},
  // Drinks
  {id:"d1", cat:"Напитки", name:"Латте", price: 230, prep: 6,
    desc:"Молочная пенка и мягкий эспрессо‑вкус.", img:"img/latte.jpg"},
  {id:"d2", cat:"Напитки", name:"Чай травяной", price: 190, prep: 5,
    desc:"Ароматный сбор, подаём с мёдом.", img:"img/herbal-tea.jpg"},
  // Desserts
  {id:"de1", cat:"Десерты", name:"Шоколадный торт", price: 360, prep: 7,
    desc:"Слои шоколада и нежный крем.", img:"img/chocolate-cake.jpg"},
  {id:"de2", cat:"Десерты", name:"Пирожное \"Маленькая победа\"", price: 340, prep: 8,
    desc:"Фирменный десерт с ягодной кислинкой.", img:"img/signature-dessert.jpg"},
];

function rub(n){ return new Intl.NumberFormat('ru-RU').format(n) + " ₽"; }

const CART_KEY = "mp_cart_v1";

function loadCart(){
  try{
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : {};
  }catch(e){ return {}; }
}
function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadges();
}

function cartCount(cart=loadCart()){
  return Object.values(cart).reduce((a,b)=>a + (b.qty||0), 0);
}

function cartItems(cart=loadCart()){
  const byId = Object.fromEntries(MENU.map(i=>[i.id, i]));
  return Object.entries(cart)
    .map(([id, v])=> ({...byId[id], qty: v.qty||0}))
    .filter(x=>x && x.qty>0);
}

function cartTotals(items){
  const sum = items.reduce((acc, it)=> acc + it.price*it.qty, 0);
  // время приготовления: суммируем по количеству
  const prep = items.reduce((acc, it)=> acc + it.prep*it.qty, 0);
  return {sum, prep};
}

function addToCart(id, qty=1){
  const cart = loadCart();
  cart[id] = cart[id] || {qty:0};
  cart[id].qty += qty;
  if(cart[id].qty <= 0) delete cart[id];
  saveCart(cart);
}

function setQty(id, qty){
  const cart = loadCart();
  if(qty <= 0) delete cart[id];
  else cart[id] = {qty};
  saveCart(cart);
}

function updateCartBadges(){
  const n = cartCount();
  document.querySelectorAll("[data-cart-count]").forEach(el=>{
    el.textContent = n;
  });
}

function setActiveNav(){
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav a").forEach(a=>{
    const href = (a.getAttribute("href")||"").toLowerCase();
    if(href === path) a.classList.add("active");
  });
}

document.addEventListener("DOMContentLoaded", ()=>{
  updateCartBadges();
  setActiveNav();
});

// Public API for pages
window.MP = {MENU, rub, loadCart, saveCart, addToCart, setQty, cartItems, cartTotals, cartCount, updateCartBadges};
