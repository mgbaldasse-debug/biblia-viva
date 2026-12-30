// Etapas da jornada: 10 níveis cada, sem fim. Ao concluir uma, abre a próxima.
// Da segunda em diante, parte das perguntas sai do próprio texto da Nova Bíblia Viva, então sempre há perguntas novas.
const LUGARES = {
  2: [['Ur', 'GEN 11:31'], ['Harã', 'GEN 12:4'], ['Siquém', 'GEN 12:6'], ['Betel', 'GEN 28:19'], ['Hebrom', 'GEN 13:18'], ['Sodoma', 'GEN 13:12'], ['Moriá', 'GEN 22:2'], ['Berseba', 'GEN 26:33'], ['Peniel', 'GEN 32:30'], ['Gósen', 'GEN 47:27']],
  3: [['Mar Vermelho', 'EXO 15:22'], ['Mara', 'EXO 15:23'], ['Elim', 'EXO 15:27'], ['Refidim', 'EXO 17:1'], ['Cades', 'NUM 20:1'], ['Nebo', 'DEU 34:1'], ['Jericó', 'JOS 6:2'], ['Ai', 'JOS 8:1'], ['Gibeon', 'JOS 10:12'], ['Silo', 'JOS 18:1']],
  4: [['Rama', '1SA 7:17'], ['Gat', '1SA 17:4'], ['Adulam', '1SA 22:1'], ['Engedi', '1SA 24:1'], ['Sião', '2SA 5:7'], ['Carite', '1KI 17:3'], ['Sarepta', '1KI 17:9'], ['Carmelo', '1KI 18:19'], ['Nínive', 'JON 3:3'], ['Susan', 'EST 1:2']],
  5: [['Nazaré', 'LUK 1:26'], ['Caná', 'JHN 2:1'], ['Cafarnaum', 'MAT 4:13'], ['Sicar', 'JHN 4:5'], ['Naim', 'LUK 7:11'], ['Betesda', 'JHN 5:2'], ['Betânia', 'JHN 11:1'], ['Getsêmani', 'MAT 26:36'], ['Gólgota', 'JHN 19:17'], ['Emaús', 'LUK 24:13']],
  6: [['Jope', 'ACT 9:36'], ['Antioquia', 'ACT 11:26'], ['Listra', 'ACT 14:8'], ['Troas', 'ACT 16:8'], ['Filipos', 'ACT 16:12'], ['Tessalônica', 'ACT 17:1'], ['Atenas', 'ACT 17:16'], ['Corinto', 'ACT 18:1'], ['Éfeso', 'ACT 19:1'], ['Roma', 'ACT 28:16']],
};
const ETAPAS = [['A Bíblia inteira', ''], ['Patriarcas', 'GEN'], ['Do Egito à terra', 'EXO NUM DEU JOS JDG RUT'], ['Reis e profetas', '1SA 2SA 1KI 2KI EZR NEH EST JOB PSA PRO ISA JER DAN JON'], ['Os evangelhos', 'MAT MRK LUK JHN'], ['Atos e cartas', 'ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI HEB JAS 1PE 1JN']];
const etapaDe = n => Math.ceil(n / 10), temaEt = e => (e - 1) % 6;
const nomeNv = n => { const t = temaEt(etapaDe(n)), k = (n - 1) % 10; return t ? LUGARES[t + 1][k][0] : NIVEIS[k]; };
const refNv = n => { const t = temaEt(etapaDe(n)); return t ? LUGARES[t + 1][(n - 1) % 10][1] : ''; };
const passouNv = n => (P.niveis[n] || 0) >= 7;
const nvAtual = () => { let n = 1; while (passouNv(n)) n++; return n; };
const etapaVista = () => { const m = etapaDe(nvAtual()); return Math.min(m, Math.max(1, U.et || m)); };
const livrosDa = e => { const s = ETAPAS[temaEt(e)][1]; return s ? s.split(' ') : LIVROS.map(l => l.c); };

