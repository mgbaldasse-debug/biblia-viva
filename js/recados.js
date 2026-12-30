// Widget do mural: os últimos recados do grupo, em todas as abas, para todos que abrem o app. Atualiza na hora em que alguém compartilha.
const RC = { i: 0, ate: 0, ids: null, novo: '', abre: 0, min: guarda.ler('bv-rec-min', true), visto: guarda.ler('bv-rec-visto', 0) };
const rcLista = () => itensDe('mural').slice(0, 5);
const rcMin = () => RC.min && Date.now() > RC.abre; // um recado novo abre sozinho por alguns segundos
const rcTexto = m => m.tipo === 'musica' ? m.refn || m.ref || '' : m.verso || m.txt || '';
function rcFaixa(ls, novos) {
  const m = ls[RC.i % ls.length], q = quem(m.u);
  return `<button class="rb b-${h(m.tipo)}" data-rc="abre" aria-label="Abrir os recados do mural${novos ? `, ${novos} ${novos > 1 ? 'novos' : 'novo'}` : ''}">${avatarSVG(q.av, false)}<span><b>${h(q.nick)}</b><em>${h(corta(rcTexto(m), 60))}</em></span>${novos ? `<i>${novos}</i>` : ''}</button>`;
}
function rcCarta(ls) {
  const m = ls[RC.i % ls.length], q = quem(m.u), mus = m.tipo === 'musica', amem = !!G.amens[G.uid]?.ids?.[m.id], n = contaAmem(m.id);
  const txt = rcTexto(m), extra = mus || m.verso ? m.txt : '';
  return `<article class="rc b-${h(m.tipo)}"><i class="peg"></i><header>${avatarSVG(q.av, false)}<div><b>${h(q.nick)}</b><span>${m.id === RC.novo ? 'compartilhou agora' : quando(+m.ts)}</span></div><button data-rc="min" aria-label="Recolher os recados do mural"><svg class="ic" viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button></header>
<a href="#mural"><p>${h(corta(txt, 130))}</p>${extra ? `<small>${h(corta(extra, 70))}</small>` : ''}${m.verso ? `<strong>${h(m.refn || nomeRef(m.ref || ''))}</strong>` : ''}</a>
<footer>${mus ? `<button class="f" data-a="tocar:mural:${h(m.id)}">Ouvir</button>` : ''}${podeGrupo() ? `<button class="f" data-a="amem:${h(m.id)}" aria-pressed="${amem}">${amem ? '♥' : '♡'} Amém ${n || ''}</button>` : ''}${ls.length > 1 ? `<span><button data-rc="-1" aria-label="Recado anterior"><svg class="ic" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button data-rc="1" aria-label="Próximo recado"><svg class="ic" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></span>` : ''}</footer></article>`;
}
function recados(c) {
  let e = $('#recado'); if (!e) { e = document.createElement('aside'); e.id = 'recado'; e.setAttribute('aria-label', 'Recados do mural'); document.body.append(e); }
  const ls = rcLista(), ids = ls.map(m => m.id), chegou = RC.ids && ls.find(m => !RC.ids.includes(m.id) && m.u !== G.uid && m.ts > Date.now() - 864e5);
  if (c === 'mural') RC.ids = ids;
  if (chegou) { RC.novo = chegou.id; RC.i = ids.indexOf(chegou.id); RC.ate = RC.abre = Date.now() + 14000; }
  const min = rcMin(); if (!ls.length || U.aba === 'mural' || U.aba === 'chat' || document.body.dataset.jogo) { e.hidden = true; if (U.aba === 'mural') rcVisto(ls); return; }
  if (!min) rcVisto(ls);
  const novos = ls.filter(m => m.ts > RC.visto && m.u !== G.uid).length, f = e.contains(document.activeElement) ? document.activeElement.dataset.rc || document.activeElement.dataset.a : '';
  e.hidden = false; const k = min + (ls[RC.i % ls.length].id); e.className = (min ? 'min' : '') + (k !== RC.k ? ' muda' : ''); RC.k = k; e.classList.toggle('chega', !!chegou);
  e.innerHTML = min ? rcFaixa(ls, novos) : rcCarta(ls);
  if (f) $$('button', e).find(b => (b.dataset.rc || b.dataset.a) === f)?.focus({ preventScroll: true });
}
function rcVisto(ls) { const t = Math.max(0, ...ls.map(m => +m.ts || 0)); if (t > RC.visto) { RC.visto = t; guarda.por('bv-rec-visto', t); } }
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-rc]'); if (!b) return; const v = b.dataset.rc;
  if (v === 'min' || v === 'abre') { RC.min = v === 'min'; RC.abre = 0; guarda.por('bv-rec-min', RC.min); recados(); $(v === 'min' ? '#recado .rb' : '#recado [data-rc=min]')?.focus({ preventScroll: true }); return; }
  const n = rcLista().length; RC.i = (RC.i + +v + n) % n; RC.ate = Date.now() + 20000; recados();
});
setInterval(() => { const e = $('#recado'); if (!e || e.hidden || Date.now() < RC.ate || document.hidden || e.matches(':hover,:focus-within') || parado()) return; const n = rcLista().length; if (n < 2) return; RC.novo = ''; RC.i = (RC.i + 1) % n; RC.ate = Date.now() + 8000; recados(); }, 1000);
