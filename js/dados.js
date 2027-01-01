// Dados: textos bíblicos, progresso da pessoa e dados do grupo.
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// WEB só existe na versão aberta, com conta própria e banco no Firebase
const WEB = window.BV_WEB || null;
const guarda = { ler(k, p) { try { return JSON.parse(localStorage.getItem(k)) ?? p; } catch { return p; } }, por(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } } };

const VERSOES = [
  { id: 'arc', n: 'Almeida (1911, ortografia atual)' }, { id: 'nbv', n: 'Nova Bíblia Viva (português de hoje)' }, { id: 'blivre', n: 'Bíblia Livre (2018)' }, { id: 'tp', n: 'Tradução Pública (feita com ajuda de IA)' },
  { id: 'NAA', n: 'NAA, Nova Almeida Atualizada (abre no YouVersion)', fora: 1840 },
  { id: 'NVI', n: 'NVI, Nova Versão Internacional (abre no YouVersion)', fora: 129 }, { id: 'NVT', n: 'NVT, Nova Versão Transformadora (abre no YouVersion)', fora: 1930 },
];
const PADRAO = 'arc', versao = id => VERSOES.find(v => v.id === id) || VERSOES[0];
// as perguntas dos jogos usam a tradução em português de hoje; a leitura segue a escolha da pessoa
const ATUAL = 'nbv', NOME_ATUAL = 'Nova Bíblia Viva';
const textoDe = id => versao(id).fora ? PADRAO : versao(id).id;
const linkFora = (f, l, c, v) => `https://www.bible.com/pt/bible/${f.fora}/${l}.${c}${v ? '.' + v : ''}.${f.id}`;

let LIVROS = [], JOGOS = {}, PESSOAS = {};
const porCod = {}, cache = {};
const pega = u => fetch(u).then(r => { if (!r.ok) throw Error(u); return r.json(); });
// cada arquivo traz 11 livros na ordem do cânon
function texto(v, l) { const k = `${v}-${Math.floor(LIVROS.indexOf(porCod[l]) / 11)}`; return (cache[k] ||= pega(`data/${k}.json`).catch(e => { delete cache[k]; throw e; })).then(d => d[l]); }

// "GEN 1:3-5" → {l,c,a,b}
const lerRef = r => { const [l, x] = r.split(' '), [c, v] = x.split(':'), [a, b] = v.split('-').map(Number); return { l, c: +c, a, b: b || a }; };
const nomeRef = r => { const x = lerRef(r); return `${porCod[x.l].n} ${x.c}:${x.a}${x.b > x.a ? '-' + x.b : ''}`; };
const botRef = r => `<button class="ref" data-ref="${h(r)}">${h(nomeRef(r))}</button>`;
async function versos(r, v = PADRAO) { const x = lerRef(r), t = await texto(v, x.l); return t[x.c - 1].slice(x.a - 1, x.b).join(' '); }
// versículo nas perguntas: sem internet e sem o arquivo guardado, usa a Almeida e diz isso
async function versoJogo(r) { try { return [await versos(r, ATUAL), NOME_ATUAL]; } catch { return [await versos(r), 'Almeida']; } }
const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
// "João 3:16" ou "jo 3.16" → "JHN 3:16"
function acharRef(s) {
  const m = s.trim().match(/^(.+?)\s*(\d+)\s*[:.,]\s*(\d+)(?:\s*-\s*(\d+))?$/); if (!m) return null;
  const n = semAcento(m[1]).replace(/\s+/g, '');
  // "Jó" e "Jo" só diferem no acento, então a grafia exata vem primeiro
  const exato = LIVROS.find(l => [l.n, l.a].some(x => x.toLowerCase().replace(/\s+/g, '') === m[1].toLowerCase().replace(/\s+/g, '')));
  const l = exato || LIVROS.find(l => [l.n, l.a].some(x => semAcento(x).replace(/\s+/g, '') === n)) || LIVROS.find(l => n.length > 2 && semAcento(l.n).replace(/\s+/g, '').startsWith(n));
  return l && +m[2] >= 1 && +m[2] <= l.cap && +m[3] >= 1 ? `${l.c} ${+m[2]}:${+m[3]}${m[4] && +m[4] > +m[3] ? '-' + +m[4] : ''}` : null;
}

// datas locais
const diaK = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const semK = () => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return diaK(d); };

