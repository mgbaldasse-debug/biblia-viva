// Quem está com o app aberto e o chat do grupo. Cada pessoa grava só o que é dela: a presença junto dos améns, as mensagens na própria lista.
const ON = { visto: {}, p: {}, sig: '', t: 0 }, CH = { visto: guarda.ler('bv-chat-visto', 0), ap: '', avisou: Date.now(), fim: true };
const ON_BATE = 12e4, ON_VALE = 27e4;
// vale a hora em que o sinal chegou aqui: um celular com o relógio errado não engana a lista
const online = u => u === G.uid ? podeGrupo() : !!G.amens[u]?.ids?._on && (Math.abs(Date.now() - G.amens[u].ids._on) < ON_VALE || Date.now() - (ON.visto[u]?.em || 0) < ON_VALE);
const onLista = () => turma().filter(x => online(x.u));
const bolinha = u => online(u) ? '<i class="on" aria-hidden="true"></i>' : '';
async function onBate(sair) {
  if (!podeGrupo() || !G.pronto) return; try { await garante('amens', G.uid); } catch { return; }
  const ids = { ...(G.amens[G.uid]?.ids || {}), _on: sair ? 0 : Date.now() }; G.amens = { ...G.amens, [G.uid]: { ids } }; gravar('amens/' + G.uid, { ids });
}
function onChegou() {
  for (const [u, d] of Object.entries(G.amens)) { const v = +d?.ids?._on || 0, a = ON.visto[u]; if (!a) ON.visto[u] = { v, em: 0 }; else if (a.v !== v) ON.visto[u] = { v, em: v ? Date.now() : 0 }; const p = d?.ids?._p; if (p && u !== G.uid && ON.p[u] !== p) { ON.p[u] = p; Bichos.levado(p, u); } }
  if (G.pronto && !document.hidden && chegou.amens && G.uid && G.amens[G.uid]?.ids?._on === 0) onBate(); // saiu em outro aparelho, mas continua aqui
}
// só os votos contam como mudança do mural; o sinal de presença não redesenha a tela
function onVotos() { const s = JSON.stringify(Object.entries(G.amens).map(([u, d]) => [u, Object.entries(d?.ids || {}).filter(([k]) => k[0] !== '_')])), m = s !== ON.sig; ON.sig = s; return m; }
function onPinta() {
  const s = onLista().map(x => x.u + x.n + x.p.av).join(); if (s === ON.pint) return; ON.pint = s;
  const g = $('#gp'); if (g && U.aba === 'inicio') { const r = $('.gpl', g)?.scrollLeft || 0; g.innerHTML = faixaGrupo(); $('.gpl', g).scrollLeft = r; }
  const l = $('#grupo'); if (l && U.aba === 'acessos') l.outerHTML = listaGrupo();
  if (U.aba === 'chat') { const r = $('.c-roda'); if (r) r.innerHTML = CENA.roda(); const t = $('#ch-on'); if (t) t.textContent = onTexto(); } chNovos();
}
const onTexto = () => { const n = onLista().filter(x => !x.eu); return n.length ? `${n.length + 1} on-line agora: você, ${n.slice(0, 3).map(x => x.n.split(' ')[0]).join(', ')}${n.length > 3 ? ` e mais ${n.length - 3}` : ''}.` : 'Só você está on-line agora.'; };
document.addEventListener('visibilitychange', () => { document.hidden ? onBate(true) : onBate(); }); addEventListener('pagehide', () => onBate(true));
setInterval(() => { if (document.hidden || !G.pronto) return; if (Date.now() - ON.t > ON_BATE) { ON.t = Date.now(); onBate(); } onPinta(); }, 5000);

