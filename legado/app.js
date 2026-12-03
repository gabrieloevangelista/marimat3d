/* ==========================================================
   CONFIGURAÇÃO
   whatsapp: DDI + DDD + número, só dígitos. Ex.: 5511999999999
   pricesPlaceholder: true enquanto os preços forem provisórios
   ========================================================== */
const CONFIG = {
  whatsapp: "",
  instagram: "marimat3d",
  natal: "12-25",
  skeletonMs: 400,
  pricesPlaceholder: true
};

/* ==========================================================
   PRODUTOS (dados provisórios)
   tiers: [[quantidade mínima, preço unitário em reais], ...]
   Para ligar a uma API, troque o corpo de fetchProducts().
   ========================================================== */
const PRODUCTS = [
  {id:"chaveiro-logo", tag:"Clientes e equipe", name:"Chaveiro com a sua logo", img:"img/marimat-05-chaveiro-monograma-df.jpg", qty:100,
   desc:"Logo, monograma ou nome da empresa em relevo, nas cores da marca. Embalado individualmente com cartão.",
   tiers:[[1,6.90],[100,5.90],[300,4.90]]},
  {id:"chaveiro-livre", tag:"Todos os ramos", name:"Chaveiro em formato livre", img:"img/marimat-02-chaveiros-coracao-labios.jpg", qty:100,
   desc:"Coração, lábios, uma miniatura do seu produto. Se dá para desenhar, dá para imprimir.",
   tiers:[[1,7.90],[100,6.90],[300,5.90]]},
  {id:"suporte-celular", tag:"Escritório e comércio", name:"Suporte de celular com marca", img:"img/marimat-06-suporte-celular-embalado.jpg", qty:100,
   desc:"Apoia o celular na mesa e leva o nome da empresa. Embalado com cartão de contato.",
   tiers:[[1,9.90],[100,8.50],[300,7.50]]},
  {id:"suporte-dobravel", tag:"Assistências e lojas", name:"Peça dobrável com chaveiro", img:"img/marimat-07-chaveiro-abridor-verde.jpg", qty:100,
   desc:"Peça compacta com argola, com o nome da empresa em relevo. Cabe no bolso.",
   tiers:[[1,8.90],[100,7.90],[300,6.90]]},
  {id:"pente-espelho", tag:"Salões e estética", name:"Pente com espelho", img:"img/marimat-04-pente-espelho.jpg", qty:50,
   desc:"Pente e espelho em chaveiro, com nome ou @ da marca. Ótimo para salões, lojas e clínicas.",
   tiers:[[1,12.90],[100,10.90],[300,9.50]]},
  {id:"mini-caneca", tag:"Cafés e restaurantes", name:"Mini canecas chaveiro", img:"img/marimat-10-canecas-chaveiro.jpg", qty:50,
   desc:"Canecas em miniatura com o logo em relevo. Combinam com cafeterias, padarias e restaurantes.",
   tiers:[[1,11.90],[100,9.90],[300,8.50]]},
  {id:"porta-comprimidos", tag:"Farmácias e clínicas", name:"Chaveiro porta-comprimidos", img:"img/marimat-08-porta-comprimidos-chaveiro.jpg", qty:50,
   desc:"Compartimento com tampa em chaveiro, com a marca gravada. Pensado para farmácias e clínicas.",
   tiers:[[1,13.90],[100,11.90],[300,10.50]]},
  {id:"sob-medida", tag:"Projeto exclusivo", name:"Miniatura sob medida", img:"img/marimat-09-catalogo-brindes-corporativos.jpg", qty:50,
   desc:"A miniatura do seu negócio: mala, avião, globo e mais. Mande a ideia e a Marimat modela.",
   tiers:[[1,18.90],[100,15.90],[300,13.90]]}
];

async function fetchProducts(){
  await new Promise(r => setTimeout(r, CONFIG.skeletonMs));
  return PRODUCTS;
}

/* ========================================================== */
const $ = s => document.querySelector(s);
const brl = new Intl.NumberFormat("pt-BR", {style:"currency", currency:"BRL"});
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const clamp = v => Math.max(1, Math.min(99999, parseInt(v, 10) || 1));
const cart = new Map();     // id -> quantidade
let catalog = [];

const unitPrice = (p, q) => p.tiers.filter(t => q >= t[0]).pop()[1];
const lineTotal = (p, q) => unitPrice(p, q) * q;
const byId = id => catalog.find(p => p.id === id);

/* cabeçalho com linha ao rolar */
const topEl = $("#top");
addEventListener("scroll", () => topEl.classList.toggle("stuck", scrollY > 8), {passive:true});

