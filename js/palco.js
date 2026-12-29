// Topo de Louvor: vitrola com as músicas do grupo e cinco momentos, cada um com o instrumento, a passagem onde ele aparece e louvores conferidos no Spotify.
const PL = { i: 0, ate: 0 };
const INSTR = {
  trombeta: ['Trombeta', '<path d="M8 40l62-6v14L8 46z" fill="#ffc857"/><path d="M66 33q20-4 30-20v56q-10-16-30-20z" fill="#f0a53a"/><path d="M2 38h9v10H2z" fill="#8f4528"/><path d="M28 38v9M46 36v12" stroke="#b9701f" stroke-width="4"/><path d="M90 24q-6 17 0 34" stroke="#ffe3a0" stroke-width="3" fill="none"/>'],
  harpa: ['Harpa', '<path d="M24 88V22" stroke="#8f4528" stroke-width="9" stroke-linecap="round"/><path d="M24 22q14-18 30-6t30-8" stroke="#ffc857" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M24 88Q74 74 84 8" stroke="#f0a53a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M35 20v61M45 18v55M55 20v44M65 19v31M74 15v18" stroke="#fff6e0" stroke-width="2.500"/>'],
  tamboril: ['Tamboril', '<circle cx="50" cy="50" r="42" fill="#8f4528"/><circle cx="50" cy="48" r="36" fill="#ffe8c8"/><path d="M50 12a36 36 0 010 72 50 50 0 000-72z" fill="#f3cfa4"/><circle cx="50" cy="48" r="16" fill="none" stroke="#e2476f" stroke-width="4"/><path d="M50 22v10M50 64v10M24 48h10M66 48h10" stroke="#e2476f" stroke-width="4" stroke-linecap="round"/>'],
  flauta: ['Flauta', '<g transform="rotate(-32 50 50)"><rect x="0" y="42" width="100" height="16" rx="8" fill="#c9804c"/><rect x="0" y="42" width="100" height="6" rx="3" fill="#e6a872"/><g fill="#5b2418"><circle cx="38" cy="50" r="3.500"/><circle cx="50" cy="50" r="3.500"/><circle cx="62" cy="50" r="3.500"/><circle cx="74" cy="50" r="3.500"/><ellipse cx="16" cy="50" rx="6" ry="3.500"/></g><path d="M26 42v16M86 42v16" stroke="#8f4528" stroke-width="4"/></g>'],
  cimbalos: ['Címbalos', '<g transform="rotate(-18 32 50)"><ellipse cx="32" cy="50" rx="15" ry="38" fill="#f0a53a"/><ellipse cx="37" cy="50" rx="14" ry="37" fill="#ffc857"/><ellipse cx="40" cy="50" rx="5" ry="12" fill="#ffe3a0"/><path d="M16 50H4" stroke="#8f4528" stroke-width="7" stroke-linecap="round"/></g><g transform="rotate(18 70 50)"><ellipse cx="70" cy="50" rx="15" ry="38" fill="#ffc857"/><ellipse cx="65" cy="50" rx="14" ry="37" fill="#f0a53a"/><ellipse cx="62" cy="50" rx="5" ry="12" fill="#ffe3a0"/><path d="M86 50h12" stroke="#8f4528" stroke-width="7" stroke-linecap="round"/></g>'],
};
let som;
function soa(k) {
  som ||= new (window.AudioContext || window.webkitAudioContext)(); som.resume?.();
  const t0 = som.currentTime + .02, nota = (f, t, d, tipo, v = .14, corte = 6000) => { const o = som.createOscillator(), g = som.createGain(), q = som.createBiquadFilter(); o.type = tipo; o.frequency.value = f; q.frequency.value = corte; g.gain.setValueAtTime(0, t0 + t); g.gain.linearRampToValueAtTime(v, t0 + t + .025); g.gain.exponentialRampToValueAtTime(.0008, t0 + t + d); o.connect(q).connect(g).connect(som.destination); o.start(t0 + t); o.stop(t0 + t + d + .05); return o; };
  const ruido = (d, f, v) => { const n = som.sampleRate * d | 0, b = som.createBuffer(1, n, som.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; const s = som.createBufferSource(), q = som.createBiquadFilter(), g = som.createGain(); s.buffer = b; q.type = 'highpass'; q.frequency.value = f; g.gain.value = v; s.connect(q).connect(g).connect(som.destination); s.start(t0); };
  if (k === 'harpa') [262, 330, 392, 523, 659, 784].forEach((f, i) => nota(f, i * .09, 1.4, 'triangle'));
  if (k === 'trombeta') [[392, 0, .3], [523, .24, .9]].forEach(x => nota(...x, 'sawtooth', .09, 1700));
  if (k === 'flauta') [[784, 0, .4], [880, .22, .4], [1047, .44, .9]].forEach(x => nota(...x, 'sine', .12));
  if (k === 'tamboril') [0, .22, .33].forEach(t => nota(130, t, .3, 'sine', .3).frequency.exponentialRampToValueAtTime(58, t0 + t + .2));
  if (k === 'cimbalos') ruido(1.3, 5200, .22);
}
const plMus = () => itensDe('louvor');
function plAgora() {
  const ls = plMus(), m = ls[PL.i % (ls.length || 1)];
  if (!m) return `<div class="agr"><p>A playlist do grupo está vazia</p><h2>Qual louvor abre a lista?</h2><div class="jb"><button class="b o" data-a="plsug">Sugerir a primeira música</button></div></div>`;
  return `<div class="agr"><p>${h(quem(m.u).nick.split(' ')[0])} sugeriu${ls.length > 1 ? `, música ${PL.i % ls.length + 1} de ${ls.length}` : ''}</p><h2>${h(corta(m.t, 60))}</h2><span>${h(corta(m.a, 44))}</span><div class="jb"><button class="b o" data-a="tocar:louvor:${h(m.id)}">Ouvir aqui</button>${ls.length > 1 ? `<div class="row"><button class="sv" data-a="plvai:-1" aria-label="Música anterior"><svg class="ic" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button class="sv" data-a="plvai:1" aria-label="Próxima música"><svg class="ic" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>` : ''}</div></div>`;
}
function palco() {
  const barras = Array.from({ length: 48 }, (_, i) => { const n = 60 + 70 * Math.abs(Math.sin(i * .55)) + 50 * Math.abs(Math.sin(i * 1.7)); return `<rect class="eqb" style="--d:${(i * 173) % 1300}ms" x="${i * 25 + 3}" y="${410 - n}" width="17" height="${n + 60}" rx="8" fill="${['#ff7ba8', '#c86bff', '#ffb36b'][i % 3]}"/>`; }).join('');
  const nota = (x, y, d, c) => `<g class="flutua" style="--d:${d}ms"><path d="M${x} ${y}v-40l26-7v38" stroke="${c}" stroke-width="6" fill="none"/><ellipse cx="${x - 7}" cy="${y}" rx="10" ry="8" fill="${c}"/><ellipse cx="${x + 19}" cy="${y - 8}" rx="10" ry="8" fill="${c}"/></g>`;
  return `<svg class="psv" viewBox="0 0 1200 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="clarao" cx="850" cy="270" r="230" fill="#ffc98a" opacity=".85"/>${estrela(70, 60, 10, 0)}<g class="nd">${estrela(520, 50, 9, 700)}</g>${estrela(1120, 80, 11, 1300)}${estrela(430, 230, 7, 400)}<path d="M0 420q180-130 400-60t420-40 380 30v270H0z" fill="#a03f97" opacity=".55"/><g opacity=".8">${barras}</g><path d="M0 424q300-34 600-14t600-14v230H0z" fill="#4a1a66"/><path d="M0 470q600-40 1200 0v150H0z" fill="#7a3a2c"/><path d="M0 478q600-40 1200 0M0 530h1200M0 582h1200" stroke="#5b2418" stroke-width="4" fill="none"/><g class="nd">${nota(552, 180, 0, '#fff0d8')}${nota(610, 330, 2600, '#ffe08f')}${nota(1140, 250, 1500, '#ffe08f')}</g></svg>
<div class="plg" id="plg">${plAgora()}</div>
<div class="vit" aria-hidden="true"><div class="vd"><i style="--c1:${['#ff7ba8', '#8a5cf2', '#2ba3ac', '#e2476f'][PL.i % 4]}"></i></div><svg viewBox="0 0 400 340"><circle cx="352" cy="62" r="24" fill="#3a1420"/><circle cx="352" cy="62" r="14" fill="#ffc857"/><g class="brc"><path d="M352 62L340 200l-58 52" fill="none" stroke="#fff0dc" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M294 236l-24 20 12 16 24-20z" fill="#e2476f"/></g><circle cx="350" cy="284" r="15" fill="#ffc857"/><path d="M350 274v10" stroke="#7a3a22" stroke-width="4"/><circle cx="350" cy="244" r="8" fill="#ff7ba8"/></svg></div>
<div class="ins">${rpTopo()}</div><div class="mom" id="mom">${rpPainel()}</div>`;
}
function plVai(d, meu) {
  const n = plMus().length, c = $('#plg'); if (!c || n < 2) return; PL.i = (PL.i + d + n) % n; PL.ate = Date.now() + (meu ? 15000 : 6500); c.innerHTML = plAgora();
  $('.vd i')?.style.setProperty('--c1', ['#ff7ba8', '#8a5cf2', '#2ba3ac', '#e2476f'][PL.i % 4]); if (meu) $(`[data-a="plvai:${d}"]`, c)?.focus({ preventScroll: true });
}
setInterval(() => { const c = document.querySelector('#plg'); if (!c || Date.now() < PL.ate || c.matches(':hover,:focus-within') || matchMedia('(prefers-reduced-motion:reduce)').matches || document.hidden || document.querySelector('#dlg').open) return; plVai(1); }, 1000);
