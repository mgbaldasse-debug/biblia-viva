// Topo do Ranking: a subida da semente ao cedro, com cada pessoa no ponto do caminho em que os pontos dela estão.
const CAMINHO = { g: { w: 1200, h: 640, p: [[92, 520], [262, 492], [432, 506], [604, 446], [772, 392], [936, 318], [1084, 230]], s: [1, .9, .95, 1, 1.05, 1.1, 1.14] }, m: { w: 360, h: 620, p: [[52, 560], [178, 530], [300, 468], [186, 402], [64, 330], [180, 262], [292, 190]], s: [.8, .62, .66, .66, .64, .66, .82] } };
const folha = (x, y, r, g, c) => `<path transform="translate(${x} ${y}) rotate(${g}) scale(${r})" d="M0 0q-13-14 0-34 13 20 0 34z" fill="${c}"/>`;
const PLANTA = [
  '<ellipse cx="0" cy="2" rx="30" ry="9" fill="#5b2418"/><path d="M-9-6q0-13 10-15 10 4 8 15-3 9-9 9t-9-9z" fill="#ffcf7a"/><path d="M-3-8q0-7 5-9" stroke="#fff3d6" stroke-width="2.500" fill="none"/>',
  `<ellipse cx="0" cy="2" rx="26" ry="8" fill="#5b2418"/><g class="folhas"><path d="M0 0q-4-20 2-42" stroke="#4d8f5c" stroke-width="6" fill="none" stroke-linecap="round"/>${folha(2, -38, 1, -58, '#8fd08a')}${folha(2, -38, 1, 58, '#6cb878')}</g>`,
  `<ellipse cx="0" cy="2" rx="26" ry="8" fill="#5b2418"/><g class="folhas"><path d="M0 0q-6-40 2-86" stroke="#7a4a30" stroke-width="7" fill="none" stroke-linecap="round"/>${folha(-2, -26, 1, -62, '#6cb878')}${folha(-2, -40, 1, 60, '#8fd08a')}${folha(-1, -58, .95, -56, '#8fd08a')}${folha(0, -70, .9, 54, '#6cb878')}${folha(2, -84, 1, 4, '#a7dd9a')}</g>`,
  `<path d="M-46 2v-92M46 2v-92M-56-86H56" stroke="#8f4528" stroke-width="7" stroke-linecap="round"/><path d="M4 0q-22-28 0-50t-8-38" stroke="#6b3a26" stroke-width="8" fill="none"/><g class="folhas"><g fill="#6cb878"><circle cx="-34" cy="-94" r="17"/><circle cx="2" cy="-100" r="20"/><circle cx="36" cy="-94" r="17"/></g><g fill="#8fd08a"><circle cx="-16" cy="-102" r="13"/><circle cx="20" cy="-104" r="13"/></g>${[-30, 0, 30].map(x => [[-7, 0], [7, 0], [0, 0], [-4, 9], [4, 9], [0, 18]].map(q => `<circle cx="${x + q[0]}" cy="${-72 + q[1]}" r="6" fill="${q[1] ? '#8a5cf2' : '#a884ff'}"/>`).join('')).join('')}</g>`,
  '<path d="M-10 2q10-30-6-62l14 10 16-16q-10 34 6 68z" fill="#7a4a30"/><g class="folhas"><circle cx="-34" cy="-76" r="32" fill="#3f8f63"/><circle cx="36" cy="-78" r="31" fill="#3f8f63"/><circle cx="0" cy="-102" r="38" fill="#58ab76"/><g fill="#8d3f86"><path d="M-40-74q8 0 8 9t-8 9-8-9 8-9zM-12-100q8 0 8 9t-8 9-8-9 8-9zM18-116q8 0 8 9t-8 9-8-9 8-9zM40-80q8 0 8 9t-8 9-8-9 8-9zM8-78q8 0 8 9t-8 9-8-9 8-9z"/></g></g>',
  '', '<path d="M-9 2q4-60 0-120H9q-4 60 0 120z" fill="#7a4a30"/><g class="folhas"><path d="M-78-34q36-22 78-20 42-2 78 20-38 10-78 8-40 2-78-8zM-62-70q30-22 62-20 32-2 62 20-30 9-62 8-32 1-62-8zM-44-104q20-20 44-18 24-2 44 18-22 8-44 7-22 1-44-7z" fill="#2f7d63"/><path d="M-60-44q30-13 60-11 30-2 60 11-30 5-60 4-30 1-60-4zM-46-79q22-12 46-10 24-2 46 10-22 4-46 4-24 0-46-4zM-26-120q10-20 26-22 16 2 26 22-26 8-52 0z" fill="#4c9f78"/></g>'];
