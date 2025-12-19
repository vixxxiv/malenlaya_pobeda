
document.addEventListener("DOMContentLoaded", ()=>{
  const grid = document.querySelector("#menuGrid");
  if(!grid) return;

  const search = document.querySelector("#search");
  const sort = document.querySelector("#sort");
  const tabs = Array.from(document.querySelectorAll("[data-tab]"));
  let activeCat = "Все";

  function filtered(){
    let items = MP.MENU.slice();

    const q = (search?.value || "").trim().toLowerCase();
    if(activeCat !== "Все"){
      items = items.filter(i=>i.cat === activeCat);
    }
    if(q){
      items = items.filter(i => (i.name + " " + i.desc + " " + i.cat).toLowerCase().includes(q));
    }

    const s = sort?.value || "popular";
    if(s === "priceAsc") items.sort((a,b)=>a.price-b.price);
    if(s === "priceDesc") items.sort((a,b)=>b.price-a.price);
    if(s === "prepAsc") items.sort((a,b)=>a.prep-b.prep);
    if(s === "prepDesc") items.sort((a,b)=>b.prep-a.prep);

    return items;
  }

  function render(){
    const items = filtered();
    grid.innerHTML = "";
    if(items.length === 0){
      grid.innerHTML = `<div class="notice">Ничего не нашли. Попробуйте другой запрос 🙂</div>`;
      return;
    }
    for(const it of items){
      const el = document.createElement("article");
      el.className = "card";
      el.innerHTML = `
        <img src="${it.img}" alt="${it.name}" loading="lazy">
        <div class="pad">
          <h3>${it.name}</h3>
          <p>${it.desc}</p>
          <div class="meta">
            <div>
              <div class="price">${MP.rub(it.price)}</div>
              <div class="small-muted">Время: ${it.prep} мин</div>
            </div>
            <button class="btn small" data-add="${it.id}">В корзину</button>
          </div>
        </div>`;
      grid.appendChild(el);
    }

    grid.querySelectorAll("[data-add]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        MP.addToCart(btn.dataset.add, 1);
        btn.textContent = "Добавлено ✓";
        setTimeout(()=> btn.textContent = "В корзину", 700);
      });
    });
  }

  function setTab(cat){
    activeCat = cat;
    tabs.forEach(t=>{
      t.classList.toggle("active", t.dataset.tab === cat);
    });
    render();
  }

  tabs.forEach(t=>{
    t.addEventListener("click", ()=> setTab(t.dataset.tab));
  });
  search?.addEventListener("input", render);
  sort?.addEventListener("change", render);

  setTab("Все");
});