const COMUNS = new Set('porque então também depois quando aquele aquela aqueles aquelas sobre entre desde contra perante porém portanto assim ainda minha minhas nossa nosso nossos nossas vossa vosso vossos vossas destes destas deste desta naquele naquela daquele daquela daqueles daquelas todos todas estes estas esses essas outro outra outros outras muito muita muitos muitas segundo havia havendo sendo seria foram fosse estava estavam tinha tinham mesmo mesma qualquer dizendo cousa coisa coisas diante vocês estão serão estará disse disseram através apenas'.split(' '));
const EVITA = /prostitu|fornic|nudez|adult[eé]r|concub|esterco|menstr|incircunc|coito|deit|imund|estupr|sodomit|pariu|parir|sêmen|sexua|relações|relação|amante|engravid|grávid|virgem|virgin|circuncis|cozinhar|comeram os seus|carne d[eo]s? (seus|vossos|filhos)/i;
const palavras = t => (t.match(/\p{L}+/gu) || []).filter(p => p.length > 4 && p === p.toLowerCase() && !COMUNS.has(p));
const sorteia = a => a[Math.floor(Math.random() * a.length)];

// tira uma palavra de um versículo; as erradas são palavras do mesmo capítulo, com a mesma terminação
function buraco(t, c, vi) {
  const v = t[c][vi], todas = [...new Set(palavras(t[c].join(' ') + ' ' + (t[c + 1] || t[c - 1] || []).join(' ')))];
  for (const w of mistura(palavras(v))) {
    if (v.toLowerCase().split(/[^\p{L}]+/u).filter(x => x === w).length !== 1) continue;
    const f = todas.filter(x => x.slice(-2) === w.slice(-2) && x.slice(0, 4) !== w.slice(0, 4) && !v.toLowerCase().includes(x) && Math.abs(x.length - w.length) < 4 && !EVITA.test(x)), e = [];
    for (const x of mistura(f)) if (e.length < 3 && !e.some(y => y.slice(0, 4) === x.slice(0, 4))) e.push(x);
    if (e.length === 3) return { cit: v.replace(new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, 'u'), '______'), r: w, o: mistura([w, ...e]) };
  }
}
// nestes capítulos a Nova Bíblia Viva numera os versículos de outro jeito
const FORA_CAP = new Set(['JDG 5', '1SA 20', 'REV 12']);
// completa um versículo qualquer do livro
async function pergTexto(livros, d) {
  for (let i = 0; i < 80; i++) {
    const b = sorteia(livros), t = await texto(ATUAL, b), c = Math.floor(Math.random() * t.length), vi = Math.floor(Math.random() * t[c].length), v = t[c][vi];
    if (!v || v.length < 70 || v.length > 240 || EVITA.test(v) || FORA_CAP.has(`${b} ${c + 1}`)) continue;
    const g = buraco(t, c, vi), r = `${b} ${c + 1}:${vi + 1}`;
    if (g) return { id: 'v:' + r, d, q: `Que palavra completa ${nomeRef(r)}?`, ...g, x: `Na ${NOME_ATUAL}, a palavra em ${nomeRef(r)} é “${g.r}”.`, v: r };
  }
}
// como o texto continua: o versículo seguinte contra outros do mesmo livro
async function pergSegue(livros, d) {
  const corte = s => s.length > 96 ? s.slice(0, 96).replace(/[\s,;:.]+\S*$/, '') + '…' : s, boa = s => s && s.length > 50 && s.length < 260 && !EVITA.test(s);
  for (let i = 0; i < 80; i++) {
    const b = sorteia(livros), t = await texto(ATUAL, b), c = Math.floor(Math.random() * t.length), vi = Math.floor(Math.random() * (t[c].length - 1)), v = t[c][vi], s = t[c][vi + 1];
    if (!boa(v) || !boa(s) || FORA_CAP.has(`${b} ${c + 1}`)) continue;
    const o = new Set([corte(s)]);
    for (let k = 0; k < 60 && o.size < 4; k++) { const cc = t[Math.floor(Math.random() * t.length)], j = Math.floor(Math.random() * cc.length); if (boa(cc[j]) && cc[j] !== v && cc[j].slice(0, 25) !== s.slice(0, 25)) o.add(corte(cc[j])); }
    if (o.size < 4) continue;
    const r = `${b} ${c + 1}:${vi + 1}`;
    return { id: 'v:s' + r, d, q: `Como o texto continua depois de ${nomeRef(r)}?`, cit: v, r: corte(s), o: mistura([...o]), x: `A continuação está no versículo seguinte, ${nomeRef(`${b} ${c + 1}:${vi + 2}`)}.`, v: `${r}-${vi + 2}` };
  }
}
async function pergsNivel(n) {
  const k = (n - 1) % 10 + 1, d = Math.ceil(k / 2), ls = livrosDa(etapaDe(n)), usa = new Set();
  const novas = a => mistura(a).sort((x, y) => (P.ok[x.id || 'p:' + x.n] ? 1 : 0) - (P.ok[y.id || 'p:' + y.n] ? 1 : 0));
  const banco = [...novas(JOGOS.quiz.filter(q => ls.includes(q.b) && !P.ok[q.id])), ...novas(JOGOS.quiz)].filter(q => !usa.has(q.id) && usa.add(q.id)).slice(0, 3).map(q => monta(q));
  const quem = k < 7 ? [pergQuem(novas(JOGOS.quem)[0])] : [], nT = k < 7 ? 4 : 4, nS = 10 - banco.length - quem.length - nT;
  const ger = await Promise.all([...Array.from({ length: nT }, () => pergTexto(ls, d)), ...Array.from({ length: nS }, () => pergSegue(ls, d))]);
  return mistura([...banco, ...quem, ...ger.filter(Boolean)]);
}
const mapaNv = () => {
  const e = etapaVista(), at = nvAtual(), ini = (e - 1) * 10, m = etapaDe(at), feitos = Array.from({ length: 10 }, (_, i) => passouNv(ini + i + 1)).filter(Boolean).length;
  return `<div class="etp"><button class="b s" data-a="etapa:${e - 1}" ${e > 1 ? '' : 'disabled'} aria-label="Etapa anterior">‹</button><div><h2>Etapa ${e}: ${h(ETAPAS[temaEt(e)][0])}</h2><p>${feitos === 10 ? 'Etapa completa.' : `${feitos} de 10 níveis. ${feitos === 9 ? 'Falta 1 nível' : `Faltam ${10 - feitos} níveis`} para abrir a etapa ${e + 1}.`}</p></div><button class="b s" data-a="etapa:${e + 1}" ${e < m ? '' : 'disabled'} aria-label="${e < m ? 'Próxima etapa' : 'Próxima etapa, fechada'}">›</button></div>
<div class="mapa">${Array.from({ length: 10 }, (_, i) => { const n = ini + i + 1, x = P.niveis[n] || 0, ab = n <= at; return `<button class="${n === at ? 'a' : ''}" data-a="nivel:${n}" ${ab ? '' : 'disabled'} aria-label="Nível ${n}, ${nomeNv(n)}${ab ? x ? `, melhor ${x} de 10` : '' : ', fechado'}"><i style="--p:${x * 10}%"><b>${n}</b></i>${nomeNv(n)}<small>${x ? `${x} de 10` : ab ? 'Jogar' : 'Fechado'}</small></button>`; }).join('')}</div>
<p class="row" style="margin:22px 0 48px"><button class="b v" data-a="nivel:${at}">Jogar nível ${at}: ${nomeNv(at)}</button><span class="mute">Os níveis ficam mais difíceis a cada dois.</span></p>`;
};
