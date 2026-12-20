(function () {
  "use strict";

  const C = window.CONFIG;
  const $ = (s, el = document) => el.querySelector(s);
  let app = $("#app");
  const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const num = v => v.toLocaleString("pt-BR");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const clone = o => JSON.parse(JSON.stringify(o));

  const I = {
    bag: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    minus: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    plus: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    trash: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    check: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
    arrow: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    doc: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>',
    wa: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>'
  };

  const ART = {
    card: '<svg width="150" height="104" viewBox="0 0 150 104"><rect x="22" y="24" width="112" height="66" rx="4" fill="#fff" stroke="#d9d4c8" transform="rotate(-7 78 57)"/><rect x="14" y="16" width="112" height="66" rx="4" fill="#fff" stroke="#d9d4c8"/><rect x="14" y="16" width="36" height="66" rx="4" fill="#1f5fd1"/><rect x="60" y="32" width="50" height="7" rx="2" fill="#0e1014"/><rect x="60" y="46" width="36" height="4" rx="2" fill="#a9a497"/><rect x="60" y="56" width="44" height="4" rx="2" fill="#a9a497"/><rect x="60" y="66" width="28" height="4" rx="2" fill="#d1287a"/></svg>',
    flyer: '<svg width="120" height="124" viewBox="0 0 120 124"><rect x="36" y="12" width="64" height="98" rx="3" fill="#f2b705" transform="rotate(8 68 61)"/><rect x="24" y="10" width="64" height="98" rx="3" fill="#fff" stroke="#d9d4c8"/><rect x="24" y="10" width="64" height="42" rx="3" fill="#d1287a"/><circle cx="56" cy="31" r="11" fill="#fff" opacity=".9"/><rect x="32" y="60" width="48" height="6" rx="2" fill="#0e1014"/><rect x="32" y="72" width="38" height="4" rx="2" fill="#a9a497"/><rect x="32" y="90" width="48" height="10" rx="3" fill="#1f8f4e"/></svg>',
    menu: '<svg width="140" height="112" viewBox="0 0 140 112"><rect x="18" y="14" width="52" height="86" fill="#0e1014"/><rect x="70" y="14" width="52" height="86" fill="#fff" stroke="#d9d4c8"/><circle cx="44" cy="44" r="15" fill="#e8681a"/><circle cx="44" cy="44" r="8" fill="#f2b705"/><rect x="30" y="70" width="28" height="5" rx="2" fill="#fff"/><rect x="80" y="26" width="32" height="4" rx="2" fill="#0e1014"/><rect x="80" y="35" width="24" height="3" rx="1.5" fill="#a9a497"/><rect x="80" y="46" width="32" height="4" rx="2" fill="#0e1014"/><rect x="80" y="55" width="20" height="3" rx="1.5" fill="#a9a497"/><rect x="86" y="68" width="20" height="20" fill="#fff" stroke="#0e1014" stroke-width="2"/><rect x="90" y="72" width="5" height="5" fill="#0e1014"/><rect x="97" y="72" width="5" height="5" fill="#0e1014"/><rect x="90" y="79" width="5" height="5" fill="#0e1014"/><rect x="98" y="80" width="3" height="3" fill="#0e1014"/></svg>',
    calendar: '<svg width="120" height="120" viewBox="0 0 120 120"><rect x="22" y="18" width="76" height="86" rx="4" fill="#fff" stroke="#d9d4c8"/><rect x="22" y="18" width="76" height="22" rx="4" fill="#3a9a3e"/><rect x="36" y="12" width="4" height="12" rx="2" fill="#6b6f78"/><rect x="80" y="12" width="4" height="12" rx="2" fill="#6b6f78"/><g fill="#a9a497"><rect x="30" y="50" width="10" height="8"/><rect x="45" y="50" width="10" height="8"/><rect x="60" y="50" width="10" height="8"/><rect x="75" y="50" width="10" height="8"/><rect x="30" y="64" width="10" height="8"/><rect x="45" y="64" width="10" height="8"/><rect x="75" y="64" width="10" height="8"/><rect x="30" y="78" width="10" height="8"/><rect x="45" y="78" width="10" height="8"/><rect x="60" y="78" width="10" height="8"/></g><rect x="60" y="64" width="10" height="8" fill="#d1287a"/></svg>',
    magnet: '<svg width="130" height="110" viewBox="0 0 130 110"><rect x="20" y="22" width="90" height="66" rx="6" fill="#fff" stroke="#d9d4c8"/><rect x="28" y="30" width="30" height="50" rx="4" fill="#1f5fd1"/><rect x="66" y="36" width="36" height="6" rx="2" fill="#0e1014"/><rect x="66" y="48" width="28" height="4" rx="2" fill="#a9a497"/><rect x="66" y="58" width="32" height="4" rx="2" fill="#a9a497"/><rect x="66" y="68" width="22" height="6" rx="2" fill="#f2b705"/></svg>',
    sticker: '<svg width="130" height="112" viewBox="0 0 130 112"><circle cx="50" cy="56" r="34" fill="#fff" stroke="#d9d4c8"/><circle cx="50" cy="56" r="27" fill="#1f5fd1"/><circle cx="96" cy="36" r="20" fill="#fff" stroke="#d9d4c8"/><circle cx="96" cy="36" r="14" fill="#f2b705"/><circle cx="98" cy="80" r="17" fill="#fff" stroke="#d9d4c8"/><circle cx="98" cy="80" r="11" fill="#3a9a3e"/></svg>',
    door: '<svg width="130" height="116" viewBox="0 0 130 116"><rect x="18" y="12" width="94" height="92" fill="#c9c5bb"/><g stroke="#a9a497" stroke-width="2"><path d="M18 24h94M18 36h94M18 48h94M18 60h94M18 72h94M18 84h94M18 96h94"/></g><rect x="18" y="58" width="94" height="40" fill="#e8681a"/><rect x="30" y="68" width="50" height="7" rx="2" fill="#fff"/><rect x="30" y="81" width="34" height="4" rx="2" fill="#fff" opacity=".8"/></svg>',
    banner: '<svg width="110" height="134" viewBox="0 0 110 134"><rect x="24" y="8" width="62" height="5" rx="2" fill="#6b6f78"/><rect x="27" y="13" width="56" height="98" fill="#fff" stroke="#d9d4c8"/><rect x="27" y="13" width="56" height="58" fill="#0e1014"/><path d="M40 60l15-26 15 26z" fill="#f2b705"/><rect x="35" y="80" width="40" height="6" rx="2" fill="#0e1014"/><rect x="39" y="92" width="32" height="4" rx="2" fill="#a9a497"/><rect x="35" y="111" width="40" height="8" rx="2" fill="#6b6f78"/></svg>',
    wind: '<svg width="100" height="134" viewBox="0 0 100 134"><rect x="30" y="10" width="3" height="112" fill="#6b6f78"/><path d="M33 12c30 4 40 30 34 60-4 18-14 30-34 36z" fill="#1f5fd1"/><path d="M33 40c16 2 22 14 20 30-2 10-8 18-20 22z" fill="#fff" opacity=".25"/><ellipse cx="31" cy="124" rx="18" ry="4" fill="#6b6f78"/></svg>',
    facade: '<svg width="140" height="116" viewBox="0 0 140 116"><rect x="14" y="40" width="112" height="66" fill="#fff" stroke="#d9d4c8"/><rect x="10" y="18" width="120" height="26" rx="2" fill="#0e1014"/><rect x="24" y="27" width="56" height="8" rx="2" fill="#f2b705"/><circle cx="112" cy="31" r="7" fill="#d1287a"/><rect x="26" y="54" width="40" height="52" fill="#c9c5bb"/><rect x="76" y="54" width="38" height="30" fill="#1f5fd1" opacity=".85"/></svg>',
    box: '<svg width="130" height="116" viewBox="0 0 130 116"><path d="M65 14l44 20v50l-44 20-44-20V34z" fill="#fff" stroke="#d9d4c8"/><path d="M21 34l44 20 44-20M65 54v50" stroke="#d9d4c8" fill="none"/><path d="M21 34l44 20v50l-44-20z" fill="#3a9a3e" opacity=".85"/><rect x="74" y="62" width="26" height="6" rx="2" fill="#0e1014" transform="skewY(-24) translate(0 40)"/></svg>',
    easel: '<svg width="120" height="130" viewBox="0 0 120 130"><path d="M30 120L50 14M90 120L70 14" stroke="#6b6f78" stroke-width="4"/><rect x="34" y="18" width="52" height="78" fill="#fff" stroke="#d9d4c8"/><rect x="34" y="18" width="52" height="36" fill="#d1287a"/><rect x="42" y="62" width="36" height="6" rx="2" fill="#0e1014"/><rect x="42" y="74" width="26" height="4" rx="2" fill="#a9a497"/></svg>'
  };

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
  };

  const state = {
    prods: store.get("cd_prods_v3", clone(window.SEED)),
    pedidos: store.get("cd_pedidos_v3", clone(window.PEDIDOS_SEED)),
    cart: store.get("cd_cart_v3", []),        // {pid, faixa, acab}
    estoque: store.get("cd_estoque_v3", clone(window.ESTOQUE_SEED)),
    movs: store.get("cd_movs_v3", clone(window.MOVS_SEED)),
    agenda: store.get("cd_agenda_v3", clone(window.AGENDA_SEED)),
    cat: "Todos",
    tab: "pedidos",
    changed: null,
    savedAt: null,
    sent: null,
    form: Object.assign({ nome: "", tel: "", end: "", prazo: "", obs: "", arte: "Já tenho a arte", entrega: "Retirar na gráfica" }, store.get("cd_form_v1", {}))
  };
  state.cart.forEach(l => { if (!l.q) l.q = 1; });
  const save = () => { store.set("cd_prods_v3", state.prods); store.set("cd_pedidos_v3", state.pedidos); store.set("cd_cart_v3", state.cart); store.set("cd_estoque_v3", state.estoque); store.set("cd_movs_v3", state.movs); store.set("cd_agenda_v3", state.agenda); };
  const qtdLabel = (p, f) => p.consulta ? "Quantidade a combinar" : num(f[0]) + " un.";
  const valLabel = (p, f) => p.consulta ? "a orçar" : brl(f[1]);
  const cats = () => [...new Set(state.prods.map(p => p.cat))];
  const prod = id => state.prods.find(p => p.id === id);
  const lineTotal = l => { const p = prod(l.pid); return p && p.faixas[l.faixa] ? p.faixas[l.faixa][1] * (l.q || 1) : 0; };
  const cartCount = () => state.cart.reduce((s, l) => s + (l.q || 1), 0);
  const cartTotal = () => state.cart.reduce((s, l) => s + lineTotal(l), 0);
  const cleanCart = () => { state.cart = state.cart.filter(l => { const p = prod(l.pid); return p && p.on && p.faixas[l.faixa]; }); };

  let tt;
  function toast(msg) {
    const t = $("#toast");
    t.innerHTML = I.check + "<span>" + esc(msg) + "</span>";
    t.classList.add("on");
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove("on"), 2200);
  }
  function badge(bump) {
    const n = cartCount(), b = $("#navCount");
    if (b) { b.textContent = n; b.hidden = !n; }
    const bar = $("#cartBar"), v = parse();
    if (bar) {
      bar.hidden = !n || v === "carrinho" || v === "painel";
      bar.innerHTML = `<span class="cb-ic">${I.bag}<i>${n}</i></span><span class="cb-t"><b>${n} ${n === 1 ? "item" : "itens"} no carrinho</b><small>${cartTotal() ? "Referência " + brl(cartTotal()) : "Valores a orçar"}</small></span><span class="cb-go">Finalizar ${I.arrow}</span>`;
      if (bump) { bar.classList.remove("bump"); void bar.offsetWidth; bar.classList.add("bump"); }
    }
  }
  function waOpen(msg) {
    const url = `https://wa.me/${C.whats}?text=${encodeURIComponent(msg)}`;
    const w = window.open(url, "_blank");
    if (!w) location.href = url; // navegador do WhatsApp/Instagram bloqueia nova aba
  }

  function buildMsg(f) {
    const linhas = state.cart.map((l, k) => {
      const p = prod(l.pid), fx = p.faixas[l.faixa], q = l.q || 1;
      const qt = p.consulta ? (q > 1 ? `${q} pedidos, quantidade a combinar` : "quantidade a combinar") : (q > 1 ? `${q} x ${num(fx[0])} un.` : `${num(fx[0])} un.`);
      const val = p.consulta ? "a orçar" : brl(fx[1] * q);
      return `${k + 1}. *${p.nome}*\n   ${qt}, ${l.acab}\n   Referência: ${val}`;
    });
    let m = `Olá! Gostaria de um orçamento.\n\n*Nome:* ${f.nome}`;
    if (f.tel) m += `\n*Telefone:* ${f.tel}`;
    m += `\n\n*Itens*\n${linhas.join("\n")}`;
    if (cartTotal()) m += `\n\n*Total de referência:* ${brl(cartTotal())}${state.cart.some(l => prod(l.pid).consulta) ? " (mais os itens a orçar)" : ""}`;
    m += `\n\n*Arte:* ${f.arte}\n*Entrega:* ${f.entrega === "Entregar no endereço" ? "Entregar em " + (f.end || "endereço a combinar") : "Retirar na gráfica"}`;
    if (f.prazo) m += `\n*Para quando:* ${f.prazo}`;
    if (f.obs) m += `\n*Observação:* ${f.obs}`;
    return m + "\n\nPedido feito pelo catálogo do site.";
  }

  /* ---------- telas ---------- */
  const views = {};

  const waHello = () => `https://wa.me/${C.whats}?text=${encodeURIComponent("Olá! Vim pelo site e gostaria de um orçamento.")}`;
  views.inicio = () => {
    const cs = cats(), dest = state.prods.filter(p => p.on && p.destaque).concat(state.prods.filter(p => p.on && !p.destaque && !p.consulta)).slice(0, 4);
    return `
  <section class="view home"><div class="wrap">
    <div class="home-top">
      <div>
        <p class="eyebrow">Gráfica e comunicação visual</p>
        <h1>Impressos e comunicação visual <em>para o seu negócio.</em></h1>
        <p class="lead">Cartão de visita, panfleto, cardápio, adesivo, banner, fachada e muito mais. Escolha o produto, coloque no carrinho e mande o pedido de orçamento direto no nosso WhatsApp.</p>
        <div class="actions">
          <a class="btn primary" href="#catalogo">Ver produtos ${I.arrow}</a>
          <a class="btn wa" href="${waHello()}" target="_blank" rel="noopener">${I.wa} Falar no WhatsApp</a>
        </div>
      </div>
      <div class="showcase">
        <img src="assets/logo.png" alt="Gráfica Centro Digital" width="300" height="300">
        <p>Tudo em gráfica e comunicação visual.</p>
      </div>
    </div>

    <div class="sec-t"><h2>Categorias</h2><a href="#catalogo">Ver tudo ${I.arrow}</a></div>
    <div class="catgrid">${cs.map(c => { const ps = state.prods.filter(p => p.cat === c); return `
      <a class="catcard" href="#catalogo/${encodeURIComponent(c)}"><span class="cc-art">${ART[ps[0].art] || ""}</span><b>${esc(c)}</b><small>${ps.length} ${ps.length === 1 ? "produto" : "produtos"}</small></a>`; }).join("")}</div>

    <div class="sec-t"><h2>Mais pedidos</h2><a href="#catalogo">Ver catálogo ${I.arrow}</a></div>
    <div class="prods">${dest.map(card).join("")}</div>

    <div class="how">
      <div><span>1</span><h3>Escolha</h3><p>Veja o produto, a quantidade e o acabamento. O preço de referência aparece na hora.</p></div>
      <div><span>2</span><h3>Coloque no carrinho</h3><p>Junte quantos produtos quiser num pedido só.</p></div>
      <div><span>3</span><h3>Envie no WhatsApp</h3><p>O pedido chega pronto para a gente. Confirmamos valor, prazo e arte com você.</p></div>
    </div>
  </div></section>`;
  };

  views.catalogo = () => {
    const list = ["Todos", ...cats()];
    const items = state.prods.filter(p => state.cat === "Todos" || p.cat === state.cat);
    return `
  <section class="view"><div class="wrap">
    <div class="g-head">
      <img src="assets/logo.png" alt="Gráfica Centro Digital" width="150" height="150">
      <div>
        <p class="eyebrow">Catálogo</p>
        <h1>Escolha, coloque no carrinho e peça pelo WhatsApp.</h1>
        <p>Selecione a quantidade e o acabamento, adicione ao carrinho e envie tudo de uma vez.</p>
      </div>
    </div>
    <div class="chips" id="chips">${list.map(c => `<button data-c="${esc(c)}" class="${c === state.cat ? "on" : ""}">${esc(c)}</button>`).join("")}</div>
    <div class="prods">${items.map(card).join("")}</div>
  </div></section>`;
  };

  function card(p) {
    const f0 = p.faixas[0];
    return `<article class="prod ${p.on ? "" : "off"} ${p.id === state.changed ? "changed" : ""}" data-p="${p.id}">
      <div class="prod-art">${ART[p.art] || ""}${!p.on ? '<span class="flag gray">Indisponível</span>' : p.destaque ? `<span class="flag">${esc(p.destaque)}</span>` : ""}</div>
      <div class="prod-b">
        <h3>${esc(p.nome)}</h3>
        <p class="desc">${esc(p.desc)}</p>
        ${p.consulta ? '<input type="hidden" data-faixa value="0">' : `<label class="lbl sm">Quantidade</label>
        <select class="inp" data-faixa>${p.faixas.map((f, k) => `<option value="${k}">${num(f[0])} un.</option>`).join("")}</select>`}
        <label class="lbl sm">${p.consulta ? "O que você precisa" : "Acabamento"}</label>
        <select class="inp" data-acab>${p.acab.map(a => `<option>${esc(a)}</option>`).join("")}</select>
        <div class="price-row"><div>${p.consulta ? '<b class="pval">Sob consulta</b><small class="punit">Orçamento em até 1 dia útil</small>' : `<b class="pval">${brl(f0[1])}</b><small class="punit">${brl(f0[1] / f0[0])} por unidade</small>`}</div>
        <button class="btn primary sm" data-add ${p.on ? "" : "disabled"}>${I.bag} ${p.on ? "Adicionar ao carrinho" : "Indisponível"}</button></div>
      </div>
    </article>`;
  }

  views.carrinho = () => {
    if (state.sent) return `
  <section class="view"><div class="wrap narrow">
    <div class="done">
      <span class="done-ic">${I.check}</span>
      <h1>Pedido enviado para o WhatsApp</h1>
      <p class="lead">Se o WhatsApp não abriu, toque no botão abaixo. A gente responde com valor, prazo e arte confirmados.</p>
      <div class="actions"><button class="btn wa" id="again">${I.wa} Abrir o WhatsApp de novo</button><a class="btn line" href="#catalogo">Fazer outro pedido</a></div>
    </div>
  </div></section>`;
    const has = state.cart.length;
    if (!has) return `
  <section class="view"><div class="wrap narrow">
    <div class="done">
      <span class="done-ic gray">${I.bag}</span>
      <h1>Seu carrinho está vazio</h1>
      <p class="lead">Escolha os produtos no catálogo e toque em "Adicionar ao carrinho".</p>
      <div class="actions"><a class="btn primary" href="#catalogo">Ver produtos ${I.arrow}</a></div>
    </div>
  </div></section>`;
    const f = state.form;
    return `
  <section class="view"><div class="wrap two">
    <div>
      <p class="eyebrow">Carrinho</p>
      <h1 class="h-cart">Confira seu pedido</h1>
      <div class="panel olist">${state.cart.map((l, k) => { const p = prod(l.pid), fx = p.faixas[l.faixa], q = l.q || 1; return `
        <div class="oline" data-k="${k}">
          <div class="oart">${ART[p.art] || ""}</div>
          <div class="nm"><b>${esc(p.nome)}</b><small>${qtdLabel(p, fx)} · ${esc(l.acab)}</small>
            <div class="stp"><button data-q="-1" aria-label="Diminuir">${I.minus}</button><span>${q}</span><button data-q="1" aria-label="Aumentar">${I.plus}</button></div></div>
          <b class="pv">${p.consulta ? "a orçar" : brl(fx[1] * q)}</b>
          <button class="del" data-rm="${k}" aria-label="Remover ${esc(p.nome)}">${I.trash}</button>
        </div>`; }).join("")}
      </div>
      <a class="btn line sm" href="#catalogo" style="margin-top:12px">${I.plus} Adicionar mais produtos</a>

      <h2 class="h-sub">Seus dados</h2>
      <label class="lbl" for="oName">Nome ou empresa *</label><input class="inp" id="oName" value="${esc(f.nome)}" autocomplete="name" placeholder="Como devemos te chamar">
      <label class="lbl" for="oTel">Telefone (opcional)</label><input class="inp" id="oTel" value="${esc(f.tel)}" inputmode="tel" autocomplete="tel" placeholder="(11) 90000-0000">
      <span class="lbl">Arte</span>
      <div class="seg" data-f="arte"><button data-v="Já tenho a arte" class="${f.arte === "Já tenho a arte" ? "on" : ""}">Já tenho a arte</button><button data-v="Preciso de criação" class="${f.arte === "Preciso de criação" ? "on" : ""}">Preciso de criação</button></div>
      <span class="lbl">Entrega</span>
      <div class="seg" data-f="entrega"><button data-v="Retirar na gráfica" class="${f.entrega === "Retirar na gráfica" ? "on" : ""}">Retirar na gráfica</button><button data-v="Entregar no endereço" class="${f.entrega === "Entregar no endereço" ? "on" : ""}">Entregar</button></div>
      <div id="endBox" ${f.entrega === "Entregar no endereço" ? "" : "hidden"}><label class="lbl" for="oEnd">Endereço ou bairro</label><input class="inp" id="oEnd" value="${esc(f.end)}" autocomplete="street-address" placeholder="Rua, número e bairro"></div>
      <label class="lbl" for="oPrazo">Para quando precisa (opcional)</label><input class="inp" id="oPrazo" value="${esc(f.prazo)}" placeholder="Ex.: até sexta-feira">
      <label class="lbl" for="oObs">Observação (opcional)</label><textarea class="inp" id="oObs" rows="2" placeholder="Cores, tamanho, referências">${esc(f.obs)}</textarea>
    </div>
    <aside class="sum">
      <div class="panel sum-in">
        <h3>Resumo</h3>
        <div class="sum-r"><span>Itens</span><b>${cartCount()}</b></div>
        <div class="sum-r tot"><span>Total de referência</span><b>${cartTotal() ? brl(cartTotal()) : "a orçar"}</b></div>
        ${state.cart.some(l => prod(l.pid).consulta) ? `<p class="sum-n">Itens sob consulta são orçados pela gráfica.</p>` : ""}
        <button class="btn wa block" id="send">${I.wa} Finalizar pelo WhatsApp</button>
        <p class="sum-n">O pedido abre pronto no WhatsApp da gráfica. Valor final, prazo e arte são confirmados na conversa.</p>
      </div>
    </aside>
  </div></section>`;
  };
  views.orcamento = views.carrinho;

  views.painel = () => {
    const tab = state.tab;
    return `
  <section class="view"><div class="wrap">
    <div class="adm-h">
      <div>
        <a class="btn line sm" href="estoque.html" style="margin-bottom:14px">Voltar ao sistema interno</a>
        <p class="eyebrow">Área interna da gráfica</p>
        <h2>${H[tab][0]}</h2>
        <p class="lead" style="margin-top:8px">${H[tab][1]}</p>
      </div>
      <span class="saved ${state.savedAt ? "ok" : ""}" id="saved">${state.savedAt ? I.check + " Salvo às " + state.savedAt : ""}</span>
    </div>
    <div class="tabs">${Object.keys(H).map(k => `<a href="#painel/${k}" class="${tab === k ? "on" : ""}">${H[k][2]}${k === "estoque" && low() ? ` <span class="nbadge red">${low()}</span>` : ""}</a>`).join("")}</div>
    ${({ pedidos: kanban, agenda, estoque, precos })[tab]()}
  </div></section>`;
  };

  const H = {
    pedidos: ["Cada trabalho no seu lugar.", "Orçamentos que chegam pelo catálogo entram aqui. Um toque muda a etapa.", "Pedidos"],
    agenda: ["A semana da gráfica num lugar só.", "Produção, retiradas, entregas, instalações e visitas técnicas. Nada de compromisso anotado em papel solto.", "Agenda"],
    precos: ["Papel subiu? Atualize em cinco segundos.", "Clique no valor, digite e pronto. O catálogo muda na hora. Produto em falta, desligue a chave.", "Produtos e preços"]
  };
  const low = () => state.estoque.filter(e => e.qtd <= e.min).length;
  const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const TIPOS = ["Produção", "Retirada", "Entrega", "Instalação", "Visita técnica"];

  function agenda() {
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const days = Array.from({ length: 7 }, (_, d) => { const dt = new Date(hoje); dt.setDate(hoje.getDate() + d); return { d, dt }; });
    return `
    <div class="agenda">${days.map(({ d, dt }) => {
      const ev = state.agenda.filter(e => e.d === d).sort((a, b) => a.h.localeCompare(b.h));
      return `<div class="day ${d === 0 ? "today" : ""}"><h4>${d === 0 ? "Hoje" : d === 1 ? "Amanhã" : DIAS[dt.getDay()]}<span>${dt.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}</span></h4>
        ${ev.map(e => `<div class="ev t${TIPOS.indexOf(e.tipo)}"><small>${esc(e.h)} · ${esc(e.tipo)}</small><b>${esc(e.titulo)}</b>${e.ref ? `<em>Pedido ${esc(e.ref)}</em>` : ""}</div>`).join("") || '<p class="empty">Livre</p>'}
      </div>`;
    }).join("")}</div>
    <form class="panel newev" id="evForm">
      <h4>Novo compromisso</h4>
      <div class="evgrid">
        <label><span class="lbl sm">Dia</span><select class="inp" name="d">${days.map(({ d, dt }) => `<option value="${d}">${d === 0 ? "Hoje" : d === 1 ? "Amanhã" : DIAS[dt.getDay()]} ${dt.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}</option>`).join("")}</select></label>
        <label><span class="lbl sm">Horário</span><input class="inp" name="h" type="time" value="10:00" required></label>
        <label><span class="lbl sm">Tipo</span><select class="inp" name="tipo">${TIPOS.map(t => `<option>${t}</option>`).join("")}</select></label>
        <label class="wide"><span class="lbl sm">Descrição</span><input class="inp" name="titulo" placeholder="Ex.: Instalar adesivo na vitrine da loja X" required></label>
      </div>
      <button class="btn primary sm" style="margin-top:12px">${I.plus} Agendar</button>
    </form>`;
  }

  function estoque() {
    return `
    <a class="btn primary" href="estoque.html" style="margin-bottom:14px">Abrir o sistema de inventário completo</a>
    <div class="panel">
      <div class="erow head"><span>Material</span><span>Em estoque</span><span>Mínimo</span><span>Movimentar</span></div>
      ${state.estoque.map(e => { const pct = Math.min(100, Math.round(e.qtd / (e.min * 2) * 100)), baixo = e.qtd <= e.min; return `
      <div class="erow ${baixo ? "low" : ""} ${e.id === state.changed ? "hit" : ""}" data-e="${e.id}">
        <div><b>${esc(e.nome)}</b>${baixo ? '<span class="alert">Repor</span>' : ""}</div>
        <div><b class="eq">${num(e.qtd)}</b> <small>${esc(e.un)}</small><i class="lvl"><i style="width:${pct}%"></i></i></div>
        <div><small>${num(e.min)} ${esc(e.un)}</small></div>
        <div class="emov"><input class="inp" type="number" min="1" value="${e.un === "folhas" ? 500 : 1}" aria-label="Quantidade"><button class="btn sm line" data-mv="-1">Saída</button><button class="btn sm primary" data-mv="1">Entrada</button></div>
      </div>`; }).join("")}
    </div>
    <h4 style="margin:22px 0 10px">Últimas movimentações</h4>
    <div class="panel movs">${state.movs.slice(0, 8).map(m => `<div class="mov"><small>${esc(m.hora)}</small><span>${esc(m.item)}</span><b class="${m.qtd < 0 ? "neg" : "pos"}">${m.qtd > 0 ? "+" : ""}${num(m.qtd)}</b><small>${esc(m.obs)}</small></div>`).join("")}</div>`;
  }

  function kanban() {
    const S = window.STATUS;
    const total = state.pedidos.filter(p => p.status < 3).reduce((s, p) => s + p.total, 0);
    return `
    <div class="stats wide">
      <div><b>${state.pedidos.filter(p => p.status === 0).length}</b><small>orçamentos novos</small></div>
      <div><b>${state.pedidos.filter(p => p.status === 1).length}</b><small>em produção</small></div>
      <div><b>${state.pedidos.filter(p => p.status === 2).length}</b><small>prontos para retirar</small></div>
      <div><b>${brl(total)}</b><small>em andamento</small></div>
    </div>
    <div class="kanban">${S.map((s, k) => `
      <div class="col"><h4><i class="dot d${k}"></i>${s}<span>${state.pedidos.filter(p => p.status === k).length}</span></h4>
        ${state.pedidos.filter(p => p.status === k).map(p => `
        <div class="job ${p.n === state.changed ? "hit" : ""}">
          <div class="job-h"><b>#${p.n}</b><small>${esc(p.hora)}</small></div>
          <strong>${esc(p.cliente)}</strong>
          <p>${esc(p.itens)}</p>
          <div class="job-f"><span>${brl(p.total)}</span>${k < 3 ? `<button class="btn sm line" data-next="${p.n}">${k === 0 ? "Aprovar" : k === 1 ? "Marcar pronto" : "Entregue"} ${I.arrow}</button>` : `<span class="done">${I.check} Concluído</span>`}</div>
        </div>`).join("") || '<p class="empty">Nada aqui.</p>'}
      </div>`).join("")}
    </div>
    <p class="tiny">Os pedidos acima são exemplos. Envie um orçamento pelo catálogo para ver um novo entrando na primeira coluna.</p>`;
  }

  function precos() {
    return `<div class="panel">
      ${state.prods.map(p => `
      <div class="prow ${p.id === state.changed ? "hit" : ""}" data-id="${p.id}">
        <div class="pthumb">${ART[p.art]}</div>
        <div class="pinfo"><b>${esc(p.nome)}</b><small>${esc(p.cat)}</small></div>
        <div class="tiers">${p.consulta ? '<span class="tiny" style="margin:0">Sob consulta: o cliente pede e a gráfica responde com o valor.</span>' : p.faixas.map((f, k) => `<label class="money"><span>${num(f[0])} un.</span><input inputmode="decimal" data-k="${k}" value="${f[1].toFixed(2).replace(".", ",")}" aria-label="${esc(p.nome)} ${f[0]} unidades"></label>`).join("")}</div>
        <button class="switch ${p.on ? "on" : ""}" data-sw role="switch" aria-checked="${p.on}" aria-label="Produto disponível"></button>
      </div>`).join("")}
    </div>
    <div class="actions" style="margin-top:14px"><a class="btn primary sm" href="#catalogo">Ver o catálogo atualizado ${I.arrow}</a><button class="btn line sm" id="reset">Restaurar exemplo</button></div>`;
  }

  /* ---------- comportamento ---------- */
  const mount = {};

  mount.catalogo = () => {
    const ch = $("#chips"); if (ch) ch.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; state.cat = b.dataset.c; render(); });
    app.addEventListener("change", e => {
      const c = e.target.closest(".prod"); if (!c || !e.target.matches("[data-faixa]")) return;
      const f = prod(c.dataset.p).faixas[e.target.value];
      $(".pval", c).textContent = brl(f[1]);
      $(".punit", c).textContent = brl(f[1] / f[0]) + " por unidade";
    });
    app.addEventListener("click", e => {
      const b = e.target.closest("[data-add]"); if (!b || b.disabled) return;
      const c = b.closest(".prod"), line = { pid: c.dataset.p, faixa: +$("[data-faixa]", c).value, acab: $("[data-acab]", c).value };
      const same = state.cart.find(l => l.pid === line.pid && l.faixa === line.faixa && l.acab === line.acab);
      if (same) same.q = (same.q || 1) + 1; else state.cart.push({ ...line, q: 1 });
      save(); badge(true);
      b.classList.add("added"); b.innerHTML = `${I.check} Adicionado`;
      clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove("added"); b.innerHTML = `${I.bag} Adicionar ao carrinho`; }, 1600);
      toast(prod(line.pid).nome + " no carrinho");
    });
  };
  mount.inicio = mount.catalogo;

  mount.carrinho = () => {
    const again = $("#again");
    if (again) { again.onclick = () => waOpen(state.sent); return; }
    const F = { oName: "nome", oTel: "tel", oEnd: "end", oPrazo: "prazo", oObs: "obs" };
    app.addEventListener("input", e => { const k = F[e.target.id]; if (k) { state.form[k] = e.target.value; store.set("cd_form_v1", state.form); } });
    app.addEventListener("click", e => {
      const rm = e.target.closest("[data-rm]");
      if (rm) { state.cart.splice(+rm.dataset.rm, 1); save(); render(); return; }
      const qb = e.target.closest("[data-q]");
      if (qb) { const l = state.cart[+qb.closest(".oline").dataset.k]; l.q = (l.q || 1) + +qb.dataset.q; if (l.q < 1) state.cart.splice(state.cart.indexOf(l), 1); save(); render(); return; }
      const sb = e.target.closest(".seg button");
      if (sb) {
        state.form[sb.parentElement.dataset.f] = sb.dataset.v; store.set("cd_form_v1", state.form);
        [...sb.parentElement.children].forEach(x => x.classList.toggle("on", x === sb));
        $("#endBox").hidden = state.form.entrega !== "Entregar no endereço";
      }
    });
    const send = $("#send");
    if (send) send.onclick = () => {
      const f = state.form;
      if (!f.nome.trim()) { const n = $("#oName"); n.classList.add("err"); n.focus(); n.scrollIntoView({ block: "center", behavior: "smooth" }); return toast("Informe seu nome para finalizar"); }
      const msg = buildMsg(f);
      const n = Math.max(1287, ...state.pedidos.map(p => p.n)) + 1;
      state.pedidos.unshift({ n, cliente: f.nome.trim(), itens: state.cart.map(l => { const p = prod(l.pid); return p.consulta ? `${p.nome.toLowerCase()} (${l.acab.toLowerCase()})` : `${(l.q || 1) > 1 ? l.q + " x " : ""}${num(p.faixas[l.faixa][0])} ${p.nome.toLowerCase()}`; }).join(", "), total: cartTotal(), status: 0, hora: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) });
      state.changed = n; state.cart = []; state.sent = msg; save(); render(); window.scrollTo(0, 0);
      waOpen(msg);
    };
  };
  mount.orcamento = mount.carrinho;

  mount.painel = () => {
    const stamp = () => {
      state.savedAt = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      const s = $("#saved"); s.className = "saved ok"; s.innerHTML = I.check + " Salvo às " + state.savedAt;
    };
    app.addEventListener("click", e => {
      const nx = e.target.closest("[data-next]");
      if (nx) { const p = state.pedidos.find(x => x.n == nx.dataset.next); p.status++; state.changed = p.n; save(); render(); toast(`Pedido #${p.n}: ${window.STATUS[p.status].toLowerCase()}`); return; }
      const sw = e.target.closest("[data-sw]");
      if (sw) { const p = prod(sw.closest(".prow").dataset.id); p.on = !p.on; state.changed = p.id; save(); cleanCart(); badge(); sw.classList.toggle("on", p.on); stamp(); toast(p.on ? `${p.nome} voltou ao catálogo` : `${p.nome} marcado como indisponível`); return; }
      const mv = e.target.closest("[data-mv]");
      if (mv) {
        const row = mv.closest(".erow"), it = state.estoque.find(x => x.id === row.dataset.e);
        const q = Math.abs(parseInt($("input", row).value, 10)) || 0; if (!q) return toast("Informe a quantidade");
        const delta = q * +mv.dataset.mv;
        if (it.qtd + delta < 0) return toast("Estoque insuficiente");
        it.qtd += delta; state.changed = it.id;
        state.movs.unshift({ hora: "Hoje " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }), item: it.nome, qtd: delta, obs: delta > 0 ? "Entrada manual" : "Saída manual" });
        save(); render(); stamp();
        toast(it.qtd <= it.min ? `${it.nome} abaixo do mínimo. Hora de repor.` : `${it.nome}: ${num(it.qtd)} ${it.un}`);
        return;
      }
      if (e.target.closest("#reset")) { state.estoque = clone(window.ESTOQUE_SEED); state.movs = clone(window.MOVS_SEED); state.agenda = clone(window.AGENDA_SEED); state.prods = clone(window.SEED); state.pedidos = clone(window.PEDIDOS_SEED); state.cart = []; state.changed = null; state.savedAt = null; save(); badge(); render(); toast("Exemplo restaurado"); }
    });
    app.addEventListener("change", e => {
      if (!e.target.matches("[data-k]")) return;
      const row = e.target.closest(".prow"), p = prod(row.dataset.id), k = +e.target.dataset.k;
      const v = parseFloat(e.target.value.replace(/[^\d,\.]/g, "").replace(/\.(?=\d{3})/g, "").replace(",", "."));
      if (isNaN(v) || v < 0) { e.target.value = p.faixas[k][1].toFixed(2).replace(".", ","); return toast("Valor inválido"); }
      p.faixas[k][1] = Math.round(v * 100) / 100;
      e.target.value = p.faixas[k][1].toFixed(2).replace(".", ",");
      state.changed = p.id; save(); stamp(); row.classList.add("hit");
      toast(`${p.nome}, ${num(p.faixas[k][0])} un.: ${brl(p.faixas[k][1])}`);
    });
    app.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("[data-k]")) e.target.blur(); });
    const f = $("#evForm");
    if (f) f.addEventListener("submit", e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      state.agenda.push({ d: +d.d, h: d.h, tipo: d.tipo, titulo: d.titulo.trim(), ref: "" });
      save(); render(); toast("Compromisso agendado");
    });
  };

  /* ---------- roteador ---------- */
  const logado = () => { try { return !!JSON.parse(sessionStorage.getItem("cd_inv_sess2")); } catch (e) { return false; } };
  function parse() {
    const [v, sub] = decodeURIComponent(location.hash.slice(1)).split("/");
    if (v === "painel" && !logado()) { location.replace("estoque.html"); return "inicio"; }
    if (v === "painel") state.tab = H[sub] ? sub : "pedidos";
    if (v === "catalogo" && sub) state.cat = sub;
    if (v !== "carrinho" && v !== "orcamento") state.sent = null;
    return views[v] ? (v === "orcamento" ? "carrinho" : v) : "inicio";
  }
  function render() {
    const v = parse();
    cleanCart();
    const fresh = app.cloneNode(false);
    app.replaceWith(fresh);
    app = fresh;
    app.innerHTML = views[v]();
    document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.dataset.v === v));
    document.body.classList.toggle("adm", v === "painel");
    badge();
    if (mount[v]) mount[v]();
  }
  window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
  render();
})();
