/* ================= Prisma — app ================= */
(() => {
"use strict";

/* ---------- Ícones ---------- */
const ICONS = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  hash:'<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',
  chevup:'<path d="m18 15-6-6-6 6"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  pen:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  file:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  send:'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
  sparkles:'<path d="M12 3l1.8 4.6L18 9.5l-4.2 1.9L12 16l-1.8-4.6L6 9.5l4.2-1.9z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/>',
  flame:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  ok:'<path d="m5 12 5 5 9-10"/>',
  up:'<path d="M12 19V5M5 12l7-7 7 7"/>',
  down:'<path d="M12 5v14M19 12l-7 7-7-7"/>',
  msg:'<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  trend:'<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
  right:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  left:'<path d="M19 12H5M11 18l-6-6 6-6"/>',
  pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  school:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  reply:'<path d="M9 17 4 12l5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  lightbulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9M12 8S10.5 3 8 4s0 4 4 4zm0 0s1.5-5 4-4 0 4-4 4z"/>',
  play:'<path d="m8 5 12 7-12 7z"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  heart:'<path d="M20.8 8.9c0 5.1-8.8 10-8.8 10S3.2 14 3.2 8.9A4.4 4.4 0 0 1 12 6.8a4.4 4.4 0 0 1 8.8 2.1Z"/>',
  volume:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  mute:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6m0-6-5 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  moon:'<path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.5 8.5 0 1 0 12 12z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  accessibility:'<circle cx="12" cy="4" r="1.5"/><path d="M4 8h16M12 8v5m0 0-3.5 7M12 13l3.5 7M8 10l4 3 4-3"/>'
};
const ic = (n) => `<i data-i="${n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||""}</svg></i>`;
function enhanceAccessibleNames(root=document) {
  root.querySelectorAll("button").forEach(button => {
    const action = button.dataset.act;
    const needsPostTitle = action === "vote-post" || action === "save" || action === "share";
    const title = needsPostTitle ? button.closest(".post,.detail")?.querySelector("h1,h3")?.textContent?.trim() : "";
    let label = "";
    if (action === "vote-post") label = `${button.classList.contains("on") ? "Remover voto na" : "Votar na"} publicação${title ? `: ${title}` : ""}`;
    else if (action === "save") label = `${button.classList.contains("saved") ? "Remover dos salvos" : "Salvar"} publicação${title ? `: ${title}` : ""}`;
    else if (action === "share") label = `Compartilhar publicação${title ? `: ${title}` : ""}`;
    else if (action === "vote-ans") label = button.dataset.v === "-1" ? "Indicar que a resposta não ajudou" : "Marcar resposta como útil";
    else if (action === "video-sound") label = button.getAttribute("aria-label") || "Ativar ou silenciar som do vídeo";
    else if (action === "video-toggle") label = button.getAttribute("aria-label") || "Reproduzir ou pausar vídeo";
    else if (action === "reel-like") label = "Curtir microaula";
    else if (action === "reel-save") label = button.getAttribute("aria-label") || "Salvar microaula";
    else if (action === "reel-share") label = "Compartilhar microaula";
    else if (action === "close-modal") label = "Fechar janela";
    else if (action === "delete-post") label = "Excluir publicação";
    else if (action === "delete-ans") label = "Excluir resposta";
    else if (action === "reply-toggle") label = "Responder a esta resposta";
    else if (button.id === "mPublish") label = "Publicar no Prisma";
    else if (button.id === "avatarBtn") label = "Abrir menu do perfil";
    else if (button.id === "aiFab") label = "Abrir Prisma IA";
    else if (!button.textContent.trim()) label = button.title || "Ação do Prisma";
    if (label && !button.hasAttribute("aria-label")) button.setAttribute("aria-label", label);
    if ((action === "vote-post" || action === "vote-ans") && !button.hasAttribute("aria-pressed")) button.setAttribute("aria-pressed", String(button.classList.contains("on")));
  });
  root.querySelectorAll("img:not([alt])").forEach(img => {
    const context = img.closest(".post,.detail,.profile-video")?.querySelector("h1,h2,h3,b")?.textContent?.trim();
    img.alt = context ? `Imagem relacionada a: ${context}` : "Imagem do Prisma";
  });
}
function hydrateIcons(root=document) {
  root.querySelectorAll("i[data-i]:empty").forEach(el => { el.outerHTML = ic(el.dataset.i); });
  enhanceAccessibleNames(root);
}

/* ---------- Constantes ---------- */
const AREAS = window.PRISMA_AREAS;
const AREA = Object.fromEntries(AREAS.map(a => [a.id, a]));
const GRADS = [
  "linear-gradient(135deg,#3b82f6,#1d4ed8)",
  "linear-gradient(135deg,#2563eb,#7c3aed)",
  "linear-gradient(135deg,#16a34a,#0f766e)",
  "linear-gradient(135deg,#0f766e,#155e75)",
  "linear-gradient(135deg,#6d5dfc,#a855f7)",
  "linear-gradient(135deg,#ef4444,#c2410c)",
  "linear-gradient(135deg,#f97316,#dc2626)",
  "linear-gradient(135deg,#eab308,#ea580c)",
  "linear-gradient(135deg,#ec4899,#8b5cf6)",
  "linear-gradient(135deg,#111827,#475569)"
];
const COVERS = [
  "radial-gradient(ellipse at 78% 38%,rgba(90,119,221,.48),transparent 34%),radial-gradient(ellipse at 63% 55%,rgba(155,106,202,.28),transparent 29%),linear-gradient(110deg,#111a2c,#1c2941 55%,#182137)",
  "linear-gradient(135deg,#131a2e,#3557d6)",
  "linear-gradient(135deg,#dbe5f5,#c7d2e8,#d6d2e9)",
  "linear-gradient(135deg,#123a42,#1e6c68,#7a9f8c)",
  "linear-gradient(135deg,#25304a,#655a85,#a493aa)",
  "radial-gradient(circle at 20% 30%,#c7d2e1,transparent 50%),radial-gradient(circle at 80% 60%,#e8dce7,transparent 50%),#d8e0ec",
  "radial-gradient(ellipse at 76% 42%,rgba(104,142,219,.54),transparent 34%),linear-gradient(120deg,#10182a,#263858 60%,#171f34)",
  "radial-gradient(ellipse at 20% 80%,rgba(63,146,145,.38),transparent 38%),linear-gradient(125deg,#172d39,#435e70 58%,#202c42)",
  "radial-gradient(ellipse at 76% 30%,rgba(155,118,194,.46),transparent 34%),linear-gradient(120deg,#201c35,#474364 58%,#18253a)"
];
const COVER_UNLOCKS = { 6: 30, 7: 60, 8: 100 };
const TYPES = { duvida:{label:"Dúvida", desc:"Pergunte o que não entendeu"}, tecnica:{label:"Técnica", desc:"Ensine um método ou truque"}, descoberta:{label:"Descoberta", desc:"Compartilhe algo que aprendeu"} };
const ANSWER_STYLES = { formal:{label:"Formal", icon:"📘"}, cotidiano:{label:"Cotidiano", icon:"🗣️"}, visual:{label:"Visual", icon:"🖼️"}, atalho:{label:"Atalho", icon:"⚡"} };
const FILTERS = [
  { id:"tudo", label:"Tudo", icon:"sparkles" },
  { id:"sem-resposta", label:"Sem resposta", icon:"help" },
  { id:"votadas", label:"Mais votadas", icon:"flame" },
  { id:"vistas", label:"Mais vistas", icon:"eye" },
  { id:"resolvidas", label:"Resolvidas", icon:"check" },
  { id:"minhas", label:"Minhas publicações", icon:"pen" },
  { id:"salvas", label:"Salvos", icon:"bookmark" },
  { id:"seguidas", label:"Seguindo", icon:"hash" }
];
const H = 3600e3;
const KEY = "prisma-state-v1";
const AUTH_KEY = "prisma-demo-auth-v1";
const A11Y_KEY = "prisma-a11y-v1";
const A11Y_DEFAULTS = Object.freeze({ fontSize:100, highContrast:false, reading:false, colorBlind:false, reduceMotion:false });
let lexendFontRequested = false;
function ensureLexendFont() {
  if (lexendFontRequested) return;
  lexendFontRequested = true;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&display=swap";
  link.media = "print";
  link.onload = () => { link.media = "all"; };
  link.onerror = () => { lexendFontRequested = false; link.remove(); };
  document.head.appendChild(link);
}
const REELS = JSON.parse(JSON.stringify(window.PRISMA_REELS || []));
const reelCaptionCache = new WeakMap();
REELS.forEach(r => (r.comments || []).forEach(c => { c.created = Date.now() - c.created * H; }));

/* ---------- Estado ---------- */
function seed() {
  const now = Date.now();
  const clone = JSON.parse(JSON.stringify(window.PRISMA_POSTS));
  clone.forEach(p => {
    p.created = now - p.created * H;
    p.answers.forEach(a => { a.created = now - a.created * H; a.replies.forEach(r => r.created = now - r.created * H); });
  });
  const users = JSON.parse(JSON.stringify(window.PRISMA_USERS));
  Object.values(users).forEach(u => { u.cover = 0; u.favs = []; });
  users.ana.favs = ["matematica","programacao","quimica"];
  users.heloisa.favs = ["quimica","fisica"]; users.mira.favs = ["biologia","quimica"]; users.theo.favs=["programacao","ingles"];
  users.caio.favs=["matematica","historia"]; users.nina.favs=["redacao","portugues"]; users.lara.favs=["etnomatematica","artes"];
  users.heloisa.cover=1; users.mira.cover=3; users.theo.cover=4; users.nina.cover=2; users.lara.cover=5;
  return {
    posts: clone, users, me: "ana", saved: ["p7","p18"], votes: {}, hideHero: false, viewed: {}, theme: "light",
    followedAreas: ["matematica", "fisica", "programacao"],
    notebookFolders: [{ id:"all", name:"Todos" }, { id:"revisao-enem", name:"Revisão ENEM" }, { id:"prova-fisica", name:"Prova de Física" }, { id:"nova", name:"Nova pasta" }],
    postFolders: {}, reelFolders: {}, communityReels: [], achievements: {},
    reelActivity: { liked: [], saved: [], comments: {}, views: {}, seen: {}, quiz: {}, discussions: {} }
  };
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch(e) { S = null; }
if (!S || !S.posts) S = seed();
S.reelActivity ||= { liked: [], saved: [], comments: {}, views: {}, seen: {}, quiz: {}, discussions: {} };
S.reelActivity.liked ||= []; S.reelActivity.saved ||= []; S.reelActivity.comments ||= {}; S.reelActivity.views ||= {}; S.reelActivity.seen ||= {}; S.reelActivity.quiz ||= {}; S.reelActivity.discussions ||= {};
S.theme ||= "light"; S.followedAreas ||= ["matematica", "fisica", "programacao"];
S.notebookFolders ||= [{ id:"all", name:"Todos" }, { id:"revisao-enem", name:"Revisão ENEM" }, { id:"prova-fisica", name:"Prova de Física" }, { id:"nova", name:"Nova pasta" }];
S.postFolders ||= {}; S.reelFolders ||= {}; S.communityReels ||= []; S.achievements ||= {};
S.posts.forEach(p => p.answers.forEach(a => { a.style ||= "formal"; }));
Object.keys(S.users).forEach(k => { if (S.users[k].cover == null) S.users[k].cover = 0; S.users[k].favs ||= []; });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch(e) { return false; } };
function normalizeAccessibility(raw = {}) {
  raw = raw && typeof raw === "object" ? raw : {};
  const size = [100,115,130].includes(Number(raw.fontSize)) ? Number(raw.fontSize) : A11Y_DEFAULTS.fontSize;
  return { fontSize:size, highContrast:!!raw.highContrast, reading:!!raw.reading, colorBlind:!!raw.colorBlind, reduceMotion:!!raw.reduceMotion };
}
let A11Y;
try { A11Y = normalizeAccessibility(JSON.parse(localStorage.getItem(A11Y_KEY) || "{}")); } catch(e) { A11Y = { ...A11Y_DEFAULTS }; }
let a11yUtterance = null, a11yReturnFocus = null, modalReturnFocus = null, aiReturnFocus = null, aiFocusTimer = null;
function applyAccessibility() {
  const root = document.documentElement;
  if (A11Y.reading) ensureLexendFont();
  root.dataset.a11yFont = String(A11Y.fontSize);
  root.classList.toggle("a11y-high-contrast", A11Y.highContrast);
  root.classList.toggle("a11y-reading", A11Y.reading);
  root.classList.toggle("a11y-colorblind", A11Y.colorBlind);
  root.classList.toggle("a11y-reduced-motion", A11Y.reduceMotion);
  $$('input[name="a11yFontSize"]').forEach(input => { input.checked = Number(input.value) === A11Y.fontSize; });
  [["#a11yHighContrast","highContrast"],["#a11yReadingMode","reading"],["#a11yColorBlind","colorBlind"],["#a11yReduceMotion","reduceMotion"]].forEach(([selector,key]) => { const input = $(selector); if (input) input.checked = A11Y[key]; });
  const supported = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  const listen = $("#a11yListen"), status = $("#a11ySpeechStatus");
  if (listen) listen.disabled = !supported;
  if (!supported && status) status.textContent = "Este navegador não oferece leitura de voz. Use um leitor de tela do sistema.";
}
function persistAccessibility() {
  try { localStorage.setItem(A11Y_KEY, JSON.stringify(A11Y)); } catch(e) { const status = $("#a11ySpeechStatus"); if (status) status.textContent = "Não foi possível salvar as preferências neste navegador."; }
}
function applyTheme() {
  document.documentElement.dataset.theme = S.theme === "dark" ? "dark" : "light";
  const b = document.getElementById("themeToggle");
  if (b) { b.innerHTML = `${ic(S.theme === "dark" ? "sun" : "moon")}<span>${S.theme === "dark" ? "Modo claro" : "Modo escuro"}</span>`; b.setAttribute("aria-label", S.theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"); }
}
applyTheme();
S.communityReels.forEach(r => { r.isCommunity = true; if (!REELS.some(x => x.id === r.id)) REELS.push(r); });
save();

const UI = { type: "all", sort: "recentes", rankPeriod: "geral", rankArea: "all", profileTab: "posts", videoArea: "all", videoSavedOnly: false, answerStyle: "all", notebookTab: "posts", notebookFolder: "all", homeFeed: "seguidas", activeReelId: "", captionReelId: "", challenge: null };

/* ---------- Utilidades ---------- */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
applyAccessibility();
const esc = (s="") => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const me = () => S.users[S.me];
const userByKey = (k) => S.users[k] || { name: "Usuário", handle: k, grad: 9 };
const initials = (name) => name.replace(/^(Prof\.|Profa\.)\s*/i,"").split(/\s+/).filter(Boolean).slice(0,2).map(w => w[0]).join("").toUpperCase();
const avatar = (k, cls="") => { const u = userByKey(k), mentor = typeof userPoints === "function" && userPoints(k).pts >= 100; return `<span class="avatar ${cls} ${mentor ? "mentor-ring" : ""}" aria-hidden="true" style="--g:${GRADS[u.grad % GRADS.length]}" ${mentor ? `title="Mentor Prisma"` : ""}>${esc(initials(u.name))}</span>`; };
const ago = (t) => {
  const m = Math.max(1, Math.round((Date.now() - t) / 60000));
  if (m < 60) return `há ${m} min`;
  const h = Math.round(m / 60); if (h < 24) return `há ${h} h`;
  const d = Math.round(h / 24); if (d < 7) return `há ${d} d`;
  const w = Math.round(d / 7); if (w < 5) return `há ${w} sem`;
  return `há ${Math.round(d/30)} mês`;
};
const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
const findPost = (id) => S.posts.find(p => p.id === id);
const isSolved = (p) => p.answers.some(a => a.accepted);
const uid = (pfx) => pfx + Math.random().toString(36).slice(2, 9);

function md(src = "") {
  const blocks = [];
  let s = String(src).replace(/```([\s\S]*?)```/g, (_, code) => { blocks.push(code.replace(/^\n/, "")); return `\n\n\u0000${blocks.length - 1}\u0000\n\n`; });
  s = esc(s);
  s = s.replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  const out = [];
  s.split(/\n{2,}/).filter(x => x.trim()).forEach(par => {
    const lines = par.split("\n");
    if (lines.every(l => /^\s*[-•]\s+/.test(l))) out.push("<ul>" + lines.map(l => `<li>${l.replace(/^\s*[-•]\s+/, "")}</li>`).join("") + "</ul>");
    else if (lines.every(l => /^\s*\d+\.\s+/.test(l))) out.push("<ol>" + lines.map(l => `<li>${l.replace(/^\s*\d+\.\s+/, "")}</li>`).join("") + "</ol>");
    else {
      // mistura: linhas de lista dentro de parágrafo
      if (/^\u0000\d+\u0000$/.test(par.trim())) { out.push(par.trim()); return; }
      let html = "", list = null, prevText = false;
      lines.forEach(l => {
        const ul = l.match(/^\s*[-•]\s+(.*)/), ol = l.match(/^\s*\d+\.\s+(.*)/);
        if (ul || ol) { const tag = ul ? "ul" : "ol"; if (list && list !== tag) { html += `</${list}>`; list = null; } if (!list) { list = tag; html += `<${tag}>`; } html += `<li>${(ul||ol)[1]}</li>`; prevText = false; }
        else { if (list) { html += `</${list}>`; list = null; } html += (prevText ? "<br>" : "") + l; prevText = true; }
      });
      if (list) html += `</${list}>`;
      out.push(`<p>${html}</p>`);
    }
  });
  return out.join("").replace(/<p>\u0000(\d+)\u0000<\/p>|\u0000(\d+)\u0000/g, (_, a, b) => `<pre><code>${esc(blocks[a ?? b])}</code></pre>`);
}
const plain = (s="") => String(s).replace(/```[\s\S]*?```/g, " [código] ").replace(/\*\*/g, "").replace(/`/g, "");

function renderMath(el) {
  if (!el || !window.renderMathInElement) return;
  try { window.renderMathInElement(el, { delimiters: [{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}], throwOnError: false, ignoredClasses: ["no-math"], ignoredTags: ["script","noscript","style","textarea","pre","code","input"] }); } catch(e){}
}

let toastT;
function toast(msg, pts) {
  const t = $("#toast");
  t.innerHTML = `${esc(msg)}${pts ? `<span class="pts-pop">+${pts} pts</span>` : ""}`;
  t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ---------- Pontuação ---------- */
function computeRank(period = "geral", area = "all") {
  const lim = period === "semana" ? 7*24*H : period === "mes" ? 30*24*H : Infinity;
  const now = Date.now(), map = {};
  const get = (k) => (map[k] ||= { key: k, pts: 0, answers: 0, accepted: 0 });
  S.posts.forEach(p => {
    if (area !== "all" && p.area !== area) return;
    p.answers.forEach(a => {
      if (now - a.created <= lim) {
        const r = get(a.author); r.pts += 3 + (a.accepted ? 10 : 0) + Math.max(0, a.votes) * 2; r.answers++; if (a.accepted) r.accepted++;
      }
      a.replies.forEach(rp => { if (now - rp.created <= lim) get(rp.author).pts += 1; });
    });
  });
  Object.values(S.reelActivity.quiz || {}).forEach(q => { if (q && q.correct && (area === "all" || q.area === area) && (!q.created || now - q.created <= lim)) get(q.author || S.me).pts += q.points || 5; });
  return Object.values(map).filter(r => r.pts > 0).sort((a, b) => b.pts - a.pts || b.accepted - a.accepted);
}
const userPoints = (k) => (computeRank().find(r => r.key === k) || { pts: 0, answers: 0, accepted: 0 });
const level = (pts) => pts >= 100 ? "Mestre do Prisma" : pts >= 50 ? "Monitor" : pts >= 20 ? "Aprendiz" : "Iniciante";

/* ---------- Feed ---------- */
function queryPosts({ filter = "tudo", area, tag, q } = {}) {
  let list = S.posts.slice();
  if (area) list = list.filter(p => p.area === area);
  if (tag) list = list.filter(p => p.tags.some(t => t.toLowerCase() === tag.toLowerCase()));
  if (q) {
    const terms = q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s+/).filter(Boolean);
    list = list.filter(p => {
      const hay = (p.title + " " + p.body + " " + p.tags.join(" ") + " " + AREA[p.area].name + " " + p.answers.map(a=>a.body).join(" ")).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return terms.every(t => hay.includes(t));
    });
  }
  if (filter === "sem-resposta") list = list.filter(p => p.answers.length === 0);
  if (filter === "resolvidas") list = list.filter(isSolved);
  if (filter === "minhas") list = list.filter(p => p.author === S.me);
  if (filter === "salvas") list = list.filter(p => S.saved.includes(p.id));
  if (filter === "seguidas") list = list.filter(p => (S.followedAreas || []).includes(p.area));
  if (UI.type !== "all") list = list.filter(p => p.type === UI.type);
  let sort = UI.sort;
  if (filter === "votadas") sort = "votadas";
  if (filter === "vistas") sort = "vistas";
  const fn = { recentes:(a,b)=>b.created-a.created, votadas:(a,b)=>b.votes-a.votes, comentadas:(a,b)=>b.answers.length-a.answers.length, vistas:(a,b)=>b.views-a.views }[sort] || ((a,b)=>b.created-a.created);
  return list.sort(fn);
}
const hotScore = (p) => (p.votes * 2 + p.answers.length * 4 + p.views / 40 + 4) / Math.pow((Date.now() - p.created) / H + 6, 0.55);

function postCard(p, inNotebook = false) {
  const a = AREA[p.area], u = userByKey(p.author);
  const voted = S.votes[p.id] === 1, saved = S.saved.includes(p.id);
  const folderChoices = (S.notebookFolders || []).map(f => `<option value="${esc(f.id)}" ${((S.postFolders[p.id] || "all") === f.id) ? "selected" : ""}>${esc(f.name)}</option>`).join("");
  let status = "";
  if (p.type === "duvida") status = isSolved(p) ? `<span class="badge solved">${ic("check")}Resolvida</span>` : p.answers.length ? `<span class="badge open">${ic("msg")}Em discussão</span>` : `<span class="badge open">${ic("help")}Sem resposta</span>`;
  else status = `<span class="badge type ${p.type}">${ic(p.type === "tecnica" ? "lightbulb" : "sparkles")}${TYPES[p.type].label}</span>`;
  return `<article class="card post" data-go="#/post/${p.id}">
    <div class="badges">${status}<a class="badge area" style="--c:${a.color}" href="#/area/${a.id}" data-stop>${esc(a.glyph)}&nbsp;${esc(a.name)}</a></div>
    <h3>${esc(p.title)}</h3>
    <div class="excerpt">${esc(plain(p.body))}</div>
    ${p.attachment ? `<img class="content-attachment" src="${esc(p.attachment)}" alt="${esc(p.attachmentAlt || "Imagem anexada à publicação")}" loading="lazy" />` : ""}
    ${p.tags.length ? `<div class="tags">${p.tags.map(t => `<a class="tag" href="#/explorar?tag=${encodeURIComponent(t)}" data-stop>#${esc(t)}</a>`).join("")}</div>` : ""}
    <div class="post-foot">
      <a class="author" href="#/u/${p.author}" data-stop>${avatar(p.author,"sm")}<b>${esc(u.name)}</b><small>@${esc(u.handle)} · ${ago(p.created)}</small></a>
      <div class="actions">
        <button class="act vote ${voted ? "on" : ""}" data-act="vote-post" data-id="${p.id}" title="Votar" aria-label="${voted ? "Remover voto na" : "Votar na"} publicação: ${esc(p.title)}" aria-pressed="${voted}">${ic("up")}${p.votes}</button>
        <button class="act" data-act="open-answers" data-id="${p.id}" title="Respostas" aria-label="Ver ${p.answers.length} respostas da publicação: ${esc(p.title)}">${ic("msg")}${p.answers.length}</button>
        <button class="act ${saved ? "saved" : ""}" data-act="save" data-id="${p.id}" title="${saved ? "Remover dos salvos" : "Salvar"}" aria-label="${saved ? "Remover dos salvos" : "Salvar"} publicação: ${esc(p.title)}" aria-pressed="${saved}">${ic("bookmark")}</button>
        <button class="act" data-act="share" data-id="${p.id}" title="Compartilhar" aria-label="Compartilhar publicação: ${esc(p.title)}">${ic("share")}</button>
      </div>
    </div>
    <div class="views">${ic("eye")}${p.views} visualizações</div>
    <div class="card-ai-actions"><span>Estude com a IA</span><button data-act="ai-analogy" data-id="${p.id}">${ic("sparkles")}Explicar de outro jeito</button><button data-act="ai-exercise" data-id="${p.id}">${ic("help")}Criar 1 exercício parecido</button></div>
    ${inNotebook && S.saved.includes(p.id) ? `<label class="notebook-folder-control">Pasta <select class="select" data-act="folder-select" data-kind="post" data-id="${p.id}">${folderChoices}</select></label>` : ""}
  </article>`;
}

/* ---------- Colunas laterais ---------- */
function leftSide(active = {}) {
  const counts = { "sem-resposta": S.posts.filter(p => !p.answers.length).length, salvas: S.saved.length, minhas: S.posts.filter(p => p.author === S.me).length, seguidas: (S.followedAreas || []).length };
  return `<aside class="side-left">
    <div class="side-title">Filtros</div>
    <nav class="side-list">${FILTERS.map(f => `<a href="${f.id === "salvas" ? "#/salvos" : `#/explorar?f=${f.id}`}" class="${active.filter === f.id ? "active" : ""}">${ic(f.icon)}${f.label}${counts[f.id] != null ? `<span class="count">${counts[f.id]}</span>` : ""}</a>`).join("")}</nav>
    <div class="side-title">Áreas</div>
    <nav class="side-list">${AREAS.map(a => `<a href="#/area/${a.id}" class="${active.area === a.id ? "active" : ""}"><span class="area-ico" style="--c:${a.color}">${esc(a.glyph)}</span>${a.name}</a>`).join("")}
      <a href="#/areas">${ic("grid")}Ver todas as áreas</a>
    </nav>
  </aside>`;
}
function mobileAreas(activeArea) {
  return `<div class="mobile-areas"><a href="#/explorar" class="${!activeArea ? "active" : ""}">Tudo</a>${AREAS.map(a => `<a href="#/area/${a.id}" class="${activeArea === a.id ? "active" : ""}"><span class="area-ico" style="--c:${a.color}">${esc(a.glyph)}</span>${a.name}</a>`).join("")}</div>`;
}
function rankWidget() {
  const list = computeRank(UI.rankPeriod, UI.rankArea);
  const top = list.slice(0, 5);
  const myPos = list.findIndex(r => r.key === S.me);
  const rings = ["#f5c542", "#c4cad6", "#e7a76b"];
  return `<section class="card widget top-rainbow" id="rankWidget">
    <div class="w-title">${ic("trophy")}Ranking de ajuda</div>
    <p class="w-sub">Quem mais ajudou outras pessoas a entender.</p>
    <div class="seg">${[["semana","Semana"],["mes","Mês"],["geral","Geral"]].map(([k,l]) => `<button data-act="rank-period" data-v="${k}" class="${UI.rankPeriod === k ? "active" : ""}">${l}</button>`).join("")}</div>
    <label class="label" for="rankArea">Área</label>
    <select class="select w-select" id="rankArea" data-act="rank-area">
      <option value="all">Todas as áreas</option>
      ${AREAS.map(a => `<option value="${a.id}" ${UI.rankArea === a.id ? "selected" : ""}>${a.name}</option>`).join("")}
    </select>
    <div class="rank">${top.length ? top.map((r, i) => { const u = userByKey(r.key); return `
      <a class="rank-row" href="#/u/${r.key}" style="--ring:${rings[i] || "transparent"}">
        <span class="pos ${i < 3 ? "p" + (i + 1) : ""}">${i + 1}</span>
        ${avatar(r.key)}
        <span class="rank-info"><b>${esc(u.name)}${r.key === S.me ? " (você)" : ""}</b><small>${plural(r.answers,"resposta","respostas")} · ${r.accepted} ${r.accepted === 1 ? "aceita" : "aceitas"}</small></span>
        <span class="pts">${r.pts}<small>pts</small></span>
      </a>`; }).join("") : `<div class="empty" style="padding:20px 0"><h4>Ninguém pontuou aqui ainda</h4>Seja a primeira pessoa a ajudar!</div>`}
    </div>
    ${myPos >= 5 ? `<div class="rank-note" style="margin-top:8px">Sua posição: <b>#${myPos + 1}</b> · ${list[myPos].pts} pts</div>` : ""}
    <div class="rank-note">Resposta <b>+3</b> · aceita <b>+10</b> · voto <b>+2</b> · desafio de vídeo <b>+5</b> · réplica <b>+1</b>
      <div class="reward-note"><b>${ic("gift")} Recompensas internas</b><span>Use seus pontos para liberar capas de perfil. Com 100 pts, ganhe o selo Mentor e uma borda animada no avatar.</span><a href="#/perfil">Ver meu progresso ${ic("right")}</a></div>
    </div>
  </section>`;
}
function ideaWidget() {
  return `<section class="card widget idea">
    <img src="assets/logo.png" alt="" />
    <div class="w-title">A ideia do projeto</div>
    <p>Um prisma decompõe a luz branca em todas as cores. No Prisma, uma dúvida se decompõe em vários jeitos de explicar — cada estudante ilumina o conteúdo com a sua cor.</p>
    <div class="bar"></div>
    <a href="#/sobre">Conheça o Prisma ${ic("right")}</a>
  </section>`;
}
function hotWidget() {
  const hot = S.posts.slice().sort((a, b) => hotScore(b) - hotScore(a)).slice(0, 5);
  return `<section class="card widget">
    <div class="w-title">${ic("flame")}Em alta</div>
    <p class="w-sub">Perguntas bombando agora.</p>
    <div class="hot-list">${hot.map((p, i) => `
      <a class="hot" href="#/post/${p.id}" aria-label="Abrir publicação: ${esc(p.title)}">
        <span class="n" style="background-position:${i * 25}% 0">${i + 1}</span>
        <div><b>${esc(p.title)}</b><small>${AREA[p.area].name} · ${plural(p.answers.length,"resposta","respostas")} · ${p.votes} votos</small></div>
      </a>`).join("")}</div>
  </section>`;
}
function topTags(n = 10) {
  const c = {};
  S.posts.forEach(p => p.tags.forEach(t => { c[t] = (c[t] || 0) + 1 + p.votes / 20 + p.answers.length / 4; }));
  return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, n).map(([t]) => [t, S.posts.filter(p => p.tags.includes(t)).length]);
}
function tagsWidget() {
  return `<section class="card widget">
    <div class="w-title">${ic("trend")}Hashtags em alta</div>
    <p class="w-sub">Os assuntos que a comunidade mais está estudando.</p>
    <div class="hashes">${topTags(10).map(([t, n]) => `<a class="hash" href="#/explorar?tag=${encodeURIComponent(t)}">#${esc(t)}<small>${n}</small></a>`).join("")}</div>
  </section>`;
}
const rightSide = () => `<aside class="side-right">${rankWidget()}${ideaWidget()}${hotWidget()}${tagsWidget()}
  <div class="foot-links"><a href="#/sobre">Sobre</a> · <a href="#/areas">Áreas</a> · <a href="#/perfil">Perfil</a><br>© ${new Date().getFullYear()} Prisma — aprendizado de pessoa para pessoa</div></aside>`;

/* ---------- Partes do feed central ---------- */
const composerCard = () => `<div class="card composer" data-act="compose">
  <span class="pen">${ic("pen")}</span>
  <div class="txt"><b>O que você quer entender hoje?</b><small>Pergunte, ensine ou compartilhe uma descoberta. Use <span class="no-math">$...$</span> para matemática!</small></div>
  <button class="btn btn-dark btn-sm">Escrever</button></div>`;
const toolbar = () => `<div class="card toolbar">
  <div class="tabs">${[["all","Todas"],["duvida","Dúvida"],["tecnica","Técnica"],["descoberta","Descoberta"]].map(([k,l]) => `<button class="tab ${UI.type === k ? "active" : ""}" data-act="type" data-v="${k}">${l}</button>`).join("")}</div>
  <label class="sort">Ordenar:<select class="select" data-act="sort">${[["recentes","Recentes"],["votadas","Mais votadas"],["comentadas","Mais respondidas"]].map(([k,l]) => `<option value="${k}" ${UI.sort === k ? "selected" : ""}>${l}</option>`).join("")}</select></label></div>`;
function feedBlock(opts, clearHref) {
  const list = queryPosts(opts), following = opts.filter === "seguidas";
  const empty = following
    ? `<div class="card empty"><div class="big">🧭</div><h4>Seu feed ainda está se formando</h4><p>${S.followedAreas.length ? "Ainda não há publicações novas nas áreas que você segue." : "Siga algumas áreas para personalizar seu Início."}</p><a class="btn btn-dark" href="#/areas">${ic("hash")}Explorar e seguir áreas</a></div>`
    : `<div class="card empty"><div class="big">🔍</div><h4>Nada por aqui ainda</h4><p>Que tal ser a primeira pessoa a publicar sobre isso?</p><button class="btn btn-dark" data-act="compose">${ic("plus")}Publicar</button></div>`;
  return `<div class="feed-head"><span>${plural(list.length, "publicação", "publicações")}</span>${clearHref ? `<a class="clear" href="${clearHref}">Limpar filtro</a>` : ""}</div><div class="feed">${list.length ? list.map(p => postCard(p)).join("") : empty}</div>`;
}

/* ---------- Views ---------- */
function viewHome() {
  const total = S.posts.length, answers = S.posts.reduce((s, p) => s + p.answers.length, 0);
  const hero = S.hideHero ? `<div class="hero-mini"><span>✨ <b>Prisma</b> — seu jeito de pensar dá mais cor ao aprendizado.</span><button class="btn btn-ghost btn-sm" data-act="show-hero">${ic("chev")}Mostrar</button></div>` : `
  <section class="hero">
    <button class="hero-hide" data-act="hide-hero">${ic("chevup")}Ocultar</button>
    <div>
      <div class="eyebrow">Aprendizado de pessoa para pessoa</div>
      <h1>Seu jeito de pensar <span class="rainbow-text">dá mais cor</span> ao aprendizado.</h1>
      <p>Pergunte sobre matemática, descubra técnicas de estudo, compartilhe saberes da sua cultura. Um espaço de estudantes ajudando estudantes — com a matriz aberta para todas as áreas.</p>
      <div class="hero-cta">
        <a class="btn btn-dark btn-lg" href="#/explorar">${ic("compass")}Explorar discussões</a>
        <button class="btn btn-light btn-lg" data-act="compose">${ic("pen")}Compartilhar saber</button>
      </div>
      <div class="hero-stats"><span><b>${total}</b> discussões</span><span class="sep"></span><span><b>${answers}</b> respostas</span><span class="sep"></span><span><b>${AREAS.length}</b> áreas do conhecimento</span></div>
    </div>
    <div class="hero-art">
      <div class="ring"></div><div class="ring r2"></div>
      <img src="assets/logo.png" alt="Logotipo do Prisma" />
      <span class="chip-float">#Frações</span><span class="chip-float">#Técnicas</span><span class="chip-float">#Cultura</span><span class="chip-float">#Redação</span>
    </div>
  </section>`;
  const homeFilter = UI.homeFeed === "seguidas" ? "seguidas" : "tudo";
  const followedNames = (S.followedAreas || []).map(id => AREA[id]?.name).filter(Boolean);
  return hero + `<div class="layout">${leftSide({ filter: homeFilter })}
    <section>${mobileAreas()}<div class="home-feed-switch"><div><b>${homeFilter === "seguidas" ? "Seu círculo de estudo" : "Toda a comunidade"}</b><small>${homeFilter === "seguidas" ? (followedNames.length ? `Áreas: ${followedNames.map(esc).join(" · ")}` : "Siga matérias para personalizar seu feed.") : "Explore saberes de todas as áreas do Prisma."}</small></div><div class="seg"><button class="${homeFilter === "seguidas" ? "active" : ""}" data-act="home-feed" data-v="seguidas">Seguindo</button><button class="${homeFilter === "tudo" ? "active" : ""}" data-act="home-feed" data-v="tudo">Para você</button></div></div>${composerCard()}${toolbar()}<div id="feedWrap">${feedBlock({ filter: homeFilter })}</div></section>
    ${rightSide()}</div>`;
}
function viewExplore(params) {
  const f = params.get("f") || "tudo", tag = params.get("tag"), q = params.get("q");
  const fl = FILTERS.find(x => x.id === f) || FILTERS[0];
  let title = "Explorar", sub = "O feed completo de perguntas, técnicas e descobertas da comunidade.";
  if (q) { title = `Resultados para “${esc(q)}”`; sub = "Busca em títulos, textos, respostas e hashtags."; }
  else if (tag) { title = `#${esc(tag)}`; sub = "Publicações com esta hashtag."; }
  else if (f !== "tudo") { title = fl.label; sub = { "sem-resposta":"Perguntas esperando a sua ajuda — responder vale +3 pts!", votadas:"As publicações que a comunidade mais aprovou.", vistas:"As discussões mais acessadas.", resolvidas:"Dúvidas que já têm uma resposta aceita.", minhas:"Tudo o que você publicou no Prisma.", salvas:"Publicações guardadas para estudar depois.", seguidas:"Publicações das áreas que você acompanha." }[f]; }
  const tags = topTags(14);
  return `<div class="layout">${leftSide({ filter: tag || q ? "" : f })}
    <section>
      ${mobileAreas()}
      <div class="page-head"><div class="eyebrow">${q ? "Busca" : tag ? "Hashtag" : "Feed"}</div><h1>${title}</h1><p>${sub}</p></div>
      ${!q && !tag && f === "tudo" ? `<div class="explore-community"><div><b>A comunidade Prisma</b><small>${plural(S.posts.length, "publicação", "publicações")} · ${plural(S.posts.reduce((n,p)=>n+p.answers.length,0), "resposta", "respostas")} · ${plural(REELS.length, "microaula", "microaulas")}</small></div><a href="#/explorar?f=sem-resposta">${ic("help")}Responder dúvidas sem resposta</a><a href="#/areas">Conhecer áreas ${ic("right")}</a></div>` : ""}
      <div class="explore-tags"><a class="hash ${!tag ? "active" : ""}" href="#/explorar${f !== "tudo" ? "?f=" + f : ""}">Todas</a>${tags.map(([t]) => `<a class="hash ${tag === t ? "active" : ""}" href="#/explorar?tag=${encodeURIComponent(t)}">#${esc(t)}</a>`).join("")}</div>
      ${composerCard()}${toolbar()}
      <div id="feedWrap">${feedBlock({ filter: f, tag, q }, (tag || q || f !== "tudo") ? "#/explorar" : "")}</div>
    </section>
    ${rightSide()}</div>`;
}
/* ---------- Prisma em vídeo / Reels educativos ---------- */
const reelById = (id) => REELS.find(r => r.id === id);
const reelLiked = (id) => S.reelActivity.liked.includes(id);
const reelSaved = (id) => S.reelActivity.saved.includes(id);
const reelLikeCount = (r) => r.likes + (reelLiked(r.id) ? 1 : 0);
const reelComments = (id) => [...(S.reelActivity.comments[id] || []), ...((reelById(id) || {}).comments || [])];
const reelCommentCount = (r) => reelComments(r.id).length;
const formatCount = (n) => n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(".", ",").replace(",0", "")} mi` : n >= 1e3 ? `${(n / 1e3).toFixed(1).replace(".", ",").replace(",0", "")} mil` : String(n);

function reelTranscript(r) {
  const transcript = Array.isArray(r.transcript) ? r.transcript.map(item => typeof item === "string" ? item : item?.text || "").join(" ") : r.transcript;
  const text = transcript || [r.hook, ...(r.visualLines || []), r.caption].filter(Boolean).join(". ");
  return String(text || r.title || "Transcrição não disponível.").replace(/\s+/g, " ").trim();
}
function reelCaptionSegments(r) {
  const cached = reelCaptionCache.get(r);
  if (cached) return cached;
  const source = Array.isArray(r.captions) ? r.captions : Array.isArray(r.transcript) ? r.transcript : null;
  let segments = [];
  if (source?.length) segments = source.map(item => typeof item === "string" ? { text:item } : ({ text:item?.text || "", start:Number(item?.start), end:Number(item?.end) })).filter(item => item.text.trim());
  if (!segments.length) {
    const text = String(r.caption || r.transcript || [r.hook, ...(r.steps || r.visualLines || [])].filter(Boolean).join(". ") || r.title || "Microaula educativa.").replace(/\s+/g, " ").trim();
    segments = (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text]).map(part => ({ text:part.trim() })).filter(part => part.text);
  }
  reelCaptionCache.set(r, segments);
  return segments;
}
function reelCaptionAt(r, time = 0, duration = 0) {
  const segments = reelCaptionSegments(r);
  if (!segments.length) return "";
  const timed = segments.some(segment => Number.isFinite(segment.start) && Number.isFinite(segment.end) && segment.end > segment.start);
  if (timed) return (segments.find(segment => Number.isFinite(segment.start) && Number.isFinite(segment.end) && time >= segment.start && time < segment.end) || segments.find(segment => !Number.isFinite(segment.start)) || segments[segments.length - 1]).text;
  const declared = String(r.duration || "").split(":").map(Number);
  const fallbackDuration = declared.length > 1 ? declared[0] * 60 + declared[1] : declared[0];
  const total = Number.isFinite(duration) && duration > 0 ? duration : fallbackDuration > 0 ? fallbackDuration : segments.length * 2;
  const index = Math.min(segments.length - 1, Math.floor(Math.max(0, time) / total * segments.length));
  return segments[index].text;
}
function updateReelCaption(card) {
  if (!card || UI.captionReelId !== card.dataset.reel) return;
  const video = $("video", card), caption = card.querySelector("[data-caption-text]"), reel = reelById(card.dataset.reel);
  if (!caption || !reel) return;
  const next = reelCaptionAt(reel, video?.currentTime || 0, video?.duration || 0);
  if (caption.textContent !== next) caption.textContent = next;
}
function reelCard(r, index) {
  const a = AREA[r.area], u = userByKey(r.author), liked = reelLiked(r.id), saved = reelSaved(r.id);
  const comments = reelCommentCount(r), captionsOn = UI.captionReelId === r.id;
  return `<article class="reel-card" id="reel-${r.id}" data-reel-card data-reel="${r.id}">
    <div class="reel-screen" style="--reel-accent:${a.color};--video-position:${esc(r.videoPosition || "center")}">
      <video class="reel-video" src="${esc(r.video)}" poster="${esc(r.poster)}" muted loop playsinline preload="none" aria-label="Vídeo educativo: ${esc(r.title)}"></video>
      <div class="reel-screen-shade"></div>
      <div class="screen-topline">
        <a class="reel-brand" href="#/inicio"><span class="reel-brand-mark"><img src="assets/logo.png" alt="" /></span><span>Prisma <small>· aulas curtas</small></span></a>
        <div class="screen-tools"><button class="screen-control cc-control" data-act="captions-toggle" data-id="${r.id}" aria-controls="captions-${r.id}" aria-pressed="${captionsOn}" aria-label="${captionsOn ? "Desativar" : "Ativar"} legendas da microaula" title="Legendas CC">CC</button><button class="screen-control" data-act="video-sound" data-id="${r.id}" aria-label="Ativar som" title="Ativar som">${ic("mute")}</button></div>
      </div>
      <div class="reel-board-wrap">
        <div class="reel-board">
          <span class="board-kicker"><i></i>${esc(r.boardLabel || "ENTENDA EM POUCOS SEGUNDOS")}</span>
          <strong class="board-title">${esc(r.visualTitle)}</strong>
          <div class="board-lines">${(r.visualLines || []).map((line, i) => `<span class="board-line line-${i + 1}">${esc(line)}</span>`).join("")}</div>
        </div>
      </div>
      <div class="reel-rail" role="group" aria-label="Ações da microaula">
        <button class="rail-action ${liked ? "on" : ""}" data-act="reel-like" data-id="${r.id}" aria-pressed="${liked}" aria-label="Curtir vídeo">
          <span class="rail-icon">${ic("heart")}</span><small data-reel-likes="${r.id}">${formatCount(reelLikeCount(r))}</small>
        </button>
        <button class="rail-action" data-act="reel-comments" data-id="${r.id}" aria-label="Ver comentários">
          <span class="rail-icon">${ic("msg")}</span><small data-reel-comments="${r.id}">${formatCount(comments)}</small>
        </button>
        <button class="rail-action ${saved ? "on saved" : ""}" data-act="reel-save" data-id="${r.id}" aria-pressed="${saved}" aria-label="${saved ? "Remover dos salvos" : "Salvar vídeo"}">
          <span class="rail-icon">${ic("bookmark")}</span><small>${saved ? "Salvo" : "Salvar"}</small>
        </button>
        <button class="rail-action" data-act="reel-share" data-id="${r.id}" aria-label="Compartilhar vídeo">
          <span class="rail-icon">${ic("share")}</span><small>Enviar</small>
        </button>
      </div>
      <div class="reel-screen-caption">
        <div class="screen-area">${esc(a.glyph)}&nbsp; ${esc(a.name)} <span>· ${esc(r.duration)}</span></div>
        <h2>${esc(r.shortTitle || r.title)}</h2>
        <p>${esc(r.hook)}</p>
        <div class="screen-author">${avatar(r.author,"sm")}<b>${esc(u.name)}</b><span>ensina no Prisma</span></div>
      </div>
      <div class="reel-caption-overlay" id="captions-${r.id}" data-caption-overlay role="region" aria-label="Legendas da microaula" aria-live="off" ${captionsOn ? "" : "hidden"}><b>Legendas CC</b><span data-caption-text>${captionsOn ? esc(reelCaptionAt(r, 0)) : ""}</span></div>
      <button class="video-play" data-act="video-toggle" data-id="${r.id}" aria-label="Reproduzir vídeo">${ic("play")}</button>
      <div class="reel-progress"><span></span></div>
    </div>
    <div class="reel-context-actions"><button data-act="reel-ai" data-id="${r.id}" data-mode="analogy">${ic("sparkles")}Explicar de outro jeito</button><button data-act="reel-ai" data-id="${r.id}" data-mode="exercise">${ic("help")}Criar 1 exercício parecido</button><button data-act="discuss-reel" data-id="${r.id}">${ic("msg")}Discutir no feed</button></div>
  </article>`;
}

function videoHotWidget() {
  const hot = REELS.slice().sort((a,b) => b.likes - a.likes).slice(0, 4);
  return `<section class="card widget video-hot-widget">
    <div class="w-title">${ic("flame")}Em alta nos vídeos</div>
    <p class="w-sub">Microaulas que a comunidade está revendo.</p>
    <div class="video-hot-list">${hot.map((r,i) => `<button class="video-hot" data-act="scroll-reel" data-id="${r.id}">
      <span class="video-hot-thumb" style="--thumb:url('${esc(r.poster)}')"><span>${ic("play")}</span></span>
      <span class="video-hot-copy"><small>${esc(AREA[r.area].name)} · ${r.duration}</small><b>${esc(r.title)}</b><em>${formatCount(r.likes)} curtidas</em></span>
      <span class="video-hot-rank">0${i+1}</span>
    </button>`).join("")}</div>
  </section>`;
}
function videoTipWidget() {
  return `<section class="card widget video-tip-widget">
    <span class="tip-kicker">Pausa que ensina</span>
    <h3>Assista. Pause. Explique com suas palavras.</h3>
    <p>O jeito mais rápido de fixar uma ideia é tentar ensiná-la. Depois da microaula, abra a discussão e ajude alguém também.</p>
    <a href="#/explorar?f=sem-resposta">Ajudar alguém ${ic("right")}</a>
  </section>`;
}
function challengeData(r) {
  const answer = r.visualTitle || r.shortTitle || r.title;
  const pool = REELS.filter(x => x.id !== r.id && x.area === r.area).map(x => x.visualTitle || x.shortTitle || x.title).filter(x => x && x !== answer);
  const fallback = ["A ideia principal ainda precisa ser discutida", "O título não se relaciona ao resumo da aula", "Nenhum conceito pode ser aplicado fora do vídeo"];
  const options = [answer, ...pool.slice(0, 2)];
  while (options.length < 3) options.push(fallback[options.length - 1]);
  const seed = [...r.id].reduce((n,c) => n + c.charCodeAt(0), 0), shift = seed % 3;
  const rotated = options.slice(shift).concat(options.slice(0, shift));
  return { question:"Qual alternativa resume corretamente a ideia central da microaula?", options:rotated, correct:(3 - shift) % 3 };
}
function challengeMarkup(r) {
  const done = S.reelActivity.quiz[r.id];
  if (done?.correct) return `<div class="challenge-result success"><b>✓ Desafio concluído</b><span>Você já ganhou +${done.points || 5} pontos nesta aula.</span></div>`;
  return `<p class="challenge-prompt">Responda em até <b>10 segundos</b> e ganhe 5 pontos.</p><button class="btn btn-dark challenge-start" data-act="challenge-start" data-id="${r.id}">${ic("clock")}Começar microdesafio</button>`;
}
function videoPanel(r) {
  if (!r) return `<aside class="video-side" id="videoSide"><section class="card video-summary-card"><h3>Seu painel de estudo</h3><p>Escolha uma microaula para ver o resumo, participar do desafio e continuar a conversa.</p><a href="#/explorar?f=sem-resposta" class="btn btn-light btn-sm">Ajudar no feed</a></section></aside>`;
  const steps = (r.steps || r.visualLines || []).slice(0, 3);
  const transcript = reelTranscript(r);
  const linkedDiscussion = S.reelActivity.discussions[r.id] || r.discussion;
  const related = linkedDiscussion && findPost(linkedDiscussion);
  return `<aside class="video-side" id="videoSide" data-video-side data-id="${r.id}">
    <section class="card video-summary-card">
      <div class="video-summary-top"><span>${esc(AREA[r.area].glyph)} ${esc(AREA[r.area].name)}</span><span>${esc(r.duration || "microaula")}</span></div>
      <h2>${esc(r.title)}</h2><p class="video-summary">${esc(r.caption || r.hook || "Uma explicação rápida compartilhada pela comunidade.")}</p>
      <details class="video-transcript"><summary>Transcrição da microaula</summary><p>${esc(transcript)}</p></details>
      <div class="video-formula"><b>Resumo no quadro</b><strong>${esc(r.visualTitle || r.shortTitle || r.title)}</strong><div>${steps.map((s,i) => `<span><em>${i + 1}</em>${esc(s)}</span>`).join("")}</div></div>
      <div class="video-panel-buttons"><button class="btn btn-light btn-sm" data-act="reel-comments" data-id="${r.id}">${ic("msg")}Comentários · ${reelCommentCount(r)}</button><button class="btn btn-dark btn-sm" data-act="discuss-reel" data-id="${r.id}">${ic("plus")}Discutir no feed</button></div>
      ${related ? `<a class="video-existing-discussion" href="#/post/${related.id}">${ic("right")}Discussão relacionada: ${esc(related.title)}</a>` : ""}
      <div class="video-ai-buttons"><span>Estude com a Prisma IA</span><button data-act="reel-ai" data-id="${r.id}" data-mode="analogy">${ic("sparkles")}Explicar de outro jeito</button><button data-act="reel-ai" data-id="${r.id}" data-mode="exercise">${ic("help")}Criar 1 exercício parecido</button></div>
    </section>
    <section class="card video-challenge" id="challengeCard"><div class="challenge-heading"><span>${ic("clock")}Microdesafio</span><b>+5 pts</b></div><div id="challengeBody" data-id="${r.id}">${challengeMarkup(r)}</div></section>
    <section class="card video-discussion-note"><b>Aprender também é conversar</b><p>Comente uma dúvida ou abra uma publicação para construir a explicação junto com a comunidade.</p><small>${reelCommentCount(r)} ${reelCommentCount(r) === 1 ? "comentário" : "comentários"} nesta microaula</small></section>
  </aside>`;
}
function refreshVideoPanel(id) {
  const r = reelById(id), side = $("#videoSide");
  if (r && side && side.dataset.id === id) { side.outerHTML = videoPanel(r); hydrateIcons($("#videoSide")); }
}
function startChallenge(id) {
  const r = reelById(id), body = $("#challengeBody");
  if (!r || !body) return;
  if (S.reelActivity.quiz[id]?.correct) { body.innerHTML = challengeMarkup(r); return; }
  if (challengeInterval) clearInterval(challengeInterval);
  const quiz = challengeData(r), end = Date.now() + 10000;
  UI.challenge = { id, end };
  body.innerHTML = `<div class="challenge-clock">Tempo restante <b id="challengeTimer">10</b>s</div><p class="challenge-question">${esc(quiz.question)}</p><div class="challenge-options">${quiz.options.map((o,i) => `<button data-act="challenge-answer" data-id="${id}" data-choice="${i}" data-correct="${quiz.correct}">${esc(o)}</button>`).join("")}</div>`;
  const tick = () => {
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000)), counter = $("#challengeTimer");
    if (counter) counter.textContent = left;
    if (left <= 0) { clearInterval(challengeInterval); challengeInterval = null; UI.challenge = null; if (body.isConnected) body.innerHTML = `<div class="challenge-result expired"><b>O tempo acabou</b><span>Você pode tentar novamente quando estiver pronto.</span></div><button class="btn btn-light btn-sm" data-act="challenge-start" data-id="${id}">Tentar novamente</button>`; }
  };
  tick(); challengeInterval = setInterval(tick, 250);
}
function activateVideoPanel(id) {
  const r = reelById(id), side = $("#videoSide");
  if (!r || !side || side.dataset.id === id) return;
  UI.activeReelId = id; side.outerHTML = videoPanel(r); hydrateIcons($("#videoSide"));
}
let challengeInterval = null;

function viewVideos(params = new URLSearchParams()) {
  if (params.has("reel")) { UI.videoArea = "all"; UI.videoSavedOnly = false; }
  else if (params.get("salvos") === "1") { UI.videoArea = "all"; UI.videoSavedOnly = true; }
  else { UI.videoSavedOnly = false; UI.videoArea = params.get("area") || "all"; }
  if (UI.videoArea !== "all" && !AREA[UI.videoArea]) UI.videoArea = "all";
  const list = REELS.filter(r => UI.videoSavedOnly ? reelSaved(r.id) : (UI.videoArea === "all" || r.area === UI.videoArea));
  const active = list.find(r => r.id === UI.activeReelId) || list[0] || null;
  if (active) UI.activeReelId = active.id;
  const filters = ["all", ...new Set(REELS.map(r => r.area))];
  return `<div class="videos-page">
    <section class="videos-heading">
      <div><div class="eyebrow">Prisma · microaulas</div><h1>Aprenda em <span class="rainbow-text">movimento.</span></h1><p>Ideias rápidas, explicadas por estudantes. Assista, salve e continue a conversa no feed.</p></div>
      <div class="videos-heading-side"><span class="library-count"><b>${REELS.length}</b><small>vídeos na biblioteca</small></span><button class="btn btn-dark" data-act="compose" data-kind="video">${ic("play")}Publicar uma microaula</button></div>
    </section>
    <div class="video-filters" role="group" aria-label="Filtrar vídeos por área">
      ${filters.map(id => { const a = AREA[id]; const label = id === "all" ? "Para você" : a.name; return `<button class="video-filter ${!UI.videoSavedOnly && UI.videoArea === id ? "active" : ""}" data-act="video-filter" data-v="${id}">${id === "all" ? ic("sparkles") : `<span class="area-ico" style="--c:${a.color}">${esc(a.glyph)}</span>`}${esc(label)}${id !== "all" ? `<small>${REELS.filter(r=>r.area===id).length}</small>` : ""}</button>`; }).join("")}
      <button class="video-filter ${UI.videoSavedOnly ? "active" : ""}" data-act="video-filter" data-v="saved">${ic("bookmark")}Salvos<small>${S.reelActivity.saved.length}</small></button>
    </div>
    <div class="videos-layout">
      ${videoPanel(active)}
      <section class="videos-main">
        <div class="video-feed-label"><div><b>${UI.videoSavedOnly ? "Seus vídeos salvos" : UI.videoArea === "all" ? "Sua próxima ideia começa aqui" : `Aulas de ${esc(AREA[UI.videoArea].name)}`}</b><small>${list.length ? `${list.length} ${list.length === 1 ? "microaula" : "microaulas"} · role para continuar` : UI.videoSavedOnly ? "Salve uma aula para encontrá-la aqui depois." : "Ainda estamos preparando as primeiras aulas desta área."}</small></div><span>${ic("play")} REELS DE ESTUDO</span></div>
        <div class="reel-feed">${list.length ? list.map(reelCard).join("") : `<div class="card empty video-empty"><div class="big">🎬</div><h4>${UI.videoSavedOnly ? "Você ainda não salvou vídeos" : "Essa área ainda não tem vídeos"}</h4><p>${UI.videoSavedOnly ? "Toque no marcador em qualquer microaula para guardar e rever quando quiser." : `Enquanto isso, veja todas as microaulas ou entre no feed de ${esc(AREA[UI.videoArea].name)}.`}</p><button class="btn btn-dark" data-act="video-filter" data-v="all">${ic("play")}Ver todos os vídeos</button></div>`}</div>
      </section>
    </div>
  </div>`;
}

function notebookReelCard(r) {
  const folders = (S.notebookFolders || []).map(f => `<option value="${esc(f.id)}" ${((S.reelFolders[r.id] || "all") === f.id) ? "selected" : ""}>${esc(f.name)}</option>`).join("");
  return `<article class="card saved-reel-card"><img src="${esc(r.poster)}" alt="Pôster: ${esc(r.title)}" loading="lazy" /><div class="saved-reel-copy"><span>${esc(AREA[r.area].name)} · ${esc(r.duration)}</span><h3>${esc(r.title)}</h3><p>${esc(r.caption || r.hook)}</p><div class="saved-reel-actions"><a class="btn btn-dark btn-sm" href="#/videos?reel=${encodeURIComponent(r.id)}">${ic("play")}Assistir</a><label>Pasta <select class="select" data-act="folder-select" data-kind="reel" data-id="${r.id}">${folders}</select></label><button class="act saved" data-act="reel-save" data-id="${r.id}" title="Remover dos Salvos">${ic("bookmark")}Remover</button></div></div></article>`;
}
function viewNotebook() {
  const folderTabs = (S.notebookFolders || []).map(f => {
    const postN = S.saved.filter(id => (S.postFolders[id] || "all") === f.id).length;
    const reelN = S.reelActivity.saved.filter(id => (S.reelFolders[id] || "all") === f.id).length;
    return `<button class="notebook-folder ${UI.notebookFolder === f.id ? "active" : ""}" data-act="notebook-folder" data-v="${esc(f.id)}">${esc(f.name)}<small>${postN + reelN}</small></button>`;
  }).join("");
  const savedPosts = S.posts.filter(p => S.saved.includes(p.id) && (UI.notebookFolder === "all" || (S.postFolders[p.id] || "all") === UI.notebookFolder));
  const savedReels = S.reelActivity.saved.map(id => reelById(id)).filter(r => r && (UI.notebookFolder === "all" || (S.reelFolders[r.id] || "all") === UI.notebookFolder));
  const content = UI.notebookTab === "videos"
    ? (savedReels.length ? savedReels.map(notebookReelCard).join("") : `<div class="card empty"><div class="big">🎬</div><h4>Nenhuma microaula salva nesta pasta</h4><p>Guarde vídeos no marcador para rever quando quiser.</p><a class="btn btn-dark" href="#/videos">Explorar vídeos</a></div>`)
    : (savedPosts.length ? savedPosts.map(p => postCard(p, true)).join("") : `<div class="card empty"><div class="big">📓</div><h4>Nenhuma publicação salva nesta pasta</h4><p>Use o marcador nos posts para montar seu caderno de estudos.</p><a class="btn btn-dark" href="#/explorar">Explorar publicações</a></div>`);
  return `<section class="notebook-page"><div class="page-head"><div class="eyebrow">Seu caderno de estudos</div><h1>Salvos</h1><p>Reúna publicações e microaulas para revisar. Organize cada item em uma pasta pessoal.</p></div>
    <div class="notebook-top"><div class="notebook-tabs"><button data-act="notebook-tab" data-v="posts" class="${UI.notebookTab === "posts" ? "active" : ""}">${ic("file")}Posts salvos <small>${S.saved.length}</small></button><button data-act="notebook-tab" data-v="videos" class="${UI.notebookTab === "videos" ? "active" : ""}">${ic("play")}Vídeos salvos <small>${S.reelActivity.saved.length}</small></button></div><button class="btn btn-light btn-sm" data-act="create-folder">${ic("plus")}Nova pasta</button></div>
    <div class="notebook-folders">${folderTabs}</div>
    <div class="feed notebook-list">${content}</div>
  </section>`;
}

function viewArea(id) {
  const a = AREA[id];
  if (!a) return viewNotFound();
  const posts = S.posts.filter(p => p.area === id);
  return `<div class="layout">${leftSide({ area: id })}
    <section>
      ${mobileAreas(id)}
      <div class="card area-banner" style="--c:${a.color}">
        <span class="area-ico lg" style="--c:${a.color}">${esc(a.glyph)}</span>
        <div><h1>${a.name}</h1><p>${a.desc} · ${plural(posts.length,"publicação","publicações")}</p></div>
        <div class="area-banner-actions"><button class="btn btn-light" data-act="follow-area" data-id="${id}">${(S.followedAreas || []).includes(id) ? "✓ Seguindo" : "+ Seguir área"}</button><button class="btn btn-dark" data-act="compose" data-area="${id}">${ic("plus")}Perguntar</button></div>
      </div>
      ${toolbar()}
      <div id="feedWrap">${feedBlock({ area: id })}</div>
    </section>
    ${rightSide()}</div>`;
}
function viewAreas() {
  return `<div class="page-head"><div class="eyebrow">Áreas do conhecimento</div><h1>Escolha uma matéria para perguntar ou ajudar</h1><p>Cada área tem seu próprio feed. Entre, tire dúvidas e responda quem está aprendendo o que você já sabe.</p></div>
  <div class="areas-grid">${AREAS.map(a => {
    const ps = S.posts.filter(p => p.area === a.id);
    const open = ps.filter(p => !p.answers.length).length;
    return `<article class="card area-card" style="--c:${a.color}" data-go="#/area/${a.id}">
      ${ic("right").replace('data-i="right"','data-i="right" class="go"')}
      <span class="area-ico lg" style="--c:${a.color}">${esc(a.glyph)}</span>
      <h3><a href="#/area/${a.id}" aria-label="Abrir área: ${esc(a.name)}">${a.name}</a></h3><p>${a.desc}</p>
      <div class="area-stats"><span>${plural(ps.length, "publicação", "publicações")}</span><span>${plural(ps.reduce((s,p)=>s+p.answers.length,0), "resposta", "respostas")}</span>${open ? `<span style="color:#b45309">${plural(open, "sem resposta", "sem respostas")}</span>` : ""}</div>
      <button class="area-follow" data-act="follow-area" data-id="${a.id}">${(S.followedAreas || []).includes(a.id) ? "✓ Seguindo" : "+ Seguir área"}</button>
    </article>`; }).join("")}</div>`;
}
function viewAbout() {
  const users = Object.keys(S.users).length, answers = S.posts.reduce((s,p)=>s+p.answers.length,0);
  return `<section class="about-hero">
    <img src="assets/logo.png" alt="Logotipo do Prisma" />
    <div class="eyebrow">Sobre o projeto</div>
    <h1>Toda dúvida tem <span class="rainbow-text">muitas cores</span>.</h1>
    <p>O Prisma é uma rede social de estudos onde estudantes compartilham conhecimento entre si — como um fórum ou uma timeline, mas feito para aprender. Pergunte, responda, ensine técnicas e mostre descobertas de qualquer matéria.</p>
    <div class="spectrum"></div>
    <div class="hero-stats" style="justify-content:center"><span><b>${S.posts.length}</b> discussões</span><span class="sep"></span><span><b>${answers}</b> respostas</span><span class="sep"></span><span><b>${users}</b> estudantes</span><span class="sep"></span><span><b>${AREAS.length}</b> áreas</span></div>
  </section>
  <div class="about-grid">
    <div class="card about-card"><div class="num">01 · PERGUNTE</div><h3>Sem vergonha de não saber</h3><p>Publique sua dúvida na área certa — de Matemática a Educação Física. Escreva fórmulas com <span class="no-math">$...$</span> e receba explicações de outros estudantes.</p></div>
    <div class="card about-card"><div class="num">02 · ENSINE</div><h3>Explicar também é aprender</h3><p>Responda perguntas, compartilhe técnicas e descobertas. Respostas úteis somam pontos e ajudam a comunidade.</p></div>
    <div class="card about-card"><div class="num">03 · ASSISTA</div><h3>Microaulas com conversa</h3><p>Vídeos verticais trazem resumo, fórmula, comentários e um microdesafio cronometrado. Depois, leve a discussão para o feed ou publique sua própria aula.</p></div>
    <div class="card about-card"><div class="num">04 · ILUMINE</div><h3>Com a Prisma IA</h3><p>A IA dá uma primeira explicação, propõe analogias e exercícios parecidos e conecta respostas a discussões e microaulas relacionadas.</p></div>
  </div>
  <div class="about-split">
    <div class="card"><h3>Pontos e recompensas internas</h3><p style="color:var(--muted);margin:0 0 10px">Ajudar rende pontos e libera personalizações dentro do Prisma — sem promessas de bônus externos.</p>
      <table class="points-table"><tr><td>Responder uma pergunta</td><td>+3</td></tr><tr><td>Ter sua resposta aceita pelo autor</td><td>+10</td></tr><tr><td>Cada voto positivo na sua resposta</td><td>+2</td></tr><tr><td>Acertar o microdesafio de vídeo</td><td>+5</td></tr><tr><td>Fazer uma réplica numa resposta</td><td>+1</td></tr></table>
      <p class="reward-explain">30 pts: capa extra · 60 pts: nova capa · 100 pts: selo Mentor e borda animada no avatar.</p></div>
    <div class="card"><h3>Nossos valores</h3>
      <div class="values">
        <div class="value"><span style="background:#ef4444"></span><p><b>Respeito acima de tudo.</b> Ninguém nasce sabendo; toda pergunta é válida.</p></div>
        <div class="value"><span style="background:#eab308"></span><p><b>Diversidade de saberes.</b> Valorizamos o conhecimento de todas as culturas — inclusive a etnomatemática.</p></div>
        <div class="value"><span style="background:#22c55e"></span><p><b>Explicar, não só responder.</b> Mostre o caminho, não apenas o resultado.</p></div>
        <div class="value"><span style="background:#3b82f6"></span><p><b>Aprendizado de pessoa para pessoa.</b> Estudantes ajudando estudantes.</p></div>
        <div class="value"><span style="background:#8b5cf6"></span><p><b>Matriz aberta.</b> Novas áreas podem surgir conforme a comunidade cresce.</p></div>
      </div></div>
  </div>
  <div style="text-align:center;margin:36px 0 10px"><a class="btn btn-dark btn-lg" href="#/explorar">${ic("compass")}Começar a explorar</a></div>`;
}
function viewProfile(key, params) {
  const u = S.users[key];
  if (!u) return viewNotFound();
  const own = key === S.me;
  const st = userPoints(key);
  const posts = S.posts.filter(p => p.author === key).sort((a,b)=>b.created-a.created);
  const answers = [];
  S.posts.forEach(p => p.answers.forEach(a => { if (a.author === key) answers.push({ p, a }); }));
  answers.sort((x,y)=>y.a.created-x.a.created);
  const rankPos = computeRank().findIndex(r => r.key === key);
  const medals = [
    ["🌱","Primeiro passo", posts.length + answers.length > 0],
    ["💬","Primeira resposta", answers.length > 0],
    ["✅","Resposta aceita", st.accepted > 0],
    ["🔥","Post com 10+ votos", posts.some(p => p.votes >= 10)],
    ["✨","Top 5 do ranking", rankPos > -1 && rankPos < 5],
    ["🏆","50 pontos", st.pts >= 50],
    ["🧭","Mentor do Prisma", st.pts >= 100]
  ];
  const videos = REELS.filter(r => r.author === key).sort((a,b) => (b.created || 0) - (a.created || 0));
  const tabs = [["posts", `Posts (${posts.length})`], ["videos", `Vídeos (${videos.length})`], ["answers", `Respostas (${answers.length})`]];
  if (!tabs.some(t => t[0] === UI.profileTab)) UI.profileTab = "posts";
  let tabContent = "";
  if (UI.profileTab === "posts") tabContent = posts.length ? posts.map(p => postCard(p)).join("") : `<div class="card empty"><div class="big">📝</div><h4>Nenhuma publicação ainda</h4>${own ? `<button class="btn btn-dark" data-act="compose">${ic("plus")}Publicar a primeira</button>` : ""}</div>`;
  else if (UI.profileTab === "videos") tabContent = videos.length ? videos.map(r => `<a class="card profile-video" href="#/videos?reel=${encodeURIComponent(r.id)}"><img src="${esc(r.poster)}" alt="Pôster da microaula" loading="lazy" /><span><small>${esc(AREA[r.area].name)} · ${esc(r.duration)}</small><b>${esc(r.title)}</b><em>${esc(r.hook || "Microaula compartilhada no Prisma")}</em></span>${ic("play")}</a>`).join("") : `<div class="card empty"><div class="big">🎬</div><h4>Nenhuma microaula publicada</h4>${own ? `<button class="btn btn-dark" data-act="compose" data-kind="video">${ic("plus")}Publicar uma microaula</button>` : ""}</div>`;
  else if (UI.profileTab === "answers") tabContent = answers.length ? answers.map(({p,a}) => `<a class="card mini-answer" href="#/post/${p.id}" aria-label="Abrir publicação respondida: ${esc(p.title)}"><small>${a.accepted ? "✅ Resposta aceita · " : ""}${ago(a.created)} · ${AREA[p.area].name} · ${a.votes} votos</small><b>${esc(p.title)}</b><p>${esc(plain(a.body))}</p></a>`).join("") : `<div class="card empty"><div class="big">💬</div><h4>Nenhuma resposta ainda</h4>${own ? `<a class="btn btn-dark" href="#/explorar?f=sem-resposta">Ajudar alguém</a>` : ""}</div>`;
  else tabContent = `<div class="card empty"><div class="big">📓</div><h4>Seu caderno está em Salvos</h4><a class="btn btn-dark" href="#/salvos">Abrir Salvos</a></div>`;
  setTimeout(() => { if (own && params && params.get("edit")) openProfileEditor(); }, 0);
  return `<div class="layout two"><section>
    <div class="card profile-card">
      <div class="cover" style="--cover:${COVERS[u.cover || 0]}"></div>
      <div class="profile-body">
        <div class="profile-top">
          ${avatar(key, "xl")}
          <div class="info"><h1>${esc(u.name)} <span class="level">${level(st.pts)}</span></h1><span class="handle">@${esc(u.handle)}${rankPos > -1 ? ` · #${rankPos + 1} no ranking geral` : ""}</span></div>
          ${own ? `<button class="btn btn-light" data-act="edit-profile">${ic("pen")}Personalizar perfil</button>` : `<button class="btn btn-dark" data-act="compose" data-mention="${esc(u.handle)}">${ic("msg")}Pedir ajuda</button>`}
        </div>
        ${u.bio ? `<p class="bio">${esc(u.bio)}</p>` : ""}
        <div class="meta-line">${u.school ? `<span>${ic("school")}${esc(u.school)}</span>` : ""}${u.city ? `<span>${ic("pin")}${esc(u.city)}</span>` : ""}</div>
        ${u.favs && u.favs.length ? `<div class="fav-areas">${u.favs.filter(f=>AREA[f]).map(f => `<a class="badge area" style="--c:${AREA[f].color}" href="#/area/${f}">${esc(AREA[f].glyph)}&nbsp;${AREA[f].name}</a>`).join("")}</div>` : ""}
        <div class="stats-row">
          <div class="stat"><b>${st.pts}</b><small>pontos</small></div>
          <div class="stat"><b>${posts.length}</b><small>publicações</small></div>
          <div class="stat"><b>${answers.length}</b><small>respostas</small></div>
          <div class="stat"><b>${st.accepted}</b><small>aceitas</small></div>
        </div>
      </div>
    </div>
    <div class="card widget" style="margin-bottom:20px"><div class="w-title">${ic("trophy")}Conquistas</div><p class="w-sub">Marcos de quem aprende e ensina no Prisma.</p>
      <div class="badges-earned">${medals.map(([e,l,ok]) => `<span class="medal ${ok ? "" : "locked"}" title="${ok ? "Conquistado" : "Bloqueado"}">${e} ${l}</span>`).join("")}</div>
      <div class="profile-rewards"><b>Recompensas por pontos</b><span>30 pts: capa azul · 60 pts: capa verde · 100 pts: capa violeta + selo Mentor e avatar animado.</span><div class="reward-meter"><i style="width:${Math.min(100, st.pts)}%"></i></div><small>${st.pts} / 100 pts ${st.pts >= 100 ? "· Todas as recompensas liberadas" : "· Continue ajudando para desbloquear"}</small></div>
    </div>
    <div class="profile-tabs">${tabs.map(([k,l]) => `<button data-act="ptab" data-v="${k}" class="${UI.profileTab === k ? "active" : ""}">${l}</button>`).join("")}</div>
    <div class="feed">${tabContent}</div>
  </section>${rightSide()}</div>`;
}
function viewPost(id) {
  const p = findPost(id);
  if (!p) return viewNotFound();
  if (!S.viewed[id]) { S.viewed[id] = 1; p.views++; save(); }
  const a = AREA[p.area], u = userByKey(p.author), own = p.author === S.me;
  const voted = S.votes[p.id] === 1, saved = S.saved.includes(p.id);
  const answers = p.answers.slice().sort((x, y) => (y.accepted - x.accepted) || (y.votes - x.votes) || (x.created - y.created));
  const visibleAnswers = UI.answerStyle === "all" ? answers : answers.filter(x => (x.style || "formal") === UI.answerStyle);
  const answerStyleFilters = `<div class="answer-style-filter"><span>Abordagens</span><button data-act="answer-filter" data-v="all" class="${UI.answerStyle === "all" ? "active" : ""}">Todas</button>${Object.entries(ANSWER_STYLES).map(([k,v]) => `<button data-act="answer-filter" data-v="${k}" class="style-${k} ${UI.answerStyle === k ? "active" : ""}">${v.icon} ${v.label} <small>${answers.filter(a => (a.style || "formal") === k).length}</small></button>`).join("")}</div>`;
  const typeBadge = p.type === "duvida" ? (isSolved(p) ? `<span class="badge solved">${ic("check")}Resolvida</span>` : `<span class="badge open">${ic("help")}Dúvida aberta</span>`) : `<span class="badge type ${p.type}">${TYPES[p.type].label}</span>`;
  return `<div class="layout">${leftSide({ area: p.area })}
  <section>
    <a class="back" href="#/explorar" data-act="back">${ic("left")}Voltar</a>
    <article class="card detail">
      <div class="badges">${typeBadge}<a class="badge area" style="--c:${a.color}" href="#/area/${a.id}">${esc(a.glyph)}&nbsp;${a.name}</a></div>
      <h1>${esc(p.title)}</h1>
      <div class="content md">${md(p.body)}</div>
      ${p.attachment ? `<img class="content-attachment detail-attachment" src="${esc(p.attachment)}" alt="${esc(p.attachmentAlt || "Imagem anexada à publicação")}" />` : ""}
      ${p.tags.length ? `<div class="tags" style="margin-top:14px">${p.tags.map(t => `<a class="tag" href="#/explorar?tag=${encodeURIComponent(t)}">#${esc(t)}</a>`).join("")}</div>` : ""}
      <div class="detail-meta">
        <a class="author" href="#/u/${p.author}">${avatar(p.author)}<span><b>${esc(u.name)}</b><br><small>@${esc(u.handle)} · ${ago(p.created)} · ${p.views} visualizações</small></span></a>
        <div class="actions">
          <button class="act vote ${voted ? "on" : ""}" data-act="vote-post" data-id="${p.id}" aria-label="${voted ? "Remover voto na" : "Votar na"} publicação: ${esc(p.title)}" aria-pressed="${voted}">${ic("up")}${p.votes}</button>
          <button class="act ${saved ? "saved" : ""}" data-act="save" data-id="${p.id}" aria-label="${saved ? "Remover dos salvos" : "Salvar"} publicação: ${esc(p.title)}" aria-pressed="${saved}">${ic("bookmark")}${saved ? "Salvo" : "Salvar"}</button>
          <button class="act" data-act="share" data-id="${p.id}" aria-label="Compartilhar publicação: ${esc(p.title)}">${ic("share")}Compartilhar</button>
          <button class="act" data-act="ask-ai" data-id="${p.id}" title="Pedir para a Prisma IA" aria-label="Pedir à Prisma IA sobre a publicação: ${esc(p.title)}">${ic("sparkles")}IA</button>
          ${own ? `<button class="act" data-act="delete-post" data-id="${p.id}" title="Excluir" aria-label="Excluir publicação: ${esc(p.title)}">${ic("trash")}</button>` : ""}
        </div>
      </div>
    </article>
    <div class="answers-head"><h2>${plural(p.answers.length, "resposta", "respostas")}</h2>${own && p.type === "duvida" && p.answers.length && !isSolved(p) ? `<small style="color:var(--muted)">Marque a resposta que mais te ajudou ✅</small>` : ""}</div>
    ${answerStyleFilters}
    ${visibleAnswers.length ? visibleAnswers.map(ans => answerCard(p, ans)).join("") : `<div class="card empty compact-empty"><h4>Nenhuma resposta nesta abordagem</h4><p>Troque o filtro ou seja a primeira pessoa a responder assim.</p></div>`}
    <div class="card answer-box" id="answerBox">
      <h3>${p.type === "duvida" ? "Sua resposta" : "Comentar / complementar"}</h3>
      <p>Explique o caminho, não só o resultado. Use **negrito**, \`código\`, listas com "- " e <span class="no-math">$fórmulas$</span>. Responder vale <b>+3 pts</b>.</p>
      <form data-form="answer" data-id="${p.id}" data-style="formal">
        <div class="answer-style-pick"><span>Como vai explicar?</span>${Object.entries(ANSWER_STYLES).map(([k,v]) => `<button type="button" data-act="answer-style" data-v="${k}" class="${k === "formal" ? "active" : ""}">${v.icon} ${v.label}</button>`).join("")}</div>
        <textarea class="textarea" id="aBody" name="body" aria-label="Escreva sua explicação" placeholder="Escreva sua explicação..." required></textarea>
        ${mathToolbar("aBody")}
        <div class="field answer-image-field"><label for="aImage">Anexar imagem</label><input id="aImage" class="input file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-image-input data-preview="aImagePreview" /><div class="field"><label for="aImageAlt">Descrição da imagem (texto alternativo, opcional)</label><input id="aImageAlt" name="imageAlt" class="input" maxlength="300" placeholder="Descreva o que é importante na imagem" /></div><div class="image-preview" id="aImagePreview" hidden></div><small class="help">Prévia incluída antes do envio · limite de 900 KB.</small></div>
        <div class="preview-box content" id="ansPreview"></div>
        <div class="row-end"><span class="hint">Respondendo como <b>${esc(me().name)}</b></span><button type="button" class="btn btn-ghost btn-sm" data-act="toggle-preview">Pré-visualizar</button><button class="btn btn-dark btn-sm">${ic("send")}Publicar resposta</button></div>
      </form>
    </div>
  </section>${rightSide()}</div>`;
}
function answerCard(p, ans) {
  const u = userByKey(ans.author), vk = S.votes[ans.id] || 0;
  const canAccept = p.author === S.me && p.type === "duvida" && ans.author !== S.me;
  const style = ANSWER_STYLES[ans.style || "formal"] || ANSWER_STYLES.formal;
  return `<div class="card answer style-${ans.style || "formal"} ${ans.accepted ? "accepted" : ""}" id="ans-${ans.id}">
    ${ans.accepted ? `<div class="accepted-tag">${ic("check")}Resposta aceita pelo autor</div>` : ""}
    <div class="answer-grid">
      <div class="vcol">
        <button class="vbtn ${vk === 1 ? "on" : ""}" data-act="vote-ans" data-post="${p.id}" data-id="${ans.id}" data-v="1" title="Útil" aria-label="${vk === 1 ? "Remover voto útil da resposta" : "Marcar resposta como útil"}" aria-pressed="${vk === 1}">${ic("up")}</button>
        <span class="vcount" aria-label="${ans.votes} votos">${ans.votes}</span>
        <button class="vbtn ${vk === -1 ? "on" : ""}" data-act="vote-ans" data-post="${p.id}" data-id="${ans.id}" data-v="-1" title="Não ajudou" aria-label="${vk === -1 ? "Remover voto de não ajudou" : "Indicar que a resposta não ajudou"}" aria-pressed="${vk === -1}">${ic("down")}</button>
      </div>
      <div style="min-width:0">
        <div class="ans-top"><a class="author" href="#/u/${ans.author}">${avatar(ans.author,"sm")}<b>${esc(u.name)}</b><small>@${esc(u.handle)} · ${ago(ans.created)}</small></a><span class="approach-badge approach-${ans.style || "formal"}">${style.icon} ${style.label}</span></div>
        <div class="content md">${md(ans.body)}</div>
        ${ans.attachment ? `<img class="content-attachment answer-attachment" src="${esc(ans.attachment)}" alt="${esc(ans.attachmentAlt || "Imagem anexada à resposta")}" loading="lazy" />` : ""}
        <div class="ans-actions">
          <button class="act" data-act="reply-toggle" data-id="${ans.id}">${ic("reply")}Réplica${ans.replies.length ? ` (${ans.replies.length})` : ""}</button>
          ${canAccept ? `<button class="act" data-act="accept" data-post="${p.id}" data-id="${ans.id}" style="${ans.accepted ? "color:var(--green)" : ""}">${ic("ok")}${ans.accepted ? "Aceita" : "Aceitar resposta"}</button>` : ""}
          ${ans.author === S.me ? `<button class="act" data-act="delete-ans" data-post="${p.id}" data-id="${ans.id}">${ic("trash")}</button>` : ""}
        </div>
        ${ans.replies.length ? `<div class="replies">${ans.replies.map(r => `<div class="reply"><a class="author" href="#/u/${r.author}">${avatar(r.author,"sm")}<b>${esc(userByKey(r.author).name)}</b></a>${esc(r.body)} <small style="color:var(--soft)">· ${ago(r.created)}</small></div>`).join("")}</div>` : ""}
        <form class="reply-form" data-form="reply" data-post="${p.id}" data-id="${ans.id}" hidden>
          <input name="body" aria-label="Escreva uma réplica" placeholder="Escreva uma réplica (+1 pt)..." autocomplete="off" required /><button class="btn btn-dark btn-sm">Enviar</button>
        </form>
      </div>
    </div>
  </div>`;
}
const viewNotFound = () => `<div class="card empty" style="max-width:520px;margin:40px auto"><div class="big">🌫️</div><h4>Página não encontrada</h4><p>Essa luz se perdeu no prisma.</p><a class="btn btn-dark" href="#/inicio">Voltar ao início</a></div>`;

/* ---------- Router ---------- */
function parseHash() {
  const h = location.hash.replace(/^#\/?/, "") || "inicio";
  const [path, qs] = h.split("?");
  return { parts: path.split("/").filter(Boolean), params: new URLSearchParams(qs || "") };
}
let lastRoute = "";
let reelObserver = null;
function updateReelPlayButton(card, paused) {
  const btn = card && card.querySelector('[data-act="video-toggle"]');
  if (!btn) return;
  btn.innerHTML = ic(paused ? "play" : "pause");
  btn.setAttribute("aria-label", paused ? "Reproduzir vídeo" : "Pausar vídeo");
  btn.classList.toggle("is-paused", paused);
}
function markReelView(id) {
  if (S.reelActivity.seen[id]) return;
  S.reelActivity.seen[id] = true;
  S.reelActivity.views[id] = (S.reelActivity.views[id] || 0) + 1;
  save();
  const r = reelById(id), counter = $(`[data-reel-views="${id}"]`);
  if (r && counter) counter.textContent = formatCount(r.views + S.reelActivity.views[id]);
}
function initReelVideos() {
  if (reelObserver) { reelObserver.disconnect(); reelObserver = null; }
  const cards = $$("[data-reel-card]", $("#app"));
  if (!cards.length) return;
  cards.forEach(card => {
    const video = $("video", card);
    if (!video) return;
    video.addEventListener("play", () => updateReelPlayButton(card, false));
    video.addEventListener("pause", () => updateReelPlayButton(card, true));
    video.addEventListener("timeupdate", () => updateReelCaption(card));
    video.addEventListener("loadedmetadata", () => updateReelCaption(card));
  });
  const enter = (card) => {
    const id = card.dataset.reel, video = $("video", card);
    UI.activeReelId = id; activateVideoPanel(id);
    markReelView(id);
    if (video) video.play().catch(() => updateReelPlayButton(card, true));
  };
  const leave = (card) => { const video = $("video", card); if (video && !video.paused) video.pause(); };
  if ("IntersectionObserver" in window) {
    reelObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      const card = entry.target.closest("[data-reel-card]");
      if (!card) return;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.38) enter(card);
      else leave(card);
    }), { threshold: [0, 0.38, 0.65] });
    cards.forEach(card => { const stage = $(".reel-screen", card); if (stage) reelObserver.observe(stage); });
  } else enter(cards[0]);
}
function render(keepScroll = false) {
  if (challengeInterval) { clearInterval(challengeInterval); challengeInterval = null; UI.challenge = null; }
  const { parts, params } = parseHash();
  const [r, id] = parts;
  if (reelObserver) { reelObserver.disconnect(); reelObserver = null; }
  $$(".reel-video", $("#app")).forEach(v => { if (!v.paused) v.pause(); });
  let html, nav = r;
  switch (r) {
    case "inicio": html = viewHome(); break;
    case "explorar": html = viewExplore(params); break;
    case "videos": html = viewVideos(params); break;
    case "area": html = viewArea(id); nav = "areas"; break;
    case "areas": html = viewAreas(); break;
    case "salvos": html = viewNotebook(params); break;
    case "minhas": html = viewExplore(new URLSearchParams("f=minhas")); nav = "perfil"; break;
    case "sobre": html = viewAbout(); break;
    case "perfil": html = viewProfile(S.me, params); break;
    case "u": html = viewProfile(Object.keys(S.users).find(k => k === id || S.users[k].handle === id), params); nav = id === S.me ? "perfil" : ""; break;
    case "post": html = viewPost(id); nav = ""; break;
    default: html = viewNotFound();
  }
  if (r === "explorar" && params.get("f") === "salvas") nav = "salvos";
  const app = $("#app");
  const y = window.scrollY;
  app.innerHTML = html;
  hydrateIcons(app);
  renderMath(app);
  $$("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === nav));
  const q = params.get("q"); $("#searchInput").value = r === "explorar" && q ? q : "";
  const route = location.hash;
  if (keepScroll) window.scrollTo(0, y);
  else if (route !== lastRoute) window.scrollTo(0, 0);
  lastRoute = route;
  refreshHeader();
  if (r === "videos") {
    initReelVideos();
    const sharedReel = params.get("reel");
    if (sharedReel) setTimeout(() => document.getElementById("reel-" + sharedReel)?.scrollIntoView({ behavior: "smooth", block: "start" }), 90);
  }
}
const rerender = () => render(true);
function refreshFeed() {
  const w = $("#feedWrap");
  if (!w) return rerender();
  rerender();
}
function refreshHeader() {
  const u = me();
  [$("#meAvatar"), $("#ddAvatar")].forEach(el => { el.textContent = initials(u.name); el.style.setProperty("--g", GRADS[u.grad % GRADS.length]); });
  $("#ddName").textContent = u.name; $("#ddHandle").textContent = "@" + u.handle;
}

/* ---------- Modais ---------- */
function openModal(html, onMount) {
  modalReturnFocus = document.activeElement;
  const m = $("#modal"); m.innerHTML = html; hydrateIcons(m);
  m.setAttribute("aria-label", m.querySelector("h2")?.textContent || "Janela do Prisma");
  $("#modalWrap").classList.add("open"); document.body.style.overflow = "hidden";
  onMount && onMount(m);
  setTimeout(() => {
    if (m.contains(document.activeElement)) return;
    m.querySelector('button:not([disabled]),[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])')?.focus();
  }, 60);
}
function closeModal() {
  const wasOpen = $("#modalWrap").classList.contains("open");
  $("#modalWrap").classList.remove("open"); document.body.style.overflow = "";
  if (wasOpen && modalReturnFocus?.isConnected) modalReturnFocus.focus();
}

function openReelComments(id) {
  const r = reelById(id);
  if (!r) return;
  const comments = reelComments(id).sort((a,b) => b.created - a.created);
  const list = comments.length ? comments.map(c => `<article class="reel-comment">${avatar(c.author,"sm")}<div><div class="comment-author"><b>${esc(userByKey(c.author).name)}</b><small>@${esc(userByKey(c.author).handle)} · ${ago(c.created)}</small></div><p>${esc(c.body)}</p></div></article>`).join("") : `<div class="comment-empty"><span>💬</span><b>Comece a conversa</b><small>Compartilhe uma dúvida ou complemente a microaula.</small></div>`;
  openModal(`<div class="modal-head"><div><h2>Conversa da microaula</h2><small class="modal-subtitle">${esc(r.title)} · ${esc(AREA[r.area].name)}</small></div><button class="icon-btn" data-act="close-modal" aria-label="Fechar">${ic("x")}</button></div>
    <div class="modal-body reel-comments-body">
      <div class="reel-comments-list">${list}</div>
      <form class="reel-comment-form" data-form="reel-comment" data-id="${r.id}">
        ${avatar(S.me,"sm")}<textarea class="textarea" name="body" aria-label="Escreva um comentário ou uma pergunta" maxlength="400" placeholder="Escreva um comentário ou uma pergunta..." required></textarea>
        <button class="btn btn-dark btn-sm" aria-label="Enviar comentário">${ic("send")}</button>
      </form>
    </div>`, m => setTimeout(() => m.querySelector("textarea")?.focus(), 50));
}

function mathToolbar(target) {
  const items = [
    { label:"a⁄b", title:"Inserir fração", value:"$\\frac{}{}$", offset:7 },
    { label:"x²", title:"Inserir potência", value:"^{}", offset:2 },
    { label:"√x", title:"Inserir raiz", value:"\\sqrt{}", offset:6 },
    { label:"xₙ", title:"Inserir subscrito", value:"_{}", offset:2 }
  ];
  return `<div class="math-toolbar" aria-label="Atalhos matemáticos">${items.map(x => `<button type="button" data-act="insert-math" data-target="${target}" data-value="${esc(x.value)}" data-offset="${x.offset}" title="${x.title}">${x.label}</button>`).join("")}<small>Atalhos LaTeX</small></div>`;
}
function openComposer(preset = {}) {
  let type = preset.type || "duvida", kind = preset.kind || "post";
  const area = preset.area || (parseHash().parts[0] === "area" ? parseHash().parts[1] : "matematica");
  openModal(`
    <div class="modal-head"><h2>Compartilhar no Prisma</h2><button class="icon-btn" data-act="close-modal">${ic("x")}</button></div>
    <form class="modal-body" data-form="compose">
      <div class="field"><label>O que você quer publicar?</label><div class="publish-kind"><button type="button" data-kind="post" class="${kind === "post" ? "active" : ""}">${ic("file")}Publicação</button><button type="button" data-kind="video" class="${kind === "video" ? "active" : ""}">${ic("play")}Microaula</button></div></div>
      <div class="field post-only"><label>Tipo de publicação</label><div class="type-pick">${Object.entries(TYPES).map(([k,t]) => `<button type="button" data-type="${k}" class="${k === type ? "active" : ""}"><b>${t.label}</b><small>${t.desc}</small></button>`).join("")}</div></div>
      <div class="grid2">
        <div class="field"><label for="cArea">Área</label><select id="cArea" name="area" class="select" style="width:100%;height:44px">${AREAS.map(a => `<option value="${a.id}" ${a.id === area ? "selected" : ""}>${a.name}</option>`).join("")}</select></div>
        <div class="field"><label for="cTags">Tags (separe por vírgula)</label><input id="cTags" name="tags" class="input" placeholder="ENEM, Funções, Python" value="${esc(preset.tags || "")}" /></div>
      </div>
      <div class="field"><label id="cTitleLabel" for="cTitle">Título</label><input id="cTitle" name="title" class="input" maxlength="140" placeholder="Ex.: Como resolver equações do 2º grau?" value="${esc(preset.title || "")}" required /></div>
      <div class="field"><label id="cBodyLabel" for="cBody">Detalhes</label><textarea id="cBody" name="body" class="textarea" placeholder="Explique o que você já tentou, onde travou ou o que descobriu. Use fórmulas LaTeX." required>${esc(preset.body || "")}</textarea>
        ${mathToolbar("cBody")}
        <div class="preview-box content" id="cPreview"></div>
        <div class="help">Formatação: **negrito**, código, listas com "- " e matemática entre <span class="no-math">$...$</span>.</div></div>
      <div class="field post-only"><label for="cImage">Anexar imagem</label><input id="cImage" class="input file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-image-input data-preview="cImagePreview" /><div class="field"><label for="cImageAlt">Descrição da imagem (texto alternativo, opcional)</label><input id="cImageAlt" name="imageAlt" class="input" maxlength="300" placeholder="Descreva o que é importante na imagem" /></div><div class="image-preview" id="cImagePreview" hidden></div><small class="help">Veja a prévia antes de publicar. Limite de 900 KB.</small></div>
      <div class="field video-only"><label for="cVideo">Vídeo da microaula</label><input id="cVideo" name="videoFile" class="input file-input" type="file" accept="video/mp4,video/webm,video/quicktime,video/*" data-video-input data-preview="cVideoPreview" /><div class="video-upload-preview" id="cVideoPreview" hidden></div><small class="help">Envie um vídeo curto de até 1,5 MB. Ele será salvo neste navegador.</small></div>
      <div class="row-end"><span class="hint">Publicando como <b>${esc(me().name)}</b></span><button type="button" class="btn btn-ghost" data-act="toggle-preview" data-target="cPreview">Pré-visualizar</button><button class="btn btn-dark">${ic("send")}Publicar</button></div>
    </form>`, m => {
      const f = m.querySelector("form");
      const syncKind = () => {
        f.dataset.publishKind = kind;
        m.querySelectorAll("[data-kind]").forEach(b => b.classList.toggle("active", b.dataset.kind === kind));
        m.querySelectorAll(".post-only").forEach(x => x.hidden = kind === "video");
        m.querySelectorAll(".video-only").forEach(x => x.hidden = kind !== "video");
        const file = m.querySelector("[data-video-input]"); if (file) file.required = kind === "video";
        $("#cTitleLabel").textContent = kind === "video" ? "Título da microaula" : "Título";
        $("#cBodyLabel").textContent = kind === "video" ? "Resumo e explicação" : "Detalhes";
        $("#cTitle").placeholder = kind === "video" ? "Ex.: Lei de Ohm em 30 segundos" : "Ex.: Como resolver equações do 2º grau?";
        $("#cBody").placeholder = kind === "video" ? "Resuma a ideia e explique o que o vídeo ensina." : "Explique o que você já tentou, onde travou ou o que descobriu.";
      };
      m.querySelectorAll("[data-kind]").forEach(b => b.onclick = () => { kind = b.dataset.kind; syncKind(); });
      m.querySelectorAll(".type-pick button").forEach(b => b.onclick = () => { type = b.dataset.type; m.querySelectorAll(".type-pick button").forEach(x => x.classList.toggle("active", x === b)); f.dataset.type = type; });
      f.dataset.type = type; f.dataset.discussionReel = preset.discussionReel || ""; syncKind();
      setTimeout(() => $("#cTitle").focus(), 50);
    });
}

function openProfileEditor() {
  const u = me();
  const points = userPoints(S.me).pts;
  let grad = u.grad, cover = u.cover || 0, favs = [...(u.favs || [])];
  openModal(`
    <div class="modal-head"><h2>Personalizar perfil</h2><button class="icon-btn" data-act="close-modal">${ic("x")}</button></div>
    <form class="modal-body" data-form="profile">
      <div class="card profile-card" style="box-shadow:none;margin-bottom:16px">
        <div class="cover" id="pvCover" style="height:90px;--cover:${COVERS[cover]}"></div>
        <div style="padding:0 16px 14px;display:flex;align-items:flex-end;gap:12px;margin-top:-30px">
          <span class="avatar" id="pvAvatar" style="width:64px;height:64px;font-size:22px;border:4px solid #fff;--g:${GRADS[grad]}">${esc(initials(u.name))}</span>
          <div style="padding-bottom:4px"><b id="pvName">${esc(u.name)}</b><br><small style="color:var(--muted)" id="pvHandle">@${esc(u.handle)}</small></div>
        </div>
      </div>
      <div class="grid2">
        <div class="field"><label for="profileName">Nome</label><input id="profileName" class="input" name="name" value="${esc(u.name)}" maxlength="40" required /></div>
        <div class="field"><label for="profileHandle">Usuário</label><input id="profileHandle" class="input" name="handle" value="${esc(u.handle)}" maxlength="20" pattern="[A-Za-z0-9_\\.]+" required /></div>
      </div>
      <div class="field"><label for="profileBio">Bio</label><textarea id="profileBio" class="textarea" name="bio" style="min-height:70px" maxlength="160">${esc(u.bio || "")}</textarea></div>
      <div class="grid2">
        <div class="field"><label for="profileSchool">Escola / curso</label><input id="profileSchool" class="input" name="school" value="${esc(u.school || "")}" /></div>
        <div class="field"><label for="profileCity">Cidade</label><input id="profileCity" class="input" name="city" value="${esc(u.city || "")}" /></div>
      </div>
      <div class="field"><label>Cor do avatar</label><div class="swatches" id="gradSw">${GRADS.map((g,i) => `<button type="button" class="swatch ${i === grad ? "active" : ""}" data-i="${i}" style="background:${g}" aria-label="Cor ${i+1}"></button>`).join("")}</div></div>
      <div class="field"><label>Capa · desbloqueie com pontos</label><div class="swatches" id="coverSw">${COVERS.map((c,i) => { const need = COVER_UNLOCKS[i], locked = need != null && points < need && i !== cover; return `<button type="button" class="swatch wide ${i === cover ? "active" : ""} ${locked ? "locked" : ""}" data-i="${i}" style="background:${c}" aria-label="Capa ${i+1}${need ? ` · ${need} pontos` : ""}" title="${need ? (locked ? `Disponível com ${need} pts` : `Desbloqueada com ${need} pts`) : "Capa padrão"}" ${locked ? "disabled" : ""}>${locked ? "🔒" : ""}</button>`; }).join("")}</div></div>
      <div class="field"><label>Áreas favoritas</label><div class="chip-select" id="favSel">${AREAS.map(a => `<button type="button" data-a="${a.id}" class="${favs.includes(a.id) ? "active" : ""}">${esc(a.glyph)} ${a.name}</button>`).join("")}</div></div>
      <div class="row-end"><button type="button" class="btn btn-ghost" data-act="close-modal">Cancelar</button><button class="btn btn-dark">Salvar perfil</button></div>
    </form>`, (m) => {
      const f = m.querySelector("form");
      const upd = () => { $("#pvName").textContent = f.name.value || "—"; $("#pvHandle").textContent = "@" + f.handle.value; $("#pvAvatar").textContent = initials(f.name.value || "?"); };
      f.name.oninput = upd; f.handle.oninput = upd;
      $$("#gradSw .swatch", m).forEach(b => b.onclick = () => { grad = +b.dataset.i; $$("#gradSw .swatch", m).forEach(x => x.classList.toggle("active", x === b)); $("#pvAvatar").style.setProperty("--g", GRADS[grad]); f.dataset.grad = grad; });
      $$("#coverSw .swatch", m).forEach(b => b.onclick = () => { cover = +b.dataset.i; $$("#coverSw .swatch", m).forEach(x => x.classList.toggle("active", x === b)); $("#pvCover").style.setProperty("--cover", COVERS[cover]); f.dataset.cover = cover; });
      $$("#favSel button", m).forEach(b => b.onclick = () => { const id = b.dataset.a; favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id]; b.classList.toggle("active"); f.dataset.favs = favs.join(","); });
      f.dataset.grad = grad; f.dataset.cover = cover; f.dataset.favs = favs.join(",");
    });
}

function mediaFits(data) {
  try { return JSON.stringify(S).length + String(data).length < 2_400_000; } catch(e) { return false; }
}

/* ---------- Ações ---------- */
document.addEventListener("click",  (e) => {
  const actEl = e.target.closest("[data-act]");
  const stopEl = e.target.closest("[data-stop]");
  // dropdown
  if (!e.target.closest(".usermenu")) { $("#userDropdown").classList.remove("open"); $("#avatarBtn").setAttribute("aria-expanded", "false"); }
  if (e.target === $("#modalWrap")) return closeModal();

  if (actEl && actEl.tagName !== "SELECT") {
    const act = actEl.dataset.act, id = actEl.dataset.id;
    e.preventDefault(); e.stopPropagation();
    handleAction(act, actEl, id);
    return;
  }
  if (stopEl) return; // links internos dos cards
  const go = e.target.closest("[data-go]");
  if (go && !e.target.closest("a,button,input,textarea,select,form")) location.hash = go.dataset.go;
});
document.addEventListener("input", e => {
  if (!e.target.matches('[name="imageAlt"]')) return;
  const preview = e.target.closest("form")?.querySelector(".image-preview img");
  if (preview) preview.alt = e.target.value.trim() || "Prévia da imagem anexada";
});
document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.dataset.act === "sort") { UI.sort = el.value; refreshFeed(); }
  if (el.dataset.act === "rank-area") { UI.rankArea = el.value; rerender(); }
  if (el.dataset.act === "folder-select") {
    const map = el.dataset.kind === "reel" ? S.reelFolders : S.postFolders;
    map[el.dataset.id] = el.value; save();
    if (el.closest(".notebook-list")) rerender();
    toast("Pasta do caderno atualizada");
  }
  if (el.matches("[data-image-input]")) {
    const file = el.files && el.files[0], form = el.closest("form"), preview = document.getElementById(el.dataset.preview);
    if (!file || !form || !preview) return;
    delete form.dataset.attachment;
    const altField = form.querySelector('[name="imageAlt"]'); if (altField) altField.value = "";
    form.dataset.mediaReady = "1"; preview.innerHTML = ""; preview.hidden = true;
    if (file.size > 900 * 1024) { el.value = ""; toast("A imagem precisa ter até 900 KB"); return; }
    form.dataset.mediaReady = "0";
    const reader = new FileReader();
    reader.onload = () => {
      const data = String(reader.result || "");
      if (!mediaFits(data)) { el.value = ""; form.dataset.mediaReady = "1"; toast("O armazenamento local está quase cheio. Remova um anexo antigo e tente novamente."); return; }
      form.dataset.attachment = data; form.dataset.mediaReady = "1"; preview.innerHTML = "";
      const img = document.createElement("img"); img.src = data; img.alt = form.querySelector('[name="imageAlt"]')?.value.trim() || "Prévia da imagem anexada"; preview.appendChild(img);
      const clear = document.createElement("button"); clear.type = "button"; clear.className = "btn btn-light btn-sm"; clear.dataset.act = "clear-media"; clear.dataset.kind = "image"; clear.textContent = "Remover imagem"; preview.appendChild(clear); preview.hidden = false;
    };
    reader.onerror = () => { form.dataset.mediaReady = "1"; toast("Não foi possível ler esta imagem"); };
    reader.readAsDataURL(file);
  }
  if (el.matches("[data-video-input]")) {
    const file = el.files && el.files[0], form = el.closest("form"), preview = document.getElementById(el.dataset.preview);
    if (!file || !form || !preview) return;
    delete form.dataset.videoData; delete form.dataset.videoPoster; form.dataset.mediaReady = "1"; preview.innerHTML = ""; preview.hidden = true;
    if (file.size > 1.5 * 1024 * 1024) { el.value = ""; toast("O vídeo precisa ter até 1,5 MB"); return; }
    form.dataset.mediaReady = "0";
    const reader = new FileReader();
    reader.onload = () => {
      const data = String(reader.result || "");
      if (!mediaFits(data)) { el.value = ""; form.dataset.mediaReady = "1"; toast("O armazenamento local está quase cheio; remova mídias salvas e tente novamente."); return; }
      form.dataset.videoData = data; form.dataset.mediaReady = "1"; preview.innerHTML = "";
      const video = document.createElement("video"); video.controls = true; video.muted = true; video.playsInline = true; video.src = URL.createObjectURL(file); video.setAttribute("aria-label", "Prévia da microaula");
      video.addEventListener("loadedmetadata", () => { const d = Number.isFinite(video.duration) ? Math.round(video.duration) : 30; form.dataset.videoDuration = `${String(Math.floor(d / 60)).padStart(2,"0")}:${String(d % 60).padStart(2,"0")}`; }, { once:true });
      video.addEventListener("loadeddata", () => { try { const c = document.createElement("canvas"), w = 320, h = Math.max(1, Math.round(w * video.videoHeight / video.videoWidth)); c.width = w; c.height = h; c.getContext("2d").drawImage(video, 0, 0, w, h); form.dataset.videoPoster = c.toDataURL("image/jpeg", .72); } catch(err) { form.dataset.videoPoster = "assets/favicon.png"; } }, { once:true });
      preview.appendChild(video);
      const clear = document.createElement("button"); clear.type = "button"; clear.className = "btn btn-light btn-sm"; clear.dataset.act = "clear-media"; clear.dataset.kind = "video"; clear.textContent = "Remover vídeo"; preview.appendChild(clear); preview.hidden = false;
    };
    reader.onerror = () => { form.dataset.mediaReady = "1"; toast("Não foi possível ler este vídeo"); };
    reader.readAsDataURL(file);
  }
});

