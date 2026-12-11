// Reemplazá estos productos de ejemplo por los tuyos cuando quieras.
// Para cada producto: nombre, precio (número), categoría y foto (ruta o URL).
const products = [
  {id:1,name:"Collar Essential",price:12000,category:"COLLARES",image:""},
  {id:2,name:"Collar Heart",price:14500,category:"COLLARES",image:""},
  {id:3,name:"Collar Star",price:13500,category:"COLLARES",image:""},
  {id:4,name:"Cadena Double",price:16000,category:"CADENAS",image:""},
  {id:5,name:"Collar Classic",price:12500,category:"COLLARES",image:""},
  {id:6,name:"Charm Collection",price:11000,category:"CHARMS",image:""}
];

// Número de WhatsApp en formato internacional, sin + ni espacios.
const WHATSAPP_NUMBER = "5493406515202";
const money = value => new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0}).format(value);
let cart = [];

const grid = document.getElementById("product-grid");
grid.innerHTML = products.map(p => `
  <article class="product-card">
    <div class="product-photo">${p.image ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover">` : `<span class="placeholder-mark">ICCON</span>`}</div>
    <div class="product-info"><div><div class="product-name">${p.name}</div><div class="product-sub">${p.category}</div></div><div class="product-price">${money(p.price)}</div></div>
    <button class="add-button" data-add="${p.id}">AGREGAR AL CARRITO</button>
  </article>`).join("");

grid.addEventListener("click", e => {
  const id = Number(e.target.dataset.add);
  if (!id) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty++;
  else cart.push({...products.find(p => p.id === id),qty:1});
  renderCart(); openCart();
});

function renderCart(){
  document.getElementById("cart-count").textContent = cart.reduce((n,p)=>n+p.qty,0);
  document.getElementById("cart-total").textContent = money(cart.reduce((n,p)=>n+p.price*p.qty,0));
  const holder = document.getElementById("cart-items");
  holder.innerHTML = cart.length ? cart.map(p=>`
    <div class="cart-line"><div>${p.name}<small>${money(p.price)} c/u</small></div>
    <div class="quantity-controls"><button data-change="${p.id}" data-delta="-1" aria-label="Quitar uno">−</button><span>${p.qty}</span><button data-change="${p.id}" data-delta="1" aria-label="Agregar uno">+</button></div></div>`).join("") : '<p class="empty-cart">Todavía no agregaste productos.</p>';
}
document.getElementById("cart-items").addEventListener("click",e=>{
  const id=Number(e.target.dataset.change),delta=Number(e.target.dataset.delta);
  if(!id)return;
  const item=cart.find(p=>p.id===id); item.qty+=delta;
  if(item.qty<=0)cart=cart.filter(p=>p.id!==id);
  renderCart();
});
const panel=document.getElementById("cart-panel"),overlay=document.getElementById("overlay");
function openCart(){panel.classList.add("open");overlay.classList.add("visible");panel.setAttribute("aria-hidden","false")}
function closeCart(){panel.classList.remove("open");overlay.classList.remove("visible");panel.setAttribute("aria-hidden","true")}
document.getElementById("open-cart").addEventListener("click",openCart);
document.getElementById("close-cart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("checkout").addEventListener("click",()=>{
  if(!cart.length){alert("Tu carrito está vacío.");return;}
  const lines=cart.map(p=>`• ${p.name} x${p.qty} — ${money(p.price*p.qty)}`).join("\n");
  const total=money(cart.reduce((n,p)=>n+p.price*p.qty,0));
  const message=`¡Hola ICCON! Quiero hacer este pedido:\n\n${lines}\n\nTotal estimado: ${total}\n\n¿Me indican cómo continuar con el pago y envío?`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank");
});
document.getElementById("year").textContent=new Date().getFullYear();