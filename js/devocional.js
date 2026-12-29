// Devocional diário: um livro da Bíblia por dia, o mesmo para todo o grupo. Cena: o maná de cada manhã (Êxodo 16:21).
COR_ABA.devocional = ['#ffd7a0', '#4a1638'];
const DV0 = new Date(2026, 11, 29, 12).getTime();
const dvHoje = () => Math.max(0, Math.round((new Date().setHours(12, 0, 0, 0) - DV0) / 864e5));
const dvData = n => new Date(DV0 + n * 864e5 + 3e6), dvDe = n => DEVOCIONAIS[n % 66], dvLivro = n => porCod[dvDe(n).r.slice(0, 3)];
const DV = { n: null };
const dvAt = () => Math.min(DV.n ?? dvHoje(), dvHoje()), dvFeito = n => !!P.dev[n], dvNota = n => 'dev-' + n;
const dvSeq = () => { let n = dvHoje(), s = 0; if (!dvFeito(n)) n--; while (n >= 0 && dvFeito(n)) { s++; n--; } return s; };

const DIAS7 = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
function dvVasos() {
  const h0 = dvHoje(), seg = h0 - (dvData(h0).getDay() + 6) % 7;
  return `<ol class="dvs" aria-label="Sua semana">${DIAS7.map((d, i) => { const n = seg + i, ok = n >= 0 && dvFeito(n), hj = n === h0; return `<li class="${ok ? 'ok' : ''}${hj ? ' hj' : ''}" aria-label="${d}: ${ok ? 'feito' : hj ? 'hoje' : n > h0 ? 'ainda não chegou' : 'não feito'}"><svg viewBox="0 0 60 70" aria-hidden="true"><path d="M18 8h24v7q0 4 6 10 8 9 8 20 0 20-26 20T4 45q0-11 8-20 6-6 6-10z" fill="${ok ? '#d9784a' : '#f3c79b'}"/><path d="M42 15q0 4 6 10 8 9 8 20 0 18-20 20 12-8 12-24 0-14-8-26z" fill="#0000001c"/><path d="M14 5h32v6H14z" fill="${ok ? '#b85c36' : '#dba476'}"/><path d="M8 38h44" stroke="${ok ? '#ffe08f' : '#fff3dc'}" stroke-width="4"/>${ok ? '<g fill="#fffaf0"><circle cx="22" cy="5" r="5"/><circle cx="31" cy="2" r="6"/><circle cx="39" cy="5" r="5"/></g>' : ''}</svg><span>${d}</span></li>`; }).join('')}</ol>`;
}
CENA.devocional = () => {
  const tenda = (x, y, s, c, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-90 0L-14-96h28L90 0z" fill="${c}"/><path d="M14-96L90 0H30z" fill="${d}"/><path d="M0-78L-26 0h52z" fill="#5a2030"/><path d="M0-78L-26 0h16z" fill="#8a3f45"/><path d="M0-96v-16" stroke="#7a3a2c" stroke-width="5"/><path d="M-90 0l-22 10M90 0l22 10" stroke="#7a3a2c" stroke-width="3"/></g>`;
  const mana = Array.from({ length: 64 }, (_, i) => { const s = k => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }, x = s(1) * 1200, y = 372 + s(2) * 100; return `<ellipse class="${i % 5 ? '' : 'pisca'}" style="--d:${i * 90}ms" cx="${x}" cy="${y}" rx="${4 + i % 3}" ry="${3 + i % 2}" fill="#fffaf0"/>`; }).join('');
  return `<svg class="dvc" viewBox="0 0 1200 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="dsol"><circle class="clarao" cx="760" cy="290" r="210" fill="#fff0b8" opacity=".55"/><circle cx="760" cy="290" r="120" fill="#fff6d6"/></g><g fill="#fff" opacity=".5"><path class="nd" transform="translate(330 -14)" d="M120 110q24-34 60-16 30-24 58 6 34 0 34 20H110q-8-6 10-10z"/><path class="nd" style="--d:2s" d="M900 80q20-28 50-14 26-20 48 6 28 0 28 16H892q-6-4 8-8z"/></g>
<path d="M0 330q90-150 210-60 70-110 180-10 80-60 170 30 120-80 240 0 90-110 210-10 90-50 190 30v170H0z" fill="#e58a8f"/><path d="M0 350q200-60 420-20t420-14 360 16v148H0z" fill="#f0a884"/><path d="M0 366q300-34 640-10t560-10v134H0z" fill="#f9cf9c"/>
${tenda(120, 388, 1.05, '#fff0dc', '#ecd0b2')}${tenda(330, 366, .62, '#e2788e', '#c25674')}${tenda(545, 376, .66, '#fff0dc', '#ecd0b2')}${tenda(1090, 384, .95, '#8a6cc4', '#6a4ba6')}${tenda(930, 364, .55, '#fff0dc', '#ecd0b2')}${mana}</svg>`;
};
const CENA_DV = CENA.devocional; CENA.devocional = () => CENA_DV() + dvVasos();

