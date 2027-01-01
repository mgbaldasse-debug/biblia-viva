// Plano de leitura 2027: três leituras por dia, a Bíblia inteira em um ano. Cena: uma lâmpada por mês no caminho (Salmos 119:105).
COR_ABA.plano = ['#3b1a5a', '#fff'];
let PLANO = [];
const PLN = { d: null, m: null, ab: null };
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const plData = d => new Date(2027, 0, d + 1, 12), plIni = m => Math.round((new Date(2027, m, 1, 12) - plData(0)) / 864e5), plFim = m => plIni(m + 1) - 1;
const plReal = () => Math.round((new Date().setHours(12, 0, 0, 0) - plData(0)) / 864e5), plHoje = () => Math.max(0, Math.min(364, plReal()));
const plM = d => P.pl?.[d]?.[0] || 0, plOk = d => plM(d) === 7, plDia = () => PLN.d ?? plHoje();
const plFeitos = (a = 0, b = 364) => { let n = 0; for (let d = a; d <= b; d++) if (plOk(d)) n++; return n; };
const plAberto = () => { for (let d = 0; d < plHoje(); d++) if (!plOk(d)) return d; return null; };
const plNome = d => { const x = plData(d); return `${x.getDate() === 1 ? '1º' : x.getDate()} de ${MESES[x.getMonth()]}`; };
const plTick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';

// cena
const plFundo = () => `<svg class="plc" viewBox="0 0 1200 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="clarao" cx="600" cy="262" r="190" fill="#ffd9a0" opacity=".4"/><circle cx="600" cy="262" r="92" fill="#ffe9b8"/>
<g fill="#fff">${Array.from({ length: 34 }, (_, i) => { const s = k => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }; return `<circle class="${i % 3 ? '' : 'pisca'}" style="--d:${i * 110}ms" cx="${(s(1) * 1200).toFixed(0)}" cy="${(s(2) * 150).toFixed(0)}" r="${(1.2 + s(3) * 1.6).toFixed(1)}" opacity=".8"/>`; }).join('')}</g>
<path d="M0 300q130-96 280-34 90-66 220 0 90-44 200-6 120-76 250-4 120-48 250 20v210H0z" fill="#a8456e"/>
<g fill="#7d2f5c"><path d="M500 290v-34h14v10h12v-10h14v10h12v-28h16v28h12v-10h14v10h16v-44q18-18 36 0v44h14v-10h14v10h12v-10h14v34z"/></g><g fill="#ffd27d"><path d="M560 290v-12q5-7 10 0v12zM614 262v-12q5-7 10 0v12zM650 290v-12q5-7 10 0v12z"/></g>
<path d="M0 338q260-66 560-22t640-20v184H0z" fill="#7a2c5e"/><path d="M0 382q320-60 660-18t540-12v130H0z" fill="#4f1b49"/>
<path d="M606 290q-34 26 10 46t-20 50-60 94h230q-6-60-70-96t-32-52-34-42z" fill="#f2a978" opacity=".85"/>${palmeira(250, 392, .9)}${palmeira(950, 384, 1)}</svg>`;
const plLamp = f => `<svg viewBox="0 0 60 104" aria-hidden="true">${f ? `<circle class="plgl" cx="44" cy="24" r="${14 + f * 12}" fill="#ffd27d" opacity="${(.18 + f * .3).toFixed(2)}"/><g transform="translate(44 40) scale(${(.5 + f * .5).toFixed(2)})"><path class="plf" d="M0 0q-11-9-3-20Q-1-26 1-32q12 14 9 24Q7-1 0 0z" fill="#ff9d3c"/><path class="plf" d="M1-3q-6-5-1-14 7 7 4 12z" fill="#fff0b8"/></g>` : '<path d="M44 40v-5" stroke="#2c0f2b" stroke-width="3"/>'}
<path d="M6 46q4-9 20-9 12 0 17 4l7-3q2 8-8 14-6 8-18 8Q8 60 6 46z" fill="${f ? '#e08a52' : '#8d5a63'}"/><path d="M6 46Q-4 40 1 52q3 5 9 4" fill="none" stroke="${f ? '#e08a52' : '#8d5a63'}" stroke-width="4"/><path d="M12 62h28l4 42H8z" fill="#e9c9ae"/><path d="M28 62h12l4 42H30z" fill="#0000001f"/></svg>`;
const plLamps = tag => `<ol class="pll">${MESES.map((m, i) => { const a = plIni(i), b = plFim(i), n = plFeitos(a, b), t = b - a + 1, at = plData(plHoje()).getMonth() === i, dentro = `${plLamp(n / t)}<span>${m[0].toUpperCase()}<i>${m.slice(1, 3)}</i></span>`; return `<li class="${at ? 'hj' : ''}">${tag ? `<button data-a="plmes:${i}" aria-label="${m}: ${n} de ${t} dias concluídos">${dentro}</button>` : dentro}</li>`; }).join('')}</ol>`;
CENA.plano = () => plFundo() + plLamps(false);
CENA.lampadas = () => plFundo() + plLamps(true);