// reações: uma por pessoa em cada mensagem, guardada junto dos améns; o 1 antigo é o coração
const REAGE = ['❤️', '🙏', '👏', '🙌', '😂', '😍', '😮', '😢', '🔥', '🎉', '👍', '🕊️'];
const EMOJIS = [...REAGE, '😀', '😊', '😄', '😅', '🤣', '😉', '😘', '🥰', '😇', '🤗', '🤩', '😎', '🤔', '😴', '🥺', '😭', '😱', '🙈', '💪', '🤝', '👋', '👀', '✨', '⭐', '☀️', '🌙', '🌈', '🌻', '🌹', '🌿', '🍞', '🍇', '🐟', '🐑', '🐫', '🦁', '📖', '✝️', '👑', '🎵', '🏆', '💯', '💜', '💛', '💚', '💙'];
const reacao = v => v === 1 ? '❤️' : EMOJIS.includes(v) ? v : '';
function chReacoes(m) {
  const o = {}; for (const [u, d] of Object.entries(G.amens)) { const e = reacao(d?.ids?.[m.id]); if (e) (o[e] ||= []).push(u); }
  return Object.entries(o).sort((a, b) => b[1].length - a[1].length).map(([e, us]) => `<button class="rea" data-a="reage:${h(m.id)}:${EMOJIS.indexOf(e)}" aria-pressed="${us.includes(G.uid)}" ${podeGrupo() ? '' : 'disabled '}aria-label="${e} de ${h(us.map(u => quem(u).nick.split(' ')[0]).join(', '))}" title="${h(us.map(u => quem(u).nick.split(' ')[0]).join(', '))}">${e}<span>${us.length}</span></button>`).join('');
}
const soEmoji = t => /^(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|[\u200d\ufe0f\s])+$/u.test(t) && [...t.matchAll(/\p{Extended_Pictographic}/gu)].length < 5;
const chLista = () => itensDe('louvor').filter(m => m.tipo === 'chat' && typeof m.t === 'string').slice(0, 150).reverse();
const chDia = ts => { const d = diaK(new Date(ts)), o = new Date(); o.setDate(o.getDate() - 1); return d === diaK() ? 'Hoje' : d === diaK(o) ? 'Ontem' : new Date(ts).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }); };
function chBaloes() {
  const ls = chLista(); if (!ls.length) return `<div class="chv"><b>A conversa começa aqui</b><span>${podeGrupo() ? 'Escreva a primeira mensagem. Todo o grupo recebe na hora.' : estadoGrupo()}</span></div>`;
  let dia = '', ant = null; return ls.map(m => {
    const eu = m.u === G.uid, q = quem(m.u), d = chDia(+m.ts), nd = d !== dia, seg = !nd && ant?.u === m.u && m.ts - ant.ts < 3e5, rs = chReacoes(m), ab = CH.re === m.id; dia = d; ant = m;
    return `${nd ? `<div class="chd">${d}</div>` : ''}<article class="chm${eu ? ' eu' : ''}${seg ? ' seg' : ''}">${eu ? '' : `<span class="cha">${seg ? '' : avatarSVG(q.av, false) + bolinha(m.u)}</span>`}<div>${eu || seg ? '' : `<b>${h(q.nick)}</b>`}<p${soEmoji(m.t) ? ' class="so"' : ''}>${h(m.t)}</p>${rs ? `<div class="reas">${rs}</div>` : ''}${ab ? `<div class="rep" role="group" aria-label="Escolha uma reação">${REAGE.map((e, i) => `<button data-a="reage:${h(m.id)}:${i}" aria-label="Reagir com ${e}">${e}</button>`).join('')}</div>` : ''}<footer><time>${new Date(+m.ts).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</time>${podeGrupo() ? `<button data-a="reagir:${h(m.id)}" aria-expanded="${ab}">${ab ? 'Fechar' : 'Reagir'}</button>` : ''}${eu || G.edita ? `<button data-a="chapaga:${h(m.u)}:${h(m.id)}">${CH.ap === m.id ? 'Apagar mesmo?' : 'Apagar'}</button>` : ''}</footer></div></article>`;
  }).join('');
}
function chPinta(desce) { const e = $('#ch-l'); if (!e) return; const perto = desce || e.scrollHeight - e.scrollTop - e.clientHeight < 120, y = e.scrollTop; e.innerHTML = chBaloes(); e.scrollTop = perto ? e.scrollHeight : y; chLido(); }
function chLido() { if (U.aba !== 'chat' || document.hidden) return; const t = Math.max(0, ...chLista().map(m => +m.ts)); if (t > CH.visto) { CH.visto = t; guarda.por('bv-chat-visto', t); } chNovos(); }
const chQuantas = () => chLista().filter(m => m.u !== G.uid && m.ts > CH.visto).length;
function chNovos() {
  const n = U.aba === 'chat' ? 0 : chQuantas(), t = n > 99 ? '99+' : n, b = $('#bt-chat'), o = onLista().filter(x => !x.eu).length, l = $('#dock [href="#chat"]');
  if (b) { b.classList.toggle('tem', n > 0); b.innerHTML = `${ic('chat')}${n ? `<b>${t}</b>` : o ? '<i class="on"></i>' : ''}`; b.setAttribute('aria-label', `Abrir o chat do grupo${n ? `, ${n} ${n > 1 ? 'mensagens novas' : 'mensagem nova'}` : ''}${o ? `, ${o} on-line` : ''}`); }
  if (l) { $('.nb', l)?.remove(); if (n) l.insertAdjacentHTML('beforeend', `<b class="nb" aria-label="${n} novas">${t}</b>`); }
}
function chChegou() {
  if (U.aba === 'chat') chPinta(); else if (U.aba === 'inicio') { const c = $('.aba .c-chat'); if (c) c.innerHTML = CENA.chat(); }
  const m = chLista().at(-1); if (m && m.u !== G.uid && U.aba !== 'chat' && m.ts > CH.visto && m.ts > CH.avisou && !document.body.dataset.jogo && !dlg.open) avisar(`${quem(m.u).nick.split(' ')[0]} no chat: ${corta(m.t, 80)}`);
  if (m) CH.avisou = Math.max(CH.avisou, +m.ts); chNovos();
}
function chDepois() { document.body.dataset.aba = U.aba; if (U.aba === 'chat') { const e = $('#ch-l'); if (e) e.scrollTop = e.scrollHeight; chLido(); } else chNovos(); }
TELAS.chat = async () => `<div class="topo"><h1>Chat</h1><p id="ch-on">${G.pronto && podeGrupo() ? onTexto() : estadoGrupo()}</p></div>
<section class="chx" aria-label="Conversa do grupo"><div id="ch-l" class="chl" role="log" aria-live="polite" tabindex="0">${chBaloes()}</div>${podeGrupo() ? `<div id="ch-e" class="che" role="group" aria-label="Emojis" hidden>${EMOJIS.map((e, i) => `<button type="button" data-a="emoji:${i}" aria-label="Inserir ${e}">${e}</button>`).join('')}</div><form data-f="chat" class="chf"><button type="button" class="rd" id="ch-eb" data-a="emojis" aria-label="Emojis" aria-expanded="false"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zM8 14q4 5 8 0M9 9.500v.1M15 9.500v.1"/></svg></button><input id="i-chat" autocomplete="off" enterkeyhint="send" maxlength="800" placeholder="Escreva para o grupo" aria-label="Mensagem para o grupo"><button class="b v" aria-label="Enviar"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12L20 4l-5 16-3-7z"/></svg></button></form>` : ''}</section>`;
Object.assign(A, {
  reagir: id => { CH.re = CH.re === id ? '' : id; chPinta(); $('.rep')?.scrollIntoView({ block: 'nearest' }); },
  reage: async (id, i) => { const e = EMOJIS[+i]; if (!e) return; CH.re = ''; const f = trocaAmem(id, e === '❤️' ? 1 : e); await Promise.resolve(); chPinta(); if (await f === false) avisar('Não consegui salvar agora.'); chPinta(); },
  emojis: () => { const p = $('#ch-e'), b = $('#ch-eb'); p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); const l = $('#ch-l'); l.scrollTop = l.scrollHeight; },
  emoji: i => { const c = $('#i-chat'), e = EMOJIS[+i], a = c.selectionStart ?? c.value.length, z = c.selectionEnd ?? a; if (c.value.length + e.length > 800) return; c.value = c.value.slice(0, a) + e + c.value.slice(z); c.setSelectionRange(a + e.length, a + e.length); },
  chapaga: async (u, id) => { if (CH.ap !== id) { CH.ap = id; chPinta(); setTimeout(() => { if (CH.ap === id) { CH.ap = ''; chPinta(); } }, 4000); return; } CH.ap = ''; const f = tirarItem('louvor', u, id); await Promise.resolve(); chPinta(); if (await f === false) avisar('Não consegui apagar agora.'); chPinta(); } });
