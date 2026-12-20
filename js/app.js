(function () {
  "use strict";

  const C = window.CONFIG;
  const $ = (s, el = document) => el.querySelector(s);
  let app = $("#app");
  const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ícones */
  const I = {
    plus: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    trash: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    check: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
    arrow: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    wa: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>'
  };

  /* ilustrações dos produtos da gráfica, cores da marca */
  const ART = {
    card: '<svg width="150" height="104" viewBox="0 0 150 104"><rect x="22" y="24" width="112" height="66" rx="4" fill="#fff" stroke="#d9d4c8" transform="rotate(-7 78 57)"/><rect x="14" y="16" width="112" height="66" rx="4" fill="#fff" stroke="#d9d4c8"/><rect x="14" y="16" width="36" height="66" rx="4" fill="#1f5fd1"/><rect x="60" y="32" width="50" height="7" rx="2" fill="#0e1014"/><rect x="60" y="46" width="36" height="4" rx="2" fill="#a9a497"/><rect x="60" y="56" width="44" height="4" rx="2" fill="#a9a497"/><rect x="60" y="66" width="28" height="4" rx="2" fill="#d1287a"/></svg>',
    flyer: '<svg width="120" height="124" viewBox="0 0 120 124"><rect x="36" y="12" width="64" height="98" rx="3" fill="#f2b705" transform="rotate(8 68 61)"/><rect x="24" y="10" width="64" height="98" rx="3" fill="#fff" stroke="#d9d4c8"/><rect x="24" y="10" width="64" height="42" rx="3" fill="#d1287a"/><circle cx="56" cy="31" r="11" fill="#fff" opacity=".9"/><rect x="32" y="60" width="48" height="6" rx="2" fill="#0e1014"/><rect x="32" y="72" width="38" height="4" rx="2" fill="#a9a497"/><rect x="32" y="90" width="48" height="10" rx="3" fill="#1f8f4e"/></svg>',
    banner: '<svg width="110" height="134" viewBox="0 0 110 134"><rect x="24" y="8" width="62" height="5" rx="2" fill="#6b6f78"/><rect x="27" y="13" width="56" height="98" fill="#fff" stroke="#d9d4c8"/><rect x="27" y="13" width="56" height="58" fill="#0e1014"/><path d="M40 60l15-26 15 26z" fill="#f2b705"/><rect x="35" y="80" width="40" height="6" rx="2" fill="#0e1014"/><rect x="39" y="92" width="32" height="4" rx="2" fill="#a9a497"/><rect x="35" y="111" width="40" height="8" rx="2" fill="#6b6f78"/></svg>',
    menu: '<svg width="140" height="112" viewBox="0 0 140 112"><rect x="18" y="14" width="52" height="86" fill="#a3261c"/><rect x="70" y="14" width="52" height="86" fill="#fbf7f0" stroke="#d9d4c8"/><circle cx="44" cy="46" r="16" fill="#e8681a"/><circle cx="44" cy="46" r="9" fill="#f2b705"/><rect x="30" y="72" width="28" height="5" rx="2" fill="#fbf7f0"/><rect x="80" y="28" width="32" height="4" rx="2" fill="#0e1014"/><rect x="80" y="37" width="24" height="3" rx="1.5" fill="#a9a497"/><rect x="80" y="50" width="32" height="4" rx="2" fill="#0e1014"/><rect x="80" y="59" width="20" height="3" rx="1.5" fill="#a9a497"/><rect x="80" y="72" width="32" height="4" rx="2" fill="#0e1014"/><rect x="80" y="81" width="26" height="3" rx="1.5" fill="#a9a497"/></svg>',
    sticker: '<svg width="130" height="112" viewBox="0 0 130 112"><circle cx="50" cy="56" r="34" fill="#fff" stroke="#d9d4c8"/><circle cx="50" cy="56" r="27" fill="#1f5fd1"/><circle cx="96" cy="36" r="20" fill="#fff" stroke="#d9d4c8"/><circle cx="96" cy="36" r="14" fill="#f2b705"/><circle cx="98" cy="80" r="17" fill="#fff" stroke="#d9d4c8"/><circle cx="98" cy="80" r="11" fill="#3a9a3e"/></svg>',
    wind: '<svg width="100" height="134" viewBox="0 0 100 134"><rect x="30" y="10" width="3" height="112" fill="#6b6f78"/><path d="M33 12c30 4 40 30 34 60-4 18-14 30-34 36z" fill="#1f5fd1"/><path d="M33 40c16 2 22 14 20 30-2 10-8 18-20 22z" fill="#fff" opacity=".25"/><ellipse cx="31" cy="124" rx="18" ry="4" fill="#6b6f78"/></svg>'
  };

  /* armazenamento local */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
  };
  const clone = o => JSON.parse(JSON.stringify(o));

  const state = {
    items: store.get("cd_items_v2", clone(window.SEED)),
    cart: {},
    cat: "Todos",
    mode: "Entrega",
    changed: null,
    savedAt: null,
    admCat: "Todos"
  };
  const save = () => store.set("cd_items_v2", state.items);
  const cats = () => [...new Set(state.items.map(i => i.cat))];
  const byId = id => state.items.find(i => i.id == id);

  /* toast */
  let tt;
  function toast(msg) {
    const t = $("#toast");
    t.innerHTML = I.check + "<span>" + esc(msg) + "</span>";
    t.classList.add("on");
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove("on"), 2000);
  }

  /* carrinho */
  const count = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
  const subtotal = cart => Object.entries(cart).reduce((s, [id, q]) => { const i = byId(id); return s + (i ? i.preco * q : 0); }, 0);
  const fee = () => (state.mode === "Entrega" && count() ? C.taxaEntrega : 0);

  function cleanCart() {
    Object.keys(state.cart).forEach(id => { const i = byId(id); if (!i || !i.on || state.cart[id] <= 0) delete state.cart[id]; });
  }

  function buildMsg(sample) {
    let cart = state.cart;
    if (sample && !count()) cart = { 1: 1, 8: 1, 9: 2 };
    const f = $("#fName"), a = $("#fAddr"), o = $("#fObs"), p = $("#fPay");
    const nome = (f && f.value.trim()) || (sample ? "Ana Souza" : "");
    const end = (a && a.value.trim()) || (sample ? "Rua das Flores, 120, Centro" : "");
    const obs = (o && o.value.trim()) || (sample ? "Sem cebola na calabresa" : "");
    const pag = p ? p.value : "Pix";
    const linhas = Object.entries(cart).map(([id, q]) => { const i = byId(id); return i ? `${q}x ${i.nome}: ${brl(i.preco * q)}` : ""; }).filter(Boolean);
    const sub = subtotal(cart);
    const tx = state.mode === "Entrega" ? C.taxaEntrega : 0;
    const num = 1000 + (Date.now() % 900);
    let m = `*Novo pedido #${num}*\n${C.loja}\n\n*Cliente:* ${nome}\n*${state.mode}*`;
    if (state.mode === "Entrega") m += `\n*Endereço:* ${end}`;
    m += `\n\n*Itens*\n${linhas.join("\n")}\n\nSubtotal: ${brl(sub)}`;
    if (tx) m += `\nEntrega: ${brl(tx)}`;
    m += `\n*Total: ${brl(sub + tx)}*\n\n*Pagamento:* ${pag}`;
    if (obs) m += `\n*Observação:* ${obs}`;
    return m;
  }

  /* ---------- telas ---------- */
  const views = {};

  views.inicio = () => `
  <section class="view"><div class="wrap">
    <div class="home-top">
      <div>
        <p class="eyebrow">Um novo serviço para os clientes da gráfica</p>
        <h1>Quem imprime o cardápio com vocês agora também pode <em>vender pelo celular.</em></h1>
        <p class="lead">O cliente final abre o cardápio, escolhe e envia o pedido já organizado no WhatsApp da loja. Quando o preço muda, o próprio dono atualiza em segundos, sem reimprimir nada.</p>
        <div class="actions">
          <a class="btn primary" href="#cardapio">Abrir a demonstração ${I.arrow}</a>
          <a class="btn line" href="#painel">Ver o painel do dono</a>
        </div>
      </div>
      <div class="showcase">
        <img src="assets/logo.png" alt="Gráfica Centro Digital" width="300" height="300">
        <p>Impressão e versão digital no mesmo lugar.</p>
      </div>
    </div>
    <div class="steps-home">
      <a href="#cardapio"><span>Passo 1</span><h3>Cardápio digital</h3><p>Categorias, fotos, preços e botão de pedir.</p></a>
      <a href="#pedido"><span>Passo 2</span><h3>Pedido organizado</h3><p>Chega no WhatsApp com itens, total e endereço.</p></a>
      <a href="#painel"><span>Passo 3</span><h3>Painel do dono</h3><p>Troca preço e pausa item em segundos.</p></a>
      <a href="#grafica"><span>Passo 4</span><h3>Catálogo da gráfica</h3><p>Seus produtos com pedido de orçamento.</p></a>
    </div>
    <p class="note">A pizzaria Forno da Vila é um exemplo fictício. Nome, logo, cores, produtos e número de WhatsApp são trocados para cada cliente. Pode testar à vontade: os botões abrem a mensagem pronta no WhatsApp e nada é enviado sem você confirmar.</p>
  </div></section>`;

  views.cardapio = () => {
    const list = ["Todos", ...cats()];
    const groups = state.cat === "Todos" ? cats() : [state.cat];
    return `
  <section class="view"><div class="wrap">
    <div class="store">
      <div class="store-head">
        <div class="store-logo">FORNO<br>DA VILA</div>
        <div>
          <h2>${esc(C.loja)}</h2>
          <div class="store-meta"><span class="open"><b>Aberto agora</b></span><span>Entrega em 35 a 50 min</span><span>Pedido mínimo R$ 30</span></div>
        </div>
      </div>
      <div class="cats" id="cats">${list.map(c => `<button data-c="${esc(c)}" class="${c === state.cat ? "on" : ""}">${esc(c)}</button>`).join("")}</div>
      <div class="menu">
        ${groups.map(g => `<h3>${esc(g)}</h3><div class="dishes">${state.items.filter(i => i.cat === g).map(dish).join("")}</div>`).join("")}
      </div>
    </div>
  </div></section>
  <div class="cartbar" id="cartbar"><button id="openCart"><span><span class="count" id="cCount">0</span>Ver pedido</span><span id="cTotal">R$ 0,00</span></button></div>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer" aria-label="Seu pedido">
    <div class="drawer-h"><h3>Seu pedido</h3><button class="close" id="closeCart" aria-label="Fechar">${I.close}</button></div>
    <div class="drawer-b">
      <div id="lines"></div>
      <label class="lbl" for="fName">Seu nome</label><input class="inp" id="fName" placeholder="Como devemos chamar você">
      <span class="lbl">Como prefere receber</span>
      <div class="seg" id="seg"><button data-m="Entrega" class="${state.mode === "Entrega" ? "on" : ""}">Entrega</button><button data-m="Retirada" class="${state.mode === "Retirada" ? "on" : ""}">Retirar na loja</button></div>
      <div id="addrBox" ${state.mode === "Retirada" ? 'hidden' : ""}><label class="lbl" for="fAddr">Endereço</label><input class="inp" id="fAddr" placeholder="Rua, número e bairro"></div>
      <label class="lbl" for="fPay">Pagamento</label>
      <select class="inp" id="fPay"><option>Pix</option><option>Cartão na entrega</option><option>Dinheiro</option></select>
      <label class="lbl" for="fObs">Observação</label><textarea class="inp" id="fObs" rows="2" placeholder="Ex.: sem cebola, troco para 100"></textarea>
    </div>
    <div class="drawer-f">
      <div class="sum"><span>Subtotal</span><span id="tSub"></span></div>
      <div class="sum"><span>Entrega</span><span id="tFee"></span></div>
      <div class="sum total"><span>Total</span><span id="tAll"></span></div>
      <button class="btn wa block" id="sendWa">${I.wa} Enviar pedido pelo WhatsApp</button>
      <button class="btn line sm block" style="margin-top:8px" id="preview">Ver como a loja recebe</button>
    </div>
  </aside>`;
  };

  function dish(i) {
    const tag = !i.on ? '<span class="tag">Esgotado hoje</span>' : i.tag ? `<span class="tag">${esc(i.tag)}</span>` : "";
    return `<article class="dish ${i.on ? "" : "off"} ${i.id === state.changed ? "changed" : ""}">
      <div>
        ${tag}
        <h4>${esc(i.nome)}</h4>
        <p>${esc(i.desc)}</p>
        <div class="row"><span class="price">${brl(i.preco)}</span><button class="add" data-add="${i.id}">${I.plus} Adicionar</button></div>
      </div>
      <div class="dish-ph">${i.img ? `<img src="${i.img}" alt="${esc(i.nome)}" loading="lazy" onerror="this.remove()">` : ""}</div>
    </article>`;
  }

  views.pedido = () => `
  <section class="view"><div class="wrap two">
    <div>
      <p class="eyebrow">Como o pedido chega</p>
      <h2>A loja recebe o pedido pronto para produzir.</h2>
      <p class="lead">Sem áudio confuso, sem item esquecido, sem perguntar o endereço de novo. O cliente monta o pedido no cardápio e a mensagem sai sempre no mesmo formato.</p>
      <ol class="flow">
        <li>O cliente escolhe os itens no cardápio.</li>
        <li>Informa nome, entrega ou retirada e forma de pagamento.</li>
        <li>Toca em enviar e a mensagem ao lado chega no WhatsApp da loja.</li>
      </ol>
      <a class="btn primary" href="#cardapio">Montar um pedido de teste ${I.arrow}</a>
    </div>
    <div class="phone"><div class="phone-in">
      <div class="phone-top"><span class="av">FV</span><div><b>${esc(C.loja)}</b><small>conta comercial</small></div></div>
      <div class="chat"><div class="msg">${esc(buildMsg(true))}<span class="tm">${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</span></div></div>
    </div></div>
  </div></section>`;

  views.painel = () => `
  <section class="view"><div class="wrap">
    <div class="adm-h">
      <div>
        <p class="eyebrow">Painel do dono</p>
        <h2>Mudou o preço? Atualiza em cinco segundos.</h2>
        <p class="lead" style="margin-top:8px">Clique no valor, digite e pronto. Acabou um sabor, desligue a chave. O cardápio muda na hora.</p>
      </div>
      <span class="saved ${state.savedAt ? "ok" : ""}" id="saved">${state.savedAt ? I.check + " Salvo às " + state.savedAt + ". Cardápio atualizado." : "Nenhuma alteração ainda"}</span>
    </div>
    <div class="adm">
      <aside class="panel side">
        <h4>${esc(C.loja)}</h4>
        <div class="sub">Área do administrador</div>
        <div class="stats">
          <div><b id="sOn"></b><small>itens no ar</small></div>
          <div><b id="sOff"></b><small>pausados</small></div>
          <div><b>23</b><small>pedidos hoje</small></div>
          <div><b>R$ 1.284</b><small>vendas hoje</small></div>
        </div>
        <label class="lbl" for="admCat" style="margin-top:0">Categoria</label>
        <select class="inp" id="admCat"></select>
        <button class="btn primary sm block" style="margin-top:14px" id="newItem">${I.plus} Novo item</button>
        <a class="btn line sm block" href="#cardapio">Ver o cardápio</a>
        <button class="btn line sm block" id="reset">Restaurar exemplo</button>
        <p class="tiny">Pedidos e vendas do dia são números de exemplo.</p>
      </aside>
      <div class="panel" id="tbl"></div>
    </div>
  </div></section>`;

  views.grafica = () => `
  <section class="view"><div class="wrap">
    <div class="g-head">
      <img src="assets/logo.png" alt="Gráfica Centro Digital" width="150" height="150">
      <div>
        <p class="eyebrow">Catálogo e orçamento</p>
        <h1>Gráfica Centro Digital</h1>
        <p>Escolha o produto, informe quantidade e acabamento e receba o orçamento pelo WhatsApp. Pedido completo desde a primeira mensagem.</p>
      </div>
    </div>
    <div class="prods">
      ${window.PRODUTOS.map((p, k) => `
      <article class="prod">
        <div class="prod-art" style="--c:${p.cor}">${ART[p.art]}</div>
        <div class="prod-b">
          <h3>${esc(p.nome)}</h3>
          <ul>${p.itens.map(x => `<li>${I.check}${esc(x)}</li>`).join("")}</ul>
          <p class="from">A partir de <b>R$ ${p.de}</b>, ${esc(p.un)}</p>
          <button class="btn wa block" data-q="${k}">${I.wa} Pedir orçamento</button>
        </div>
      </article>`).join("")}
    </div>
  </div></section>
  <div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="qTitle">
    <div class="modal-box">
      <div class="drawer-h"><h3 id="qTitle">Orçamento</h3><button class="close" id="qClose" aria-label="Fechar">${I.close}</button></div>
      <div class="modal-b">
        <label class="lbl" for="qQty">Quantidade</label><select class="inp" id="qQty"></select>
        <label class="lbl" for="qOpt">Modelo</label><select class="inp" id="qOpt"></select>
        <span class="lbl">Já tem a arte pronta?</span>
        <div class="seg" id="qArt"><button class="on" data-a="Sim, envio o arquivo">Sim, tenho</button><button data-a="Não, preciso de criação">Preciso de criação</button></div>
        <label class="lbl" for="qName">Nome ou empresa</label><input class="inp" id="qName" placeholder="Ex.: Pizzaria Forno da Vila">
        <label class="lbl" for="qPrazo">Para quando precisa</label><input class="inp" id="qPrazo" placeholder="Ex.: até sexta-feira">
        <label class="lbl" for="qObs">Detalhes</label><textarea class="inp" id="qObs" rows="2" placeholder="Tamanho, cores, observações"></textarea>
        <button class="btn wa block" style="margin-top:18px" id="qSend">${I.wa} Enviar pedido de orçamento</button>
      </div>
    </div>
  </div>`;

  /* ---------- comportamento por tela ---------- */
  const mount = {};

  mount.cardapio = () => {
    const refresh = () => {
      cleanCart();
      const n = count(), sub = subtotal(state.cart), f = fee();
      $("#cCount").textContent = n;
      $("#cTotal").textContent = brl(sub + f);
      $("#cartbar").classList.toggle("show", n > 0);
      $("#lines").innerHTML = n ? Object.entries(state.cart).map(([id, q]) => {
        const i = byId(id);
        return `<div class="cline"><div class="nm">${esc(i.nome)}<small>${brl(i.preco)} cada</small></div>
          <div class="qty"><button data-dec="${id}" aria-label="Diminuir">-</button><b>${q}</b><button data-inc="${id}" aria-label="Aumentar">+</button></div></div>`;
      }).join("") : '<p class="empty">Seu pedido está vazio.</p>';
      $("#tSub").textContent = brl(sub);
      $("#tFee").textContent = f ? brl(f) : "Grátis";
      $("#tAll").textContent = brl(sub + f);
    };
    const open = () => { $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); };
    const close = () => { $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); };

    $("#cats").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; state.cat = b.dataset.c; render(); });
    app.addEventListener("click", e => {
      const a = e.target.closest("[data-add]");
      if (a) { state.cart[a.dataset.add] = (state.cart[a.dataset.add] || 0) + 1; refresh(); toast(byId(a.dataset.add).nome + " adicionada ao pedido"); }
    });
    $("#lines").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.inc) state.cart[b.dataset.inc]++;
      if (b.dataset.dec) state.cart[b.dataset.dec]--;
      refresh(); if (!count()) close();
    });
    $("#seg").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      state.mode = b.dataset.m;
      [...$("#seg").children].forEach(x => x.classList.toggle("on", x === b));
      $("#addrBox").hidden = state.mode !== "Entrega";
      refresh();
    });
    $("#openCart").onclick = open;
    $("#closeCart").onclick = close;
    $("#scrim").onclick = close;
    $("#sendWa").onclick = () => {
      if (!count()) return toast("Adicione um item primeiro");
      if (!$("#fName").value.trim()) { $("#fName").focus(); return toast("Informe seu nome"); }
      if (state.mode === "Entrega" && !$("#fAddr").value.trim()) { $("#fAddr").focus(); return toast("Informe o endereço"); }
      window.open(`https://wa.me/${C.whatsLoja}?text=${encodeURIComponent(buildMsg(false))}`, "_blank", "noopener");
    };
    $("#preview").onclick = () => { close(); location.hash = "pedido"; };
    refresh();
  };

  mount.painel = () => {
    const sel = $("#admCat");
    const table = () => {
      sel.innerHTML = ["Todos", ...cats()].map(c => `<option ${c === state.admCat ? "selected" : ""}>${esc(c)}</option>`).join("");
      const list = state.items.filter(i => state.admCat === "Todos" || i.cat === state.admCat);
      $("#tbl").innerHTML = `<div class="tbl-h"><span></span><span>Item</span><span>Preço</span><span>No ar</span><span></span></div>` +
        list.map(i => `<div class="tr ${i.id === state.changed ? "hit" : ""}" data-id="${i.id}">
          ${i.img ? `<img class="thumb" src="${i.img}" alt="" onerror="this.style.visibility='hidden'">` : '<span class="thumb"></span>'}
          <div class="nm"><b contenteditable="true" spellcheck="false" data-name title="Clique para editar">${esc(i.nome)}</b><small>${esc(i.cat)}</small></div>
          <label class="money"><span>R$</span><input inputmode="decimal" data-price value="${i.preco.toFixed(2).replace(".", ",")}" aria-label="Preço de ${esc(i.nome)}"></label>
          <button class="switch ${i.on ? "on" : ""}" data-sw role="switch" aria-checked="${i.on}" aria-label="Item no ar"></button>
          <button class="del" data-del aria-label="Remover ${esc(i.nome)}">${I.trash}</button>
        </div>`).join("");
      $("#sOn").textContent = state.items.filter(i => i.on).length;
      $("#sOff").textContent = state.items.filter(i => !i.on).length;
    };
    const done = (i, msg) => {
      state.changed = i ? i.id : null;
      state.savedAt = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      save(); cleanCart();
      const s = $("#saved"); s.className = "saved ok"; s.innerHTML = I.check + " Salvo às " + state.savedAt + ". Cardápio atualizado.";
      toast(msg);
    };

    sel.onchange = () => { state.admCat = sel.value; table(); };
    const tbl = $("#tbl");
    tbl.addEventListener("change", e => {
      if (!e.target.hasAttribute("data-price")) return;
      const i = byId(e.target.closest(".tr").dataset.id);
      const v = parseFloat(e.target.value.replace(/[^\d,\.]/g, "").replace(/\.(?=\d{3})/g, "").replace(",", "."));
      if (isNaN(v) || v < 0) { e.target.value = i.preco.toFixed(2).replace(".", ","); return toast("Valor inválido"); }
      i.preco = Math.round(v * 100) / 100;
      e.target.value = i.preco.toFixed(2).replace(".", ",");
      done(i, `${i.nome} agora custa ${brl(i.preco)}`);
      e.target.closest(".tr").classList.add("hit");
    });
    tbl.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); e.target.blur(); } });
    tbl.addEventListener("focusout", e => {
      if (!e.target.hasAttribute("data-name")) return;
      const i = byId(e.target.closest(".tr").dataset.id);
      const n = e.target.textContent.trim();
      if (n && n !== i.nome) { i.nome = n; done(i, "Nome atualizado"); } else e.target.textContent = i.nome;
    });
    tbl.addEventListener("click", e => {
      const r = e.target.closest(".tr"); if (!r) return;
      const i = byId(r.dataset.id);
      if (e.target.closest("[data-sw]")) { i.on = !i.on; done(i, i.on ? `${i.nome} voltou ao cardápio` : `${i.nome} pausado no cardápio`); table(); }
      if (e.target.closest("[data-del]") && confirm(`Remover "${i.nome}" do cardápio?`)) {
        state.items = state.items.filter(x => x !== i); done(null, "Item removido"); table();
      }
    });
    $("#newItem").onclick = () => {
      const cat = state.admCat === "Todos" ? "Pizzas salgadas" : state.admCat;
      const i = { id: Date.now(), cat, nome: "Novo sabor", desc: "Descreva os ingredientes deste item.", preco: 49.9, img: "", on: true, tag: "Novidade" };
      state.items.unshift(i); done(i, "Item criado. Clique no nome para editar."); table();
      const b = $(`.tr[data-id="${i.id}"] [data-name]`); if (b) { b.focus(); document.getSelection().selectAllChildren(b); }
    };
    $("#reset").onclick = () => { state.items = clone(window.SEED); state.cart = {}; state.changed = null; state.savedAt = null; save(); render(); toast("Exemplo restaurado"); };
    table();
  };

  mount.grafica = () => {
    let prod = null, art = "Sim, envio o arquivo";
    const modal = $("#modal");
    const close = () => modal.classList.remove("on");
    $(".prods").addEventListener("click", e => {
      const b = e.target.closest("[data-q]"); if (!b) return;
      prod = window.PRODUTOS[b.dataset.q];
      $("#qTitle").textContent = "Orçamento de " + prod.nome.toLowerCase();
      $("#qQty").innerHTML = prod.qtd.map(x => `<option>${x}</option>`).join("");
      $("#qOpt").innerHTML = prod.opt.map(x => `<option>${esc(x)}</option>`).join("");
      modal.classList.add("on");
    });
    $("#qClose").onclick = close;
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    $("#qArt").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      art = b.dataset.a; [...$("#qArt").children].forEach(x => x.classList.toggle("on", x === b));
    });
    $("#qSend").onclick = () => {
      const n = $("#qName").value.trim();
      if (!n) { $("#qName").focus(); return toast("Informe seu nome ou empresa"); }
      let m = `*Pedido de orçamento*\n\n*Produto:* ${prod.nome}\n*Quantidade:* ${$("#qQty").value}\n*Modelo:* ${$("#qOpt").value}\n*Arte:* ${art}\n*Cliente:* ${n}`;
      if ($("#qPrazo").value.trim()) m += `\n*Prazo:* ${$("#qPrazo").value.trim()}`;
      if ($("#qObs").value.trim()) m += `\n*Detalhes:* ${$("#qObs").value.trim()}`;
      window.open(`https://wa.me/${C.whatsGrafica}?text=${encodeURIComponent(m)}`, "_blank", "noopener");
    };
  };

  /* ---------- roteador ---------- */
  function current() { const v = location.hash.slice(1); return views[v] ? v : "inicio"; }
  function render() {
    const v = current();
    const fresh = app.cloneNode(false);           // remove ouvintes antigos
    app.replaceWith(fresh);
    app = fresh;
    app.innerHTML = views[v]();
    document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.dataset.v === v));
    if (mount[v]) mount[v]();
  }

  window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
  render();
})();