function handleAction(act, el, id) {
  const p = id ? findPost(id) || findPost(el.dataset.post) : null;
  switch (act) {
    case "compose": openComposer({ kind: el.dataset.kind || "post", type: el.dataset.type, title: el.dataset.title || "", area: el.dataset.area, body: el.dataset.body || (el.dataset.mention ? `@${el.dataset.mention} ` : "") }); break;
    case "toggle-theme": S.theme = S.theme === "dark" ? "light" : "dark"; save(); applyTheme(); break;
    case "home-feed": UI.homeFeed = el.dataset.v; rerender(); break;
    case "follow-area": {
      const area = id, followed = S.followedAreas || (S.followedAreas = []);
      if (followed.includes(area)) { S.followedAreas = followed.filter(x => x !== area); toast(`Você deixou de seguir ${AREA[area]?.name || "a área"}`); }
      else { followed.push(area); toast(`Agora você segue ${AREA[area]?.name || "esta área"}`); }
      save(); rerender(); break;
    }
    case "notebook-tab": UI.notebookTab = el.dataset.v; rerender(); break;
    case "notebook-folder": UI.notebookFolder = el.dataset.v; rerender(); break;
    case "create-folder": {
      openModal(`<div class="modal-head"><h2>Nova pasta do caderno</h2><button class="icon-btn" data-act="close-modal">${ic("x")}</button></div><form class="modal-body" data-form="create-folder"><div class="field"><label for="folderName">Nome da pasta</label><input id="folderName" class="input" name="name" maxlength="32" placeholder="Ex.: Revisão de Química" required /></div><div class="row-end"><button type="button" class="btn btn-ghost" data-act="close-modal">Cancelar</button><button class="btn btn-dark">Criar pasta</button></div></form>`, m => setTimeout(() => m.querySelector("input")?.focus(), 50));
      break;
    }
    case "clear-media": {
      const form = el.closest("form"), video = el.dataset.kind === "video";
      if (form) { if (video) { delete form.dataset.videoData; delete form.dataset.videoPoster; const input = form.querySelector("[data-video-input]"); if (input) input.value = ""; const box = form.querySelector(".video-upload-preview"); if (box) { box.innerHTML = ""; box.hidden = true; } } else { delete form.dataset.attachment; const input = form.querySelector("[data-image-input]"); if (input) input.value = ""; const alt = form.querySelector('[name="imageAlt"]'); if (alt) alt.value = ""; const box = form.querySelector(".image-preview"); if (box) { box.innerHTML = ""; box.hidden = true; } } }
      break;
    }
    case "insert-math": {
      const ta = document.getElementById(el.dataset.target); if (!ta) break;
      const value = el.dataset.value || "", start = ta.selectionStart ?? ta.value.length, end = ta.selectionEnd ?? start, offset = +(el.dataset.offset || value.length);
      ta.setRangeText(value, start, end, "end"); ta.focus(); ta.setSelectionRange(start + offset, start + offset); break;
    }
    case "answer-style": {
      const form = el.closest("form"), v = el.dataset.v;
      if (!form) break; form.dataset.style = v; form.querySelectorAll(".answer-style-pick button").forEach(b => b.classList.toggle("active", b.dataset.v === v)); break;
    }
    case "answer-filter": UI.answerStyle = el.dataset.v; rerender(); break;
    case "challenge-start": startChallenge(id); break;
    case "challenge-answer": {
      const r = reelById(id), body = $("#challengeBody"), timely = UI.challenge && UI.challenge.id === id && Date.now() <= UI.challenge.end;
      if (challengeInterval) { clearInterval(challengeInterval); challengeInterval = null; }
      if (!r || !body || !timely) { UI.challenge = null; if (body && r) body.innerHTML = `<div class="challenge-result expired"><b>O tempo acabou</b><span>Comece novamente para tentar.</span></div><button class="btn btn-light btn-sm" data-act="challenge-start" data-id="${id}">Tentar novamente</button>`; break; }
      const correct = +el.dataset.choice === +el.dataset.correct; UI.challenge = null;
      if (correct) { S.reelActivity.quiz[id] = { correct:true, points:5, author:S.me, created:Date.now(), area:r.area }; save(); body.innerHTML = challengeMarkup(r); toast("Resposta certa! +5 pontos", 5); }
      else { body.innerHTML = `<div class="challenge-result wrong"><b>Quase!</b><span>Revise o resumo e tente novamente.</span></div><button class="btn btn-light btn-sm" data-act="challenge-start" data-id="${id}">Tentar novamente</button>`; toast("Ainda não — tente mais uma vez."); }
      break;
    }
    case "discuss-reel": {
      const r = reelById(id); if (!r) break;
      openComposer({ type:"duvida", area:r.area, discussionReel:r.id, title:`Vamos conversar sobre: ${r.shortTitle || r.title}`, body:`Assisti à microaula “${r.title}”.\n\nMinha dúvida ou ideia: ` }); break;
    }
    case "reel-ai": {
      const r = reelById(id); if (!r) break;
      openAI(); sendAI(el.dataset.mode === "exercise" ? "Crie 1 exercício parecido com esta microaula" : "Explique de outro jeito, usando uma analogia", { kind:"reel", ...r }, el.dataset.mode); break;
    }
    case "video-filter": location.hash = el.dataset.v === "saved" ? "#/videos?salvos=1" : el.dataset.v === "all" ? "#/videos" : `#/videos?area=${encodeURIComponent(el.dataset.v)}`; break;
    case "video-toggle": {
      const card = el.closest(".reel-card"), video = card && $("video", card);
      if (!video) break;
      if (video.paused) video.play().catch(() => toast("Não foi possível reproduzir este vídeo")); else video.pause();
      break;
    }
    case "captions-toggle": {
      const captionsOn = UI.captionReelId !== id;
      UI.captionReelId = captionsOn ? id : "";
      const screen = el.closest(".reel-screen"), overlay = screen && screen.querySelector("[data-caption-overlay]");
      if (overlay) overlay.hidden = !captionsOn;
      if (captionsOn) updateReelCaption(el.closest(".reel-card"));
      el.setAttribute("aria-pressed", String(captionsOn));
      el.setAttribute("aria-label", `${captionsOn ? "Desativar" : "Ativar"} legendas da microaula`);
      break;
    }
    case "video-sound": {
      const card = el.closest(".reel-card"), video = card && $("video", card);
      if (!video) break;
      video.muted = !video.muted;
      el.innerHTML = ic(video.muted ? "mute" : "volume");
      el.setAttribute("aria-label", video.muted ? "Ativar som" : "Silenciar vídeo");
      break;
    }
    case "reel-like": {
      const reel = reelById(id); if (!reel) break;
      const i = S.reelActivity.liked.indexOf(id);
      if (i > -1) { S.reelActivity.liked.splice(i,1); toast("Curtida removida"); }
      else { S.reelActivity.liked.push(id); toast("Você curtiu esta microaula ♥"); }
      save();
      const on = reelLiked(id), count = $(`[data-reel-likes="${id}"]`);
      el.classList.toggle("on", on); el.setAttribute("aria-pressed", String(on)); el.setAttribute("aria-label", on ? "Remover curtida da microaula" : "Curtir microaula");
      if (count) count.textContent = formatCount(reelLikeCount(reel));
      break;
    }
    case "reel-save": {
      const reel = reelById(id); if (!reel) break;
      const i = S.reelActivity.saved.indexOf(id);
      if (i > -1) { S.reelActivity.saved.splice(i,1); toast("Vídeo removido dos salvos"); }
      else { S.reelActivity.saved.push(id); toast("Vídeo salvo para rever 🔖"); }
      save();
      const on = reelSaved(id);
      el.classList.toggle("on", on); el.classList.toggle("saved", on); el.setAttribute("aria-pressed", String(on));
      el.setAttribute("aria-label", on ? "Remover dos salvos" : "Salvar vídeo");
      const small = el.querySelector("small"); if (small) small.textContent = on ? "Salvo" : "Salvar";
      if (el.closest(".notebook-list") || (UI.videoSavedOnly && !on)) rerender();
      break;
    }
    case "reel-comments": openReelComments(id); break;
    case "reel-share": {
      const url = location.href.split("#")[0] + "#/videos?reel=" + encodeURIComponent(id);
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast("Link da microaula copiado!"), () => toast("Link da microaula: " + url));
      break;
    }
    case "scroll-reel": {
      const card = document.getElementById("reel-" + id);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      else if (reelById(id)) location.hash = "#/videos?reel=" + encodeURIComponent(id);
      break;
    }
    case "close-modal": closeModal(); break;
    case "back": if (history.length > 1) history.back(); else location.hash = "#/explorar"; break;
    case "type": UI.type = el.dataset.v; refreshFeed(); break;
    case "hide-hero": S.hideHero = true; save(); rerender(); break;
    case "show-hero": S.hideHero = false; save(); rerender(); break;
    case "rank-period": UI.rankPeriod = el.dataset.v; rerender(); break;
    case "ptab": UI.profileTab = el.dataset.v; rerender(); break;
    case "edit-profile": openProfileEditor(); break;
    case "open-answers": location.hash = `#/post/${id}`; setTimeout(() => { const b = $("#answerBox"); b && b.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60); break;
    case "vote-post": {
      if (!p) break;
      if (p.author === S.me) { toast("Você não pode votar na sua própria publicação"); break; }
      if (S.votes[p.id] === 1) { delete S.votes[p.id]; p.votes--; } else { S.votes[p.id] = 1; p.votes++; }
      save(); rerender(); break;
    }
    case "save": {
      const i = S.saved.indexOf(id);
      if (i > -1) { S.saved.splice(i, 1); toast("Removido dos salvos"); } else { S.saved.push(id); toast("Salvo para estudar depois 🔖"); }
      save(); rerender(); break;
    }
    case "share": {
      const url = location.href.split("#")[0] + "#/post/" + id;
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast("Link copiado!"), () => toast("Link: " + url));
      break;
    }
    case "vote-ans": {
      const post = findPost(el.dataset.post), ans = post && post.answers.find(a => a.id === id);
      if (!ans) break;
      if (ans.author === S.me) { toast("Você não pode votar na sua própria resposta"); break; }
      const v = +el.dataset.v, cur = S.votes[id] || 0;
      ans.votes -= cur;
      if (cur === v) delete S.votes[id]; else { S.votes[id] = v; ans.votes += v; }
      save(); rerender(); break;
    }
    case "accept": {
      const post = findPost(el.dataset.post);
      post.answers.forEach(a => a.accepted = a.id === id ? !a.accepted : false);
      const acc = post.answers.find(a => a.id === id);
      save(); rerender();
      if (acc.accepted) toast(`Resposta de ${userByKey(acc.author).name} aceita!`, 10);
      break;
    }
    case "reply-toggle": {
      const f = $(`form[data-form="reply"][data-id="${id}"]`); f.hidden = !f.hidden; if (!f.hidden) f.body.focus(); break;
    }
    case "delete-post": {
      if (!confirm("Excluir esta publicação?")) break;
      S.posts = S.posts.filter(x => x.id !== id); S.saved = S.saved.filter(x => x !== id); save();
      toast("Publicação excluída"); location.hash = "#/explorar"; break;
    }
    case "delete-ans": {
      if (!confirm("Excluir sua resposta?")) break;
      const post = findPost(el.dataset.post); post.answers = post.answers.filter(a => a.id !== id); save(); rerender(); break;
    }
    case "toggle-preview": {
      const form = el.closest("form"), box = el.dataset.target ? $("#" + el.dataset.target) : form.querySelector(".preview-box");
      const ta = form.querySelector("textarea");
      if (box.classList.toggle("show")) { box.innerHTML = ta.value.trim() ? md(ta.value) : "<em style='color:var(--soft)'>Nada para pré-visualizar ainda.</em>"; renderMath(box); el.textContent = "Ocultar prévia"; }
      else el.textContent = "Pré-visualizar";
      break;
    }
    case "ask-ai": {
      if (!p) break;
      openAI(); sendAI(p.title, p); break;
    }
    case "ai-analogy":
    case "ai-exercise": {
      if (!p) break;
      openAI(); sendAI(act === "ai-exercise" ? "Crie 1 exercício parecido com esta publicação" : "Explique de outro jeito, usando uma analogia", p, act === "ai-exercise" ? "exercise" : "analogy"); break;
    }
    case "ai-publish": {
      closeAI(); openComposer({ title: el.dataset.q, area: el.dataset.area }); break;
    }
  }
}