/* contagem para o Natal */
(function(){
  const now = new Date(); now.setHours(0,0,0,0);
  const [m, d] = CONFIG.natal.split("-").map(Number);
  const days = Math.round((new Date(now.getFullYear(), m-1, d) - now) / 86400000);
  const el = $("#countdown");
  if (days > 1) el.textContent = "Faltam " + days + " dias para o Natal";
  else if (days === 1) el.textContent = "Falta 1 dia para o Natal";
  else if (days === 0) el.textContent = "Hoje é Natal";
})();

/* imagens com ghost load */
function watchImages(root){
  root.querySelectorAll(".sk img").forEach(img => {
    const box = img.closest(".sk");
    const done = () => box.classList.add("loaded");
    if (img.complete) done();
    else { img.addEventListener("load", done, {once:true}); img.addEventListener("error", done, {once:true}); }
  });
}
watchImages(document);

/* vitrine */
const grid = $("#grid");
grid.innerHTML = Array.from({length:8}, () => `
  <div class="card ghost" aria-hidden="true">
    <div class="ph sk"></div>
    <div class="body">
      <div class="sk-line w1"></div><div class="sk-line w2"></div>
      <div class="sk-line w3"></div><div class="sk-line w4"></div>
      <div class="sk-line w5"></div>
    </div>
  </div>`).join("");

function cardHTML(p, i){
  const q = p.qty, u = unitPrice(p, q);
  return `
  <article class="card" data-id="${p.id}" style="animation-delay:${i*40}ms">
    <div class="ph sk"><img src="${p.img}" alt="${esc(p.name)}" width="800" height="1000" loading="lazy" decoding="async"></div>
    <div class="body">
      <span class="tag">${esc(p.tag)}</span>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.desc)}</p>
      <div class="price"><b data-unit>${brl.format(u)}</b><span>por peça</span></div>
      <div class="total" data-total>${brl.format(u*q)} para ${q} un.</div>
      <div class="buy">
        <div class="qty">
          <button type="button" data-d="-10" aria-label="Diminuir">&minus;</button>
          <input type="number" inputmode="numeric" min="1" value="${q}" aria-label="Quantidade de ${esc(p.name)}">
          <button type="button" data-d="10" aria-label="Aumentar">+</button>
        </div>
        <button class="add" type="button">Adicionar</button>
      </div>
    </div>
  </article>`;
}

function updateCard(card){
  const p = byId(card.dataset.id), q = clamp(card.querySelector("input").value);
  const u = unitPrice(p, q);
  card.querySelector("[data-unit]").textContent = brl.format(u);
  card.querySelector("[data-total]").textContent = brl.format(u*q) + " para " + q + " un.";
}

fetchProducts().then(list => {
  catalog = list;
  grid.innerHTML = list.map(cardHTML).join("");
  grid.setAttribute("aria-busy", "false");
  watchImages(grid);
  $("#priceNote").textContent = CONFIG.pricesPlaceholder
    ? "Valores ilustrativos. O preço final depende da arte e é confirmado no orçamento."
    : "Valores por peça, conforme a quantidade. O preço final é confirmado no orçamento.";
  render();
});

grid.addEventListener("click", e => {
  const card = e.target.closest(".card[data-id]"); if (!card) return;
  const input = card.querySelector("input"), id = card.dataset.id;
  const step = e.target.closest("[data-d]");
  if (step) {
    input.value = clamp((parseInt(input.value, 10) || 0) + Number(step.dataset.d));
    updateCard(card);
    if (cart.has(id)) { cart.set(id, clamp(input.value)); render(); }
    return;
  }
  if (e.target.closest(".add")) {
    if (cart.has(id)) cart.delete(id);
    else { cart.set(id, clamp(input.value)); toast("Adicionado ao pedido"); }
    render();
  }
});
grid.addEventListener("input", e => {
  const card = e.target.closest(".card[data-id]"); if (!card || e.target.tagName !== "INPUT") return;
  updateCard(card);
});
grid.addEventListener("change", e => {
  const card = e.target.closest(".card[data-id]"); if (!card || e.target.tagName !== "INPUT") return;
  e.target.value = clamp(e.target.value);
  updateCard(card);
  if (cart.has(card.dataset.id)) { cart.set(card.dataset.id, clamp(e.target.value)); render(); }
});

/* pedido */
function cartTotal(){ let t = 0; cart.forEach((q, id) => { t += lineTotal(byId(id), q); }); return t; }