const desPlanta = (i, x, y, s) => i === 5 ? oliveira(x, y, s * 1.02) : `<g transform="translate(${x} ${y}) scale(${s})">${PLANTA[i]}</g>`;
// curva suave que passa por todos os marcos
const trechos = p => p.slice(0, -1).map((a, i) => { const b = p[i + 1], z = p[i - 1] || a, c = p[i + 2] || b, k = .17; return [a, [a[0] + (b[0] - z[0]) * k, a[1] + (b[1] - z[1]) * k], [b[0] - (c[0] - a[0]) * k, b[1] - (c[1] - a[1]) * k], b]; });
const curva = p => trechos(p).map((t, i) => `${i ? '' : `M${t[0]}`}C${t[1]} ${t[2]} ${t[3]}`).join('');
const passo = xp => { const i = TITULOS.findLastIndex(t => xp >= t[0]); return i >= 6 ? 6 : i + (xp - TITULOS[i][0]) / (TITULOS[i + 1][0] - TITULOS[i][0]); };
function noCaminho(p, v) {
  const i = Math.floor(v); if (i >= 6) return p[6];
  const t = v - i, u = 1 - t, [a, b, c, d] = trechos(p)[i];
  return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]);
}
const euId = () => G.uid || 'eu';
const gente = () => { const ps = { ...G.pontos, [euId()]: meusPontos() }; return Object.entries(ps).filter(([u, p]) => p && typeof p === 'object' && (u === euId() || +p.xp > 0)).map(([u, p]) => ({ u, p, xp: +p.xp || 0, n: nomeDe(u) || (u === euId() ? 'Você' : 'Alguém do grupo') })).sort((a, b) => b.xp - a.xp); };
function trilhaDe(k) {
  const { w, h: alt, p, s } = CAMINHO[k], g = k === 'g', cv = curva(p), at = TITULOS.findLastIndex(t => P.xp >= t[0]), postos = [];
  let ls = gente(); if (ls.length > 8) { ls = ls.slice(0, 8); if (!ls.some(x => x.u === euId())) ls[7] = gente().find(x => x.u === euId()); }
  const pessoas = ls.map((x, i) => { const v = passo(x.xp), bate = k => { const c = noCaminho(p, k); return postos.some(q => Math.abs(q[0] - c[0]) < (g ? 92 : 66) && Math.abs(q[1] - c[1]) < (g ? 84 : 62)); }; let t = v; while (t > 0 && bate(t)) t -= .03; if (t <= 0) { t = v; while (t < 6 && bate(t)) t += .03; } const [a, y] = noCaminho(p, Math.min(6, Math.max(0, t))); postos.push([a, y]); return `<button class="cdr${x.u === euId() ? ' eu3' : ''}" data-a="compara:${h(x.u)}" style="--x:${(a / w * 100).toFixed(2)}%;--y:${(y / alt * 100).toFixed(2)}%;--d:${i * 160}ms" aria-label="${h(x.n)}, ${x.xp} pontos"><span>${avatarSVG(x.p.av || 'noe', false)}</span><em>${h(corta(x.n.split(' ')[0], 11))}<b>${x.xp}</b></em></button>`; }).join('');
  const fundo = g ? `<path d="M0 470L170 330l110 80 170-170 150 150 190-210 150 120 110-140 150 130v380H0z" fill="#a2426f" opacity=".6"/><path d="M0 520q180-110 420-50t420-150 360-120v440H0z" fill="#8a2f60"/><path d="${cv}L1200 190V640H0V528z" fill="#5a1a45"/><path d="M0 600q300-50 620-40t580-190v270H0z" fill="#431036"/>`
    : `<path d="M0 330L90 210l60 60 100-130 110 90v390H0z" fill="#a2426f" opacity=".6"/><path d="M0 400q90-130 190-150t170-90v460H0z" fill="#8a2f60"/><path d="M0 500q130-120 220-110t140-60v290H0z" fill="#6d2452"/><path d="M0 590q160-70 360-90v120H0z" fill="#431036"/>`;
  return `<div class="trk t${k}"><svg viewBox="0 0 ${w} ${alt}" aria-hidden="true"><circle class="clarao" cx="${p[6][0] - (g ? 40 : 40)}" cy="${p[6][1] - (g ? 60 : 50)}" r="${g ? 128 : 80}" fill="#ffd98f"/>${g ? nuvem(640, 150, 1, '#ffd9d0') + nuvem(820, 90, .7, '#ffd9d0', 900) : nuvem(70, 130, .7, '#ffd9d0')}${fundo}<path d="${cv}" fill="none" stroke="#c98458" stroke-width="${g ? 34 : 25}" stroke-linecap="round"/><path d="${cv}" fill="none" stroke="#f6cd98" stroke-width="${g ? 25 : 18}" stroke-linecap="round"/><path d="${cv}" fill="none" stroke="#c98458" stroke-width="3" stroke-dasharray="9 11"/>
${p.map((q, i) => desPlanta(i, q[0] + (i ? (g ? 6 : 4) : 0), q[1] - (g ? 10 : 8), s[i])).join('')}</svg>
${p.map((q, i) => `<p class="mrc${i <= at ? ' on' : ''}${i === at ? ' at' : ''}" style="left:${q[0] / w * 100}%;top:${(q[1] + (g ? 22 : 15)) / alt * 100}%"><b>${TITULOS[i][1].split(' ')[0]}</b>${TITULOS[i][0].toLocaleString('pt-BR')}</p>`).join('')}${pessoas}</div>`;
}
const corrida = () => trilhaDe('g') + trilhaDe('m');