document.addEventListener("submit", (e) => {
  const f = e.target, kind = f.dataset.form;
  if (!kind) return;
  e.preventDefault();
  if (kind === "compose") {
    const title = f.title.value.trim(), body = f.body.value.trim(), publishKind = f.dataset.publishKind || "post";
    if (f.dataset.mediaReady === "0") return toast("Aguarde a prévia do arquivo terminar de carregar");
    if (title.length < 6) return toast("Escreva um título um pouco maior");
    const tags = f.tags.value.split(/[,\s]+/).map(t => t.replace(/^#/, "").trim()).filter(Boolean).slice(0, 5);
    const attachmentAlt = f.querySelector('[name="imageAlt"]')?.value.trim() || "";
    if (publishKind === "video") {
      if (!f.dataset.videoData) return toast("Escolha o vídeo da sua microaula e confira a prévia");
      const lines = body.split(/\n+/).map(x => x.trim()).filter(Boolean).slice(0, 3);
      const reel = { id:uid("aula-"), isCommunity:true, area:f.area.value, author:S.me, created:Date.now(), duration:f.dataset.videoDuration || "00:30", title, shortTitle:title.slice(0, 64), hook:lines[0] || title, visualTitle:title, boardLabel:`${(AREA[f.area.value]?.name || "PRISMA").toUpperCase()} · MICROAULA`, visualLines:lines.length ? lines : [title], caption:body, steps:lines, tags, views:0, likes:0, video:f.dataset.videoData, poster:f.dataset.videoPoster || "assets/favicon.png", comments:[], discussion:"" };
      S.communityReels.unshift(reel); REELS.unshift(reel); UI.activeReelId = reel.id;
      if (!save()) { S.communityReels.shift(); REELS.shift(); return toast("O navegador não tem espaço suficiente para guardar este vídeo"); }
      closeModal(); toast("Microaula publicada! Ela já está na biblioteca 🎬"); location.hash = "#/videos?reel=" + encodeURIComponent(reel.id);
    } else {
      const post = { id:uid("p"), type:f.dataset.type || "duvida", area:f.area.value, author:S.me, created:Date.now(), views:0, votes:0, title, body, tags, answers:[], attachment:f.dataset.attachment || "", attachmentAlt };
      S.posts.unshift(post); S.viewed[post.id] = 1;
      const discussionReel = f.dataset.discussionReel, oldDiscussion = discussionReel ? S.reelActivity.discussions[discussionReel] : null;
      if (discussionReel && reelById(discussionReel)) S.reelActivity.discussions[discussionReel] = post.id;
      if (!save()) { S.posts.shift(); delete S.viewed[post.id]; if (discussionReel) { if (oldDiscussion) S.reelActivity.discussions[discussionReel] = oldDiscussion; else delete S.reelActivity.discussions[discussionReel]; } return toast("O navegador não tem espaço suficiente para guardar esta imagem"); }
      closeModal(); toast("Publicado! A comunidade já pode ver ✨"); location.hash = "#/post/" + post.id;
    }
  }
  if (kind === "create-folder") {
    const clean = f.name.value.trim().slice(0, 32);
    if (!clean) return toast("Dê um nome para a pasta");
    if (S.notebookFolders.some(x => x.name.toLowerCase() === clean.toLowerCase())) return toast("Já existe uma pasta com esse nome");
    const folderId = uid("folder-"); S.notebookFolders.push({ id:folderId, name:clean }); UI.notebookFolder = folderId; save(); closeModal(); rerender(); toast(`Pasta “${clean}” criada`);
  }
  if (kind === "answer") {
    const body = f.body.value.trim(); if (!body) return;
    if (f.dataset.mediaReady === "0") return toast("Aguarde a prévia da imagem terminar de carregar");
    const p = findPost(f.dataset.id); if (!p) return;
    const ans = { id:uid("a"), author:S.me, created:Date.now(), votes:0, accepted:false, body, replies:[], style:f.dataset.style || "formal", attachment:f.dataset.attachment || "", attachmentAlt:f.querySelector('[name="imageAlt"]')?.value.trim() || "" };
    p.answers.push(ans); if (!save()) { p.answers.pop(); return toast("O navegador não tem espaço suficiente para esta imagem"); } rerender();
    toast("Resposta publicada!", 3);
    setTimeout(() => { const el = $("#ans-" + ans.id); el && el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 50);
    // simulação: autor responde depois de um tempo
    if (p.author !== S.me) setTimeout(() => {
      const fresh = findPost(p.id); const a = fresh && fresh.answers.find(x => x.id === ans.id); if (!a) return;
      a.votes += 1; a.replies.push({ author: p.author, created: Date.now(), body: "Valeu demais pela explicação! Ajudou muito 🙌" });
      save(); if (location.hash === "#/post/" + p.id) rerender();
      toast(`${userByKey(p.author).name} reagiu à sua resposta`, 3);
    }, 6000);
  }
  if (kind === "reply") {
    const body = f.body.value.trim(); if (!body) return;
    const p = findPost(f.dataset.post), ans = p.answers.find(a => a.id === f.dataset.id);
    ans.replies.push({ author: S.me, created: Date.now(), body }); save(); rerender();
    toast("Réplica enviada", 1);
  }
  if (kind === "reel-comment") {
    const body = f.body.value.trim(), id = f.dataset.id;
    if (!body || !reelById(id)) return;
    (S.reelActivity.comments[id] ||= []).unshift({ author: S.me, created: Date.now(), body });
    save(); closeModal(); refreshVideoPanel(id);
    const count = $(`[data-reel-comments="${id}"]`);
    if (count) count.textContent = formatCount(reelCommentCount(reelById(id)));
    toast("Comentário publicado — a conversa continua! 💬");
  }
  if (kind === "profile") {
    const u = me();
    u.name = f.name.value.trim() || u.name;
    u.handle = f.handle.value.trim().replace(/^@/, "") || u.handle;
    u.bio = f.bio.value.trim(); u.school = f.school.value.trim(); u.city = f.city.value.trim();
    u.grad = +f.dataset.grad; u.cover = +f.dataset.cover; u.favs = f.dataset.favs ? f.dataset.favs.split(",") : [];
    save(); closeModal(); toast("Perfil atualizado!");
    if (location.hash.includes("edit=1")) location.hash = "#/perfil"; else rerender();
  }
});
document.addEventListener("keydown", (e) => {
  const gate = $("#welcomeGate"), a11yPanel = $("#accessibilityPanel");
  if (e.key === "Tab" && gate && !gate.hidden) {
    const roots = a11yPanel && !a11yPanel.hidden ? [gate, a11yPanel] : [gate];
    const skip = $(".skip-link");
    const focusable = [...(skip ? [skip] : []), ...roots.flatMap(root => $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', root))].filter(el => !el.closest("[hidden]") && !el.closest("[inert]"));
    if (!focusable.length) { e.preventDefault(); $("#gateTitle").focus(); }
    else {
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !focusable.includes(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !focusable.includes(document.activeElement))) { e.preventDefault(); first.focus(); }
    }
  }
  if (e.key === "Escape") {
    closeAccessibilityPanel(true);
    closeModal(); closeAI();
    const dropdown = $("#userDropdown");
    if (dropdown.classList.contains("open")) { dropdown.classList.remove("open"); $("#avatarBtn").setAttribute("aria-expanded", "false"); $("#avatarBtn").focus(); }
  }
  if (e.key === "Tab" && $("#modalWrap").classList.contains("open")) {
    const focusable = $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', $("#modal"));
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && (document.activeElement === first || !$("#modal").contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------- Header ---------- */
$("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); const v = $("#searchInput").value.trim(); location.hash = v ? "#/explorar?q=" + encodeURIComponent(v) : "#/explorar"; });
$("#publishBtn").onclick = () => openComposer();
$("#mPublish").onclick = () => openComposer();
$("#avatarBtn").onclick = (e) => { e.stopPropagation(); const open = $("#userDropdown").classList.toggle("open"); $("#avatarBtn").setAttribute("aria-expanded", String(open)); };
$("#userDropdown").addEventListener("click", (e) => { if (e.target.closest("a")) { $("#userDropdown").classList.remove("open"); $("#avatarBtn").setAttribute("aria-expanded", "false"); } });
$("#resetBtn").onclick = () => { if (confirm("Restaurar os dados de exemplo? Suas publicações e personalizações serão apagadas.")) { S = seed(); S.reelActivity.quiz ||= {}; REELS.splice(0, REELS.length, ...REELS.filter(r => !r.isCommunity)); save(); applyTheme(); $("#userDropdown").classList.remove("open"); rerender(); toast("Dados restaurados"); } };

function setSiteBehindGateInert(inert) {
  [$(".topbar"), $("#app"), $("#mobilenav")].filter(Boolean).forEach(el => {
    if (inert) { el.setAttribute("inert", ""); el.setAttribute("aria-hidden", "true"); }
    else { el.removeAttribute("inert"); el.removeAttribute("aria-hidden"); }
  });
  const fab = $("#aiFab"), panel = $("#aiPanel");
  [fab, panel].filter(Boolean).forEach(el => {
    if (inert) { el.setAttribute("inert", ""); el.setAttribute("aria-hidden", "true"); }
    else {
      el.removeAttribute("inert");
      if (el === panel) el.setAttribute("aria-hidden", String(!el.classList.contains("open")));
      else if (el.classList.contains("hidden")) el.setAttribute("aria-hidden", "true");
      else el.removeAttribute("aria-hidden");
    }
  });
}
function setWelcomeGate(open, animate = true, focusGate = true) {
  const gate = $("#welcomeGate");
  if (!gate) return;
  if (open) { if ($("#aiPanel")?.classList.contains("open")) closeAI(); gate.hidden = false; gate.classList.remove("is-leaving"); document.body.classList.add("gate-open"); setSiteBehindGateInert(true); if (focusGate) $("#gateTitle")?.focus(); }
  else if (!animate) { gate.hidden = true; gate.classList.remove("is-leaving"); document.body.classList.remove("gate-open"); setSiteBehindGateInert(false); }
  else { gate.classList.add("is-leaving"); setTimeout(() => { gate.hidden = true; gate.classList.remove("is-leaving"); document.body.classList.remove("gate-open"); setSiteBehindGateInert(false); }, 260); }
}
function resumeDemoSession() {
  // Nunca reaproveita uma entrada anterior: cada abertura começa na tela de acesso.
  try { localStorage.removeItem(AUTH_KEY); } catch(e) {}
  if (location.hash !== "#/inicio") location.hash = "#/inicio";
  setWelcomeGate(true, true, false);
}
function enterDemoSession() {
  // A entrada é somente para esta visita; não gravamos e-mail nem sessão no navegador.
  setWelcomeGate(false);
  if (location.hash !== "#/inicio") location.hash = "#/inicio";
  setTimeout(() => $("#app")?.focus(), 290);
}
$("#gateForm").addEventListener("submit", e => {
  e.preventDefault();
  enterDemoSession();
});
$("#guestBtn").onclick = enterDemoSession;
$("#signOutBtn").onclick = () => {
  try { localStorage.removeItem(AUTH_KEY); } catch(e) {}
  $("#userDropdown").classList.remove("open");
  if (location.hash !== "#/inicio") location.hash = "#/inicio";
  setWelcomeGate(true);
};
let previewWasInactive = false;
const reenterOnPreviewReturn = () => {
  const gate = $("#welcomeGate");
  if (!gate || !gate.hidden) return;
  try { localStorage.removeItem(AUTH_KEY); } catch(e) {}
  if (location.hash !== "#/inicio") location.hash = "#/inicio";
  setWelcomeGate(true);
};
window.addEventListener("blur", () => { previewWasInactive = true; });
window.addEventListener("focus", () => {
  if (previewWasInactive) { previewWasInactive = false; reenterOnPreviewReturn(); }
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") previewWasInactive = true;
  else if (previewWasInactive) { previewWasInactive = false; reenterOnPreviewReturn(); }
});
window.addEventListener("pageshow", () => {
  if ($("#welcomeGate")?.hidden) reenterOnPreviewReturn();
});

/* ================= Prisma IA (simulada, roda no navegador) ================= */
const KB = [
  { k: ["bhaskara","segundo grau","2º grau","equacao do segundo","quadratica"], a: "Para resolver $ax^2+bx+c=0$:\n\n1. Calcule o discriminante: $\\Delta = b^2-4ac$\n2. Aplique: $x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$\n\n- Se $\\Delta>0$: duas raízes reais\n- Se $\\Delta=0$: uma raiz (dupla)\n- Se $\\Delta<0$: nenhuma raiz real\n\nDica: antes de usar Bhaskara, tente **soma e produto** — muitas vezes é mais rápido!" },
  { k: ["arranjo","combinacao","combinatoria","permutacao"], a: "Pergunte-se: **a ordem importa?**\n\n- **Importa** → arranjo: $A_{n,p}=\\dfrac{n!}{(n-p)!}$ (ex.: pódio, senhas)\n- **Não importa** → combinação: $C_{n,p}=\\dfrac{n!}{p!(n-p)!}$ (ex.: comissões, times)\n\nTeste rápido: troque dois elementos de lugar. Se virou outra coisa, é arranjo." },
  { k: ["redacao","enem","dissertativ","proposta de intervencao","competencia"], a: "Estrutura clássica da redação do ENEM:\n\n1. **Introdução** — contextualize com um repertório e apresente a tese\n2. **Desenvolvimento 1** — primeiro argumento + repertório + análise\n3. **Desenvolvimento 2** — segundo argumento\n4. **Conclusão** — proposta com agente, ação, meio, finalidade e detalhamento\n\nUse conectivos variados (\"Além disso\", \"Nesse sentido\", \"Portanto\") para garantir a coesão." },
  { k: ["crase"], a: "Crase = **a** (preposição) + **a** (artigo). Um truque: troque a palavra feminina por uma masculina. Se virar **ao**, tem crase.\n\n- \"Fui **à** escola\" → \"Fui **ao** colégio\" ✅\n- Nunca antes de verbos e de palavras masculinas.\n- Antes de horas: \"às 8h\"." },
  { k: ["fotossintese","clorofila"], a: "Fotossíntese é o processo em que plantas produzem glicose usando luz:\n\n$\\mathrm{6CO_2 + 6H_2O \\xrightarrow{luz} C_6H_{12}O_6 + 6O_2}$\n\n- **Fase clara** (tilacoides): a luz quebra a água e libera $O_2$, gerando ATP e NADPH\n- **Fase escura / Ciclo de Calvin** (estroma): o $CO_2$ é fixado para formar glicose" },
  { k: ["newton","leis de newton","inercia","forca"], a: "As 3 leis de Newton:\n\n1. **Inércia** — um corpo mantém seu estado de repouso ou movimento se a força resultante for zero\n2. **Princípio fundamental** — $F = m\\cdot a$\n3. **Ação e reação** — toda ação gera uma reação de mesma intensidade e sentido oposto, em corpos diferentes" },
  { k: ["queda livre","gravidade","peso","astronauta","iss"], a: "Na órbita, a gravidade ainda existe! Os astronautas parecem \"sem peso\" porque estão em **queda livre contínua** junto com a estação: eles e a nave caem com a mesma aceleração, então nada empurra o corpo contra o chão. A sensação de peso vem da **força normal**, não da gravidade em si." },
  { k: ["funcao","programacao","python","javascript","codigo","lista","tupla","loop","for","while"], a: "Em programação, uma **função** é um bloco de código reutilizável que recebe entradas e devolve um resultado:\n\n```\ndef area_retangulo(base, altura):\n    return base * altura\n\nprint(area_retangulo(3, 4))  # 12\n```\nDica de estudo: escreva pequenos programas todo dia e use o método do patinho de borracha para depurar 🦆" },
  { k: ["mitose","meiose","celula"], a: "**Mitose**: 1 célula → 2 células idênticas (crescimento e reparo). Fases: prófase, metáfase, anáfase, telófase.\n\n**Meiose**: 1 célula → 4 células com metade dos cromossomos (gametas), com variabilidade genética pelo *crossing-over*." },
  { k: ["ph","acido","base","limao"], a: "O pH mede a concentração de íons $H^+$: $\\mathrm{pH}=-\\log[H^+]$.\n\n- pH < 7 → ácido (limão ≈ 2, por causa do ácido cítrico)\n- pH = 7 → neutro (água pura)\n- pH > 7 → básico (sabão ≈ 10)\n\nCada unidade de pH equivale a **10×** mais ou menos $H^+$!" },
  { k: ["estudar","foco","concentracao","pomodoro","memorizar","estudo","dica"], a: "Técnicas que funcionam muito bem:\n\n- **Pomodoro**: 25 min de foco + 5 de pausa\n- **Recordação ativa**: feche o livro e tente explicar com suas palavras\n- **Revisão espaçada**: revise em 1, 3, 7 e 15 dias\n- **Ensinar alguém**: responder perguntas aqui no Prisma fixa o conteúdo (e ainda vale pontos!)" },
  { k: ["present perfect","simple past","ingles","english"], a: "**Simple past** → ação terminada em um momento definido: *I watched it yesterday.*\n**Present perfect** → experiência sem tempo definido ou ligada ao presente: *I have watched it (so I know the ending).*\n\nPalavras que puxam present perfect: *ever, never, already, yet, just*." },
  { k: ["revolucao","republica","historia","guerra","brasil colonia"], a: "Para estudar História com eficiência, monte uma **linha do tempo** com causas → acontecimentos → consequências. Na Primeira República (1889–1930), por exemplo, lembre da política do café com leite, do coronelismo e do voto de cabresto, que terminam com a Revolução de 1930." },
  { k: ["clima","cerrado","bioma","geografia","relevo"], a: "O Brasil tem 6 biomas: Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa e Pantanal. O **Cerrado** é a savana mais biodiversa do mundo e o \"berço das águas\": abriga nascentes de grandes bacias hidrográficas." },
  { k: ["etnomatematica","cultura","indigena","grafismo"], a: "A **etnomatemática** (termo de Ubiratan D'Ambrosio) estuda como diferentes culturas produzem conhecimento matemático: contagem, medidas, padrões geométricos em cestarias, tecidos e grafismos. É uma forma de reconhecer que a matemática nasce de muitos povos." },
  { k: ["treino","exercicio","educacao fisica","alongamento","musculo"], a: "Um bom treino tem 3 partes: **aquecimento** (5–10 min), **parte principal** (força, resistência ou esporte) e **volta à calma** com alongamento. Para quem estuda muito, pausas ativas de 5 minutos já melhoram a circulação e a concentração!" },
  { k: ["oi","ola","bom dia","boa tarde","boa noite","e ai"], a: "Oi! 👋 Eu sou a **Prisma IA**. Posso explicar conteúdos, dar dicas de estudo e encontrar discussões da comunidade sobre o seu tema. O que você quer entender hoje?" },
  { k: ["quem e voce","o que voce faz","prisma ia"], a: "Sou a **Prisma IA**, a assistente do Prisma 🌈. Eu dou uma primeira luz sobre sua dúvida e te conecto com as explicações da comunidade. Para respostas mais completas, você pode publicar sua pergunta para outros estudantes!" }
];
const STOP = new Set("a o e de da do das dos em no na nos nas um uma para por com que como qual quais se sem ao aos à às é eu me meu minha você voce isso esse essa sobre mais menos muito ou ser ter tem não nao sim porque pra pro".split(" "));
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function relatedPosts(text, exclude) {
  const words = norm(text).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w));
  if (!words.length) return [];
  return S.posts.filter(p => p.id !== exclude).map(p => {
    const hay = norm(p.title + " " + p.tags.join(" ") + " " + (AREA[p.area]?.name || "") + " " + p.body);
    return { p, s: words.reduce((s, w) => s + (hay.includes(w) ? (norm(p.title).includes(w) ? 2 : 1) : 0), 0) };
  }).filter(x => x.s >= 2).sort((a, b) => b.s - a.s).slice(0, 3).map(x => x.p);
}
function relatedReels(text, exclude) {
  const words = norm(text).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w));
  if (!words.length) return [];
  return REELS.filter(r => r.id !== exclude).map(r => {
    const hay = norm([r.title, r.shortTitle, r.caption, (r.tags || []).join(" "), AREA[r.area]?.name || ""].join(" "));
    return { r, s: words.reduce((n,w) => n + (hay.includes(w) ? (norm(r.title).includes(w) ? 2 : 1) : 0), 0) };
  }).filter(x => x.s >= 2).sort((a,b) => b.s - a.s).slice(0, 3).map(x => x.r);
}
function guessArea(text) {
  const t = norm(text);
  const map = { matematica:["equa","funcao","bhaskara","fra","geometr","combinat","porcent","matemat"], programacao:["python","codigo","programa","javascript","algoritmo"], redacao:["redacao","enem","dissert"], portugues:["crase","virgula","gramatic","portugu"], fisica:["newton","forca","velocidade","gravidade","energia"], quimica:["reacao","ph","acido","quimic","atomo"], biologia:["celula","mitose","fotossintese","dna","biolog"], geografia:["clima","bioma","relevo","geograf"], historia:["guerra","revolucao","republica","histori"], ingles:["ingles","english","present","past"], edfisica:["treino","exercicio","esporte"] };
  for (const [a, ks] of Object.entries(map)) if (ks.some(k => t.includes(k))) return a;
  return "matematica";
}
function exerciseFor(context) {
  const title = context?.title || "o conteúdo estudado", t = norm([title, context?.body, context?.caption, (context?.tags || []).join(" ")].join(" "));
  if (/bhaskara|segundo grau|equacao quadratica|quadratica/.test(t)) return `**Exercício parecido:** Resolva $x^2-7x+12=0$ usando o método da aula.\n\n**Gabarito:** $\\Delta=49-48=1$; as raízes são $x=4$ e $x=3$.`;
  if (/ohm|corrente eletrica|resistencia/.test(t)) return `**Exercício parecido:** Uma resistência de $6\\,\\Omega$ está ligada a uma tensão de $18\\,V$. Qual é a corrente?\n\n**Gabarito:** $i=U/R=18/6=3\\,A$.`;
  if (/regra de tres|proporcao|proporcional/.test(t)) return `**Exercício parecido:** Se 4 cadernos custam R$ 20, quanto custam 7 pelo mesmo preço unitário?\n\n**Gabarito:** $x=(7\\times20)/4=R$ 35.`;
  if (/crase/.test(t)) return `**Exercício parecido:** Complete: “Cheguei ___ escola cedo.” Teste trocando “escola” por “colégio”.\n\n**Gabarito:** “Cheguei **à** escola”, pois a troca dá “cheguei **ao** colégio”.`;
  if (/fotossintese|clorofila/.test(t)) return `**Exercício parecido:** Na fotossíntese, qual gás é absorvido e qual é liberado?\n\n**Gabarito:** a planta absorve $CO_2$ e libera $O_2$; a luz fornece energia para o processo.`;
  if (/newton|forca|aceleracao/.test(t)) return `**Exercício parecido:** Uma força acelera uma massa de 4 kg a 3 m/s². Calcule a força resultante.\n\n**Gabarito:** $F=ma=4\\times3=12\\,N$.`;
  if (/simple past|present perfect|ingles|english/.test(t)) return `**Exercício parecido:** Complete com o tempo verbal correto: “I ___ my homework yesterday.”\n\n**Gabarito:** “I **did** my homework yesterday” (simple past, porque yesterday define quando aconteceu).`;
  const step = context?.steps?.[0] || context?.visualLines?.[0] || context?.caption || "a ideia central";
  return `**Exercício parecido:** Crie um novo exemplo sobre **${title}** e aplique o mesmo raciocínio, começando por: “${step}”.\n\n**Confira:** sua resposta deve mostrar as etapas e justificar por que o método se aplica ao exemplo.`;
}
function analogyFor(context) {
  const title = context?.title || "esse conteúdo", t = norm([title, context?.body, context?.caption].join(" "));
  const analogy = /frac|bhaskara|equacao|matemat/.test(t) ? "uma receita: cada termo é um ingrediente e a ordem dos passos muda o resultado" :
    /corrente|ohm|eletric|resistencia/.test(t) ? "água passando por canos: tensão é o empurrão, corrente é o fluxo e resistência estreita a passagem" :
    /celula|osmose|biolog|fotossintese/.test(t) ? "uma cidade com portões: a membrana controla o que entra e sai, enquanto cada parte cumpre uma função" :
    /historia|revolucao|guerra/.test(t) ? "uma sequência de dominós: causas empurram acontecimentos e produzem consequências" :
    /program|codigo|funcao|algoritmo/.test(t) ? "uma máquina de lanches: recebe uma entrada, segue instruções e entrega um resultado" :
    /redacao|texto|argument/.test(t) ? "construir uma casa: tese é a planta, argumentos são as paredes e a conclusão fecha a estrutura" :
    "um mapa de viagem: o objetivo é o destino, e cada etapa da explicação é uma direção para chegar lá";
  const detail = context?.caption || context?.body || context?.steps?.join(" ") || "";
  return `**Uma analogia para “${title}”**\n\nImagine o conceito como ${analogy}. O resumo da microaula ou publicação marca os passos do caminho: ${detail ? detail.slice(0, 260) : "organize as informações e avance uma etapa de cada vez"}. A analogia ajuda a visualizar; depois, volte à definição e confira os detalhes técnicos.`;
}
function aiAnswer(q, context, mode) {
  const contextText = context ? [context.title, context.body, context.caption, (context.tags || []).join(" "), (context.steps || []).join(" ")].filter(Boolean).join(" ") : "";
  const t = norm(q + " " + contextText);
  const hit = KB.find(e => e.k.some(k => t.includes(norm(k))));
  let text;
  if (mode === "analogy") text = analogyFor(context);
  else if (mode === "exercise") text = exerciseFor(context);
  else if (hit) text = hit.a;
  else text = `Boa pergunta! Ainda não tenho uma explicação pronta sobre isso, mas aqui vai um caminho:\n\n- Separe a dúvida em partes menores (o que você já sabe? onde travou?)\n- Procure um exemplo resolvido e refaça sozinho(a)\n- Publique no Prisma: alguém da comunidade pode iluminar com outro jeito de explicar.`;
  const isReel = context?.kind === "reel";
  const rel = relatedPosts(q + " " + contextText, isReel ? null : context?.id);
  const reels = relatedReels(q + " " + contextText, isReel ? context?.id : null);
  return { text, rel, reels, publish: !context && (!hit || q.length > 25) };
}
const aiState = { msgs: [], busy: false };
function aiMsgHTML(m) {
  if (m.me) return `<div class="msg me">${esc(m.text)}</div>`;
  const hasLinks = (m.rel && m.rel.length) || (m.reels && m.reels.length);
  return `<div class="msg bot">${md(m.text)}${hasLinks ? `<div class="links"><small class="ai-links-title">Relacionado no Prisma:</small>${(m.rel || []).map(p => `<a href="#/post/${p.id}" data-ai-link>↗ Discussão · ${esc(p.title)}</a>`).join("")}${(m.reels || []).map(r => `<a href="#/videos?reel=${encodeURIComponent(r.id)}" data-ai-link>▶ Microaula · ${esc(r.title)}</a>`).join("")}</div>` : ""}${m.publish ? `<div class="msg-actions"><button class="btn btn-light btn-sm" data-act="ai-publish" data-q="${esc(m.q)}" data-area="${guessArea(m.q)}">${ic("plus")}Perguntar à comunidade</button></div>` : ""}</div>`;
}
function drawAI() {
  const b = $("#aiBody");
  b.innerHTML = aiState.msgs.map(aiMsgHTML).join("") + (aiState.busy ? `<div class="msg bot typing"><span></span><span></span><span></span></div>` : "");
  hydrateIcons(b); renderMath(b); b.scrollTop = b.scrollHeight;
  $("#aiSuggest").style.display = aiState.msgs.length > 1 ? "none" : "flex";
}
function sendAI(text, context, mode) {
  text = text.trim(); if (!text || aiState.busy) return;
  aiState.msgs.push({ me:true, text:context ? `Me ajuda a entender: “${text}”` : text });
  aiState.busy = true; drawAI();
  setTimeout(() => {
    const r = aiAnswer(text, context, mode);
    aiState.busy = false; aiState.msgs.push({ text:r.text, rel:r.rel, reels:r.reels, publish:r.publish, q:text }); drawAI();
  }, 700 + Math.random() * 700);
}
function openAI() {
  const panel = $("#aiPanel"), fab = $("#aiFab");
  if (!panel.classList.contains("open")) aiReturnFocus = document.activeElement;
  panel.classList.add("open"); panel.setAttribute("aria-hidden", "false"); fab.classList.add("hidden"); fab.setAttribute("aria-expanded", "true");
  if (!aiState.msgs.length) { aiState.msgs.push({ text: `Oi, ${me().name.split(" ")[0]}! 👋 Eu sou a **Prisma IA**.\n\nMe pergunte qualquer coisa sobre seus estudos — eu explico e te mostro discussões da comunidade.` }); drawAI(); }
  if (aiFocusTimer) clearTimeout(aiFocusTimer);
  aiFocusTimer = setTimeout(() => { aiFocusTimer = null; if (!panel.classList.contains("open")) return; $("#aiText").focus(); fab.setAttribute("aria-hidden", "true"); fab.setAttribute("tabindex", "-1"); }, 200);
}
function closeAI() {
  if (aiFocusTimer) { clearTimeout(aiFocusTimer); aiFocusTimer = null; }
  const panel = $("#aiPanel"), fab = $("#aiFab"), wasOpen = panel.classList.contains("open");
  panel.classList.remove("open"); fab.classList.remove("hidden"); fab.setAttribute("aria-expanded", "false");
  if (wasOpen) { const target = aiReturnFocus?.isConnected ? aiReturnFocus : fab; target.focus(); }
  panel.setAttribute("aria-hidden", "true"); fab.removeAttribute("aria-hidden"); fab.removeAttribute("tabindex");
}
$("#aiFab").onclick = openAI;
$("#aiClose").onclick = closeAI;
$("#aiSuggest").innerHTML = ["Explique Bhaskara", "Arranjo ou combinação?", "Estrutura da redação ENEM", "Como funciona a fotossíntese?", "Dicas para estudar melhor", "Leis de Newton"].map(s => `<button type="button">${s}</button>`).join("");
$("#aiSuggest").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) sendAI(b.textContent); });
$("#aiForm").addEventListener("submit", (e) => { e.preventDefault(); const t = $("#aiText"); sendAI(t.value); t.value = ""; t.style.height = ""; });
$("#aiText").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#aiForm").requestSubmit(); } });
$("#aiText").addEventListener("input", (e) => { e.target.style.height = "auto"; e.target.style.height = Math.min(110, e.target.scrollHeight) + "px"; });
$("#aiBody").addEventListener("click", (e) => { if (e.target.closest("[data-ai-link]") && innerWidth < 900) closeAI(); });

/* ---------- Acessibilidade global ---------- */
function openAccessibilityPanel(trigger) {
  const panel = $("#accessibilityPanel");
  if (!panel) return;
  a11yReturnFocus = trigger || document.activeElement;
  panel.hidden = false;
  $$('[aria-controls="accessibilityPanel"]').forEach(button => button.setAttribute("aria-expanded", "true"));
  setTimeout(() => panel.querySelector("input:not([disabled]), button:not([disabled])")?.focus(), 0);
}
function closeAccessibilityPanel(restoreFocus = true) {
  const panel = $("#accessibilityPanel");
  if (!panel || panel.hidden) return;
  panel.hidden = true;
  $$('[aria-controls="accessibilityPanel"]').forEach(button => button.setAttribute("aria-expanded", "false"));
  if (restoreFocus && a11yReturnFocus?.isConnected) a11yReturnFocus.focus();
}
$$('[aria-controls="accessibilityPanel"]').forEach(button => {
  button.addEventListener("click", () => $("#accessibilityPanel").hidden ? openAccessibilityPanel(button) : closeAccessibilityPanel(true));
});
$("#a11yClose").addEventListener("click", () => closeAccessibilityPanel(true));
$("#accessibilityPanel").addEventListener("change", e => {
  const el = e.target;
  if (el.name === "a11yFontSize") A11Y.fontSize = Number(el.value);
  else if (el.id === "a11yHighContrast") A11Y.highContrast = el.checked;
  else if (el.id === "a11yReadingMode") A11Y.reading = el.checked;
  else if (el.id === "a11yColorBlind") A11Y.colorBlind = el.checked;
  else if (el.id === "a11yReduceMotion") A11Y.reduceMotion = el.checked;
  else return;
  applyAccessibility(); persistAccessibility();
});
$("#a11yReset").addEventListener("click", () => {
  stopAccessibilitySpeech();
  A11Y = { ...A11Y_DEFAULTS };
  applyAccessibility(); persistAccessibility();
  $("#a11ySpeechStatus").textContent = "Preferências restauradas ao padrão.";
});
function a11yReadableText() {
  const gate = $("#welcomeGate");
  let source;
  if (gate && !gate.hidden) source = gate.querySelector(".welcome-shell");
  else if (/^#\/post\//.test(location.hash)) source = $("#app .detail") || $("#app");
  else source = $("#app");
  if (!source) return "Não há conteúdo disponível para leitura.";
  const copy = source.cloneNode(true);
  copy.querySelectorAll("img[alt]").forEach(img => {
    if (img.alt.trim()) img.replaceWith(document.createTextNode(`Imagem: ${img.alt}. `));
    else img.remove();
  });
  copy.querySelectorAll("video[aria-label]").forEach(video => video.replaceWith(document.createTextNode(`${video.getAttribute("aria-label")}. `)));
  copy.querySelectorAll("button,input,select,textarea,.a11y-trigger,[hidden]").forEach(node => node.remove());
  return (copy.innerText || copy.textContent || "").replace(/\s+/g, " ").trim().slice(0, 12000);
}
function setSpeechControls(active, paused = false) {
  const pause = $("#a11yPause"), stop = $("#a11yStop");
  if (pause) { pause.disabled = !active; pause.textContent = paused ? "Continuar leitura" : "Pausar leitura"; pause.setAttribute("aria-label", paused ? "Continuar leitura" : "Pausar leitura"); }
  if (stop) stop.disabled = !active;
}
function stopAccessibilitySpeech() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  a11yUtterance = null; setSpeechControls(false);
  const status = $("#a11ySpeechStatus"); if (status) status.textContent = "Leitura parada.";
}
function startAccessibilitySpeech() {
  const status = $("#a11ySpeechStatus");
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    if (status) status.textContent = "Este navegador não oferece leitura de voz. Use um leitor de tela do sistema.";
    return;
  }
  const text = a11yReadableText();
  if (!text) { if (status) status.textContent = "Não encontrei texto para ler nesta página."; return; }
  window.speechSynthesis.cancel();
  a11yUtterance = new SpeechSynthesisUtterance(text);
  a11yUtterance.lang = "pt-BR"; a11yUtterance.rate = 0.95;
  a11yUtterance.onstart = () => { setSpeechControls(true); if (status) status.textContent = "Lendo em português do Brasil."; };
  a11yUtterance.onend = () => { setSpeechControls(false); if (status) status.textContent = "Leitura concluída."; };
  a11yUtterance.onerror = () => { setSpeechControls(false); if (status) status.textContent = "A leitura foi interrompida pelo navegador."; };
  setSpeechControls(true); if (status) status.textContent = "Preparando leitura…";
  window.speechSynthesis.speak(a11yUtterance);
}
$("#a11yListen").addEventListener("click", startAccessibilitySpeech);
$("#a11yPause").addEventListener("click", () => {
  if (!("speechSynthesis" in window) || !window.speechSynthesis.speaking) return;
  const synth = window.speechSynthesis, status = $("#a11ySpeechStatus");
  if (synth.paused) { synth.resume(); setSpeechControls(true, false); if (status) status.textContent = "Leitura retomada."; }
  else { synth.pause(); setSpeechControls(true, true); if (status) status.textContent = "Leitura pausada."; }
});
$("#a11yStop").addEventListener("click", stopAccessibilitySpeech);
document.addEventListener("click", e => {
  const panel = $("#accessibilityPanel");
  if (!panel.hidden && !panel.contains(e.target) && !e.target.closest('[aria-controls="accessibilityPanel"]')) closeAccessibilityPanel(false);
});
$(".skip-link").addEventListener("click", e => {
  e.preventDefault();
  const gate = $("#welcomeGate");
  if (gate && !gate.hidden) { $("#gateTitle").focus(); return; }
  const app = $("#app");
  if (app) { app.focus({ preventScroll:true }); app.scrollIntoView({ block:"start", behavior:A11Y.reduceMotion ? "auto" : "smooth" }); }
});

/* ---------- Init ---------- */
hydrateIcons();
window.addEventListener("hashchange", () => render());
const start = () => { resumeDemoSession(); render(); };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