// leitura dentro da própria aba, só com os versículos do dia
async function plTexto(x) {
  const [nome, l, c1, v1, c2, v2] = x, v = textoDe(P.ver), t = await texto(v, l); let o = '';
  for (let c = c1; c <= c2; c++) {
    const vs = t[c - 1] || [], a = c === c1 ? v1 : 1, b = c === c2 && v2 ? v2 : vs.length;
    o += `<h4>${h(porCod[l].n)} ${c}</h4>${vs.slice(a - 1, b).map((s, i) => s ? `<p><sup>${a + i}</sup>${h(s)}</p>` : '').join('')}`;
  }
  return `<div class="plh"><h3>${h(nome)}</h3><button class="lk" data-a="pllefecha">Fechar</button></div><label class="plv">Tradução<select id="pl-ver">${VERSOES.filter(y => !y.fora).map(y => `<option value="${y.id}"${y.id === v ? ' selected' : ''}>${h(y.n)}</option>`).join('')}</select></label><div class="txt" style="--fs:${P.fs}px">${o}</div>`;
}
async function telaPlano() {
  plBonus();
  const d = plDia(), hj = plHoje(), ls = PLANO[d], m = plM(d), ok = m === 7, x = plData(d), sem = x.toLocaleDateString('pt-BR', { weekday: 'long' }), mes = PLN.m ?? x.getMonth(), a = plIni(mes), b = plFim(mes), total = plFeitos(), ab = plAberto(), falta = ab === null ? 0 : hj - plFeitos(0, hj - 1);
  const ler = PLN.ab === null ? '' : await plTexto(ls[PLN.ab]), prox = [0, 1, 2].find(i => i !== PLN.ab && !(m >> i & 1));
  return `<div class="topo"><h1>Plano de leitura</h1><p>A Bíblia inteira em 2027. Hoje é o dia ${hj + 1} de 365.</p></div>
<article class="pld" id="pl-d"><header><div><p>${d === hj && plReal() === hj ? 'Leituras de hoje' : `Dia ${d + 1} de 365`}</p><h2>${sem[0].toUpperCase() + sem.slice(1)}, ${plNome(d)}</h2></div><div class="row"><button class="b s" data-a="plvai:-1" ${d ? '' : 'disabled'}>Dia anterior</button><button class="b s" data-a="plvai:1" ${d < 364 ? '' : 'disabled'}>Próximo dia</button>${d === hj ? '' : '<button class="b s" data-a="plhoje">Ir para hoje</button>'}</div></header>
<ul class="plr">${ls.map((y, i) => { const f = m >> i & 1; return `<li class="${f ? 'ok' : ''}${PLN.ab === i ? ' at' : ''}" style="--c:${CORG[porCod[y[1]].g]}"><div class="lua">${figura(y[1])}</div><div><small>${['Antigo Testamento', 'Novo Testamento', y[1] === 'PSA' ? 'Salmos' : 'Provérbios'][i]}</small><b>${h(y[0]).replace(/ (\d\S*)$/, ' <span class="plnq">$1</span>')}</b><button class="b${f ? ' s' : ' v'}" data-a="plle:${i}">${f ? 'Ler de novo' : 'Ler'}</button></div><button class="plx" data-a="plum:${i}" aria-pressed="${!!f}" aria-label="${f ? 'Desmarcar' : 'Marcar como lida'}: ${h(y[0])}">${plTick}</button></li>`; }).join('')}</ul>
${ler ? `<section class="pltx" id="pl-t">${ler}<div class="row">${m >> PLN.ab & 1 ? '<p class="dvk">✓ Leitura marcada</p>' : `<button class="b v" data-a="plconc">Marcar como lida</button>`}${prox === undefined ? '' : `<button class="b s" data-a="plle:${prox}">Próxima: ${h(ls[prox][0])}</button>`}</div></section>` : ''}
<footer>${ok ? '<p class="dvk">✓ Dia concluído</p>' : `<button class="b s" data-a="pltudo:${d}">Já li tudo, marcar o dia</button>`}<p class="mute">Cada dia concluído vale 10 pontos, e cada capítulo completo vale 5.</p></footer></article>
<div class="plb"><section class="card plm" id="pl-m"><div class="plmt"><button class="b s" data-a="plmes:${mes - 1}" ${mes ? '' : 'disabled'} aria-label="Mês anterior">‹</button><h2>${MESES[mes][0].toUpperCase() + MESES[mes].slice(1)}<small>${plFeitos(a, b)} de ${b - a + 1} dias</small></h2><button class="b s" data-a="plmes:${mes + 1}" ${mes < 11 ? '' : 'disabled'} aria-label="Próximo mês">›</button></div>
<ol>${Array.from({ length: b - a + 1 }, (_, i) => { const k = a + i, q = plM(k), f = q === 7; return `<li class="${f ? 'ok' : ''}${k === hj ? ' hj' : ''}${k === d ? ' at' : ''}"><button class="pln" data-a="pldia:${k}"><i>${String(i + 1).padStart(2, '0')}</i><span>${PLANO[k].map((y, j) => `<span class="${!f && q >> j & 1 ? 'f' : ''}">${h(y[0])}</span>`).join('')}</span></button><button class="plx" data-a="pltudo:${k}" aria-pressed="${f}" aria-label="${f ? 'Desmarcar' : 'Marcar'} ${plNome(k)}">${plTick}</button></li>`; }).join('')}</ol></section>
<div class="pls"><section class="card"><h2>Seu ano</h2><div class="plp" role="img" aria-label="${total} de 365 dias concluídos"><i style="width:${total / 365 * 100}%"></i></div><dl class="acn"><div><dd>${total}</dd><dt>${total === 1 ? 'dia concluído' : 'dias concluídos'}</dt></div><div><dd>${(total / 365 * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%</dd><dt>do plano</dt></div></dl>${falta ? `<p>${falta === 1 ? 'Há 1 dia em aberto' : `Há ${falta} dias em aberto`} antes de hoje.</p><div><button class="b" data-a="pldia:${ab}">Ler ${plNome(ab)}</button></div>` : hj ? '<p>Você está em dia com o plano.</p>' : ''}</section>
<section class="card" id="pl-g">${plGrupo()}</section></div></div>`;
}
// grupo: a marca fica junto da presença, em amens/<id>.ids._pl = "dia|total"
const plDe = s => { const [d, n] = String(s || '').split('|'); return { hj: d === diaK(), n: Math.max(0, Math.min(365, +n || 0)) }; };
function plGrupo() {
  const us = Object.entries({ ...G.amens, [euId()]: { ids: { _pl: plMarca() } } }).map(([u, x]) => [u, plDe(x?.ids?._pl)]).filter(([, x]) => x.n || x.hj).sort((a, b) => b[1].n - a[1].n);
  return `<h2>O plano no grupo</h2>${us.length ? `<ul class="plgr">${us.map(([u, x]) => `<li>${avatarSVG(u === euId() ? eu().av : quem(u).av, false)}<b>${h((u === euId() ? meuNome() || 'Você' : nomeDe(u) || quem(u).nick || 'Alguém').split(' ')[0])}</b><span>${x.n} ${x.n === 1 ? 'dia' : 'dias'}${x.hj ? ', leu hoje ✓' : ''}</span></li>`).join('')}</ul>` : '<p>Ninguém concluiu um dia ainda. Seja a primeira pessoa.</p>'}`;
}
const plMarca = () => `${plReal() === plHoje() && plOk(plHoje()) ? diaK() : ''}|${plFeitos()}`;
async function plAvisa() {
  if (!podeGrupo() || !G.pronto) return; const s = plMarca(); if (G.amens[G.uid]?.ids?._pl === s) return;
  try { await garante('amens', G.uid); } catch { return; }
  const ids = { ...(G.amens[G.uid]?.ids || {}), _pl: s }; G.amens = { ...G.amens, [G.uid]: { ids } }; gravar('amens/' + G.uid, { ids });
}
// marcar: o capítulo conta como lido quando todas as leituras que passam por ele foram marcadas
let plMapa = null;
function plPoe(d, novo) {
  const antes = plM(d); if (antes === novo) return; (P.pl ||= {})[d] = [novo, Date.now()]; let g = 0;
  if (!plMapa) { plMapa = {}; PLANO.forEach((ls, k) => ls.forEach((y, i) => { for (let c = y[2]; c <= y[4]; c++) (plMapa[`${y[1]}.${c}`] ||= []).push([k, i]); })); }
  PLANO[d].forEach((y, i) => { if (!(novo >> i & 1) || antes >> i & 1) return; for (let c = y[2]; c <= y[4]; c++) { const k = `${y[1]}.${c}`; if (!P.lidos[k] && plMapa[k].every(([e, j]) => plM(e) >> j & 1)) { P.lidos[k] = 1; g += 5; } } });
  if (novo === 7 && d <= plReal() && !P.ok['pl:' + d]) { P.ok['pl:' + d] = 1; g += 10; }
  g ? pontuar(g) : salvar(); plAvisa();
  if (novo > antes) avisar(novo === 7 ? `${plNome(d)} concluído${g ? `: +${g} pontos` : ''}.` : `Leitura marcada${g ? `: +${g} pontos` : ''}.`);
}
// dias lidos adiantado recebem os pontos quando o dia chega
function plBonus() { let g = 0; for (let d = 0; d <= Math.min(364, plReal()); d++) if (plOk(d) && !P.ok['pl:' + d]) { P.ok['pl:' + d] = 1; g += 10; } if (g) pontuar(g); }
const plRola = s => $(s)?.scrollIntoView({ block: 'start', behavior: parado() ? 'auto' : 'smooth' });
const plIr = d => { PLN.d = d === plHoje() ? null : Math.max(0, Math.min(364, d)); PLN.m = null; PLN.ab = null; desenhar().then(() => plRola('#pl-d')); };
const PLA = {
  plvai: k => plIr(plDia() + +k), pldia: d => plIr(+d), plhoje: () => plIr(plHoje()),
  plmes: m => { PLN.m = Math.max(0, Math.min(11, +m)); desenhar().then(() => plRola('#pl-m')); },
  plum: i => { const d = plDia(); PLN.d = d === plHoje() ? null : d; plPoe(d, plM(d) ^ 1 << +i); desenhar(); },
  pltudo: d => { plPoe(+d, plOk(+d) ? 0 : 7); desenhar(); },
  plle: i => { PLN.ab = +i; desenhar().then(() => plRola('#pl-t')); },
  pllefecha: () => { PLN.ab = null; desenhar().then(() => plRola('#pl-d')); },
  plconc: () => { const d = plDia(); plPoe(d, plM(d) | 1 << PLN.ab); PLN.ab = null; desenhar().then(() => plRola('#pl-d')); },
};
document.addEventListener('change', e => { if (e.target.id === 'pl-ver') { P.ver = e.target.value; salvar(); desenhar(); } });
// entrada na Home
const plInicio = () => { const d = plHoje(), n = [0, 1, 2].filter(i => plM(d) >> i & 1).length; return `<article class="aba a-plano" style="--f:${COR_ABA.plano[0]};--t:#fff"><a href="#plano"><span>Plano de leitura, ${plNome(d)}</span><b>${PLANO[d].map(y => h(y[0])).join('<br>')}</b><em>${n === 3 ? '✓ Dia concluído' : n ? `${n} de 3 leituras` : 'Ler agora'}</em></a>${cena('plano')}</article>`; };
