// Inventário de estoque da Gráfica Centro Digital (demonstração, só frontend).
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const num = n => Number(n || 0).toLocaleString("pt-BR");
  const pad = n => String(n).padStart(2, "0");
  const dt = t => { const d = new Date(t); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const dOnly = t => dt(t).slice(0, 10);

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { toast("Sem espaço no navegador para salvar. Use fotos menores."); } }
  };
  const K_ITEMS = "cd_inv_items_v4", K_MOVS = "cd_inv_movs_v4", K_SESS = "cd_inv_sess2", K_USERS = "cd_inv_users_v1", K_LOCK = "cd_inv_lock";

  function seedItems() {
    const base = Date.now() - 9 * 864e5;
    return window.INV_SEED.map((r, i) => ({ id: r[0], cat: r[1], nome: r[2], marca: r[3], modelo: r[4], un: r[5], qtd: r[6], min: r[7], local: r[8], desc: r[9], codigo: r[10], obs: "", foto: (window.INV_FOTOS || []).includes(r[0]) ? `assets/fotos/${r[0]}.jpg` : `assets/itens/${r[0]}.svg`, upd: base + i * 36e5, por: "Importação" }));
  }
  function seedMovs(items) {
    const now = Date.now(), m = [];
    const add = (id, tipo, q, h, obs) => { const it = items.find(x => x.id === id); m.push({ t: now - h * 36e5, id, nome: it.nome, tipo, q, saldo: it.qtd, por: "Usuário Teste", obs }); };
    add(1100, "saida", 6, 2, "Pedido #1285, banner 2x1");
    add(1001, "saida", 250, 5, "Pedido #1284, cartões");
    add(1200, "entrada", 2, 26, "NF 4521");
    add(1500, "saida", 1, 30, "Pedido #1283");
    add(1102, "saida", 8, 50, "Adesivação de vitrine");
    add(1600, "entrada", 100, 75, "NF 4498");
    return m.sort((a, b) => b.t - a.t);
  }

  const st = {
    items: store.get(K_ITEMS, null),
    movs: store.get(K_MOVS, null),
    users: store.get(K_USERS, []),
    user: null
  };
  const saveUsers = () => store.set(K_USERS, st.users);

  /* usuários: a senha fica guardada só como hash SHA-256, nunca em texto */
  async function hashSenha(login, senha) {
    const data = new TextEncoder().encode(`cd-inv:${login.trim().toLowerCase()}:${senha}`);
    if (window.crypto && crypto.subtle) {
      const h = await crypto.subtle.digest("SHA-256", data);
      return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, "0")).join("");
    }
    let x = 5381; for (const b of data) x = ((x << 5) + x + b) >>> 0; return "djb2-" + x.toString(16);
  }
  async function ensureUsers() {
    if (st.users.length) return;
    const A = window.INV_ACESSO;
    st.users = [{ id: 1, nome: A.nome, login: A.usuario, hash: await hashSenha(A.usuario, A.senha), perfil: "admin", ativo: true, criado: Date.now(), ultimo: null }];
    saveUsers();
  }
  const isAdmin = () => st.user && st.user.perfil === "admin";
  const senhaFraca = p => p.length < 8 || !/[a-zA-Z]/.test(p) || !/\d/.test(p);
  function sessao() {
    try {
      const sid = JSON.parse(sessionStorage.getItem(K_SESS));
      return (sid && st.users.find(x => x.id === sid.id && x.ativo)) || null;
    } catch (e) { return null; }
  }
  if (!st.items) { st.items = seedItems(); st.movs = seedMovs(st.items); }
  if (!st.movs) st.movs = [];
  const save = () => { store.set(K_ITEMS, st.items); store.set(K_MOVS, st.movs); };

  const cat = id => window.INV_CATS.find(c => c.id === id) || { id, nome: id, cor: "#6b6f78", icon: "box" };
  const item = id => st.items.find(x => x.id === Number(id));
  const low = it => it.min > 0 && it.qtd <= it.min;
  const badge = it => it.qtd <= 0 ? `<span class="pill red">Sem estoque</span>` : low(it) ? `<span class="pill yellow">${num(it.qtd)} disp.</span>` : `<span class="pill blue">${num(it.qtd)} disp.</span>`;

  /* ícones de traço, sem emoji */
  const P = {
    paper: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    roll: '<ellipse cx="7" cy="12" rx="3" ry="7"/><path d="M7 5h11v14H7M18 5c1.7 0 3 3.1 3 7s-1.3 7-3 7"/>',
    drop: '<path d="M12 3c3 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.5 6-11z"/>',
    cut: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M8 15 19 4M16 15 5 4"/>',
    board: '<rect x="3" y="5" width="18" height="12" rx="1"/><path d="M8 21l4-4 4 4"/>',
    flag: '<path d="M6 21V3M6 4c5-2 7 3 13 1v9c-6 2-8-3-13-1"/>',
    box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
    gift: '<rect x="3" y="8" width="18" height="5"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1s6 1 6 1c2-4 6-4 6-1s-6 1-6 1"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    up: '<path d="M12 20V6M6 11l6-6 6 6M5 3h14"/>',
    down: '<path d="M12 4v14M6 13l6 6 6-6M5 21h14"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    ul: '<path d="M12 15V4M7 9l5-5 5 5M5 20h14"/>',
    rot: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
    out: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>'
  };
  const ic = (k, c = "") => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || P.box}</svg>`;

  function thumb(it, big) {
    if (it.foto) return `<img class="${big ? "ph big" : "ph"}" src="${it.foto}" alt="">`;
    const c = cat(it.cat);
    return `<span class="${big ? "ph big" : "ph"} gen" style="--c:${c.cor}">${ic(c.icon)}</span>`;
  }

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("on");
    clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 2600);
  }

  /* movimentação central: todas as telas passam por aqui */
  function mover(id, tipo, q, obs) {
    const it = item(id); q = Math.floor(Math.abs(q));
    if (!it || !q) return false;
    if (tipo === "saida" && q > it.qtd) { toast(`${it.nome}: só há ${num(it.qtd)} em estoque`); return false; }
    it.qtd += tipo === "saida" ? -q : q;
    it.upd = Date.now(); it.por = st.user.nome;
    st.movs.unshift({ t: Date.now(), id: it.id, nome: it.nome, tipo, q, saldo: it.qtd, por: st.user.nome, obs: obs || "" });
    if (st.movs.length > 600) st.movs.length = 600;
    return true;
  }
  const TIPO = { entrada: ["Entrada", "blue"], saida: ["Saída", "red"], cadastro: ["Cadastro", "gray"], ajuste: ["Ajuste", "yellow"], exclusao: ["Exclusão", "gray"] };
  const tipoPill = k => `<span class="pill ${TIPO[k][1]} soft">${TIPO[k][0]}</span>`;
  const sinal = (k, q) => k === "saida" ? `-${num(q)}` : k === "entrada" ? `+${num(q)}` : num(q);

  /* ---------- login ---------- */
  function login() {
    document.body.className = "is-login";
    $("#root").innerHTML = `
    <div class="login">
      <section class="login-art" aria-hidden="true">
        <span class="sh s1"></span><span class="sh s2"></span><span class="sh s3"></span><span class="sh s4"></span>
        <div class="login-copy">
          <img src="assets/logo.png" alt="" width="72" height="72">
          <h2>Inventário de <span>Estoque</span></h2>
          <p>Papel, lona, tinta e acabamento da gráfica sob controle. Entradas, saídas e alertas de reposição em um só lugar.</p>
        </div>
      </section>
      <section class="login-side">
        <form class="login-card" id="lf" autocomplete="on" novalidate>
          <div class="login-brand"><img src="assets/logo.png" alt="" width="44" height="44"><span><strong>Gráfica Centro Digital</strong><small>Inventário de estoque</small></span></div>
          <h1>Bem-vindo</h1>
          <p class="lead">Entre com o usuário e a senha fornecidos pelo administrador.</p>
          <div class="err" id="lerr" role="alert" hidden></div>
          <label class="fld">Usuário<input name="u" type="text" autocomplete="username" autocapitalize="none" required></label>
          <label class="fld">Senha<input name="p" type="password" autocomplete="current-password" required></label>
          <button class="btn primary block" type="submit">Entrar</button>
          <p class="demo-hint">Acesso de demonstração: usuário <b>Teste</b>, senha <b>Teste@123</b></p>
          <a class="back-site" href="index.html">Voltar ao site da gráfica</a>
        </form>
      </section>
    </div>`;
    const f = $("#lf"); f.u.focus();
    const er = $("#lerr");
    const fail = msg => { er.textContent = msg; er.hidden = false; f.p.value = ""; f.p.focus(); };
    f.addEventListener("submit", async e => {
      e.preventDefault();
      const lock = store.get(K_LOCK, { n: 0, ate: 0 });
      if (lock.ate > Date.now()) return fail(`Muitas tentativas. Tente de novo em ${Math.ceil((lock.ate - Date.now()) / 1000)} segundos.`);
      const login = f.u.value.trim(), u = st.users.find(x => x.login.toLowerCase() === login.toLowerCase());
      const ok = u && u.hash === await hashSenha(login, f.p.value);
      if (ok && !u.ativo) return fail("Este usuário está desativado. Fale com o administrador.");
      if (!ok) {
        lock.n++; if (lock.n >= 5) { lock.ate = Date.now() + 60000; lock.n = 0; }
        store.set(K_LOCK, lock);
        return fail("Usuário ou senha inválidos.");
      }
      store.set(K_LOCK, { n: 0, ate: 0 });
      u.ultimo = Date.now(); saveUsers();
      st.user = u;
      sessionStorage.setItem(K_SESS, JSON.stringify({ id: u.id }));
      if (!location.hash) location.hash = "#estoque";
      boot();
    });
  }

  /* ---------- casca ---------- */
  const NAV_ALL = [["estoque", "Estoque"], ["cadastro", "Cadastro", 1], ["lote", "Entrada/Saída"], ["scanner", "Scanner"], ["historico", "Histórico"], ["usuarios", "Usuários", 1]];
  let NAV = NAV_ALL;
  function shell() {
    document.body.className = "";
    NAV = NAV_ALL.filter(n => !n[2] || isAdmin());
    $("#root").innerHTML = `
    <header class="top">
      <div class="top-in">
        <a class="brand" href="#estoque"><img src="assets/logo.png" alt="Gráfica Centro Digital" width="40" height="40"><span class="sep"></span><span class="bt">Inventário<br>de Estoque</span></a>
        <nav class="menu" id="menu">${NAV.map(([k, l]) => `<a href="#${k}" data-k="${k}">${l}</a>`).join("")}<a href="index.html#painel/pedidos">Pedidos</a><a href="index.html#painel/agenda">Agenda</a>${isAdmin() ? `<a href="index.html#painel/precos">Preços</a>` : ""}</nav>
        <div class="me">
          <a class="site" href="index.html">Site da gráfica</a>
          <button class="av" id="meBtn" title="Minha conta: ${esc(st.user.nome)}">${esc(st.user.nome[0].toUpperCase())}</button>
          <button class="out" id="logout" title="Sair">${ic("out")}<span>Sair</span></button>
        </div>
      </div>
      <div class="cmyk" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    </header>
    <main class="page" id="page"></main>`;
    $("#logout").onclick = () => { sessionStorage.removeItem(K_SESS); st.user = null; stopCam(); closeModal(); history.replaceState(null, "", location.pathname); login(); };
    $("#meBtn").onclick = minhaConta;
  }

  /* ---------- modal ---------- */
  function modal(html, cls = "") {
    closeModal();
    const m = document.createElement("div");
    m.className = "mask"; m.id = "mask";
    m.innerHTML = `<div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(m); document.body.style.overflow = "hidden";
    m.addEventListener("mousedown", e => { if (e.target === m) closeModal(); });
    m.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
    return m;
  }
  function closeModal() { const m = $("#mask"); if (m) m.remove(); document.body.style.overflow = ""; }
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  function hero(t, d, eyebrow = "Gráfica Centro Digital") {
    return `<section class="hero"><div><div class="eyebrow">${eyebrow}</div><h1>${t}</h1><p>${d}</p></div><div class="deco" aria-hidden="true"><i></i><i></i><i></i></div></section>`;
  }
  function stats() {
    const un = st.items.reduce((s, i) => s + Math.max(0, i.qtd), 0), al = st.items.filter(i => i.qtd <= 0 || low(i)).length;
    const hoje = new Date().toDateString(), mh = st.movs.filter(m => new Date(m.t).toDateString() === hoje).length;
    return `<div class="stats">
      <div class="st b1"><span>Itens no catálogo</span><b>${num(st.items.length)}</b></div>
      <div class="st b2"><span>Unidades disponíveis</span><b>${num(un)}</b></div>
      <div class="st b3"><span>Estoque baixo ou zerado</span><b class="${al ? "red" : ""}">${num(al)}</b></div>
      <div class="st b4"><span>Movimentações hoje</span><b>${num(mh)}</b></div>
    </div>`;
  }

  /* ---------- 1. estoque por catálogo ---------- */
  const view = { q: "" };
  function vEstoque(page, catId) {
    page.innerHTML = `${hero("Estoque", "Escolha um catálogo para ver os itens e registrar retiradas ou entradas.")}
      ${stats()}
      <div class="search">${ic("search")}<input type="search" id="q" placeholder="Buscar por nome, ID, marca, local ou código de barras" value="${esc(view.q)}"></div>
      <div id="out"></div>`;
    const out = $("#out", page), q = $("#q", page);
    function draw() {
      const s = view.q.trim().toLowerCase();
      if (s) {
        const r = st.items.filter(i => [i.id, i.nome, i.marca, i.modelo, i.local, i.codigo, cat(i.cat).nome].join(" ").toLowerCase().includes(s));
        out.innerHTML = `<div class="crumb"><b>${r.length}</b> resultado${r.length === 1 ? "" : "s"} para "${esc(view.q)}"</div>${grid(r)}`;
        return;
      }
      if (catId) {
        const c = cat(catId), r = st.items.filter(i => i.cat === catId);
        out.innerHTML = `<div class="crumb"><a class="btn line sm" href="#estoque">${ic("back")} Todos os catálogos</a><h2>${esc(c.nome)}</h2><span class="muted">${r.length} itens</span></div>${grid(r)}`;
        return;
      }
      const alerta = st.items.filter(i => i.qtd <= 0 || low(i)).sort((a, b) => a.qtd / (a.min || 1) - b.qtd / (b.min || 1));
      out.innerHTML = `
        ${alerta.length ? `<div class="repor"><div class="repor-h">${ic("alert")}<b>Repor em breve</b><span class="muted">${alerta.length} itens no mínimo ou zerados</span></div>
          <div class="repor-l">${alerta.slice(0, 6).map(i => `<button class="rchip" data-open="${i.id}">${esc(i.nome)} <span class="${i.qtd <= 0 ? "z" : ""}">${num(i.qtd)} / mín. ${num(i.min)}</span></button>`).join("")}</div></div>` : ""}
        <div class="sec-h"><h2>Catálogos</h2><span class="muted">${window.INV_CATS.length} categorias</span></div>
        <div class="cats">${window.INV_CATS.map(c => {
          const its = st.items.filter(i => i.cat === c.id), un = its.reduce((s, i) => s + Math.max(0, i.qtd), 0), al = its.filter(i => i.qtd <= 0 || low(i)).length;
          return `<a class="cat" href="#estoque/${c.id}">
            <span class="cat-art" style="--c:${c.cor}">${its.some(i => i.foto) ? `<span class="cat-imgs">${its.filter(i => i.foto).slice(0, 3).map(i => `<img src="${i.foto}" alt="">`).join("")}</span>` : ic(c.icon)}<em>${its.length} ${its.length === 1 ? "item" : "itens"}</em></span>
            <span class="cat-b"><small>Catálogo</small><strong>${esc(c.nome)}</strong><span class="cat-l">${its.slice(0, 3).map(i => esc(i.nome)).join(" · ")}</span>
            <span class="cat-f"><span>${num(un)} un. disponíveis</span>${al ? `<span class="pill yellow">${al} em alerta</span>` : `<span class="pill green soft">Em dia</span>`}</span></span>
            <span class="btn primary sm block">Ver itens</span></a>`;
        }).join("")}</div>`;
    }
    function grid(list) {
      if (!list.length) return `<div class="empty">Nenhum item encontrado.</div>`;
      return `<div class="items">${list.map(i => `
        <article class="it" data-open="${i.id}">
          <div class="it-ph">${thumb(i, true)}<span class="it-b">${badge(i)}</span></div>
          <div class="it-body"><small style="color:${cat(i.cat).cor}">${esc(cat(i.cat).nome)}</small><h3>${esc(i.nome)}</h3><p>${esc(i.modelo)}</p><span class="muted sm">ID ${i.id} · ${esc(i.un)}</span></div>
          <div class="it-act"><button class="btn red sm" data-quick="saida" data-id="${i.id}" ${i.qtd <= 0 ? "disabled" : ""}>Retirar</button><button class="btn primary sm" data-quick="entrada" data-id="${i.id}">Adicionar</button></div>
        </article>`).join("")}</div>`;
    }
    draw();
    q.addEventListener("input", () => { view.q = q.value; draw(); });
    out.addEventListener("click", e => {
      const qb = e.target.closest("[data-quick]");
      if (qb) { e.stopPropagation(); return openItem(qb.dataset.id, qb.dataset.quick, () => vEstoque(page, catId)); }
      const o = e.target.closest("[data-open]");
      if (o) openItem(o.dataset.open, null, () => vEstoque(page, catId));
    });
  }

  function openItem(id, foco, after) {
    const it = item(id); if (!it) return;
    const c = cat(it.cat), movs = st.movs.filter(m => m.id === it.id).slice(0, 6);
    const m = modal(`
      <div class="m-h"><h2>${esc(it.nome)}</h2><button class="x" data-close aria-label="Fechar">${ic("close")}</button></div>
      <div class="m-b det">
        <div class="det-l">${thumb(it, true)}${it.foto && it.foto.includes("assets/fotos/") && (window.INV_CREDITOS || {})[it.id] ? `<small class="cred">Foto: ${esc(window.INV_CREDITOS[it.id])}</small>` : ""}
          <dl>
            <dt>ID</dt><dd>${it.id}</dd><dt>Marca</dt><dd>${esc(it.marca) || "Não informada"}</dd>
            <dt>Modelo</dt><dd>${esc(it.modelo)}</dd><dt>Local</dt><dd>${esc(it.local) || "Não informado"}</dd>
            <dt>Código</dt><dd>${esc(it.codigo) || "Sem código"}</dd><dt>Atualizado</dt><dd>${dt(it.upd)}<br><span class="muted">${esc(it.por)}</span></dd>
          </dl>
        </div>
        <div class="det-r">
          <small style="color:${c.cor}" class="up">${esc(c.nome)}</small>
          <p class="desc">${esc(it.desc)}</p>
          ${it.obs ? `<p class="obs">${esc(it.obs)}</p>` : ""}
          <div class="mv-box">
            <div class="mv-top"><div><span class="muted sm">Disponível</span><b class="big">${num(it.qtd)}</b><span class="muted">${esc(it.un.toLowerCase())}${it.min ? ` · mínimo ${num(it.min)}` : ""}</span></div>${badge(it)}</div>
            <label class="fld">Quantidade<input id="mq" type="number" min="1" step="1" value="1" inputmode="numeric"></label>
            <label class="fld">Observação (opcional)<input id="mo" type="text" placeholder="Ex.: pedido #1290, NF 4530, entregue para a produção"></label>
            <div class="row2"><button class="btn red" data-mv="saida" ${it.qtd <= 0 ? "disabled" : ""}>Retirar do estoque</button><button class="btn primary" data-mv="entrada">Adicionar ao estoque</button></div>
          </div>
          <h4 class="mini-h">Últimas movimentações</h4>
          <ul class="mlist">${movs.length ? movs.map(x => `<li>${tipoPill(x.tipo)} <b>${sinal(x.tipo, x.q)}</b> <span class="muted">${dt(x.t)} · ${esc(x.por)}${x.obs ? ` · ${esc(x.obs)}` : ""}</span></li>`).join("") : `<li class="muted">Nenhuma movimentação ainda.</li>`}</ul>
        </div>
      </div>`, "wide");
    const q = $("#mq", m);
    if (foco) { q.focus(); q.select(); $(`[data-mv="${foco}"]`, m).classList.add("hint"); }
    m.addEventListener("click", e => {
      const b = e.target.closest("[data-mv]"); if (!b) return;
      const n = parseInt(q.value, 10);
      if (!n || n < 1) { q.focus(); return toast("Informe a quantidade"); }
      if (mover(it.id, b.dataset.mv, n, $("#mo", m).value.trim())) {
        save(); closeModal(); toast(`${b.dataset.mv === "saida" ? "Retirado" : "Adicionado"}: ${num(n)} ${it.un.toLowerCase()} de ${it.nome}`); after && after();
      }
    });
  }

  /* ---------- 2. cadastro ---------- */
  const cad = { q: "" };
  function vCadastro(page) {
    page.innerHTML = `
      <div class="ph-head"><div><div class="eyebrow">Gráfica Centro Digital</div><h1>Cadastro de itens</h1><p class="muted">Crie e edite os itens do catálogo, com foto, local, código de barras e estoque mínimo.</p></div>
        <div class="acts"><button class="btn line" id="csvOut">${ic("dl")} Baixar planilha</button><label class="btn line">${ic("ul")} Importar CSV<input type="file" id="csvIn" accept=".csv,text/csv" hidden></label><button class="btn primary" id="novo">${ic("plus")} Novo item</button></div></div>
      <div class="search">${ic("search")}<input type="search" id="cq" placeholder="Filtrar por ID, nome, categoria ou local" value="${esc(cad.q)}"></div>
      <div class="table" id="tb"></div>`;
    const tb = $("#tb", page);
    function draw() {
      const s = cad.q.trim().toLowerCase();
      const r = st.items.filter(i => !s || [i.id, i.nome, i.modelo, cat(i.cat).nome, i.local, i.codigo].join(" ").toLowerCase().includes(s)).sort((a, b) => a.id - b.id);
      tb.innerHTML = `<div class="tr th"><span></span><span>ID</span><span>Item</span><span>Categoria</span><span>Local</span><span>Estoque</span><span>Atualizado</span><span></span></div>
        ${r.map(i => `<div class="tr" data-id="${i.id}">${thumb(i)}<span class="b">${i.id}</span><span><b>${esc(i.nome)}</b><small>${esc(i.modelo)} · ${esc(i.un)}</small></span><span>${esc(cat(i.cat).nome)}</span><span>${esc(i.local)}</span><span>${badge(i)}</span><span class="muted">${dOnly(i.upd)}</span>
          <span class="ra"><button class="btn line xs" data-ed="${i.id}">Editar</button><button class="btn line xs danger" data-del="${i.id}">Excluir</button></span></div>`).join("") || `<div class="empty">Nenhum item.</div>`}`;
    }
    draw();
    $("#cq", page).addEventListener("input", e => { cad.q = e.target.value; draw(); });
    $("#novo", page).onclick = () => editItem(null, draw);
    tb.addEventListener("click", e => {
      const ed = e.target.closest("[data-ed]"), del = e.target.closest("[data-del]");
      if (ed) editItem(ed.dataset.ed, draw);
      else if (del) {
        const it = item(del.dataset.del);
        const m = modal(`<div class="m-h"><h2>Excluir item</h2><button class="x" data-close aria-label="Fechar">${ic("close")}</button></div>
          <div class="m-b"><p>Excluir <b>${esc(it.nome)}</b> (ID ${it.id}) do catálogo? O histórico de movimentações continua guardado.</p></div>
          <div class="m-f"><button class="btn line" data-close>Cancelar</button><button class="btn red" id="okdel">Excluir</button></div>`);
        $("#okdel", m).onclick = () => {
          st.items = st.items.filter(x => x !== it);
          st.movs.unshift({ t: Date.now(), id: it.id, nome: it.nome, tipo: "exclusao", q: it.qtd, saldo: 0, por: st.user.nome, obs: "" });
          save(); closeModal(); draw(); toast("Item excluído");
        };
      }
    });
    $("#csvOut", page).onclick = exportCsv;
    $("#csvIn", page).onchange = e => { const f = e.target.files[0]; if (f) importCsv(f, draw); e.target.value = ""; };
  }

  function editItem(id, after) {
    const novo = !id, it = novo ? { id: Math.max(999, ...st.items.map(i => i.id)) + 1, cat: "papeis", nome: "", marca: "", modelo: "", un: "Unidade", qtd: 0, min: 0, local: "", desc: "", codigo: "", obs: "", foto: null } : { ...item(id) };
    let foto = it.foto;
    const UN = ["Unidade", "Folha", "Resma", "Metro", "Rolo", "Chapa", "Kit", "Pacote", "Cento", "Par", "Caixa", "Litro"];
    const m = modal(`
      <div class="m-h"><h2>${novo ? "Novo item" : `Editar item ${it.id}`}</h2><button class="x" data-close aria-label="Fechar">${ic("close")}</button></div>
      <form class="m-b form" id="ef">
        <div class="g3">
          <label class="fld">ID de referência<input name="id" type="number" value="${it.id}" required></label>
          <label class="fld">Categoria<select name="cat">${window.INV_CATS.map(c => `<option value="${c.id}" ${c.id === it.cat ? "selected" : ""}>${esc(c.nome)}</option>`).join("")}</select></label>
          <label class="fld">Local de armazenamento<input name="local" value="${esc(it.local)}" placeholder="Ex.: Prateleira P2"></label>
        </div>
        <label class="fld">Nome do item<input name="nome" value="${esc(it.nome)}" required placeholder="Ex.: Couché brilho 150g A3+"></label>
        <div class="g3">
          <label class="fld">Código de barras<span class="inbtn"><input name="codigo" value="${esc(it.codigo)}" placeholder="Leia ou digite (opcional)"><button type="button" class="btn line xs" id="genc" title="Gerar código interno">Gerar</button></span></label>
          <label class="fld">Marca<input name="marca" value="${esc(it.marca)}"></label>
          <label class="fld">Modelo<input name="modelo" value="${esc(it.modelo)}"></label>
        </div>
        <div class="g3">
          <label class="fld">Unidade de medida<select name="un">${UN.map(u => `<option ${u === it.un ? "selected" : ""}>${u}</option>`).join("")}</select></label>
          <label class="fld">Quantidade em estoque<input name="qtd" type="number" min="0" value="${it.qtd}"><small>${novo ? "Gera um registro de cadastro no histórico." : "Alterar aqui gera um ajuste no histórico."}</small></label>
          <label class="fld">Estoque mínimo (alerta)<input name="min" type="number" min="0" value="${it.min}"><small>0 = sem alerta.</small></label>
        </div>
        <label class="fld">Descrição<textarea name="desc" rows="2">${esc(it.desc)}</textarea></label>
        <label class="fld">Observações<textarea name="obs" rows="2">${esc(it.obs)}</textarea></label>
        <div class="foto-h"><i></i>Foto</div>
        <div class="foto">
          <div id="fprev">${thumb({ ...it, foto }, true)}</div>
          <div class="foto-a">
            <label class="btn line sm">Escolher foto<input type="file" id="ffile" accept="image/*" hidden></label>
            <button type="button" class="btn line sm" id="frot" ${foto ? "" : "disabled"}>${ic("rot")} Girar</button>
            <button type="button" class="btn line sm danger" id="frem" ${foto ? "" : "disabled"}>Remover foto</button>
            <small class="muted">JPG, PNG ou WEBP. A foto é reduzida e cortada em quadrado automaticamente.</small>
          </div>
        </div>
      </form>
      <div class="m-f"><button class="btn line" data-close>Fechar</button><button class="btn primary" id="esave">${novo ? "Cadastrar item" : "Salvar alterações"}</button></div>`, "wide");
    const f = $("#ef", m);
    const drawFoto = () => { $("#fprev", m).innerHTML = thumb({ ...it, cat: f.cat.value, foto }, true); $("#frot", m).disabled = $("#frem", m).disabled = !foto; };
    f.cat.onchange = drawFoto;
    $("#genc", m).onclick = () => { f.codigo.value = "2" + String(Date.now()).slice(-11) + Math.floor(Math.random() * 10); };
    $("#ffile", m).onchange = e => { const file = e.target.files[0]; if (file) toSquare(file).then(u => { foto = u; drawFoto(); }).catch(() => toast("Não consegui abrir essa imagem")); };
    $("#frot", m).onclick = () => rotate(foto).then(u => { foto = u; drawFoto(); });
    $("#frem", m).onclick = () => { foto = null; drawFoto(); };
    $("#esave", m).onclick = () => {
      const d = Object.fromEntries(new FormData(f));
      const nid = parseInt(d.id, 10);
      if (!d.nome.trim()) { f.nome.focus(); return toast("Informe o nome do item"); }
      if (!nid) { f.id.focus(); return toast("Informe um ID numérico"); }
      if (st.items.some(x => x.id === nid && x.id !== Number(id))) { f.id.focus(); return toast(`Já existe um item com o ID ${nid}`); }
      if (d.codigo.trim() && st.items.some(x => x.codigo === d.codigo.trim() && x.id !== Number(id))) { f.codigo.focus(); return toast("Esse código de barras já está em outro item"); }
      const qtd = Math.max(0, parseInt(d.qtd, 10) || 0);
      const rec = { ...it, id: nid, cat: d.cat, nome: d.nome.trim(), marca: d.marca.trim(), modelo: d.modelo.trim(), un: d.un, min: Math.max(0, parseInt(d.min, 10) || 0), local: d.local.trim(), desc: d.desc.trim(), obs: d.obs.trim(), codigo: d.codigo.trim(), foto, qtd, upd: Date.now(), por: st.user.nome };
      if (novo) {
        st.items.push(rec);
        st.movs.unshift({ t: Date.now(), id: nid, nome: rec.nome, tipo: "cadastro", q: qtd, saldo: qtd, por: st.user.nome, obs: "" });
      } else {
        const old = item(id);
        if (old.qtd !== qtd) st.movs.unshift({ t: Date.now(), id: nid, nome: rec.nome, tipo: "ajuste", q: qtd - old.qtd, saldo: qtd, por: st.user.nome, obs: `De ${num(old.qtd)} para ${num(qtd)}` });
        st.items[st.items.indexOf(old)] = rec;
      }
      save(); closeModal(); after && after(); toast(novo ? "Item cadastrado" : "Alterações salvas");
    };
  }

  function loadImg(src) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; }); }
  function toSquare(file) {
    return new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); })
      .then(loadImg).then(img => {
        const S = 360, c = document.createElement("canvas"); c.width = c.height = S;
        const s = Math.min(img.width, img.height), g = c.getContext("2d");
        g.fillStyle = "#fff"; g.fillRect(0, 0, S, S);
        g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, S, S);
        return c.toDataURL("image/jpeg", 0.82);
      });
  }
  function rotate(src) {
    return loadImg(src).then(img => {
      const c = document.createElement("canvas"); c.width = img.height; c.height = img.width;
      const g = c.getContext("2d"); g.translate(c.width / 2, c.height / 2); g.rotate(Math.PI / 2); g.drawImage(img, -img.width / 2, -img.height / 2);
      return c.toDataURL("image/jpeg", 0.82);
    });
  }

  const COLS = ["id", "categoria", "nome", "marca", "modelo", "unidade", "quantidade", "minimo", "local", "codigo", "descricao"];
  function exportCsv() {
    const q = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = [COLS.join(";")].concat(st.items.map(i => [i.id, cat(i.cat).nome, i.nome, i.marca, i.modelo, i.un, i.qtd, i.min, i.local, i.codigo, i.desc].map(q).join(";")));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + rows.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.download = `estoque-centro-digital-${dOnly(Date.now()).split("/").reverse().join("-")}.csv`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("Planilha baixada");
  }
  function parseCsv(txt) {
    const sep = (txt.split("\n")[0].match(/;/g) || []).length >= (txt.split("\n")[0].match(/,/g) || []).length ? ";" : ",";
    const out = []; let row = [], cur = "", inQ = false;
    for (let i = 0; i < txt.length; i++) {
      const ch = txt[i];
      if (inQ) { if (ch === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else inQ = false; } else cur += ch; }
      else if (ch === '"') inQ = true;
      else if (ch === sep) { row.push(cur); cur = ""; }
      else if (ch === "\n") { row.push(cur.replace(/\r$/, "")); out.push(row); row = []; cur = ""; }
      else cur += ch;
    }
    if (cur || row.length) { row.push(cur); out.push(row); }
    return out.filter(r => r.some(c => c.trim()));
  }
  function importCsv(file, after) {
    file.text().then(txt => {
      const rows = parseCsv(txt.replace(/^\ufeff/, "")); if (rows.length < 2) return toast("Planilha vazia");
      const h = rows[0].map(x => x.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
      const col = k => h.indexOf(k);
      if (col("nome") < 0) return toast("A planilha precisa de uma coluna 'nome'");
      let novos = 0, atual = 0;
      rows.slice(1).forEach(r => {
        const g = k => col(k) >= 0 ? (r[col(k)] || "").trim() : "";
        if (!g("nome")) return;
        const cn = g("categoria").toLowerCase(), c = window.INV_CATS.find(x => x.nome.toLowerCase() === cn || x.id === cn);
        const id = parseInt(g("id"), 10) || Math.max(999, ...st.items.map(i => i.id)) + 1, ex = item(id);
        const rec = { id, cat: c ? c.id : (ex ? ex.cat : "papeis"), nome: g("nome"), marca: g("marca"), modelo: g("modelo"), un: g("unidade") || "Unidade", qtd: Math.max(0, parseInt(g("quantidade"), 10) || 0), min: Math.max(0, parseInt(g("minimo"), 10) || 0), local: g("local"), codigo: g("codigo"), desc: g("descricao"), obs: ex ? ex.obs : "", foto: ex ? ex.foto : null, upd: Date.now(), por: "Importação" };
        if (ex) { if (ex.qtd !== rec.qtd) st.movs.unshift({ t: Date.now(), id, nome: rec.nome, tipo: "ajuste", q: rec.qtd - ex.qtd, saldo: rec.qtd, por: st.user.nome, obs: "Importação de planilha" }); st.items[st.items.indexOf(ex)] = rec; atual++; }
        else { st.items.push(rec); st.movs.unshift({ t: Date.now(), id, nome: rec.nome, tipo: "cadastro", q: rec.qtd, saldo: rec.qtd, por: st.user.nome, obs: "Importação de planilha" }); novos++; }
      });
      save(); after(); toast(`Importação: ${novos} novos, ${atual} atualizados`);
    });
  }

  /* ---------- 3. entrada e saída em lote ---------- */
  const lote = { tipo: "entrada", cat: "", q: "", soPre: false, qtd: {}, obs: "" };
  function vLote(page) {
    const ent = lote.tipo === "entrada";
    page.innerHTML = `
      <div class="ph-head"><div><div class="eyebrow">Gráfica Centro Digital</div><h1>Entrada / Saída em lote</h1><p class="muted">Ideal para lançar uma nota fiscal inteira ou a baixa de material do dia. Digite as quantidades e confirme tudo de uma vez. Para códigos de barras, use o Scanner.</p></div></div>
      <div class="seg2"><button class="${ent ? "on in" : ""}" data-t="entrada">${ic("up")} Adicionar ao estoque</button><button class="${!ent ? "on outb" : ""}" data-t="saida">${ic("down")} Retirar do estoque</button></div>
      <div class="lote-f">
        <select id="lc"><option value="">Todos os catálogos</option>${window.INV_CATS.map(c => `<option value="${c.id}" ${lote.cat === c.id ? "selected" : ""}>${esc(c.nome)}</option>`).join("")}</select>
        <div class="search">${ic("search")}<input type="search" id="lq" placeholder="Buscar item" value="${esc(lote.q)}"></div>
        <label class="chk"><input type="checkbox" id="lp" ${lote.soPre ? "checked" : ""}> Só os itens preenchidos</label>
      </div>
      <div class="table lote" id="lt"></div>
      <div class="lote-bar"><span id="lsum"></span><input id="lo" placeholder="Observação (ex.: NF 4530, fornecedor Suzano)" value="${esc(lote.obs)}"><button class="btn line" id="lclr">Limpar</button><button class="btn ${ent ? "primary" : "red"}" id="lok">Confirmar ${ent ? "entrada" : "saída"}</button></div>`;
    const lt = $("#lt", page);
    function draw() {
      const s = lote.q.trim().toLowerCase();
      const r = st.items.filter(i => (!lote.cat || i.cat === lote.cat) && (!s || [i.id, i.nome, i.modelo, i.codigo].join(" ").toLowerCase().includes(s)) && (!lote.soPre || lote.qtd[i.id] > 0));
      const groups = window.INV_CATS.map(c => [c, r.filter(i => i.cat === c.id)]).filter(g => g[1].length);
      lt.innerHTML = `<div class="tr th"><span></span><span>Item</span><span>Estoque</span><span>${ent ? "Adicionar" : "Retirar"}</span><span>Fica com</span></div>
        ${groups.map(([c, its]) => `<div class="grp" style="--c:${c.cor}">${esc(c.nome)}</div>${its.map(i => row(i)).join("")}`).join("") || `<div class="empty">Nenhum item.</div>`}`;
      sum();
    }
    function fica(i) { const v = lote.qtd[i.id] || 0; if (!v) return `<span class="muted">sem alteração</span>`; const n = ent ? i.qtd + v : i.qtd - v; return n < 0 ? `<span class="neg">faltam ${num(-n)}</span>` : `<b>${num(n)}</b>`; }
    function row(i) { return `<div class="tr" data-id="${i.id}">${thumb(i)}<span><b>${esc(i.nome)}</b><small>ID ${i.id} · ${esc(i.un)}</small></span><span class="b">${num(i.qtd)}</span><span><input class="qin" type="number" min="0" inputmode="numeric" value="${lote.qtd[i.id] || ""}" placeholder="0"></span><span class="fc">${fica(i)}</span></div>`; }
    function sum() {
      const ids = Object.keys(lote.qtd).filter(k => lote.qtd[k] > 0 && item(k)), un = ids.reduce((s, k) => s + lote.qtd[k], 0);
      $("#lsum", page).innerHTML = `<b>${ids.length}</b> ${ids.length === 1 ? "item" : "itens"} · <b>${num(un)}</b> unidades a ${ent ? "adicionar" : "retirar"}`;
      $("#lok", page).disabled = !ids.length;
    }
    draw();
    $$(".seg2 button", page).forEach(b => b.onclick = () => { lote.tipo = b.dataset.t; vLote(page); });
    $("#lc", page).onchange = e => { lote.cat = e.target.value; draw(); };
    $("#lq", page).oninput = e => { lote.q = e.target.value; draw(); };
    $("#lp", page).onchange = e => { lote.soPre = e.target.checked; draw(); };
    $("#lo", page).oninput = e => { lote.obs = e.target.value; };
    lt.addEventListener("input", e => {
      if (!e.target.matches(".qin")) return;
      const tr = e.target.closest(".tr"), i = item(tr.dataset.id), v = Math.max(0, parseInt(e.target.value, 10) || 0);
      if (v) lote.qtd[i.id] = v; else delete lote.qtd[i.id];
      $(".fc", tr).innerHTML = fica(i); sum();
    });
    lt.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches(".qin")) { const all = $$(".qin", lt), n = all[all.indexOf(e.target) + 1]; if (n) n.focus(); } });
    $("#lclr", page).onclick = () => { lote.qtd = {}; lote.obs = ""; vLote(page); };
    $("#lok", page).onclick = () => {
      const ids = Object.keys(lote.qtd).filter(k => lote.qtd[k] > 0 && item(k));
      if (!ent) { const falta = ids.map(item).filter(i => lote.qtd[i.id] > i.qtd); if (falta.length) return toast(`Estoque insuficiente: ${falta.map(i => i.nome).join(", ")}`); }
      const un = ids.reduce((s, k) => s + lote.qtd[k], 0);
      const m = modal(`<div class="m-h"><h2>Confirmar ${ent ? "entrada" : "saída"}</h2><button class="x" data-close aria-label="Fechar">${ic("close")}</button></div>
        <div class="m-b"><p>${ids.length} ${ids.length === 1 ? "item" : "itens"}, ${num(un)} unidades no total${lote.obs ? `. Observação: <b>${esc(lote.obs)}</b>` : ""}.</p>
        <ul class="conf">${ids.map(k => { const i = item(k); return `<li><span>${esc(i.nome)}</span><b>${ent ? "+" : "-"}${num(lote.qtd[k])}</b></li>`; }).join("")}</ul></div>
        <div class="m-f"><button class="btn line" data-close>Voltar</button><button class="btn ${ent ? "primary" : "red"}" id="cok">Confirmar</button></div>`);
      $("#cok", m).onclick = () => {
        ids.forEach(k => mover(k, lote.tipo, lote.qtd[k], lote.obs || (ent ? "Entrada em lote" : "Saída em lote")));
        save(); closeModal(); toast(`${ent ? "Entrada" : "Saída"} registrada: ${ids.length} itens`);
        lote.qtd = {}; lote.obs = ""; vLote(page);
      };
    };
  }

  /* ---------- 4. scanner ---------- */
  const scan = { tipo: null, lista: [], cam: null, raf: 0, det: null };
  function stopCam() {
    cancelAnimationFrame(scan.raf); clearInterval(scan.raf);
    if (scan.zx) { try { scan.zx.reset(); } catch (e) { } scan.zx = null; }
    if (scan.cam) { scan.cam.getTracks().forEach(t => t.stop()); scan.cam = null; }
    const b = $("#camBox"); if (b) b.hidden = true;
  }
  function vScanner(page) {
    page.innerHTML = `
      <div class="ph-head"><div><div class="eyebrow">Gráfica Centro Digital</div><h1>Scanner</h1><p class="muted">Escolha a operação e leia os códigos de barras com o leitor (bipador) ou com a câmera do celular.</p></div></div>
      <div class="ops"><button class="op in ${scan.tipo === "entrada" ? "on" : ""}" data-t="entrada">${ic("up")}<b>Adicionar</b><span>Entrada no estoque</span></button>
        <button class="op outb ${scan.tipo === "saida" ? "on" : ""}" data-t="saida">${ic("down")}<b>Remover</b><span>Saída do estoque</span></button></div>
      <div class="scan-card ${scan.tipo ? "" : "off"}">
        <div class="scan-top"><span>${scan.tipo ? `Operação: <b class="${scan.tipo === "entrada" ? "tin" : "tout"}">${scan.tipo === "entrada" ? "Adicionar" : "Remover"}</b>` : "Escolha uma operação acima para começar"}</span></div>
        <form class="scan-in" id="sf"><input id="sc" placeholder="Leia com o leitor ou digite o código e Enter" autocomplete="off" ${scan.tipo ? "" : "disabled"}><button type="button" class="btn line icon" id="camBtn" title="Usar a câmera" ${scan.tipo ? "" : "disabled"}>${ic("cam")}</button></form>
        <div class="cam" id="camBox" hidden><video id="vid" playsinline muted></video><span class="aim"></span><button type="button" class="btn line sm" id="camOff">Fechar câmera</button></div>
        <div id="sl"></div>
        <div class="scan-f"><input id="so" placeholder="Observação (opcional)"><button class="btn line" id="scx">Cancelar</button><button class="btn ${scan.tipo === "saida" ? "red" : "primary"}" id="sok">Finalizar</button></div>
      </div>
      <p class="muted sm tip">Dica: o leitor USB funciona como teclado. Com o campo selecionado, cada bipe soma uma unidade. Para testar sem leitor, digite um código como <button class="lnk" data-try="7891000100015">7891000100015</button> ou <button class="lnk" data-try="7891000110014">7891000110014</button>.</p>`;
    const sc = $("#sc", page);
    function draw() {
      const sl = $("#sl", page);
      sl.innerHTML = scan.lista.length ? `<div class="slist">${scan.lista.map((l, k) => {
        const i = item(l.id); const falta = scan.tipo === "saida" && l.q > i.qtd;
        return `<div class="srow ${falta ? "bad" : ""}" data-k="${k}">${thumb(i)}<span><b>${esc(i.nome)}</b><small>${esc(i.codigo)} · estoque ${num(i.qtd)}${falta ? " · estoque insuficiente" : ""}</small></span>
          <span class="stp"><button data-d="-1" aria-label="Menos">-</button><input type="number" min="1" value="${l.q}"><button data-d="1" aria-label="Mais">+</button></span><button class="x" data-rm aria-label="Remover">${ic("close")}</button></div>`;
      }).join("")}</div>` : (scan.tipo ? `<div class="empty sm">Nenhum código lido ainda.</div>` : "");
      const ok = $("#sok", page); ok.disabled = !scan.lista.length || scan.lista.some(l => scan.tipo === "saida" && l.q > item(l.id).qtd);
      ok.textContent = scan.lista.length ? `Finalizar (${scan.lista.reduce((s, l) => s + l.q, 0)} un.)` : "Finalizar";
    }
    function ler(code) {
      code = String(code).trim(); if (!code) return;
      const i = st.items.find(x => x.codigo === code) || item(code);
      if (!i) { beep(false); toast(`Código ${code} não cadastrado. Cadastre o item na tela Cadastro.`); return; }
      const l = scan.lista.find(x => x.id === i.id); if (l) l.q++; else scan.lista.unshift({ id: i.id, q: 1 });
      beep(true); draw(); toast(`${i.nome} +1`);
    }
    scan.ler = ler;
    draw();
    if (scan.tipo) sc.focus();
    $$(".op", page).forEach(b => b.onclick = () => { if (scan.tipo !== b.dataset.t) { scan.tipo = b.dataset.t; stopCam(); vScanner(page); } });
    $("#sf", page).onsubmit = e => { e.preventDefault(); ler(sc.value); sc.value = ""; sc.focus(); };
    $$("[data-try]", page).forEach(b => b.onclick = () => { if (!scan.tipo) return toast("Escolha Adicionar ou Remover primeiro"); ler(b.dataset.try); });
    $("#sl", page).addEventListener("click", e => {
      const r = e.target.closest(".srow"); if (!r) return; const l = scan.lista[r.dataset.k];
      if (e.target.closest("[data-rm]")) scan.lista.splice(r.dataset.k, 1);
      else if (e.target.closest("[data-d]")) l.q = Math.max(1, l.q + Number(e.target.closest("[data-d]").dataset.d));
      else return; draw();
    });
    $("#sl", page).addEventListener("change", e => { const r = e.target.closest(".srow"); if (r) { scan.lista[r.dataset.k].q = Math.max(1, parseInt(e.target.value, 10) || 1); draw(); } });
    $("#scx", page).onclick = () => { scan.lista = []; stopCam(); draw(); };
    $("#sok", page).onclick = () => {
      const obs = $("#so", page).value.trim() || "Leitura por scanner", n = scan.lista.length;
      scan.lista.forEach(l => mover(l.id, scan.tipo, l.q, obs));
      scan.lista = []; save(); stopCam(); draw(); toast(`${scan.tipo === "entrada" ? "Entrada" : "Saída"} registrada: ${n} ${n === 1 ? "item" : "itens"}`); sc.focus();
    };
    $("#camBtn", page).onclick = () => startCam(page);
    $("#camOff", page).onclick = stopCam;
  }

  async function startCam(page) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast("Este navegador não libera a câmera. Use o leitor ou digite o código.");
    const box = $("#camBox", page), vid = $("#vid", page);
    try {
      scan.cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
    } catch (e) { return toast("Câmera bloqueada. Libere o acesso à câmera no navegador."); }
    box.hidden = false; vid.srcObject = scan.cam; await vid.play().catch(() => { });
    let last = "", lastT = 0;
    const hit = code => { const now = Date.now(); if (code === last && now - lastT < 2000) return; last = code; lastT = now; scan.ler && scan.ler(code); };
    if ("BarcodeDetector" in window) {
      try {
        scan.det = scan.det || new BarcodeDetector({ formats: ["ean_13", "ean_8", "code_128", "code_39", "upc_a", "upc_e", "qr_code"] });
        const loop = async () => {
          if (!scan.cam) return;
          try { const r = await scan.det.detect(vid); if (r[0]) hit(r[0].rawValue); } catch (e) { }
          scan.raf = requestAnimationFrame(loop);
        };
        return loop();
      } catch (e) { }
    }
    // navegadores sem BarcodeDetector (iPhone, Firefox): ZXing sob demanda
    try {
      if (!window.ZXing) await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
      const rd = new ZXing.BrowserMultiFormatReader(); scan.zx = rd;
      rd.decodeFromStream(scan.cam, vid, r => { if (r) hit(r.getText()); });
    } catch (e) { toast("Leitura pela câmera indisponível aqui. Use o leitor ou digite o código."); }
  }
  let actx;
  function beep(ok) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = ok ? 1250 : 300; g.gain.value = 0.06;
      o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + (ok ? 0.08 : 0.25));
    } catch (e) { }
  }

  /* ---------- 5. histórico ---------- */
  const hist = { tipo: "", q: "" };
  function vHistorico(page) {
    page.innerHTML = `
      <div class="ph-head"><div><div class="eyebrow">Gráfica Centro Digital</div><h1>Histórico</h1><p class="muted">Todas as entradas, saídas, ajustes e cadastros, com quem fez e quando.</p></div>
        <div class="acts"><button class="btn line" id="reset">Restaurar dados de exemplo</button></div></div>
      <div class="lote-f"><select id="ht"><option value="">Todos os tipos</option>${Object.keys(TIPO).map(k => `<option value="${k}" ${hist.tipo === k ? "selected" : ""}>${TIPO[k][0]}</option>`).join("")}</select>
        <div class="search">${ic("search")}<input type="search" id="hq" placeholder="Buscar item ou observação" value="${esc(hist.q)}"></div></div>
      <div class="table hist" id="hl"></div>`;
    function draw() {
      const s = hist.q.trim().toLowerCase();
      const r = st.movs.filter(m => (!hist.tipo || m.tipo === hist.tipo) && (!s || (m.nome + " " + m.obs + " " + m.id).toLowerCase().includes(s))).slice(0, 300);
      $("#hl", page).innerHTML = `<div class="tr th"><span>Data</span><span>Tipo</span><span>Item</span><span>Qtd.</span><span>Saldo</span><span>Por</span><span>Observação</span></div>
        ${r.map(m => `<div class="tr"><span class="muted">${dt(m.t)}</span><span>${tipoPill(m.tipo)}</span><span><b>${esc(m.nome)}</b><small>ID ${m.id}</small></span><span class="b ${m.tipo === "saida" ? "neg" : ""}">${sinal(m.tipo, m.q)}</span><span>${num(m.saldo)}</span><span>${esc(m.por)}</span><span class="muted">${esc(m.obs)}</span></div>`).join("") || `<div class="empty">Nenhuma movimentação.</div>`}`;
    }
    draw();
    $("#ht", page).onchange = e => { hist.tipo = e.target.value; draw(); };
    $("#hq", page).oninput = e => { hist.q = e.target.value; draw(); };
    $("#reset", page).onclick = () => {
      const m = modal(`<div class="m-h"><h2>Restaurar exemplo</h2><button class="x" data-close aria-label="Fechar">${ic("close")}</button></div>
        <div class="m-b"><p>Volta o estoque, os cadastros e o histórico para os dados de exemplo. O que foi alterado neste navegador se perde.</p></div>
        <div class="m-f"><button class="btn line" data-close>Cancelar</button><button class="btn red" id="rok">Restaurar</button></div>`);
      $("#rok", m).onclick = () => { st.items = seedItems(); st.movs = seedMovs(st.items); save(); closeModal(); draw(); toast("Dados de exemplo restaurados"); };
    };
  }

  /* ---------- 6. usuários ---------- */
  const PERFIL = { admin: ["Administrador", "Acesso total: cadastro de itens, usuários e movimentações."], operador: ["Operador", "Retira, adiciona, usa o scanner e vê o histórico. Não cadastra itens nem usuários."] };
  function vUsuarios(page) {
    page.innerHTML = `
      <div class="ph-head"><div><div class="eyebrow">Gráfica Centro Digital</div><h1>Usuários</h1><p class="muted">Crie o acesso de cada pessoa da equipe e escolha o que ela pode fazer. Cada movimentação fica registrada com o nome de quem fez.</p></div>
        <div class="acts"><button class="btn primary" id="nu">${ic("plus")} Novo usuário</button></div></div>
      <div class="perfis">${Object.keys(PERFIL).map(k => `<div class="perfil"><span class="pill ${k === "admin" ? "" : "gray"}">${PERFIL[k][0]}</span><p class="muted sm">${PERFIL[k][1]}</p></div>`).join("")}</div>
      <div class="table users" id="ul"></div>`;
    function draw() {
      $("#ul", page).innerHTML = `<div class="tr th"><span></span><span>Nome</span><span>Usuário</span><span>Perfil</span><span>Situação</span><span>Último acesso</span><span></span></div>
        ${st.users.map(u => `<div class="tr ${u.ativo ? "" : "off"}"><span class="av sm">${esc(u.nome[0].toUpperCase())}</span><span><b>${esc(u.nome)}</b>${u.id === st.user.id ? `<small>Você</small>` : ""}</span><span>${esc(u.login)}</span>
          <span><span class="pill ${u.perfil === "admin" ? "" : "gray"} soft">${PERFIL[u.perfil][0]}</span></span><span>${u.ativo ? `<span class="pill green soft">Ativo</span>` : `<span class="pill gray soft">Desativado</span>`}</span>
          <span class="muted">${u.ultimo ? dt(u.ultimo) : "Nunca entrou"}</span><span class="ra"><button class="btn line xs" data-eu="${u.id}">Editar</button></span></div>`).join("")}`;
    }
    draw();
    $("#nu", page).onclick = () => editUser(null, draw);
    $("#ul", page).addEventListener("click", e => { const b = e.target.closest("[data-eu]"); if (b) editUser(Number(b.dataset.eu), draw); });
  }

  function editUser(id, after) {
    const novo = !id, u = novo ? { nome: "", login: "", perfil: "operador", ativo: true } : st.users.find(x => x.id === id), eu = !novo && u.id === st.user.id;
    const m = modal(`
      <div class="m-h"><h2>${novo ? "Novo usuário" : `Editar ${esc(u.nome)}`}</h2><button class="x" data-close aria-label="Fechar">${ic("close")}</button></div>
      <form class="m-b form" id="uf" autocomplete="off">
        <div class="err" id="uerr" hidden></div>
        <label class="fld">Nome completo<input name="nome" value="${esc(u.nome)}" placeholder="Ex.: Ana Souza"></label>
        <label class="fld">Usuário para entrar<input name="login" value="${esc(u.login)}" ${novo ? "" : "readonly"} autocapitalize="none" placeholder="Ex.: ana.souza"><small>${novo ? "Sem espaços. Não dá para mudar depois." : "O usuário não pode ser alterado."}</small></label>
        <div class="g2">
          <label class="fld">${novo ? "Senha" : "Nova senha (opcional)"}<input name="s1" type="password" autocomplete="new-password"><small>Mínimo de 8 caracteres, com letras e números.</small></label>
          <label class="fld">Confirmar senha<input name="s2" type="password" autocomplete="new-password"></label>
        </div>
        <label class="fld">Perfil<select name="perfil" ${eu ? "disabled" : ""}>${Object.keys(PERFIL).map(k => `<option value="${k}" ${u.perfil === k ? "selected" : ""}>${PERFIL[k][0]}</option>`).join("")}</select><small id="pdesc">${PERFIL[u.perfil][1]}</small></label>
        ${novo ? "" : `<label class="chk"><input type="checkbox" name="ativo" ${u.ativo ? "checked" : ""} ${eu ? "disabled" : ""}> Usuário ativo (pode entrar no sistema)</label>`}
        ${eu ? `<p class="muted sm">Você não pode mudar o próprio perfil nem se desativar.</p>` : ""}
      </form>
      <div class="m-f">${!novo && !eu ? `<button class="btn line danger" id="udel" style="margin-right:auto">Excluir</button>` : ""}<button class="btn line" data-close>Cancelar</button><button class="btn primary" id="usave">${novo ? "Criar usuário" : "Salvar"}</button></div>`);
    const f = $("#uf", m), er = $("#uerr", m);
    const fail = t => { er.textContent = t; er.hidden = false; };
    f.perfil.onchange = () => { $("#pdesc", m).textContent = PERFIL[f.perfil.value][1]; };
    const admins = except => st.users.filter(x => x.perfil === "admin" && x.ativo && x.id !== except).length;
    $("#usave", m).onclick = async () => {
      const nome = f.nome.value.trim(), login = f.login.value.trim(), s1 = f.s1.value, s2 = f.s2.value;
      if (!nome) return fail("Informe o nome.");
      if (novo) {
        if (!/^[a-zA-Z0-9._-]{3,30}$/.test(login)) return fail("Usuário inválido. Use de 3 a 30 letras, números, ponto, hífen ou sublinhado.");
        if (st.users.some(x => x.login.toLowerCase() === login.toLowerCase())) return fail("Já existe um usuário com esse nome de acesso.");
      }
      if (novo || s1) {
        if (senhaFraca(s1)) return fail("A senha precisa ter pelo menos 8 caracteres, com letras e números.");
        if (s1 !== s2) return fail("As senhas não conferem.");
      }
      const perfil = eu ? u.perfil : f.perfil.value, ativo = novo || eu ? true : f.ativo.checked;
      if (!novo && u.perfil === "admin" && (perfil !== "admin" || !ativo) && !admins(u.id)) return fail("O sistema precisa de pelo menos um administrador ativo.");
      if (novo) {
        st.users.push({ id: Math.max(0, ...st.users.map(x => x.id)) + 1, nome, login, hash: await hashSenha(login, s1), perfil, ativo: true, criado: Date.now(), ultimo: null });
      } else {
        Object.assign(u, { nome, perfil, ativo });
        if (s1) u.hash = await hashSenha(u.login, s1);
        if (eu) $("#meBtn").textContent = nome[0].toUpperCase();
      }
      saveUsers(); closeModal(); after(); toast(novo ? `Usuário ${login} criado` : "Usuário atualizado");
    };
    const del = $("#udel", m);
    if (del) del.onclick = () => {
      if (u.perfil === "admin" && !admins(u.id)) return fail("O sistema precisa de pelo menos um administrador ativo.");
      if (del.dataset.c) { st.users = st.users.filter(x => x !== u); saveUsers(); closeModal(); after(); toast("Usuário excluído"); }
      else { del.dataset.c = 1; del.textContent = "Confirmar exclusão"; del.classList.add("red"); del.classList.remove("line"); }
    };
  }

  function minhaConta() {
    const u = st.user;
    const m = modal(`
      <div class="m-h"><h2>Minha conta</h2><button class="x" data-close aria-label="Fechar">${ic("close")}</button></div>
      <form class="m-b form" id="mf" autocomplete="off">
        <p><b>${esc(u.nome)}</b><br><span class="muted">Usuário ${esc(u.login)} · ${PERFIL[u.perfil][0]}</span></p>
        <div class="err" id="merr" hidden></div>
        <label class="fld">Senha atual<input name="a" type="password" autocomplete="current-password"></label>
        <div class="g2"><label class="fld">Nova senha<input name="s1" type="password" autocomplete="new-password"></label><label class="fld">Confirmar<input name="s2" type="password" autocomplete="new-password"></label></div>
        <small class="muted">Mínimo de 8 caracteres, com letras e números.</small>
      </form>
      <div class="m-f"><button class="btn line" data-close>Fechar</button><button class="btn primary" id="msave">Trocar senha</button></div>`);
    const f = $("#mf", m), er = $("#merr", m), fail = t => { er.textContent = t; er.hidden = false; };
    $("#msave", m).onclick = async () => {
      if (u.hash !== await hashSenha(u.login, f.a.value)) return fail("Senha atual incorreta.");
      if (senhaFraca(f.s1.value)) return fail("A nova senha precisa ter pelo menos 8 caracteres, com letras e números.");
      if (f.s1.value !== f.s2.value) return fail("As senhas não conferem.");
      u.hash = await hashSenha(u.login, f.s1.value); saveUsers(); closeModal(); toast("Senha alterada");
    };
  }

  /* ---------- rotas ---------- */
  function route() {
    const antes = st.user && st.user.perfil;
    st.user = sessao();
    if (!st.user) return login();
    if (!$("#page") || antes !== st.user.perfil) shell();
    closeModal();
    const [k, sub] = (location.hash.slice(1) || "estoque").split("/");
    const key = NAV.some(n => n[0] === k) ? k : "estoque";
    if (key !== "scanner") stopCam();
    $$("#menu a").forEach(a => a.classList.toggle("on", a.dataset.k === key));
    const page = $("#page");
    const fresh = page.cloneNode(false); page.replaceWith(fresh);
    ({ estoque: p => vEstoque(p, sub && window.INV_CATS.some(c => c.id === sub) ? sub : null), cadastro: vCadastro, lote: vLote, scanner: vScanner,
    historico: vHistorico, usuarios: vUsuarios })[key](fresh);
    window.scrollTo(0, 0);
  }
  function boot() { shell(); route(); }
  window.addEventListener("hashchange", route);
  ensureUsers().then(route);
})();