// progresso pessoal
const VAZIO = { xp: 0, sem: '', semXp: 0, dia: '', diaPts: 0, seqD: '', seq: 0, niveis: {}, ok: {}, err: {}, lidos: {}, marca: {}, tent: {}, feito: {}, dev: {}, pl: {}, bic: {}, mod: 0, nick: '', av: '', ver: 'arc', ondeL: 'JHN', ondeC: 1, fs: 20, bichos: true };
// quem já usava o app passa uma vez para a Almeida; depois vale a escolha da pessoa
const comAlmeida = p => p.alm ? p : { ...p, ver: PADRAO, alm: 1 };
let P = comAlmeida({ ...structuredClone(VAZIO), ...guarda.ler('bv-prog', {}) });
const G = { db: null, uid: null, dono: false, edita: false, le: false, grava: null, carregado: false, pontos: {}, mural: {}, louvor: {}, notas: {}, amens: {}, minhas: {}, lista: '', user: null, nomes: {}, mudou() {} };

// uma gravação por vez em cada documento, sempre com o valor mais novo
const fila = {};
function gravar(caminho, dados) {
  if (!G.db) return Promise.resolve(false);
  const f = fila[caminho] ||= { rodando: null, prox: undefined };
  f.prox = structuredClone(dados);
  return f.rodando ||= (async () => {
    let certo = true;
    while (f.prox !== undefined) {
      const d = f.prox; f.prox = undefined;
      try { d === null ? await G.db.doc(caminho).delete() : await G.db.doc(caminho).set(d); }
      catch (e) {
        certo = false;
        if (e?.code === 'invalid_argument') { G.grava = false; G.mudou('acesso'); }
        else if (e?.code === 'quota_exceeded') avisar('O espaço do grupo encheu. Apague itens antigos para salvar novos.');
        else if (e?.code === 'unavailable') { await new Promise(r => setTimeout(r, 900 + Math.random() * 900)); try { d === null ? await G.db.doc(caminho).delete() : await G.db.doc(caminho).set(d); certo = true; } catch { /* fica salvo neste aparelho */ } }
      }
    }
    f.rodando = null; return certo;
  })();
}
// junta o progresso de dois aparelhos da mesma pessoa: o que se conquista nunca se perde; o resto vale o mais recente
function juntar(a, b) {
  const [n, v] = (a.mod || 0) >= (b.mod || 0) ? [a, b] : [b, a], r = { ...structuredClone(VAZIO), ...structuredClone(n) }, maior = (x = {}, y = {}) => { const o = { ...x }; for (const k in y) o[k] = Math.max(o[k] || 0, y[k] || 0); return o; };
  r.xp = Math.max(n.xp || 0, v.xp || 0); r.lidos = { ...v.lidos, ...n.lidos }; r.ok = { ...v.ok, ...n.ok }; r.niveis = maior(n.niveis, v.niveis); r.tent = maior(n.tent, v.tent); r.bic = maior(n.bic, v.bic);
  r.pl = { ...v.pl }; for (const k in n.pl || {}) if (!r.pl[k] || (n.pl[k][1] || 0) >= (r.pl[k][1] || 0)) r.pl[k] = n.pl[k]; // no plano, vale a última marca de cada dia
  r.dev = { ...v.dev, ...n.dev }; r.feito = { ...n.feito }; for (const k in v.feito || {}) if (!r.feito[k] || v.feito[k] < r.feito[k]) r.feito[k] = v.feito[k];
  for (const [d, x] of [['sem', 'semXp'], ['dia', 'diaPts'], ['seqD', 'seq']]) { if ((v[d] || '') > (n[d] || '')) { r[d] = v[d]; r[x] = v[x]; } else if (v[d] === n[d]) r[x] = Math.max(n[x] || 0, v[x] || 0); }
  r.nick ||= v.nick || ''; r.av ||= v.av || ''; return r;
}
const pesoP = p => [p.xp || 0, Object.values(p.pl || {}).reduce((a, b) => a + (b[1] || 0), 0), ...['lidos', 'ok', 'feito', 'dev'].map(k => Object.keys(p[k] || {}).length), ...['niveis', 'tent', 'bic'].map(k => Object.values(p[k] || {}).reduce((a, b) => a + b, 0))].join();
// o mesmo progresso aberto em outro aparelho chega aqui na hora
function chegouProgresso(s) {
  if (s.metadata?.fromCache) return; const primeira = !G.carregado; G.carregado = true;
  if (!s.exists) return primeira ? salvar(false) : undefined;
  const n = s.data(); if (primeira && P.mod <= (n.mod || 0) && !P.xp) { P = comAlmeida(juntar(n, P)); return G.mudou('acesso'); }
  const antes = pesoP(P), r = juntar(n, P); if ((n.mod || 0) <= (P.mod || 0) && pesoP(r) === antes) return pesoP(n) === antes ? undefined : salvar(false);
  const { ondeL, ondeC, fs, ver } = P; P = { ...r, ondeL, ondeC, fs, ver }; guarda.por('bv-prog', P); if (pesoP(P) !== pesoP(n)) salvar(false); G.mudou('progresso');
}
let tSalva = 0;
function salvar(mexeu = true) {
  if (mexeu) P.mod = Date.now();
  guarda.por('bv-prog', P); clearTimeout(tSalva);
  tSalva = setTimeout(() => {
    if (!G.db || !G.uid || !G.carregado || G.grava === false) return;
    gravar(`data/users/${G.uid}/progresso`, P).then(ok => { if (ok) { G.salvo = Date.now(); G.falha = 0; } else G.falha = 1; pintaSalvo(); });
    gravar('pontos/' + G.uid, meusPontos());
  }, WEB ? 2500 : 700);
}
const meusPontos = () => ({ nick: P.nick, av: P.av, xp: P.xp, sem: P.sem, semXp: P.semXp, dia: P.dia, diaPts: P.diaPts, nivel: Math.max(0, ...Object.keys(P.niveis).filter(k => P.niveis[k] >= 7).map(Number)), seq: P.seq, lidos: Object.keys(P.lidos).length, bic: Object.keys(P.bic).filter(k => k === 'gato' || bichoDe(k)).length, ult: diaK(), dev: Math.max(-1, ...Object.keys(P.dev).filter(k => P.dev[k] === diaK()).map(Number)) });
function pontuar(n) {
  if (P.sem !== semK()) { P.sem = semK(); P.semXp = 0; }
  P.xp += n; P.semXp += n;
  const hoje = diaK(), o = new Date(); o.setDate(o.getDate() - 1);
  if (P.seqD !== hoje) { P.seq = P.seqD === diaK(o) ? P.seq + 1 : 1; P.seqD = hoje; }
  salvar();
}