function render(){
  document.querySelectorAll(".card[data-id]").forEach(c => {
    const on = cart.has(c.dataset.id), b = c.querySelector(".add");
    b.textContent = on ? "No pedido" : "Adicionar";
    b.classList.toggle("in", on);
    b.setAttribute("aria-pressed", on);
  });
  const n = cart.size, total = cartTotal();
  $("#cartN").textContent = n;

  const bar = $("#bar");
  bar.hidden = !n;
  $("#barItems").textContent = n + (n === 1 ? " modelo" : " modelos");
  $("#barTotal").textContent = "Estimativa " + brl.format(total);

  const lines = $("#lines");
  if (!n) {
    lines.innerHTML = '<div class="empty">Nenhum modelo no pedido ainda.<br>Escolha os brindes na loja e volte aqui.</div>';
  } else {
    lines.innerHTML = [...cart].map(([id, q]) => {
      const p = byId(id);
      return `<div class="line" data-id="${id}">
        <img src="${p.img}" alt="" width="56" height="56">
        <div><b>${esc(p.name)}</b><small>${brl.format(unitPrice(p,q))} por peça &middot; ${brl.format(lineTotal(p,q))}</small><button class="rm" type="button">Remover</button></div>
        <div class="qty"><button type="button" data-d="-10" aria-label="Diminuir">&minus;</button><input type="number" inputmode="numeric" min="1" value="${q}" aria-label="Quantidade"><button type="button" data-d="10" aria-label="Aumentar">+</button></div>
      </div>`;
    }).join("");
  }
  $("#sum").hidden = !n;
  $("#sumTotal").textContent = brl.format(total);
  $("#send").disabled = !n;
  $("#hint").textContent = CONFIG.whatsapp
    ? "O pedido abre no WhatsApp da Marimat, pronto para enviar."
    : "O pedido é copiado e a conversa da Marimat abre no Instagram. Cole o texto e envie.";
}

function syncCard(id){
  const c = document.querySelector('.card[data-id="' + id + '"]'); if (!c) return;
  if (cart.has(id)) c.querySelector("input").value = cart.get(id);
  updateCard(c);
}
$("#lines").addEventListener("click", e => {
  const line = e.target.closest(".line"); if (!line) return;
  const id = line.dataset.id;
  if (e.target.closest(".rm")) { cart.delete(id); syncCard(id); render(); return; }
  const step = e.target.closest("[data-d]");
  if (step) { cart.set(id, clamp((cart.get(id) || 0) + Number(step.dataset.d))); syncCard(id); render(); }
});
$("#lines").addEventListener("change", e => {
  const line = e.target.closest(".line"); if (!line || e.target.tagName !== "INPUT") return;
  cart.set(line.dataset.id, clamp(e.target.value)); syncCard(line.dataset.id); render();
});

/* gaveta */
let lastFocus = null;
const openCart = () => { lastFocus = document.activeElement; document.body.classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false"); render(); $("#closeCart").focus(); };
const closeCart = () => { document.body.classList.remove("open"); $("#drawer").setAttribute("aria-hidden", "true"); if (lastFocus) lastFocus.focus(); };
["#openCart", "#openCart2", "#openCart3"].forEach(s => $(s).addEventListener("click", openCart));
$("#closeCart").addEventListener("click", closeCart);
$("#shade").addEventListener("click", closeCart);
addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });

/* envio */
function buildMessage(){
  const empresa = $("#fEmpresa").value.trim(), nome = $("#fNome").value.trim(), obs = $("#fObs").value.trim();
  let t = "Olá, Marimat! Quero um orçamento de brindes de fim de ano.\n";
  if (empresa) t += "\nEmpresa: " + empresa;
  if (nome) t += "\nContato: " + nome;
  t += "\n\nItens:\n" + [...cart].map(([id, q]) => {
    const p = byId(id);
    return "- " + p.name + ": " + q + " un." + (CONFIG.pricesPlaceholder ? "" : " (" + brl.format(unitPrice(p, q)) + " por peça)");
  }).join("\n");
  if (!CONFIG.pricesPlaceholder) t += "\n\nEstimativa do site: " + brl.format(cartTotal());
  if (obs) t += "\n\nObservações: " + obs;
  return t;
}
$("#send").addEventListener("click", async () => {
  if (!cart.size) return;
  const msg = buildMessage();
  if (CONFIG.whatsapp) {
    window.open("https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    return;
  }
  try { await navigator.clipboard.writeText(msg); toast("Pedido copiado. Cole na conversa do Instagram."); }
  catch (_) { window.prompt("Copie o pedido e cole na conversa:", msg); }
  window.open("https://ig.me/m/" + CONFIG.instagram, "_blank", "noopener");
});

let tt;
function toast(t){ const el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 2200); }

render();