F.chat = async () => {
  const e = $('#i-chat'), t = e.value.trim(); if (!t) return; if (!meuNome()) { avisar('Escreva seu nome no perfil para o grupo saber quem é.'); return perfil(); }
  const p = $('#ch-e'); if (p) { p.hidden = true; $('#ch-eb').setAttribute('aria-expanded', false); } const m = { id: novoId(), ts: Math.max(Date.now(), 1 + Math.max(0, ...chLista().map(x => +x.ts).filter(x => x < Date.now() + 6e5))), tipo: 'chat', t }; e.value = ''; delete U.campos['i-chat']; e.focus();
  try { await garante('louvor', G.uid); } catch { e.value ||= t; return avisar('Sem resposta do grupo. Sua mensagem continua escrita aqui.'); }
  const f = porItem('louvor', m); await Promise.resolve(); await Promise.resolve(); chPinta(true);
  // não espera o envio, para dar para mandar várias seguidas
  f.then(async r => { if (r !== false) return; await tirarItem('louvor', G.uid, m.id); const c = $('#i-chat'); if (c) c.value ||= t; avisar('Não consegui enviar. Sua mensagem continua escrita aqui.'); chPinta(true); });
};
// fogueira à noite, com quem está on-line em volta
CENA.roda = () => {
  const ls = onLista().slice(0, 7), fogo = `<g transform="translate(600 300)"><circle class="clarao" r="150" cy="-30" fill="#ffb35c2e"/><circle class="clarao" r="86" cy="-26" fill="#ffd98a66"/><path class="folhas" d="M0-84q34 34 22 64a24 24 0 01-46-2q-4-24 12-32 0-18 12-30z" fill="#f0762f"/><path class="folhas" style="--d:500ms" d="M0-48q17 18 10 36a12 12 0 01-22-1q-2-12 6-17 0-8 6-18z" fill="#ffd56b"/><path d="M-42 6L40-10M-40-10L42 6" stroke="#6b3320" stroke-width="13" stroke-linecap="round"/></g>`;
  return `<svg class="paisv" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[[90, 60, 8], [250, 34, 6], [420, 84, 7], [560, 40, 8], [700, 96, 6], [820, 46, 8], [1080, 90, 7]].map((e, i) => estrela(...e, i * 330)).join('')}<circle cx="960" cy="84" r="40" fill="#fff0c9"/><circle cx="944" cy="76" r="36" fill="#3a1a5e"/><path d="M0 250q180-110 400-36t420-24 380 14v196H0z" fill="#5b2a6e"/><path d="M0 290q300-60 620-14t580-22v146H0z" fill="#7a3264"/>${barraca(180, 306, .9, '#c97a62', '#9c5450', 0)}${barraca(330, 292, .62, '#b86c5c', '#8d4a4c', 700)}${barraca(1030, 306, .92, '#c97a62', '#9c5450', 400)}${palmeira(60, 314, .9)}${palmeira(1150, 316, 1)}<path d="M0 316q600-30 1200 0v90H0z" fill="#4a1c48"/>${fogo}</svg><ul class="rda">${ls.map((x, i) => `<li style="--d:${i * 260}ms"><button data-a="pessoa:${h(x.u)}">${avatarSVG(x.p.av || 'noe', false)}<i class="on" aria-hidden="true"></i><span>${h(x.eu ? 'Você' : x.n.split(' ')[0])}</span></button></li>`).join('')}</ul>`;
};
// entrada no início: as últimas mensagens
CENA.chat = () => { const ls = chLista().slice(-3); return `<div class="chp">${ls.length ? ls.map(m => `<p class="${m.u === G.uid ? 'eu' : ''}">${m.u === G.uid ? '' : avatarSVG(quem(m.u).av, false)}<span><b>${h(m.u === G.uid ? 'Você' : quem(m.u).nick.split(' ')[0])}</b>${h(corta(m.t, 70))}</span></p>`).join('') : '<p class="eu"><span>Quem está por aqui?</span></p><p><span>Escreva para o grupo todo</span></p>'}</div>`; };
$('#bt-chat').onclick = () => ir('chat', true);
// tocar num emoji não tira o cursor do campo
document.addEventListener('pointerdown', e => { if (e.target.closest('#ch-e,#ch-eb')) e.preventDefault(); });
document.addEventListener('mousedown', e => { if (e.target.closest('#ch-e,#ch-eb')) e.preventDefault(); });
