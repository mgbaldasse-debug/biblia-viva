// Leva o progresso do app aberto no Claude para a conta do site. O link sai de um e entra no outro, sem passar por terceiros.
const SITE = 'https://mgbaldasse-debug.github.io/biblia-viva/';
const para64 = o => { const b = new TextEncoder().encode(JSON.stringify(o)); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const de64 = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
const linkLevar = () => { const { xp, lidos, ok, niveis, tent, feito, bic, dev, pl, marca, av } = P; return SITE + '#trazer=' + para64({ p: { xp, lidos, ok, niveis, tent, feito, bic, dev, pl, marca, av }, n: Object.values(G.minhas) }); };
const levar = () => WEB ? '' : `<section class="card acv2"><div><h2>Levar para o site</h2><p>O site do grupo tem contas próprias. Este botão leva seus pontos, níveis, capítulos lidos, bichinhos, grifos e observações para a sua conta de lá.</p></div><div><a class="b v" href="${h(linkLevar())}" target="_blank" rel="noopener" data-lv>Levar meu progresso</a><p class="mute" style="margin-top:12px">Use você mesmo este botão e não mande o link a ninguém: ele leva suas observações.</p></div></section>`;
document.addEventListener('pointerdown', e => { const a = e.target.closest('[data-lv]'); if (a) a.href = linkLevar(); }, true);

// do lado do site: só entra o que tem o formato certo, e só depois de a pessoa confirmar
const soCerto = (o, chave, valor) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).slice(0, 40000).filter(([k, v]) => chave.test(k) && valor(v)));
function lerTrazido() {
  let d; try { d = de64(guarda.ler('bv-trazer', '')); } catch { return null; } if (!d?.p) return null;
  const num = v => Number.isFinite(v) && v >= 0 && v < 1e6, data = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v), p = d.p, id = /^[\w:.-]{1,60}$/;
  return { p: { xp: Math.floor(num(p.xp) ? p.xp : 0), lidos: soCerto(p.lidos, /^[A-Z0-9]{3}\.\d{1,3}$/, v => v === 1 || v === true || num(v)), ok: soCerto(p.ok, id, num), niveis: soCerto(p.niveis, /^\d{1,5}$/, v => num(v) && v <= 10), tent: soCerto(p.tent, /^\d{1,5}$/, num), feito: soCerto(p.feito, /^\d{1,5}$/, data), bic: soCerto(p.bic, /^[a-z]{2,20}$/, num), dev: soCerto(p.dev, /^\d{1,3}$/, data), pl: soCerto(p.pl, /^\d{1,3}$/, v => Array.isArray(v) && v.length === 2 && v[0] >= 0 && v[0] <= 7 && Number.isInteger(v[0]) && Number.isFinite(v[1])), marca: soCerto(p.marca, /^[A-Z0-9]{3} \d{1,3}:\d{1,3}$/, v => num(v) || typeof v === 'string' && /^\w{1,10}$/.test(v)), av: /^[a-z]+(~\d)?$/.test(p.av || '') ? p.av : '' },
    n: (Array.isArray(d.n) ? d.n : []).filter(n => n && /^[\w-]{1,40}$/.test(n.id || '') && typeof n.txt === 'string').slice(0, 500).map(n => ({ id: n.id, ref: typeof n.ref === 'string' && /^[A-Z0-9]{3} [\d:,-]{1,20}$/.test(n.ref) ? n.ref : '', txt: n.txt.slice(0, 4000), verso: typeof n.verso === 'string' ? n.verso.slice(0, 1500) : '', comp: false, ts: +n.ts || Date.now() })) };
}
function oferecerTrazido() {
  if (!WEB || !guarda.ler('bv-trazer', '') || !G.carregado || dlg.open) return;
  const t = lerTrazido(); if (!t) return guarda.por('bv-trazer', '');
  const q = (n, um, mais) => n ? `${n} ${n === 1 ? um : mais}` : '', itens = [q(t.p.xp, 'ponto', 'pontos'), q(Object.keys(t.p.bic).length, 'bichinho', 'bichinhos'), q(Object.values(t.p.niveis).filter(v => v >= 7).length, 'nível concluído', 'níveis concluídos'), q(Object.keys(t.p.lidos).length, 'capítulo lido', 'capítulos lidos'), q(Object.keys(t.p.marca).length, 'versículo grifado', 'versículos grifados'), q(t.n.length, 'observação', 'observações')].filter(Boolean);
  if (!itens.length) { guarda.por('bv-trazer', ''); return avisar('Não havia progresso para trazer.'); }
  abrirDlg('trazer', `<div class="row sp"><h2>Trazer meu progresso</h2>${fecha}</div><p>Encontrei no app do Claude: ${itens.join(', ')}. Quer juntar à conta ${h(WEB.email())}?</p><p class="mute">Nada do que já está aqui se perde. Nos pontos, vale o maior dos dois.</p><div class="row" style="margin-top:18px"><button class="b v" data-a="trazsim">Trazer para esta conta</button><button class="b s" data-a="traznao">Agora não</button></div>`);
}
const LEV = {
  traznao: () => { guarda.por('bv-trazer', ''); dlg.close(); },
  trazsim: async () => {
    const t = lerTrazido(); guarda.por('bv-trazer', ''); dlg.close(); if (!t) return;
    const marca = { ...t.p.marca, ...P.marca }, { ondeL, ondeC, fs, ver } = P; P = { ...juntar({ ...structuredClone(P), mod: Date.now() }, { ...structuredClone(VAZIO), ...t.p, mod: 0 }), marca, ondeL, ondeC, fs, ver }; salvar();
    for (const n of t.n) if (!G.minhas[n.id]) { G.minhas[n.id] = n; gravar(`data/users/${G.uid}/lists/notas/${n.id}`, n); }
    ir('acessos'); desenhar(); avisar('Seu progresso agora está nesta conta.');
  },
};
if (WEB && guarda.ler('bv-trazer', '')) { const r = setInterval(() => { if (!guarda.ler('bv-trazer', '')) return clearInterval(r); if (LIVROS.length) oferecerTrazido(); }, 800); }