// o nome vem da conta Claude de cada pessoa e é lido na hora de mostrar; no grupo fica só o identificador dela
async function nomear() {
  if (!G.user?.profiles) return false;
  const ids = [...new Set([G.uid, ...['pontos', 'mural', 'louvor', 'notas'].flatMap(c => Object.keys(G[c]))])].filter(Boolean); if (!ids.length) return false;
  const ps = await G.user.profiles(ids).catch(() => ({})); let novo = false;
  for (const id of ids) { const n = ps[id]?.name || ''; if (n && G.nomes[id] !== n) { G.nomes[id] = n; novo = true; } } return novo;
}
const nomeDe = id => G.nomes[id] || (id === G.uid || id === 'eu' ? P.nick : G.pontos[id]?.nick) || '';
const meuNome = () => nomeDe(G.uid || 'eu');

async function ligarGrupo() {
  if (!window.claude?.use) return G.mudou('acesso');
  const [db, user] = await Promise.all([claude.use('db').catch(() => null), claude.use('user').catch(() => null)]);
  G.db = db;
  if (user) { G.uid = await user.id(); G.dono = await user.isOwner(); G.edita = await user.canEdit(); G.grava = await user.can('data.write'); }
  G.user = user;
  // aparelho usado por mais de uma pessoa: o progresso guardado aqui só vale para a conta que o fez
  if (user && G.uid) { const dono = guarda.ler('bv-dono', ''); if (dono && dono !== G.uid) { P = comAlmeida(structuredClone(VAZIO)); guarda.por('bv-prog', P); G.trocou = true; } guarda.por('bv-dono', G.uid); }
  if (user) await Promise.race([nomear(), new Promise(r => setTimeout(r, 2500))]);
  if (!db) return G.mudou('acesso');
  if (!G.uid && G.edita) { G.uid = guarda.ler('bv-id', '') || 'c' + Math.random().toString(36).slice(2, 12); guarda.por('bv-id', G.uid); G.semPrivado = true; }
  if (G.uid && !G.semPrivado) {
    try {
      const s = await db.doc(`data/users/${G.uid}/progresso`).get();
      if (s.exists) P = comAlmeida(juntar(s.data(), P));
      G.carregado = !s.metadata?.fromCache;
    } catch { /* continua com a cópia deste aparelho */ }
    db.doc(`data/users/${G.uid}/progresso`).onSnapshot(chegouProgresso, () => {});
    db.collection(`data/users/${G.uid}/lists/notas`).onSnapshot(q => { G.minhas = Object.fromEntries(q.docs.map(d => [d.id, d.data()])); G.mudou('notas'); }, () => {});
  } else { G.carregado = !!G.uid; G.minhas = guarda.ler('bv-notas', {}); }
  for (const c of ['pontos', 'mural', 'louvor', 'notas', 'amens'])
    db.collection(c).onSnapshot(q => { if (!q.metadata?.fromCache) chegou[c] = 1; G[c] = Object.fromEntries(q.docs.map(d => [d.id, d.data()])); G.mudou(c); nomear().then(n => n && G.mudou(c)); }, () => {});
  db.doc('config/spotify').onSnapshot(s => { G.lista = s.exists ? s.data().url || '' : ''; G.mudou('lista'); }, () => {});
  G.pronto = true; salvar(false); G.mudou('acesso');
}
const podeGrupo = () => !!(G.db && G.uid && G.grava !== false);
const quem = id => { const p = id === G.uid ? P : G.pontos[id]; return { nick: nomeDe(id) || 'Alguém do grupo', av: p?.av || 'noe' }; };

