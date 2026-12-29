// Busca inteligente: entende livro, referência, personagem, tema, palavra e frase. Tudo sai do texto da Almeida que está no app.
// Cada tema: nomes que as pessoas usam | palavras que a Almeida usa | passagens que falam do assunto
const TEMAS = [
  ['ansiedade,ansioso,ansiosa,preocupação,preocupado,preocupada,estresse,aflito', 'cuidado,solícito,inquieto', 'PHP 4:6-7;MAT 6:25-27;MAT 6:34;1PE 5:7;PSA 55:22;PSA 94:19'],
  ['medo,pânico,coragem,corajoso,insegurança', 'temer,temor,esforçar,ânimo', 'JOS 1:9;ISA 41:10;PSA 23:4;PSA 27:1;2TI 1:7;PSA 56:3'],
  ['tristeza,triste,depressão,desânimo,choro,chorar', 'chorar,abatido,consolar,lágrimas', 'PSA 34:18;PSA 42:11;MAT 5:4;PSA 30:5;REV 21:4;JHN 16:20'],
  ['luto,morte,perda,falecimento,saudade', 'morte,morrer,dormir', 'JHN 11:25-26;1TH 4:13-14;PSA 116:15;REV 21:4;1CO 15:54-55;PSA 23:4'],
  ['paz,calma,tranquilidade,sossego', 'paz,descansar', 'JHN 14:27;PHP 4:7;ISA 26:3;JHN 16:33;COL 3:15;PSA 4:8'],
  ['cansaço,cansado,cansada,descanso,exausto,sobrecarregado', 'cansado,descansar,repousar,oprimido', 'MAT 11:28-30;ISA 40:29-31;PSA 23:2;PSA 62:1;MRK 6:31'],
  ['amor,amar', 'amar,amor,caridade', '1CO 13:4-7;JHN 3:16;1JN 4:7-8;JHN 13:34-35;ROM 5:8;ROM 8:38-39'],
  ['casamento,casar,marido,esposa,cônjuge,noivado,namoro', 'mulher,marido,desposar,núpcias', 'GEN 2:24;EPH 5:25;EPH 5:33;MRK 10:6-9;HEB 13:4;PRO 18:22'],
  ['família,filhos,pais,mãe,pai,criação', 'filho,casa,honrar', 'EPH 6:1-4;PRO 22:6;PSA 127:3;JOS 24:15;EXO 20:12;DEU 6:6-7'],
  ['amizade,amigo,amiga,amigos', 'amigo,companheiro', 'PRO 17:17;PRO 18:24;JHN 15:13;ECC 4:9-10;PRO 27:17'],
  ['perdão,perdoar,mágoa,ressentimento', 'perdoar,remissão', 'EPH 4:32;COL 3:13;MAT 6:14-15;MAT 18:21-22;1JN 1:9;PSA 103:12'],
  ['pecado,arrependimento,arrepender,culpa,confissão', 'pecado,arrepender,confessar,transgressão', '1JN 1:9;ROM 3:23;ROM 6:23;ACT 3:19;PSA 51:1-4;ISA 1:18'],
  ['salvação,salvo,salvar,vida eterna', 'salvar,salvação,eterna', 'JHN 3:16;EPH 2:8-9;ROM 10:9-10;ACT 4:12;JHN 14:6;ACT 16:31'],
  ['fé,crer,acreditar,confiança,confiar', 'fé,crer,confiar', 'HEB 11:1;HEB 11:6;ROM 10:17;PRO 3:5-6;PSA 37:5;MRK 9:23'],
  ['dúvida,duvidar,incredulidade', 'duvidar,incredulidade', 'JAS 1:5-6;MRK 9:24;MAT 14:31;JHN 20:27-29'],
  ['esperança,futuro,planos', 'esperança,esperar', 'JER 29:11;ROM 15:13;ROM 8:28;LAM 3:21-24;PSA 42:11;HEB 10:23'],
  ['gratidão,agradecer,agradecimento,obrigado', 'graças,ação de graças,louvar', '1TH 5:18;PSA 107:1;COL 3:17;PSA 103:1-2;PSA 100:4;LUK 17:15-18'],
  ['alegria,feliz,felicidade,alegre', 'alegria,gozo,regozijar,alegrar', 'PHP 4:4;NEH 8:10;PSA 16:11;PSA 118:24;JHN 15:11;1TH 5:16'],
  ['oração,orar,rezar,pedir,clamar', 'orar,oração,clamar,rogar', 'MAT 6:6-13;1TH 5:17;JER 33:3;MAT 7:7-8;JAS 5:16;PHP 4:6'],
  ['jejum,jejuar', 'jejum,jejuar', 'MAT 6:16-18;ISA 58:6;JOL 2:12;ACT 13:2-3;EST 4:16'],
  ['louvor,adoração,adorar,cantar,música', 'louvar,cantar,adorar,salmodiar', 'PSA 150:6;PSA 95:1-6;JHN 4:23-24;COL 3:16;PSA 100:1-2;ACT 16:25'],
  ['cura,doença,doente,enfermo,enfermidade,saúde', 'sarar,enfermo,curar,enfermidade', 'JAS 5:14-15;ISA 53:4-5;PSA 103:3;JER 17:14;MAT 8:16-17;EXO 15:26'],
  ['força,fraqueza,fraco,fortalecer', 'força,fortalecer,fraqueza', 'PHP 4:13;2CO 12:9;ISA 40:31;PSA 46:1;NEH 8:10;EPH 6:10'],
  ['proteção,proteger,livramento,segurança,guardar', 'guardar,refúgio,livrar,escudo', 'PSA 91:1-4;PSA 121:1-8;PSA 46:1;2TH 3:3;PSA 34:7;PRO 18:10'],
  ['provação,sofrimento,dificuldade,tribulação,luta,problemas', 'tribulação,tentação,aflição,padecer', 'JAS 1:2-4;ROM 5:3-5;ROM 8:18;2CO 4:17;JHN 16:33;1PE 5:10'],
  ['tentação,tentado', 'tentação,tentar', '1CO 10:13;JAS 1:12-14;MAT 26:41;HEB 4:15;MAT 4:1-4'],
  ['sabedoria,sábio,decisão,direção,conselho', 'sabedoria,entendimento,conselho', 'JAS 1:5;PRO 3:5-6;PRO 9:10;PRO 2:6;PSA 32:8;PSA 119:105'],
  ['trabalho,trabalhar,emprego,preguiça', 'trabalhar,obra,preguiçoso', 'COL 3:23;2TH 3:10;PRO 6:6-8;PSA 128:2;ECC 9:10;GEN 2:15'],
  ['dinheiro,riqueza,finanças,dívida,ganância,prosperidade', 'riqueza,dinheiro,prata,avareza,tesouro', '1TI 6:10;MAT 6:19-21;MAT 6:24;HEB 13:5;PRO 22:7;PHP 4:19'],
  ['dízimo,oferta,generosidade,doar,dar', 'dízimo,oferta,dar', 'MAL 3:10;2CO 9:6-7;ACT 20:35;LUK 21:1-4;PRO 3:9;LUK 6:38'],
  ['humildade,humilde,orgulho,soberba', 'humilde,humilhar,soberba', 'PHP 2:3-8;JAS 4:6;1PE 5:5-6;PRO 16:18;MIC 6:8;LUK 14:11'],
  ['raiva,ira,ódio,briga', 'ira,irar,furor,contenda', 'EPH 4:26;JAS 1:19-20;PRO 15:1;PSA 37:8;PRO 14:29;ROM 12:19-21'],
  ['paciência,esperar,espera', 'paciência,esperar,longanimidade', 'ROM 12:12;PSA 40:1;JAS 5:7-8;GAL 6:9;ISA 40:31;LAM 3:25-26'],
  ['mulher,mulheres,virtuosa,feminino', 'mulher,virtuosa', 'PRO 31:10;PRO 31:25-30;LUK 1:45;EST 4:14;JDG 4:4;GAL 3:28'],
  ['espírito santo,consolador,dons', 'consolador,espírito', 'JHN 14:26;ACT 1:8;ACT 2:4;GAL 5:22-23;1CO 12:4-7;ROM 8:26'],
  ['fruto do espírito,mansidão,temperança,domínio próprio', 'temperança,mansidão,benignidade', 'GAL 5:22-23;2PE 1:5-7;PRO 25:28;1CO 9:25'],
  ['criação do mundo,criação,natureza', 'criar,criou', 'GEN 1:1-3;GEN 1:27;PSA 19:1;COL 1:16;HEB 11:3;PSA 104:24'],
  ['ressurreição,páscoa,ressuscitou', 'ressurreição,ressuscitar', 'MAT 28:5-6;LUK 24:6-7;1CO 15:3-4;1CO 15:20;JHN 11:25;ROM 6:9'],
  ['natal,nascimento de jesus', 'manjedoura,belém', 'LUK 2:7-11;MAT 1:21-23;ISA 9:6;MIC 5:2;MAT 2:1-2;JHN 1:14'],
  ['cruz,crucificação,crucificado', 'cruz,crucificar', 'LUK 23:33-34;JHN 19:17-18;JHN 19:30;1PE 2:24;GAL 2:20;1CO 1:18'],
  ['volta de jesus,arrebatamento,fim dos tempos,segunda vinda', 'vinda,nuvens', '1TH 4:16-17;ACT 1:11;MAT 24:30;MAT 24:36;REV 22:12;JHN 14:2-3'],
  ['céu,eternidade,paraíso', 'céus,eterna,paraíso', 'REV 21:1-4;JHN 14:2-3;LUK 23:43;PHP 3:20;1CO 2:9'],
  ['batismo,batizar,batizado', 'batismo,batizar', 'MAT 28:19;ACT 2:38;ROM 6:4;MAT 3:16-17;ACT 8:36-38'],
  ['santa ceia,ceia', 'ceia,pão,cálice', '1CO 11:23-26;LUK 22:19-20;MAT 26:26-28'],
  ['mandamentos,dez mandamentos', 'mandamento', 'EXO 20:3-17;MAT 22:37-40;JHN 14:15;DEU 6:5'],
  ['pão nosso,pai nosso', 'santificado', 'MAT 6:9-13;LUK 11:2-4'],
  ['armadura de deus,armadura,batalha espiritual', 'armadura', 'EPH 6:10-17;2CO 10:4;JAS 4:7'],
  ['propósito,chamado,vocação,missão', 'propósito,vocação,enviar', 'JER 1:5;EPH 2:10;ROM 8:28;MAT 28:19-20;ISA 6:8;1PE 2:9'],
  ['solidão,sozinho,sozinha,abandono,abandonado', 'desamparar,só', 'DEU 31:6;PSA 27:10;HEB 13:5;MAT 28:20;ISA 49:15'],
  ['palavra de deus,bíblia,escritura', 'escritura,palavra', '2TI 3:16-17;HEB 4:12;PSA 119:105;JOS 1:8;MAT 4:4;ISA 40:8'],
  ['língua,fofoca,palavras,falar mal,mentira,mentir', 'língua,mentira,maldizente,lábios', 'JAS 3:5-10;EPH 4:29;PRO 18:21;PRO 15:1;COL 3:9;PRO 12:22'],
  ['crianças,criança,infância', 'menino,criança', 'MRK 10:13-16;MAT 18:3-5;PRO 22:6;PSA 127:3;PSA 8:2'],
  ['gravidez,grávida,maternidade,bebê,gestação', 'ventre,concebeu', 'PSA 139:13-16;JER 1:5;LUK 1:41-42;1SA 1:20;PSA 127:3;GEN 25:21'],
  ['amor ao próximo,próximo,compaixão,caridade,solidariedade', 'próximo,misericórdia', 'MAT 22:39;LUK 10:33-37;ROM 13:10;MAT 25:35-40;1JN 3:17-18;GAL 6:2'],
  ['arca de noé,dilúvio,arco íris', 'arca,dilúvio', 'GEN 6:14;GEN 7:17-18;GEN 8:4;GEN 9:12-15;HEB 11:7'],
  ['davi e golias,golias', 'golias,funda', '1SA 17:4;1SA 17:45-47;1SA 17:49-50'],
  ['jonas e a baleia,jonas e o peixe', 'jonas,baleia', 'JON 1:17;JON 2:1-2;JON 2:10;MAT 12:40'],
  ['mar vermelho,travessia do mar', 'mar,águas', 'EXO 14:13-14;EXO 14:21-22;PSA 106:9;HEB 11:29'],
  ['inveja,ciúme,comparação', 'inveja,invejar,cobiçar', 'PRO 14:30;JAS 3:16;GAL 5:26;1CO 13:4;EXO 20:17'],
];
const BZ = { t: 0, vez: 0, q: '', r: null, i: null, mais: 0 };
const VAZIAS = new Set('a o e as os um uma uns umas de da do das dos em na no nas nos para pra por pelo pela com sem que se ao aos ou mas como sobre fala falam falar versiculo versiculos passagem texto onde quando quem qual quais foi era sao esta estou eu me meu minha meus minhas seu sua tu te ti ele ela isso isto este esta esse essa muito mais quero algo biblia sou ser ter tem tenho lhe lo la nao'.split(' '));
const limpaB = s => semAcento(s).replace(/[^a-z0-9]+/g, ' ').trim();
// radical simples do português, só para juntar "perdoar", "perdoou" e "perdoai"
function radical(w) {
  if (w.length < 5) return w.length > 3 ? w.replace(/s$/, '') : w;
  const r = w.replace(/(?:amentos?|imentos?|acoes|acao|icoes|icao|aveis|avel|iveis|ivel|idades?|mente|ariam|eriam|iriam|aremos|eremos|iremos|assem|essem|issem|astes|estes|istes|arao|erao|irao|aram|eram|iram|avam|ando|endo|indo|adas?|ados?|idas?|idos?|aste|este|iste|arei|erei|irei|asse|esse|isse|ava|ara|era|ira|ais|eis|ndo|amos|emos|imos|ou|eu|iu|ar|er|ir|ai|ei|am|em|es|as|os|is|a|e|o|s)$/, '');
  return r.length >= 4 ? r : w.replace(/s$/, '').slice(0, Math.max(4, w.length - 1));
}
// índice de palavras da Almeida, feito uma vez, na primeira busca
let indiceB = null;
const montaIndice = () => indiceB ||= (async () => {
  const vs = [], pal = new Map();
  for (let i = 0; i < 66; i += 11) {
    const ls = LIVROS.slice(i, i + 11), ts = await Promise.all(ls.map(l => texto(PADRAO, l.c)));
    ts.forEach((t, k) => t.forEach((c, ci) => c.forEach((x, vi) => {
      const y = limpaB(x), n = vs.length; vs.push([ls[k].c, ci + 1, vi + 1, x, y]);
      for (const w of new Set(y.split(' '))) { const e = pal.get(w); e ? e.push(n) : pal.set(w, [n]); }
    })));
    await new Promise(r => setTimeout(r));
  }
  const rad = new Map(); for (const w of pal.keys()) { const r = radical(w), e = rad.get(r); e ? e.push(w) : rad.set(r, [w]); }
  return { vs, pal, rad };
})().catch(e => { indiceB = null; throw e; });
const umErro = (a, b) => { // no máximo uma letra trocada, a mais, a menos ou invertida
  if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (a[i] === b[i] && i < a.length) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
};
const formas = (x, w) => w.length < 4 ? (x.pal.has(w) ? [w] : []) : [...new Set([...(x.pal.has(w) ? [w] : []), ...(x.rad.get(radical(w)) || [])])];
const temaDe = n => { let m = null; for (const [nomes, pals, refs] of TEMAS) for (const nome of nomes.split(',')) { const k = limpaB(nome); if (` ${n} `.includes(` ${k} `) && (!m || k.length > m.k.length)) m = { k, nome, pals: pals.split(','), refs: refs.split(';') }; } return m; };
function pessoaDe(n) {
  const k = ` ${n} `, ap = PESSOAS.apostolos.map((a, i) => ({ n: a.n, t: a.q, v: a.v, apo: i })), ps = PESSOAS.eras.flatMap(e => e.p.map(p => ({ n: p.n, t: p.t, v: p.v })));
  const vistos = new Set(); return [...ap, ...ps].filter(p => { const m = limpaB(p.n.split(',')[0]); if (m.length < 2 || !k.includes(` ${m} `) || vistos.has(p.t)) return false; vistos.add(p.t); return true; }).slice(0, 3);
}
async function buscaTudo(q) {
  const n = limpaB(q), out = { livros: achaLivro(q).slice(0, 4), pessoas: [], tema: null, vs: [], total: 0, marca: [], corr: '' };
  const r = /\d\s*[:.,]\s*\d/.test(q) && acharRef(q);
  if (r) { const t = await versos(r); if (t) { out.livros = []; out.vs = [[r, t]]; out.total = 1; out.ref = true; } return out; }
  const c = q.match(/^(.*[^\d\s].*?)\s*(\d+)\s*[:.,]?$/), rc = c && acharRef(`${c[1]} ${c[2]}:1`); if (rc) { out.livros = []; out.cap = lerRef(rc); return out; }
  if (n.length < 3) return out;
  const x = await montaIndice(); let ps = n.split(' ').filter(w => !VAZIAS.has(w)); if (!ps.length) ps = n.split(' ').filter(w => w.length > 1);
  out.pessoas = pessoaDe(n); let tema = temaDe(n);
  // palavra que não existe na Almeida nem nos temas: tenta corrigir uma letra
  if (!tema) ps = ps.map(w => {
    if (w.length < 5 || formas(x, w).length || out.pessoas.length) return w;
    const dic = TEMAS.flatMap(t => t[0].split(',')).map(limpaB).find(k => umErro(w, k)), viz = dic || [...x.pal.entries()].filter(e => e[0].length > 3 && umErro(w, e[0])).sort((a, b) => b[1].length - a[1].length)[0]?.[0];
    if (viz) { out.corr = viz; return viz; } return w;
  });
  if (out.corr) { tema = temaDe(ps.join(' ')); }
  out.tema = tema;
  const pts = new Map(), quais = new Map(), marca = new Set(), N = x.vs.length;
  const conta = (ws, peso, id) => { const f = new Set(ws.flatMap(w => x.pal.get(w) || [])); const idf = Math.log(N / (1 + f.size)); for (const i of f) { pts.set(i, (pts.get(i) || 0) + peso * idf); if (id !== null) (quais.get(i) || quais.set(i, new Set()).get(i)).add(id); } ws.forEach(w => marca.add(w)); };
  ps.forEach((w, k) => { const f = formas(x, w); if (!f.length) return; conta(f, 1, k); if (x.pal.has(w)) conta([w], .5, null); });
  const soTema = tema && !quais.size; if (soTema) tema.pals.forEach(p => { const f = limpaB(p).split(' ').flatMap(w => formas(x, w)); if (f.length) conta(f, .5, 0); });
  const frase = ps.length > 1 || n.includes(' ') ? n : '';
  let ls = [...pts].map(([i, p]) => { const v = x.vs[i], t = quais.get(i)?.size || 0; return [i, p * (soTema ? 1 : (t / ps.length) ** 1.5) + (frase && ` ${v[4]} `.includes(` ${frase} `) ? 60 : frase && v[4].includes(frase) ? 40 : 0) - v[4].length / 200, t]; });
  // frase com várias palavras: fica só o que tem pelo menos a maior parte delas
  if (!soTema && ps.length > 1) { const m = Math.max(...ls.map(l => l[2]), 0), min = Math.max(Math.min(m, Math.ceil(ps.length * .6)), 1); ls = ls.filter(l => l[2] >= min); }
  ls.sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  const ids = new Set(); if (tema) { tema.vs = []; for (const rr of tema.refs) { const tt = await versos(rr); if (tt) { tema.vs.push([rr, tt]); const z = lerRef(rr); for (let k = z.a; k <= z.b; k++) ids.add(`${z.l} ${z.c}:${k}`); } } }
  const todos = ls.map(l => x.vs[l[0]]).map(v => [`${v[0]} ${v[1]}:${v[2]}`, v[3]]);
  out.noLivro = new Set(todos.map(v => v[0].split(' ')[0])); if (tema) tema.vs.forEach(v => out.noLivro.add(v[0].split(' ')[0]));
  out.vs = todos.filter(v => !ids.has(v[0])); out.total = todos.length; out.marca = [...marca, ...(tema?.pals || []).flatMap(p => limpaB(p).split(' ')).filter(w => !VAZIAS.has(w)).flatMap(w => formas(x, w))]; out.soTema = soTema; return out;
}
// realça as palavras achadas, sem mexer no texto
const realca = (t, m) => { const s = new Set(m); return s.size ? t.split(/([\p{L}\p{N}]+)/u).map(p => s.has(semAcento(p)) ? `<mark>${h(p)}</mark>` : h(p)).join('') : h(t); };
const itemB = (v, m) => `<button type="button" class="bv" data-a="contexto:${v[0]}"><b>${h(nomeRef(v[0]))}</b><span>${realca(v[1], m)}</span></button>`;
function painelBusca() {
  const r = BZ.r, m = r.marca, s = [];
  if (r.corr) s.push(`<p class="bi">Mostrando resultados para <b>${h(r.corr)}</b></p>`);
  if (r.cap) s.push(`<section><button type="button" class="bv" data-a="contexto:${r.cap.l} ${r.cap.c}:1"><b>${h(porCod[r.cap.l].n)} ${r.cap.c}</b><span>Abrir o capítulo</span></button></section>`);
  if (r.livros.length) s.push(`<section><h3>Livros</h3><div class="row">${r.livros.map(l => `<button type="button" class="bl" data-a="lerl:${l.c}">${h(l.n)}</button>`).join('')}</div></section>`);
  if (r.pessoas.length) s.push(`<section><h3>Personagens</h3>${r.pessoas.map(p => `<button type="button" class="bv" data-a="${p.apo !== undefined ? 'apo:' + p.apo : 'contexto:' + p.v[0]}"><b>${h(p.n)}</b><span>${h(p.t)}</span></button>`).join('')}</section>`);
  if (r.tema) s.push(`<section><h3>Passagens sobre ${h(r.tema.nome)}</h3>${r.tema.vs.map(v => itemB(v, m)).join('')}</section>`);
  if (r.vs.length) s.push(`<section><h3>${r.ref ? 'Passagem' : r.soTema ? 'Versículos com palavras desse tema' : `${r.total.toLocaleString('pt-BR')} ${r.total === 1 ? 'versículo encontrado' : 'versículos encontrados'}`}</h3>${r.vs.slice(0, 10 + BZ.mais).map(v => itemB(v, m)).join('')}${r.vs.length > 10 + BZ.mais ? '<button type="button" class="b s" data-a="maisb">Mostrar mais</button>' : ''}</section>`);
  return s.join('') || '<p class="bi">Não encontrei nada com essas palavras na Almeida. Tente outra palavra, uma frase mais curta ou o nome de um livro.</p>';
}
function abreBusca(html) { const e = $('#b-res'); if (!e) return; e.hidden = !html; if (html) e.innerHTML = html; }
function luzBusca() {
  const ids = BZ.r?.noLivro?.size ? BZ.r.noLivro : new Set((BZ.r?.livros || []).map(l => l.c)), ros = $('.ros'); if (!ros) return;
  ros.classList.toggle('busca', !!ids.size); $$('[data-vid]', ros).forEach(p => p.classList.toggle('acha', ids.has(p.dataset.vid)));
}
async function buscar(q) {
  clearTimeout(BZ.t); BZ.t = 0; q = q.trim(); const vez = ++BZ.vez; BZ.q = q; BZ.mais = 0;
  if (!q) { BZ.r = null; abreBusca(''); return luzBusca(); }
  const esp = setTimeout(() => vez === BZ.vez && abreBusca('<p class="bi">Procurando na Bíblia…</p>'), 150);
  try { const r = await buscaTudo(q); if (vez !== BZ.vez) return; BZ.r = r; abreBusca(painelBusca()); $('#b-res')?.scrollTo(0, 0); luzBusca(); }
  catch (e) { console.error(e); if (vez === BZ.vez) abreBusca('<p class="bi">Não consegui carregar o texto agora. Verifique a internet e tente de novo.</p>'); } finally { clearTimeout(esp); }
}
const campoBusca = () => `<form class="bz" data-f="bz" role="search"><div class="bc">${ic('estudar')}<input id="i-bz" type="search" autocomplete="off" aria-label="Buscar na Bíblia" aria-controls="b-res" placeholder="Palavra, frase, tema ou livro"><button type="button" class="b s" data-a="livros">Ver livros</button></div><div id="b-res" aria-live="polite" hidden></div></form>`;
document.addEventListener('input', e => { if (e.target.id !== 'i-bz') return; clearTimeout(BZ.t); BZ.vez++; const q = e.target.value; BZ.t = setTimeout(() => buscar(q), q.trim() ? 280 : 0); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#b-res') && !$('#b-res').hidden) { abreBusca(''); $('#i-bz').focus(); } });
document.addEventListener('focusin', e => { if (e.target.id === 'i-bz' && BZ.r && BZ.q === e.target.value.trim()) abreBusca(painelBusca()); });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.bz')) abreBusca(''); });
