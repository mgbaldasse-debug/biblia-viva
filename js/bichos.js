// Bichinhos que aparecem o tempo todo, iguais para todos que estão on-line. Quem toca primeiro leva.
const olho = (x, y, r = 2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#20101f"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;
const peixeSVG = (c, c2) => `<svg viewBox="0 0 90 54"><path d="M66 27l20-17q-5 17 0 34z" fill="${c2}"/><path d="M30 9q14-12 26-3l-4 9z" fill="${c2}"/><path d="M6 28Q26 2 54 13q12 5 18 14-7 11-19 16Q25 51 6 28z" fill="${c}"/><path d="M8 30q24 20 47 11 11-5 17-14-30 16-64 3z" fill="#0002"/><path d="M27 15q7 12 0 26" stroke="#fff8" stroke-width="3" fill="none"/><path d="M38 24q8 4 0 9 14 0 12-5t-12-4z" fill="${c2}"/>${olho(18, 24, 3)}</svg>`;
const BICHOS = {
  peixes: { nome: 'Peixes', ref: 'GEN 1:21', v: 'Os animais do mar foram criados no quinto dia.', larg: 300, som: '',
    svg: `<div class="cardume">${peixeSVG('#ff6b3d', '#c93a17')}${peixeSVG('#ffc42e', '#d98a00')}${peixeSVG('#ff5c8a', '#b81f50')}</div>` },
  macaco: { nome: 'Macaco', ref: '1KI 10:22', v: 'Os navios do rei Salomão traziam macacos de longe.', larg: 130, som: 'uh uh ah!',
    svg: `<svg viewBox="0 0 120 170"><path d="M60-400V48" stroke="#3f8f3a" stroke-width="6"/><path d="M60 20q14-4 18 6-12 6-18-6zM60 2q-14-4-18 6 12 6 18-6z" fill="#4eae47"/><path d="M82 116q30 4 24 26-4 14-16 8" fill="none" stroke="#6b3f22" stroke-width="7" stroke-linecap="round"/><path d="M50 84Q44 60 58 44" stroke="#7d4c2a" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M76 92q24 4 24-18" stroke="#7d4c2a" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M52 122q-14 14-4 32M74 122q12 12 6 30" stroke="#6b3f22" stroke-width="11" stroke-linecap="round" fill="none"/><ellipse cx="63" cy="106" rx="21" ry="26" fill="#7d4c2a"/><ellipse cx="60" cy="110" rx="12" ry="17" fill="#e2b48a"/><circle cx="41" cy="70" r="8" fill="#7d4c2a"/><circle cx="85" cy="70" r="8" fill="#7d4c2a"/><circle cx="41" cy="70" r="4" fill="#e2b48a"/><circle cx="85" cy="70" r="4" fill="#e2b48a"/><circle cx="63" cy="68" r="22" fill="#7d4c2a"/><path d="M63 60q8-10 15 0 5 8-2 14 2 12-13 12T50 74q-7-6-2-14 7-10 15 0z" fill="#e2b48a"/>${olho(56, 66, 2.8)}${olho(70, 66, 2.8)}<path d="M55 77q8 8 16 0z" fill="#8a2c2c"/></svg>` },
  cachorro: { nome: 'Cachorro', ref: 'MAT 15:27', v: 'Uma mulher de fé lembrou dos cachorrinhos que comem as migalhas da mesa.', larg: 130, som: 'au au!',
    svg: `<svg viewBox="0 0 130 100"><path d="M22 52Q4 42 10 22" class="rabo" stroke="#c98a45" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M28 66v26M44 70v22M78 70v22M90 66v26" stroke="#b5762f" stroke-width="10" stroke-linecap="round"/><path d="M18 56q2-18 26-18h38q18 2 18 20t-20 20H38q-20 0-20-22z" fill="#e0a55c"/><path d="M20 62q16 12 42 10t38-12q-2 18-20 18H38q-16 0-18-16z" fill="#0001"/><path d="M42 39q14-2 20 8t-10 14-20-8q-2-12 10-14z" fill="#fff"/><circle cx="98" cy="38" r="21" fill="#e0a55c"/><path d="M82 22q-14 4-10 26 10 4 16-10z" fill="#9a5f24"/><path d="M104 36q20-2 22 8t-16 11q-10-2-6-19z" fill="#fff3df"/><circle cx="124" cy="40" r="4" fill="#20101f"/>${olho(102, 32, 3)}<path class="boca" d="M108 51q8 3 14-2-2 10-9 9-5-1-5-7z" fill="#c22b45"/><path d="M82 54q14 8 26 2" stroke="#e0213f" stroke-width="5" fill="none"/></svg>` },
  sapo: { nome: 'Sapo', ref: 'EXO 8:6', v: 'As rãs cobriram o Egito na segunda praga.', larg: 96, som: 'croc croc',
    svg: `<svg viewBox="0 0 100 76"><path d="M22 62q-18 4-20 12h26zM78 62q18 4 20 12H72z" fill="#3f8f2e"/><path d="M12 54q0-32 38-32t38 32-38 20-38-20z" fill="#5cbf3f"/><path d="M20 58q30 14 60 0-6 16-30 16T20 58z" fill="#d8f2a8"/><circle cx="29" cy="20" r="13" fill="#5cbf3f"/><circle cx="71" cy="20" r="13" fill="#5cbf3f"/><circle cx="29" cy="19" r="8" fill="#fff"/><circle cx="71" cy="19" r="8" fill="#fff"/>${olho(30, 20, 4)}${olho(70, 20, 4)}<path d="M26 46q24 16 48 0" stroke="#23611a" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="20" cy="46" r="4" fill="#ff9d8a"/><circle cx="80" cy="46" r="4" fill="#ff9d8a"/></svg>` },
  ovelha: { nome: 'Ovelha', ref: 'LUK 15:6', v: 'O pastor se alegra ao achar a ovelha perdida.', larg: 120, som: 'méé!',
    svg: `<svg viewBox="0 0 120 92"><path d="M34 66v22M48 70v18M70 70v18M82 66v22" stroke="#3a2a38" stroke-width="7" stroke-linecap="round"/><g fill="#fff"><circle cx="30" cy="46" r="17"/><circle cx="46" cy="32" r="18"/><circle cx="68" cy="32" r="18"/><circle cx="84" cy="48" r="17"/><circle cx="66" cy="58" r="18"/><circle cx="42" cy="58" r="18"/></g><path d="M16 54q12 24 34 22t46-22q0 20-18 22-12 8-28 0Q18 76 16 54z" fill="#2a0f3818"/><path d="M84 26q20-8 28 10 4 20-12 22-16-2-16-32z" fill="#4a3547"/><path d="M84 30q-12-2-12 8 8 4 14-1z" fill="#4a3547"/><circle cx="90" cy="24" r="8" fill="#fff"/><circle cx="82" cy="24" r="7" fill="#fff"/><circle cx="101" cy="36" r="4" fill="#fff"/>${olho(102, 36, 2.4)}</svg>` },
  leao: { nome: 'Leão', ref: 'PRO 30:30', v: 'O leão não volta atrás diante de nada.', larg: 150, som: 'grrr!',
    svg: `<svg viewBox="0 0 150 110"><path d="M24 58Q0 50 8 26" stroke="#d8953a" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="8" cy="23" r="8" fill="#8f4214"/><path d="M34 74v28M52 78v24M88 78v24M102 74v28" stroke="#c9822b" stroke-width="12" stroke-linecap="round"/><path d="M22 62q2-20 30-20h46q16 6 14 24t-26 20H44Q22 86 22 62z" fill="#eeb04c"/><path d="M24 70q30 14 86-2-4 18-24 18H44q-18 0-20-16z" fill="#0001"/><circle cx="110" cy="44" r="33" fill="#a8521a"/><path d="M110 11q32 2 33 33t-33 33q26-30 0-66z" fill="#0002"/><circle cx="114" cy="46" r="21" fill="#eeb04c"/><circle cx="100" cy="27" r="7" fill="#eeb04c"/><circle cx="128" cy="27" r="7" fill="#eeb04c"/>${olho(107, 42, 2.8)}${olho(123, 42, 2.8)}<path d="M110 50h10l-5 6z" fill="#5a2410"/><path d="M115 56q-5 7-10 3M115 56q5 7 10 3" stroke="#5a2410" stroke-width="2.5" fill="none"/></svg>` },
  pomba: { nome: 'Pomba', ref: 'GEN 8:11', v: 'A pomba voltou para Noé com uma folha de oliveira.', larg: 96, som: '',
    svg: `<svg viewBox="0 0 110 80"><path d="M10 52l24-6 4 14z" fill="#d9d0e6"/><path d="M26 54q14-24 44-20 6-14 20-10 10 4 8 14-6 30-40 32-22 0-32-16z" fill="#fff"/><path d="M30 58q24 14 56-6-10 18-28 18-20 0-28-12z" fill="#2a0f3815"/><path class="asa" d="M44 44Q30 10 52 2q22 14 22 38-14 12-30 4z" fill="#e9e2f3"/><path d="M98 32l10 3-10 5z" fill="#e88a2a"/>${olho(90, 32, 2.2)}<path d="M106 36q-2 12-10 16" stroke="#3f8f3a" stroke-width="2.5" fill="none"/><path d="M100 46q10-2 10 6-10 2-10-6zM98 50q-8 2-6 10 8-2 6-10z" fill="#4eae47"/></svg>` },
  jumenta: { nome: 'Jumenta', ref: 'NUM 22:28', v: 'A jumenta de Balaão falou com ele no caminho.', larg: 150, som: 'ihó, ihó!',
    svg: `<svg viewBox="0 0 150 120"><path d="M20 54Q8 66 12 84" stroke="#5e5768" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M32 76v36M48 80v32M88 80v32M102 76v36" stroke="#756d80" stroke-width="10" stroke-linecap="round"/><path d="M18 62q0-20 26-20h52q14 6 12 24t-24 20H42Q18 86 18 62z" fill="#9a92a6"/><path d="M92 50l16-34 20 8-8 44z" fill="#9a92a6"/><path d="M104 22q-10-20-2-22 10 4 10 20zM116 20q0-20 8-20 6 8-2 22z" fill="#756d80"/><path d="M106 18q24-6 32 20 6 14-4 18-10 2-14-10-14-2-14-28z" fill="#9a92a6"/><path d="M130 34q12 8 8 18-4 8-12 0-4-10 4-18z" fill="#e8e2ee"/>${olho(118, 28, 2.8)}<path d="M96 46l10-28" stroke="#3a3344" stroke-width="7"/><path d="M44 40q20 14 42 0v20q-20 10-42 0z" fill="#e0213f"/><path d="M44 54q20 10 42 0" stroke="#f2c230" stroke-width="4" fill="none"/></svg>` },
  camelo: { nome: 'Camelo', raro: true, ref: 'GEN 24:64', v: 'Rebeca vinha montada em um camelo quando viu Isaque.', larg: 190, som: 'bruuu!',
    svg: `<svg viewBox="0 0 180 150"><path d="M22 74Q8 82 12 104" stroke="#b9782f" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M12 102l-5 12 11-2z" fill="#7a4a1d"/><path d="M42 92v46M106 92v46" stroke="#b9782f" stroke-width="11" stroke-linecap="round"/><path d="M30 88l-2 50M94 90v48" stroke="#d59a4c" stroke-width="12" stroke-linecap="round"/><path d="M20 84q-2-24 18-28 10-34 28-34 20 0 30 32 14-2 20 8 6 30-14 36-30 8-62 4-18-4-20-18z" fill="#e0aa5e"/><path d="M22 90q42 14 94-6-4 14-18 16-30 8-58 2-14-2-18-12z" fill="#0001"/><path d="M106 60q14 12 24-6l6-24 16 6-6 30q-8 34-40 30z" fill="#e0aa5e"/><path d="M130 30q-2-14 12-16 10-2 18 4l14 6q8 6 2 14-6 6-18 4-12 4-22 2-6-4-6-14z" fill="#e0aa5e"/><path d="M134 18l-4-11q9 0 12 9z" fill="#b9782f"/><path d="M160 34q8 3 14-1" stroke="#7a4a1d" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="172" cy="27" r="1.800" fill="#7a4a1d"/>${olho(150, 23, 3)}<path d="M44 48q22-34 46 0l8 34q-30 12-62 0z" fill="#c2255f"/><path d="M41 62q26 10 52 0M38 73q30 11 58 0" stroke="#ffc857" stroke-width="4" fill="none"/><path d="M38 82l-1 8M48 85l-1 8M58 87v8M68 87v8M78 86v8M88 84l1 8M97 82l1 8" stroke="#ffc857" stroke-width="3" stroke-linecap="round"/><path d="M134 42l16 5M132 54l16 5" stroke="#2ba3ac" stroke-width="5" stroke-linecap="round"/><circle cx="141" cy="61" r="4" fill="#ffc857"/></svg>` },
};
const GATO = `<svg viewBox="0 0 130 74" aria-hidden="true"><g class="respira"><path d="M18 66Q6 26 50 24q40-2 54 22 8 16-2 22z" fill="#e88a3a"/><path d="M46 25l4 13M60 24l2 14M74 27l-1 13" stroke="#b85c17" stroke-width="5" stroke-linecap="round"/><path d="M18 66q42 6 84 2-2-12-8-18 0 12-30 13-34 2-46 3z" fill="#0001"/></g><path d="M100 68Q60 78 30 70 8 66 14 56q30 14 74 6z" fill="#d4742a"/><path d="M80 44l2-16 11 9q8-2 14 1l11-9 1 18q4 20-19 21-22 0-20-24z" fill="#f09a4b"/><path d="M85 38l1-6 5 4zM112 38l2-6 1 8z" fill="#ffc4b0"/><path d="M87 50q5 4 9 0M104 50q5 4 9 0" stroke="#4a2410" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M98 55h5l-2.500 3z" fill="#c2445a"/><path d="M84 56l-12-1M84 60l-11 3M116 56l11-1M116 60l10 3" stroke="#fff" stroke-width="1.4"/></svg><span class="zz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></span>`;

const Bichos = (() => {
  let ligado = true, ocupado = false, feito = 0, atual = null, palco, aoTocar = () => {};
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  function latir() {
    try {
      const c = new (window.AudioContext || window.webkitAudioContext)();
      [0, .22].forEach(t => {
        const o = c.createOscillator(), g = c.createGain(), n = c.currentTime + t;
        o.type = 'sawtooth'; o.frequency.setValueAtTime(420, n); o.frequency.exponentialRampToValueAtTime(130, n + .12);
        g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(.18, n + .015); g.gain.exponentialRampToValueAtTime(.0001, n + .15);
        o.connect(g).connect(c.destination); o.start(n); o.stop(n + .16);
      });
      setTimeout(() => c.close(), 900);
    } catch { /* sem som neste aparelho */ }
  }
  const chaoDe = (id, b) => b.jeito === 'chao' || !b.jeito && !['peixes', 'macaco', 'pomba', 'sapo'].includes(id);
  // a hora escolhe o bicho: todo aparelho faz a mesma conta e mostra o mesmo bicho no mesmo instante, sem gastar gravação
  const VEZ = 3e4, HORA = 36e5 / VEZ;
  const sorte = t => { let x = 2166136261; for (const c of String(t)) x = Math.imul(x ^ c.charCodeAt(0), 16777619); x ^= x >>> 15; x = Math.imul(x, 2246822507); x ^= x >>> 13; x = Math.imul(x, 3266489909); return ((x ^ x >>> 16) >>> 0) / 4294967296; };
  const comuns = o => Object.keys(o).filter(k => !o[k].raro), daVez = (ls, n, nome) => { const c = Math.floor(n / ls.length); return [...ls].sort((a, b) => sorte(nome + c + a) - sorte(nome + c + b))[n % ls.length]; };
  // metade das vezes passa a primeira turma, que todos têm; as outras seguem as turmas que cada pessoa já abriu
  function vez(t, ab = turmas()) {
    const n = Math.floor(t / VEZ), hora = Math.floor(n / HORA), na = n % HORA, par = n >> 1, um = comuns(BICHOS), usados = [];
    const raro = nome => { let r = 4 + Math.floor(sorte(nome + hora) * 110); while (usados.includes(r)) r++; usados.push(r); return r; };
    const r1 = raro('raro'), r2 = raro('fundo'), r3 = raro('branco'), sorteada = 2 + Math.floor(sorte('turma' + n) * (TURMAS.length - 1));
    const nova = g => daVez(comuns(TURMAS[g - 1]), par, 'b' + (g > 2 ? g : ''));
    const id = na === r1 ? 'camelo' : ab > 1 && na === r2 ? 'peixao' : ab > 6 && na === r3 ? 'cavalobranco'
      : n % 2 ? ab === 1 ? daVez(um, par + 4, 'a') : nova(ab === TURMAS.length && temTurma(ab) ? sorteada : ab)
        : par % 2 && sorteada <= ab ? nova(sorteada) : daVez(um, par, 'a');
    return { n, id, chave: n + '.' + id, em: n * VEZ + 1000 + sorte('em' + n) * 8000 };
  }
  const rivais = chave => Object.entries(G.amens).filter(([u, d]) => u !== G.uid && d?.ids?._p === chave).map(([u, d]) => [+d.ids._pt || 0, u]).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1));
  // quem tocou primeiro leva: cada um grava a hora do seu toque e vale a menor
  async function disputa(b, id, chave) {
    const ts = Date.now(); if (!chave || !podeGrupo() || !G.pronto || onLista().length < 2) return aoTocar(b, id);
    try { await garante('amens', G.uid); const ids = { ...(G.amens[G.uid]?.ids || {}), _on: ts, _p: chave, _pt: ts }; G.amens = { ...G.amens, [G.uid]: { ids } }; gravar('amens/' + G.uid, { ids }); } catch { return aoTocar(b, id); }
    await new Promise(f => setTimeout(f, 1000)); const v = rivais(chave)[0];
    if (v && (v[0] < ts || v[0] === ts && v[1] < G.uid)) return avisar(`Quase! ${quem(v[1]).nick.split(' ')[0]} tocou primeiro e pegou ${b.nome.toLowerCase()}.`);
    aoTocar(b, id, true);
  }
  // outra pessoa pegou: some daqui na hora
  function levado(chave, u) {
    if (!atual || atual.chave !== chave || atual.meu) return; const { el, a } = atual, c = el.getBoundingClientRect(), t = document.createElement('b');
    a.cancel(); if (c.right < 0 || c.left > innerWidth) return; t.className = 'fala levou'; t.textContent = `${quem(u).nick.split(' ')[0]} pegou!`; t.style.cssText = `left:${Math.max(70, Math.min(innerWidth - 70, c.left + c.width / 2))}px;top:${c.top + c.height / 2}px`; palco.append(t); setTimeout(() => t.remove(), 1800);
  }
  function passar(id, chave = '') {
    if (!palco || ocupado || document.hidden || chave && rivais(chave).length) return;
    const b = bichoDe(id), W = innerWidth, H = innerHeight, el = document.createElement('button');
    ocupado = true; const acaso = i => chave ? sorte(chave + i) : Math.random();
    el.className = 'bicho b-' + id; el.setAttribute('aria-label', b.nome + ': ver versículo'); el.tabIndex = -1;
    const larg = Math.min(b.larg * .62, W * .32); el.style.width = larg + 'px';
    el.innerHTML = b.svg + (b.som ? `<b class="fala">${b.som}</b>` : '');
    el.onpointerdown = el.onclick = () => { el.onpointerdown = el.onclick = null; if (atual) atual.meu = true; if (id === 'cachorro') latir(); disputa(b, id, chave); if (calmo.matches) return a.cancel(); a.pause(); el.classList.add('pego'); setTimeout(() => a.cancel(), 900); };
    palco.append(el);
    const h = el.offsetHeight, alto = Math.max(H * .3, 170 + h), chao = alto + acaso(1) * Math.max(0, H * .58 - alto); // passa do alto ao meio da tela, longe do menu
    let k, dur, ease = 'linear';
    const p = (x, y, r = 0, s = '') => ({ transform: `translate(${x}px,${y}px) rotate(${r}deg) ${s}` });
    if (id === 'peixes') { const y = H * (.18 + acaso(1) * .3); dur = 9000; k = Array.from({ length: 9 }, (_, i) => p(W + 20 - (W + larg + 60) * i / 8, y + Math.sin(i * 1.6) * 34, Math.cos(i * 1.6) * -7)); }
    else if (id === 'macaco') { dur = 5200; ease = 'ease-in-out'; k = [0, .25, .5, .75, 1].map((t, i) => p(-larg + (W + larg * 2) * t, H * .16 + Math.sin(t * Math.PI) * H * .2, [32, 14, 0, -14, -32][i])); }
    else if (b.jeito === 'nada') { const y = H * (.2 + acaso(1) * .25); dur = 15000; k = Array.from({ length: 13 }, (_, i) => p(-larg + (W + larg * 2) * i / 12, y + Math.sin(i * 1.1) * 26, Math.cos(i * 1.1) * 4)); }
    else if (b.jeito === 'plana') { dur = 10000; k = Array.from({ length: 11 }, (_, i) => p(-larg + (W + larg * 2) * i / 10, H * .4 - i * H * .025 + Math.sin(i * .9) * 20, Math.sin(i * .9) * 5 - 5)); }
    else if (b.jeito === 'zumbe') { dur = 11000; k = Array.from({ length: 25 }, (_, i) => p(-larg + (W + larg * 2) * i / 24, H * .45 + Math.sin(i * 1.7) * 44 + (i % 2) * 14, Math.sin(i * 1.7) * 14)); }
    else if (id === 'pomba' || b.jeito === 'voa') { dur = 7500; k = Array.from({ length: 7 }, (_, i) => p(-larg + (W + larg * 2) * i / 6, H * .3 - i * 14 + Math.sin(i * 2) * 26, Math.sin(i * 2) * 5)); }
    else if (id === 'sapo' || b.jeito === 'pula') { const n = Math.max(5, Math.round(W / 130)); dur = n * 620; ease = 'ease-out'; k = []; for (let i = 0; i <= n; i++) { const x = -larg + (W + larg * 2) * i / n, d = (W + larg * 2) / n; k.push({ ...p(x, chao - h, 0, 'scale(1.08,.9)'), easing: 'ease-out' }); if (i < n) k.push({ ...p(x + d / 2, chao - h - 90, 0, 'scale(.94,1.08)'), easing: 'ease-in' }); } }
    else if (id === 'cachorro') { dur = 8200; const m = W * (.3 + acaso(1) * .3); k = [{ ...p(-larg, chao - h), offset: 0 }, { ...p(m, chao - h), offset: .32 }, { ...p(m, chao - h - 8, -5), offset: .4 }, { ...p(m, chao - h), offset: .45 }, { ...p(m, chao - h - 8, -5), offset: .5 }, { ...p(m, chao - h), offset: .62 }, { ...p(W + larg, chao - h), offset: 1 }]; }
    else { dur = id === 'leao' ? 11000 : 12500; k = Array.from({ length: 15 }, (_, i) => p(-larg + (W + larg * 2) * i / 14, chao - h - (i % 2) * 5, i % 2 ? 1.2 : -1.2)); }
    if (id === 'camelo') { dur = 15000; k = Array.from({ length: 31 }, (_, i) => p(-larg + (W + larg * 2) * i / 30, chao - h - (i % 2) * 4, i % 2 ? 2.4 : -2.4)); }
    if (chaoDe(id, b)) el.classList.add('terra');
    if (calmo.matches) { dur = 9000; ease = 'linear'; k = [{ ...p(W / 2 - larg / 2, chao - h) }, { ...p(W / 2 - larg / 2, chao - h) }]; }
    const a = el.animate(k, { duration: dur * 1.3, easing: ease, fill: 'both' }), fim = () => { el.remove(); ocupado = false; atual = null; }; atual = { el, a, chave, meu: false };
    a.onfinish = fim; a.oncancel = fim;
  }
  function relogio() {
    const t = Date.now(), v = vez(t); if (v.n === feito || t < v.em || !ligado || document.hidden || document.body.dataset.jogo === '1' || document.querySelector('#entrada')) return;
    if (t > v.em + 2500) { feito = v.n; return; } // chegou no meio: espera o próximo, para ninguém ver atrasado
    if (!ocupado) { feito = v.n; passar(v.id, v.chave); }
  }
  // soltura avulsa pedida pelo grupo: o bicho passa logo ao abrir, fora do intervalo. Se escapar, volta até 3 vezes; depois vale o intervalo normal
  const SOLTO = { id: 'camelo', k: 'camelo-2912', ate: Date.UTC(2026, 11, 30, 4) };
  function solta() {
    let n = guarda.ler('bv-solto', {})[SOLTO.k] || 0, antes = 0;
    const t = setInterval(() => {
      if (n >= 3 || Date.now() > SOLTO.ate) return clearInterval(t);
      if (!ligado || ocupado || document.hidden || document.body.dataset.jogo === '1' || document.querySelector('#entrada,dialog[open]') || Date.now() - antes < 40000) return;
      antes = Date.now(); n++; guarda.por('bv-solto', { [SOLTO.k]: n }); passar(SOLTO.id);
      palco.querySelector('.bicho.b-' + SOLTO.id)?.addEventListener('pointerdown', () => { n = 3; guarda.por('bv-solto', { [SOLTO.k]: 3 }); });
    }, 5000);
  }
  return {
    iniciar(el, cb) { palco = el; aoTocar = cb; setInterval(relogio, 250); solta(); },
    ligar(v) { ligado = v; if (!v && palco) palco.querySelectorAll('.bicho').forEach(e => e.getAnimations().forEach(a => a.cancel())); },
    passar, levado, vez,
  };
})();
