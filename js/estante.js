// Topo de Estudar: um livro aberto passa pelos 66, com a figura e a ficha de cada um.
const ES = { i: null, para: false, t: 0, espera: 6500, ate: 0 };
const esLivro = () => LIVROS[ES.i ??= Math.max(0, LIVROS.indexOf(porCod[P.ondeL]))];
const esFicha = l => `<p class="eg">${h(l.g)}, livro ${LIVROS.indexOf(l) + 1} de 66</p><h2>${h(l.n)}</h2><dl><dt>Época</dt><dd>${h(l.data)}</dd><dt>Autor</dt><dd>${h(l.aut)}</dd><dt>Para quem</dt><dd>${h(l.para)}</dd></dl>`;
const lampada = (x, y, d) => `<g class="balanca" style="--d:${d}ms"><path d="M${x} -10V${y}" stroke="#e0a758" stroke-width="3"/><g class="clarao"><circle cx="${x}" cy="${y + 40}" r="62" fill="#ffcf8a" opacity=".28"/></g><path d="M${x - 24} ${y + 14}l24-20 24 20z" fill="#8f4528"/><path d="M${x - 20} ${y + 14}h40l5 50h-50z" fill="#ffe1a0"/>${chama(x, y + 60, .62, d)}<path d="M${x - 20} ${y + 14}l-5 50M${x + 20} ${y + 14}l5 50" stroke="#8f4528" stroke-width="5"/><path d="M${x - 30} ${y + 62}h60v9h-60z" fill="#8f4528"/></g>`;

function estante() {
  const l = esLivro(), po = [[90, 0], [160, 1700], [250, 700], [320, 2600], [390, 1200], [210, 3300]];
  return `<svg class="bibl" viewBox="0 0 1200 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<g transform="translate(95 0)"><path d="M560 470V190a210 190 0 01420 0v280z" fill="#2f1a5c"/><path d="M576 470V194a194 176 0 01388 0v276z" fill="#ffb68c"/><path d="M576 300V194a194 176 0 01388 0v106z" fill="#ffd9a0"/><circle cx="880" cy="150" r="42" fill="#fff0c9"/><path d="M576 330q90-90 190-30t198-20v190H576z" fill="#f08d74"/><path d="M576 380q120-60 220-14t168-16v120H576z" fill="#d9636c"/><path d="M770 18v452M576 214h388" stroke="#2f1a5c" stroke-width="9"/></g>
${lampada(588, 40, 0)}${lampada(1140, 90, 600)}</svg>
<div class="efi" aria-live="off">${esFicha(l)}</div>
<div class="pal"><i class="luz"></i><div class="card3"><div class="arc">${figura(l.c)}</div></div><svg class="lvab" viewBox="0 0 420 110" aria-hidden="true"><path d="M14 40l196 14 196-14v52l-196 16L14 92z" fill="#7a1f44"/><path d="M24 26q100-22 186 14v58q-90-30-186-12z" fill="#fff3e2"/><path d="M396 26q-100-22-186 14v58q90-30 186-12z" fill="#ffe6cc"/><path d="M46 44q80-12 146 10M46 60q80-12 146 10M374 44q-80-12-146 10M374 60q-80-12-146 10" stroke="#d9b08e" stroke-width="4" fill="none" stroke-linecap="round"/><path class="folha" d="M210 40q86-36 186-14v60q-96-18-186 12z" fill="#fffaf2"/><path d="M210 40v58" stroke="#c99a78" stroke-width="3"/></svg>${po.map(([x, d]) => `<i class="po" style="left:${x / 4.2}%;--d:${d}ms"></i>`).join('')}</div>
<div class="ecs"><button data-a="es:-1" aria-label="Livro anterior"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button data-a="espara" id="es-p" aria-label="${ES.para ? 'Continuar' : 'Pausar'}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ES.para ? 'M8 5l11 7-11 7z' : 'M8 5v14M16 5v14'}"/></svg></button><button data-a="es:1" aria-label="Próximo livro"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><button class="b o" data-a="esabre" id="es-a">Abrir ${h(l.n)}</button></div>
<div class="prat"><div class="fila">${LIVROS.map((x, i) => `<button tabindex="-1" data-a="esvai:${i}" class="lom${x === l ? ' at' : ''}" style="--c:${VIDRO[x.g]};--w:${Math.round(36 + Math.min(22, x.cap / 5))}px;--h:${x.n.length > 13 ? 97 : Math.round(76 + Math.min(20, x.cap * .5))}%"><span>${h(x.n)}</span></button>`).join('')}</div></div>`;
}
function esCentra(seco) {
  const f = $('.prat .fila'), a = $('.lom.at', f || document); if (!f || !a) return;
  const w = f.parentElement.clientWidth, x = Math.max(w - f.scrollWidth, Math.min(0, w / 2 - a.offsetLeft - a.offsetWidth / 2));
  if (seco) f.style.transition = 'none'; f.style.transform = `translateX(${x}px)`; if (seco) { f.offsetWidth; f.style.transition = ''; }
}
function esVai(i, meu) {
  ES.i = (i + 66) % 66; ES.ate = Date.now() + (meu ? 14000 : ES.espera); const l = LIVROS[ES.i], c = $('.c-estudar'); if (!c) return;
  $('.efi', c).innerHTML = esFicha(l); $('.arc', c).innerHTML = figura(l.c); $('#es-a').textContent = 'Abrir ' + l.n;
  $$('.lom', c).forEach((e, k) => e.classList.toggle('at', k === ES.i)); esCentra();
  for (const e of [$('.card3', c), $('.folha', c), $('.efi', c)]) { e.classList.remove('vira'); void e.getBoundingClientRect(); e.classList.add('vira'); }
}
setInterval(() => {
  if (typeof U === 'undefined' || !LIVROS.length || ES.para || document.hidden || U.aba !== 'estudar' || U.livro || dlg.open || Date.now() < ES.ate) return;
  const c = $('.c-estudar'); if (!c || c.matches(':hover') && matchMedia('(hover:hover)').matches || c.contains(document.activeElement) || c.getBoundingClientRect().bottom < 60 || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  esVai(ES.i + 1);
}, 500);
addEventListener('resize', () => esCentra(true));