async function telaDevocional() {
  const n = dvAt(), d = dvDe(n), l = dvLivro(n), hj = n === dvHoje(), ok = dvFeito(n), nota = G.minhas[dvNota(n)], [t, o] = await Promise.all([versos(d.r), versos(d.o)]), seq = dvSeq();
  const fez = Object.entries({ ...G.pontos, [euId()]: meusPontos() }).filter(([, p]) => p && p.dev === dvHoje()), total = Object.keys(P.dev).length;
  const data = dvData(n).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  return `<div class="topo"><h1>Devocional</h1><p>${data[0].toUpperCase() + data.slice(1)}. Dia ${n % 66 + 1} de 66.</p></div>
<article class="dv" style="--c:${CORG[l.g]}"><header><div class="dvf"><div class="lua">${figura(l.c)}</div></div><div><p>${h(l.n)}</p><h2>${h(d.t)}</h2></div></header>
<div class="dvt"><section class="dvp"><blockquote>${h(t)}</blockquote><p><b>${h(nomeRef(d.r))}</b> Almeida</p><div class="row"><button class="b s" data-a="contexto:${d.r}">Ler no capítulo</button><button class="b s" data-a="promural:${d.r}">Compartilhar</button></div></section>
<div class="dvl"><section><h3>O que o texto mostra</h3><p>${dvLiga(d.x)}</p></section>
<section><h3>Para praticar hoje</h3><p>${h(d.p)}</p></section>
<section class="dvo"><h3>Oração com a Palavra</h3><blockquote>${h(o)}</blockquote>${botRef(d.o)}</section></div>
<section class="dvq"><h3>Para pensar</h3><p>${h(d.q)}</p><form data-f="devocional"><label>Sua resposta<textarea id="i-dev${n}" rows="4" maxlength="2000" placeholder="Só você vê, a menos que escolha compartilhar">${h(nota ? dvTexto(nota) : '')}</textarea></label><label class="sw"><input type="checkbox" id="dv-comp" ${nota?.comp ? 'checked' : ''}>Compartilhar com o grupo</label><button class="b o">Salvar resposta</button></form></section></div>
<footer>${ok ? `<p class="dvk">✓ Concluído${/\//.test(diaBR(P.dev[n])) ? ' em ' : ' '}${diaBR(P.dev[n])}</p>` : `<button class="b v" data-a="dvfim">Concluir devocional (+10 pontos)</button>`}<div class="row">${n > 0 ? '<button class="b s" data-a="dvvai:-1">Dia anterior</button>' : ''}${hj ? '' : '<button class="b s" data-a="dvvai:1">Próximo dia</button><button class="b s" data-a="dvhoje">Ir para hoje</button>'}</div></footer></article>
<div class="acc" style="margin-top:22px"><section class="card"><h2>Seu caminho pelos 66 livros</h2><ol class="dv66">${DEVOCIONAIS.map((x, i) => { const k = n - n % 66 + i, ab = k <= dvHoje(), c = porCod[x.r.slice(0, 3)]; return `<li><button data-a="dvdia:${k}" ${ab ? '' : 'disabled'} class="${dvFeito(k) ? 'ok' : ''}${k === n ? ' at' : ''}" aria-label="Dia ${i + 1}, ${h(c.n)}${dvFeito(k) ? ', feito' : ''}" title="${h(c.n)}">${h(c.a)}</button></li>`; }).join('')}</ol></section>
<section class="card"><h2>Hoje no grupo</h2>${fez.length ? `<ul class="dvg">${fez.map(([u, p]) => `<li>${avatarSVG(p.av || 'noe', false)}<span>${h((nomeDe(u) || (u === euId() ? 'Você' : 'Alguém')).split(' ')[0])}</span></li>`).join('')}</ul>` : '<p>Ninguém concluiu ainda. Seja a primeira pessoa.</p>'}<dl class="acn" style="margin-top:18px"><div><dd>${seq}</dd><dt>${seq === 1 ? 'dia seguido' : 'dias seguidos'}</dt></div><div><dd>${total}</dd><dt>${total === 1 ? 'dia feito' : 'dias feitos'}</dt></div></dl></section></div>`;
}
const dvLiga = s => h(s).replace(/\(([^()]*?\d+:[\d-]+)\)/g, (m, r) => { const x = acharRef(r); return x ? botRef(x) : m; });
const dvTexto = x => x.txt.replace(/^Devocional, [^\n]*\n/, '');
async function dvSalva() {
  const n = dvAt(), d = dvDe(n), e = $('#i-dev' + n), txt = e?.value.trim() || '', comp = !!$('#dv-comp')?.checked; if (!txt) return false;
  const v = G.minhas[dvNota(n)]; if (v && dvTexto(v) === txt && !!v.comp === comp) return true;
  await salvarNota({ id: dvNota(n), ref: d.r, txt: `Devocional, ${d.t}\n${txt}`, comp, ts: Date.now() });
  if (P.ok['dv:' + n]) return true; P.ok['dv:' + n] = 1; pontuar(10); return 10;
}
const dvIr = n => { DV.n = n >= dvHoje() ? null : Math.max(0, n); U.topo = 0; desenhar().then(() => $('.dv')?.scrollIntoView({ block: 'start', behavior: parado() ? 'auto' : 'smooth' })); };
const DVA = {
  dvfim: async () => { const n = dvAt(); if (dvFeito(n)) return; P.dev[n] = diaK(); pontuar(10); const x = await dvSalva(); avisar(`Devocional concluído: +${x === 10 ? 20 : 10} pontos.`); desenhar(); },
  dvvai: d => dvIr(dvAt() + +d), dvdia: n => dvIr(+n), dvhoje: () => dvIr(dvHoje()),
};
// entrada larga no início, com a mesma cena
const dvInicio = () => { const n = dvHoje(), d = dvDe(n), ok = dvFeito(n); return `<article class="aba a-devocional" style="--f:${COR_ABA.devocional[0]};--t:${COR_ABA.devocional[1]}"><a href="#devocional"><span>Devocional de hoje, ${h(dvLivro(n).n)}</span><b>${h(d.t)}</b><em>${ok ? '✓ Concluído' : 'Fazer agora'}</em></a>${cena('devocional')}</article>`; };
