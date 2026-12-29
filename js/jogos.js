// Jogos: jornada com níveis, desafio do dia, personagens, versículos, ordem, memória e revisão.
const NIVEIS = ['Éden', 'Arca', 'Egito', 'Sinai', 'Jordão', 'Jerusalém', 'Babilônia', 'Belém', 'Damasco', 'Patmos'];
const TITULOS = [[0, 'Semente'], [1000, 'Broto'], [3000, 'Ramo'], [8000, 'Videira'], [20000, 'Figueira'], [45000, 'Oliveira'], [100000, 'Cedro do Líbano']];
const titulo = xp => TITULOS.filter(t => xp >= t[0]).at(-1);
const sorte = (s = Math.random() * 2 ** 32) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mistura = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const monta = (q, r) => ({ id: q.id, d: q.d, q: q.q, r: q.r, o: mistura([q.r, ...q.e], r), x: q.x, v: q.v });
let Q = null; // partida em andamento, só dados simples

function pergQuem(p, r = Math.random) { return { id: 'p:' + p.n, d: 3, q: 'Quem sou eu?', dicas: p.p, nd: 1, r: p.n, o: mistura([p.n, ...mistura(JOGOS.quem.filter(x => x.n !== p.n), r).slice(0, 3).map(x => x.n)], r), x: `As pistas falam de ${p.n}: ${p.p.join(' ')}`, v: p.v }; }
async function pergLacuna(l, r = Math.random) { const t = await versos(l.v); return { id: 'l:' + l.v, d: 2, q: 'Que palavra completa o versículo?', cit: t.replace(new RegExp(`(?<![\\p{L}])${l.w}(?![\\p{L}])`, 'u'), '______'), r: l.w, o: mistura([l.w, ...l.e], r), x: `A palavra é “${l.w}”.`, v: l.v }; }
async function pergLivro(b) {
  const o = porCod[b], outros = mistura(LIVROS.filter(x => x.c !== b && x.c !== 'PSA' && x.g !== o.g)), t = await versos(o.chave), qs = [];
  qs.push({ id: `g:${b}:chave`, d: 2, q: 'De que livro é este versículo?', cit: t, r: o.n, o: mistura([o.n, ...outros.slice(0, 3).map(x => x.n)]), x: `O versículo está em ${nomeRef(o.chave)}.`, v: o.chave });
  const gs = [...new Set(LIVROS.map(x => x.g))].filter(g => g !== o.g);
  qs.push({ id: `g:${b}:grupo`, d: 1, q: `Em que parte da Bíblia fica ${o.n}?`, r: o.g, o: mistura([o.g, ...mistura(gs).slice(0, 3)]), x: `${o.n} faz parte do grupo “${o.g}”.`, v: o.chave });
  const e = mistura(o.estr)[0].match(/^(.*?\d[\d:–;.\- ]*)\s(.+)$/);
  if (e) qs.push({ id: `g:${b}:estr`, d: 3, q: `Qual destes assuntos aparece em ${o.n}, ${o.cap === 1 ? 'versículos' : /^\d+$/.test(e[1].trim()) ? 'capítulo' : 'capítulos'} ${e[1].trim()}?`, r: e[2], o: mistura([e[2], ...outros.map(x => x.estr.at(-1).replace(/^.*?\d[\d:–;.\- ]*\s/, '')).filter(x => x !== e[2]).slice(0, 3)]), x: `Veja a estrutura do livro na aba Estudar: ${o.estr.join('; ')}.`, v: o.chave });
  const pal = [...new Set(t.match(/\p{L}{6,}/gu) || [])].sort((a, c) => c.length - a.length)[0];
  if (pal) { const dis = mistura(['aliança', 'deserto', 'montanha', 'profeta', 'cidade', 'justiça', 'esperança', 'caminho', 'sabedoria']).filter(x => !t.toLowerCase().includes(x)).slice(0, 3); qs.push({ id: `g:${b}:lac`, d: 2, q: 'Que palavra completa o versículo-chave?', cit: t.replace(pal, '______'), r: pal, o: mistura([pal, ...dis]), x: `A palavra é “${pal}”.`, v: o.chave }); }
  return mistura([...mistura(JOGOS.quiz.filter(q => q.b === b)).slice(0, 6).map(q => monta(q)), ...qs]);
}
const abre = (tipo, nome, ps, extra = {}) => { Q = { tipo, nome, ps, i: 0, certas: 0, pts: 0, seguidas: 0, resp: null, ...extra }; ir('jogar', true); };
const comeca = {
  async nivel(n) { if (n > nvAtual()) return; U.et = 0; if (n > 10) return abre('nivel', `Nível ${n}: ${nomeNv(n)}`, await pergsNivel(n), { n }); const d = Math.ceil(n / 2), r = sorte(), pool = JOGOS.quiz.filter(q => q.d === d); const novas = mistura(pool.filter(q => !P.ok[q.id]), r), ja = mistura(pool.filter(q => P.ok[q.id]), r); abre('nivel', `Nível ${n}: ${NIVEIS[n - 1]}`, mistura([...novas, ...ja].slice(0, 10), r).map(q => monta(q, r)), { n }); },
  dia() { if (P.dia === diaK()) return avisar('Você já fez o desafio de hoje. Amanhã tem outro.'); const r = sorte([...diaK()].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)); abre('dia', 'Desafio de hoje', [1, 2, 3, 4, 5].map(d => monta(mistura(JOGOS.quiz.filter(q => q.d === d), r)[0], r)), { data: diaK() }); },
  quem() { abre('quem', 'Quem sou eu?', mistura(JOGOS.quem).slice(0, 6).map(p => pergQuem(p))); },
  async lacuna() { abre('lacuna', 'Complete o versículo', await Promise.all(mistura(JOGOS.lacunas).slice(0, 8).map(l => pergLacuna(l)))); },
  async livro(b) { abre('livro', `Revisão de ${porCod[b].n}`, await pergLivro(b), { b }); },
  erros() { const ids = mistura(Object.keys(P.err)), qs = ids.map(i => JOGOS.quiz.find(q => q.id === i)).filter(Boolean).slice(0, 10); if (!qs.length) return avisar('Nenhum erro para revisar. Quando errar uma pergunta, ela volta aqui.'); abre('erros', 'Revisar meus erros', qs.map(q => monta(q))); },
  ordem() { const s = mistura(JOGOS.ordem)[0]; let o = mistura(s.e.map((_, i) => i)); if (o.every((x, i) => x === i)) o.reverse(); Q = { tipo: 'ordem', nome: s.t, e: s.e, o, feito: false, tent: 0 }; ir('jogar', true); },
  memoria() { const ps = mistura(JOGOS.quem).slice(0, 6); Q = { tipo: 'memoria', nome: 'Pares da memória', c: mistura(ps.flatMap((p, i) => [{ k: i, t: p.n, v: p.v }, { k: i, t: p.p[2], n: p.n, v: p.v }])), ab: [], ok: [], jog: 0, msg: null }; ir('jogar', true); },
};
function responder(op) {
  const p = Q.ps[Q.i]; if (Q.resp !== null) return; Q.resp = op;
  const certa = op === p.r, banco = p.id[0] === 'q';
  if (certa) {
    Q.certas++; Q.seguidas++;
    let n = Q.tipo === 'dia' ? 20 : p.dicas ? [0, 25, 15, 8][p.nd] : P.ok[p.id] ? 2 : p.d * 10;
    if (p.dicas && P.ok[p.id]) n = 3;
    if (Q.tipo !== 'dia' && !P.ok[p.id]) n += Math.min(10, (Q.seguidas - 1) * 2);
    Q.ganho = n; Q.pts += n; if (p.id[0] !== 'v') P.ok[p.id] = 1; delete P.err[p.id]; pontuar(n);
  } else { Q.seguidas = 0; Q.ganho = 0; if (banco) { P.err[p.id] = 1; } salvar(); }
}
function proxima() {
  Q.i++; Q.resp = null;
  if (Q.i < Q.ps.length) return;
  Q.fim = true;
  if (Q.tipo === 'nivel') { P.niveis[Q.n] = Math.max(P.niveis[Q.n] || 0, Q.certas); P.tent[Q.n] = (P.tent[Q.n] || 0) + 1; if (Q.certas >= 7) P.feito[Q.n] ||= diaK(); }
  if (Q.tipo === 'dia') { P.dia = Q.data; P.diaPts = Q.pts; }
  salvar();
}
function virar(i) {
  if (Q.ab.length === 2 || Q.ab.includes(i) || Q.ok.includes(Q.c[i].k)) return;
  Q.msg = null; Q.ab.push(i);
  if (Q.ab.length < 2) return;
  Q.jog++; const [a, b] = Q.ab.map(x => Q.c[x]);
  if (a.k === b.k) { Q.ok.push(a.k); Q.ab = []; Q.msg = { ok: 1, t: `Par certo: ${a.n || a.t}.`, v: a.v }; if (Q.ok.length === 6) { Q.fim = true; Q.pts = Math.max(20, 90 - Q.jog * 4); pontuar(Q.pts); } }
  else { const f = x => x.n ? `“${x.t}” é uma pista de ${x.n} (${nomeRef(x.v)})` : `${x.t} aparece em ${nomeRef(x.v)}`; Q.msg = { ok: 0, t: `Não combinam. ${f(a)}. ${f(b)}.` }; }
}
