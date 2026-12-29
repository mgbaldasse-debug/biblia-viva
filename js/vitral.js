// Vitral: os desenhos de vidro do app. Na tela inicial, cada vidro é um livro e acende conforme os capítulos são lidos.
const VIDRO = { 'Lei': '#e8386f', 'Históricos': '#ff7d68', 'Poéticos': '#f7b765', 'Profetas maiores': '#c552dd', 'Profetas menores': '#8a5cf2', 'Evangelhos': '#ff4b8b', 'História da igreja': '#ffad84', 'Cartas de Paulo': '#b388ff', 'Cartas gerais': '#7080f5', 'Profecia': '#fbd28b' };
// cores de cada aba: fundo escuro, vidro 1, vidro 2, vidro 3
const ABA_COR = { ler: ['#6b0f3e', '#ff4b8b', '#fbd28b', '#c552dd'], estudar: ['#4a1470', '#b388ff', '#ff7db0', '#7080f5'], tempo: ['#7a2230', '#ff7d68', '#fbd28b', '#ff4b8b'], apostolos: ['#3a1a78', '#8a5cf2', '#ff8fb8', '#fbd28b'], jogar: ['#8a1550', '#ff5c92', '#ffad84', '#b388ff'], ranking: ['#74351c', '#f7b765', '#ff7d68', '#fbe3b5'], louvor: ['#57106a', '#c552dd', '#ff7db0', '#8a5cf2'], mural: ['#7b1238', '#ff7d9c', '#b388ff', '#fbd28b'] };
const TAU = Math.PI * 2, ponto = (r, a) => `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`;
// um vidro em forma de pétala, entre dois raios e dois ângulos
function petala(r1, r2, a1, a2, bico = .1) {
  const m = (a1 + a2) / 2, rb = r2 - (r2 - r1) * .24, f = 5 / rb, g = Math.min(5 / r1, (a2 - a1) * .22);
  return `M${ponto(r1, a1 + g)}L${ponto(rb, a1 + f)}Q${ponto(r2 * (1 - bico * .2), a1 + (a2 - a1) * .2)} ${ponto(r2, m)}Q${ponto(r2 * (1 - bico * .2), a2 - (a2 - a1) * .2)} ${ponto(rb, a2 - f)}L${ponto(r1, a2 - g)}Q${ponto(r1 * 1.03, m)} ${ponto(r1, a1 + g)}z`;
}
const anel = (n, r1, r2, cores, giro = 0) => Array.from({ length: n }, (_, i) => `<path d="${petala(r1, r2, (i + giro) / n * TAU, (i + 1 + giro) / n * TAU)}" fill="${cores[i % cores.length]}" opacity="${[.95, .72, .85][i % 3]}"/>`).join('');
const bolas = (n, r, t, cor) => Array.from({ length: n }, (_, i) => { const [x, y] = ponto(r, i / n * TAU).split(' '); return `<circle cx="${x}" cy="${y}" r="${t}" fill="${cor}"/>`; }).join('');
const ANEIS = { ler: [[24, 210, 470], [12, 90, 200]], estudar: [[16, 280, 480], [32, 190, 270], [8, 60, 180]], tempo: [[33, 380, 480], [22, 270, 370], [11, 100, 260]], apostolos: [[12, 230, 480], [12, 80, 220]], jogar: [[10, 260, 480], [20, 170, 250], [10, 50, 160]], ranking: [[20, 330, 480], [10, 180, 320], [5, 40, 170]], louvor: [[48, 300, 480], [24, 200, 290], [12, 80, 190]], mural: [[8, 230, 480], [16, 150, 220], [8, 40, 140]] };
function arte(k) {
  const [, a, b, c] = ABA_COR[k];
  return `<svg class="arte" viewBox="-500 -500 1000 1000" aria-hidden="true"><g class="gira">${ANEIS[k].map(([n, r1, r2], i) => anel(n, r1, r2, [[a, b, a], [c, a, b], [b, c, a]][i], i / 2)).join('')}<circle r="34" fill="${b}"/></g></svg>`;
}
// medalhão de um nível: dez vidros, acesos conforme os acertos
const medalha = (m, i) => `<svg class="medal" viewBox="-100 -100 200 200" aria-hidden="true">${Array.from({ length: 10 }, (_, k) => `<path d="${petala(46, 96, k / 10 * TAU, (k + 1) / 10 * TAU)}" class="${k < m ? 'on' : ''}" ${k < m ? `fill="${['#ff4b8b', '#ff7d68', '#fbd28b', '#c552dd', '#8a5cf2'][(k + i) % 5]}"` : ''}/>`).join('')}</svg>`;