// pódio com lugares livres e comparação lado a lado
function podio(ls, nome) {
  return `<div class="pd3">${[1, 0, 2].map(i => { const x = ls[i]; return `<div class="l${i + 1}">${i ? '' : `<svg class="cr" viewBox="-76 -66 152 124" aria-hidden="true">${coroa(0, 6)}</svg>`}${x ? avatarSVG(x.p.av || 'noe') : '<u></u>'}<strong>${x ? nome(x) : 'Lugar livre'}</strong><b style="--h:${[190, 138, 100][i]}px"><i>${i + 1}</i>${x ? `<small>${x.v} pontos</small>` : ''}</b></div>`; }).join('')}</div>`;
}
const MEDIDAS = [['Esta semana', p => p.sem === semK() ? +p.semXp || 0 : 0], ['Pontos no total', p => +p.xp || 0], ['Desafio de hoje', p => p.dia === diaK() ? +p.diaPts || 0 : 0], ['Nível da jornada', p => +p.nivel || 0], ['Dias seguidos', p => +p.seq || 0]];
function comparacao() {
  const todos = gente(), i = todos.findIndex(x => x.u === euId()), eu = todos[i], ls = todos.filter(x => x.u !== euId());
  if (!ls.length) return `<section class="cmp" id="cmp"><h2>Você e o grupo</h2><p>Só você está no caminho por enquanto. Quando outra pessoa do grupo pontuar, a comparação lado a lado aparece aqui.</p></section>`;
  const o = ls.find(x => x.u === U.cmp) || todos[i - 1] || todos[i + 1], d = o.xp - eu.xp, n1 = h(o.n.split(' ')[0]);
  return `<section class="cmp" id="cmp"><h2>Você e o grupo</h2><div class="quemc" role="group" aria-label="Escolha com quem comparar">${ls.map(x => `<button data-a="compara:${h(x.u)}" aria-pressed="${x === o}">${avatarSVG(x.p.av || 'noe', false)}${h(x.n)}</button>`).join('')}</div>
<div class="duelo"><div>${avatarSVG(eu.p.av || 'noe', false)}<strong>Você</strong><span>${titulo(eu.xp)[1]}</span></div><p>${d > 0 ? `Faltam <b>${d}</b> pontos para você alcançar ${n1}.` : d < 0 ? `Você está <b>${-d}</b> pontos à frente de ${n1}.` : `Você e ${n1} estão empatados.`}</p><div>${avatarSVG(o.p.av || 'noe', false)}<strong>${h(o.n)}</strong><span>${titulo(o.xp)[1]}</span></div></div>
<dl class="brs">${MEDIDAS.map(([t, f]) => { const a = f(eu.p), b = f(o.p), m = Math.max(a, b, 1); return `<div><dt>${t}</dt><dd class="${a >= b && a ? 'g' : ''}"><i style="--p:${a / m * 100}%"></i><b>${a}</b></dd><dd class="${b >= a && b ? 'g' : ''}"><b>${b}</b><i style="--p:${b / m * 100}%"></i></dd></div>`; }).join('')}</dl></section>`;
}
