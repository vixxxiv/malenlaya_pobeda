
document.addEventListener("DOMContentLoaded", ()=>{
  const list = document.querySelector("#cartList");
  const empty = document.querySelector("#cartEmpty");
  const sumEl = document.querySelector("#sum");
  const prepEl = document.querySelector("#prep");
  const kmEl = document.querySelector("#km");
  const deliveryEl = document.querySelector("#delivery");
  const totalTimeEl = document.querySelector("#totalTime");
  const clearBtn = document.querySelector("#clearCart");
  const checkoutBtn = document.querySelector("#checkoutBtn");
  const nameEl = document.querySelector("#name");
  const phoneEl = document.querySelector("#phone");
  const addrEl = document.querySelector("#addr");

  function calcDeliveryMinutes(km){
    const d = Number(km);
    if(!Number.isFinite(d) || d < 0) return 0;
    return Math.round(d); // +1 мин за каждый км
  }

  function render(){
    const items = MP.cartItems();
    if(items.length === 0){
      list.innerHTML = "";
      empty.style.display = "block";
      sumEl.textContent = MP.rub(0);
      prepEl.textContent = "0 мин";
      deliveryEl.textContent = "0 мин";
      totalTimeEl.textContent = "0 мин";
      return;
    }
    empty.style.display = "none";
    list.innerHTML = "";

    for(const it of items){
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${it.img}" alt="${it.name}" loading="lazy">
        <div>
          <h4>${it.name}</h4>
          <div class="line">${MP.rub(it.price)} · ${it.prep} мин/порция</div>
        </div>
        <div style="display:flex; flex-direction:column; align-items:flex-end; gap:8px;">
          <div class="qty">
            <button aria-label="minus" data-minus="${it.id}">−</button>
            <b>${it.qty}</b>
            <button aria-label="plus" data-plus="${it.id}">+</button>
          </div>
          <button class="btn ghost small" data-remove="${it.id}">Убрать</button>
        </div>
      `;
      list.appendChild(row);
    }

    list.querySelectorAll("[data-plus]").forEach(b=>{
      b.addEventListener("click", ()=> MP.addToCart(b.dataset.plus, 1) || render());
    });
    list.querySelectorAll("[data-minus]").forEach(b=>{
      const id = b.dataset.minus;
      b.addEventListener("click", ()=>{
        const cart = MP.loadCart();
        const q = (cart[id]?.qty || 0) - 1;
        MP.setQty(id, q);
        render();
      });
    });
    list.querySelectorAll("[data-remove]").forEach(b=>{
      b.addEventListener("click", ()=> { MP.setQty(b.dataset.remove, 0); render(); });
    });

    const {sum, prep} = MP.cartTotals(items);
    const del = calcDeliveryMinutes(kmEl?.value || 0);
    sumEl.textContent = MP.rub(sum);
    prepEl.textContent = `${prep} мин`;
    deliveryEl.textContent = `${del} мин`;
    totalTimeEl.textContent = `${prep + del} мин`;
  }

  kmEl?.addEventListener("input", render);

  clearBtn?.addEventListener("click", ()=>{
    MP.saveCart({});
    render();
  });

  checkoutBtn?.addEventListener("click", ()=>{
    const items = MP.cartItems();
    if(items.length === 0){
      alert("Корзина пуста 🙂");
      return;
    }
    // Форма — демо, без бэкенда.
    const name = (nameEl?.value || "").trim();
    const phone = (phoneEl?.value || "").trim();
    const addr = (addrEl?.value || "").trim();
    if(!name || !phone || !addr){
      alert("Заполните имя, телефон и адрес доставки.");
      return;
    }
    const {sum, prep} = MP.cartTotals(items);
    const del = calcDeliveryMinutes(kmEl?.value || 0);
    const totalTime = prep + del;

    const lines = items.map(it=>`• ${it.name} × ${it.qty} = ${MP.rub(it.price*it.qty)}`).join("\n");
    alert(
      `Заказ принят (демо) ✅\n\n${lines}\n\nИтого: ${MP.rub(sum)}\nВремя: ${prep} мин + доставка ${del} мин = ${totalTime} мин\n\nМы свяжемся с вами по телефону: ${phone}`
    );
    MP.saveCart({});
    render();
  });

  render();
});