const lidosDe = l => { let n = 0; for (let c = 1; c <= l.cap; c++) if (P.lidos[`${l.c}.${c}`]) n++; return n; };
// nome escrito ao longo do vidro, sempre de pé para quem lê; em telas pequenas entra a abreviação
function nomeVidro(l, r1, r2, i, n) {
  const g = (i + .5) / n * 360, dir = g < 180, rm = r1 + (r2 - r1) * .46, t = `transform="rotate(${(dir ? g - 90 : g + 90).toFixed(1)}) translate(${(dir ? rm : -rm).toFixed(0)} 0)"`, nome = l.n.length > 13 ? l.n.slice(0, 10) + '.' : l.n;
  return `<text class="nv" ${t}>${nome}</text><text class="na" ${t}>${l.a}</text>`;
}
function rosacea() {
  const parte = (ls, r1, r2, ini) => ls.map((l, i) => { const n = ls.length, f = lidosDe(l) / l.cap; return `<path d="${petala(r1, r2, i / n * TAU, (i + 1) / n * TAU)}" data-vid="${l.c}" fill="${VIDRO[l.g]}" style="--o:${(.7 + .3 * f).toFixed(2)};--i:${i + ini}"><title>${l.n}</title></path>`; }).join('');
  const nomes = (ls, r1, r2) => ls.map((l, i) => nomeVidro(l, r1, r2, i, ls.length)).join('');
  return `<svg viewBox="-500 -500 1000 1000" id="ros" aria-hidden="true"><defs><radialGradient id="luz"><stop stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><clipPath id="roda"><path clip-rule="evenodd" d="M-491 0a491 491 0 10982 0a491 491 0 10-982 0zM-151 0a151 151 0 10302 0a151 151 0 10-302 0z"/></clipPath></defs>
<circle r="492" fill="#1b0312" stroke="#fbd28b" stroke-opacity=".55" stroke-width="2"/><circle r="315" fill="none" stroke="#fbd28b" stroke-opacity=".4" stroke-width="1.5"/><circle r="151" fill="#1b0312" stroke="#fbd28b" stroke-opacity=".55" stroke-width="2"/>
<g class="vids">${parte(LIVROS.slice(0, 39), 321, 486, 0)}${parte(LIVROS.slice(39), 158, 311, 39)}</g><g class="gira">${bolas(27, 140, 3.5, '#fbd28b')}</g><g clip-path="url(#roda)"><circle id="foco" cx="-2000" r="260" fill="url(#luz)"/></g><g class="nomes">${nomes(LIVROS.slice(0, 39), 321, 486)}${nomes(LIVROS.slice(39), 158, 311)}</g></svg><div class="miolo" aria-hidden="true"><b></b><span></span></div>`;
}
function mostraVidro(c, fixa) {
  const l = porCod[c], cx = $('.ros'); if (!l || !cx) return;
  const mb = $('.miolo b', cx), mn = l.n.replace(/^(\d) /, '$1\n'), mt = Math.max(...mn.split('\n').map(x => x.length)); mb.textContent = mn; mb.style.fontSize = `max(12px, ${Math.min(6.6, 44 / mt).toFixed(2)}cqw)`; $('.miolo span', cx).textContent = l.cap > 1 ? `${l.cap} capítulos` : '1 capítulo';
  if (!fixa) return;
  U.vid = c; $$('[data-vid]', cx).forEach(p => p.classList.toggle('sel', p.dataset.vid === c));
}
// achar o livro pelo nome: filtra enquanto se escreve e apaga os outros vidros
function achaLivro(q) {
  const n = semAcento(q).replace(/\s+/g, ''), k = x => semAcento(x).replace(/\s+/g, '');
  if (!n) return [];
  const nota = l => k(l.n) === n || k(l.a) === n ? 0 : k(l.n).startsWith(n) ? 1 : k(l.n).replace(/^\d/, '').startsWith(n) ? 2 : n.length > 2 && k(l.n).includes(n) ? 3 : 9;
  return LIVROS.map(l => [nota(l), l]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
function listaLivros() {
  const parte = (t, ls) => `<h3>${t}</h3>${[...new Set(ls.map(l => l.g))].map(g => `<section><p style="--c:${VIDRO[g]}">${g}</p><div>${ls.filter(l => l.g === g).map(l => `<button data-a="lerl:${l.c}"${l.c === P.ondeL ? ' aria-current="true"' : ''}>${l.n}</button>`).join('')}</div></section>`).join('')}`;
  return `<div class="tl">${parte('Antigo Testamento', LIVROS.slice(0, 39))}${parte('Novo Testamento', LIVROS.slice(39))}</div>`;
}
document.addEventListener('pointerover', e => { const p = e.target.closest?.('[data-vid]'); if (p) mostraVidro(p.dataset.vid); });
document.addEventListener('pointerout', e => { if (e.target.closest?.('[data-vid]') && !e.relatedTarget?.closest?.('[data-vid]')) mostraVidro(U.vid); });
document.addEventListener('click', e => { const p = e.target.closest('[data-vid]'); if (!p) return; const c = p.dataset.vid; c === P.ondeL ? ir('ler', true) : A.lerl(c); });
document.addEventListener('pointermove', e => { const s = $('#ros'); if (!s || !s.contains(e.target)) return; const r = s.getBoundingClientRect(), f = $('#foco'); f.setAttribute('cx', (e.clientX - r.left) / r.width * 1000 - 500); f.setAttribute('cy', (e.clientY - r.top) / r.height * 1000 - 500); });