// itens do grupo: cada pessoa tem um documento com a sua lista
const itensDe = c => Object.entries(G[c]).flatMap(([u, d]) => (Array.isArray(d?.itens) ? d.itens : []).map(i => ({ ...i, u }))).sort((a, b) => b.ts - a.ts);
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
// lê o documento da pessoa antes de gravar se a lista do grupo ainda não chegou, para não apagar itens antigos
const chegou = {};
async function garante(c, u) { if (chegou[c] || !G.db) return; const s = await G.db.doc(`${c}/${u}`).get(); if (s.metadata?.fromCache) throw new Error('sem resposta do grupo'); if (s.exists && !chegou[c]) G[c] = { ...G[c], [u]: s.data() }; }
async function porItem(c, item) {
  try { await garante(c, G.uid); } catch { return false; }
  const itens = [item, ...(G[c][G.uid]?.itens || []).filter(i => i.id !== item.id)].slice(0, 200);
  G[c] = { ...G[c], [G.uid]: { itens } }; return gravar(`${c}/${G.uid}`, { itens });
}
async function tirarItem(c, u, id) {
  try { await garante(c, u); } catch { return false; }
  const itens = (G[c][u]?.itens || []).filter(i => i.id !== id);
  G[c] = { ...G[c], [u]: { itens } }; return gravar(`${c}/${u}`, { itens });
}
const contaAmem = id => Object.values(G.amens).filter(d => d?.ids?.[id]).length;
async function trocaAmem(id, v = 1) { try { await garante('amens', G.uid); } catch { return false; } const ids = { ...(G.amens[G.uid]?.ids || {}) }; ids[id] === v ? delete ids[id] : ids[id] = v; G.amens = { ...G.amens, [G.uid]: { ids } }; return gravar('amens/' + G.uid, { ids }); }

// anotações: a privada fica só na área da pessoa; a compartilhada ganha uma cópia no grupo
async function salvarNota(n) {
  G.minhas = { ...G.minhas, [n.id]: n };
  if (!G.db || !G.uid || G.semPrivado || G.grava === false) guarda.por('bv-notas', G.minhas);
  else await gravar(`data/users/${G.uid}/lists/notas/${n.id}`, n);
  if (podeGrupo()) { const la = G.notas[G.uid]?.itens?.some(i => i.id === n.id); if (n.comp) await porItem('notas', n); else if (la) await tirarItem('notas', G.uid, n.id); }
}
async function apagarNota(id) {
  const { [id]: _, ...r } = G.minhas; G.minhas = r;
  if (!G.db || !G.uid || G.semPrivado || G.grava === false) guarda.por('bv-notas', G.minhas); else await gravar(`data/users/${G.uid}/lists/notas/${id}`, null);
  if (G.notas[G.uid]?.itens?.some(i => i.id === id)) await tirarItem('notas', G.uid, id);
}
