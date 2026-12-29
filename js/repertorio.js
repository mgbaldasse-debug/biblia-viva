// Repertório da semana: cinco momentos, cada um com as músicas que o grupo põe e vota. A mais votada fica no repertório. Recomeça na segunda-feira.
const MOMENTO = {
  trombeta: ['Celebrar', 'PSA 98:6', ['Rei', 'Santo', 'Grande', 'Glória', 'Exaltado']],
  harpa: ['Acalmar', '1SA 16:23', ['Descanso', 'Paz', 'Acalma', 'Aquieta', 'Braços', 'Confio']],
  tamboril: ['Vencer', 'EXO 15:20-21', ['Vitória', 'Milagre', 'Fé', 'Vencedor', 'Impossível']],
  flauta: ['Alegrar', 'PSA 149:2-3', ['Alegria', 'Celebrai', 'Festa', 'Dançar', 'Feliz']],
  cimbalos: ['Agradecer', '2CH 5:13', ['Gratidão', 'Agradeço', 'Obrigado', 'Bondade', 'Fiel', 'Graça']],
};
// a busca por palavra traz qualquer estilo; as sugestões automáticas ficam só com estes artistas evangélicos
const ARTISTAS = ['Fernandinho', 'Aline Barros', 'André Valadão', 'Diante do Trono', 'Kleber Lucas', 'Gabriela Rocha', 'Isaias Saad', 'Anderson Freire', 'Ministério Zoe', 'Laura Souguellis', 'Adhemar De Campos', 'Soraya Moraes', 'MORADA', 'Casa Worship', 'Julliany Souza', 'Juliano Son', 'Nívea Soares', 'Paulo Cesar Baruk', 'Leonardo Gonçalves', 'Quatro por Um', 'Bruna Karla', 'Cassiane', 'Eyshila', 'Fernanda Brum', 'Gabriel Guedes de Almeida', 'Trazendo a Arca', 'Toque no Altar', 'Livres para Adorar', 'Oficina G3', 'fhop music', 'Stella Laura', 'Dunamis Music'];
const RP = { m: '', v: '', ls: null, msg: '', q: '', vez: 0, vistas: new Set(), t: 0 };
const rpDo = k => itensDe('louvor').filter(m => m.mo === k && m.sm === semK()).map(m => ({ ...m, n: contaAmem(m.id) })).sort((a, b) => b.n - a.n || a.ts - b.ts);
const rpFeitos = () => Object.keys(MOMENTO).filter(k => rpDo(k).length);

function rpTopo() {
  const n = rpFeitos().length;
  return `<header class="rpt"><div><h2>Repertório da semana</h2><p>${n === 5 ? 'Os cinco momentos já têm música.' : `${n} de 5 momentos com música. Toque em um para escolher.`}</p></div>${n ? '<div class="row"><button class="b o" data-a="rpmural">Compartilhar no mural</button><button class="b s" data-a="rpcopia">Copiar lista</button></div>' : ''}</header>
${Object.entries(INSTR).map(([k, v]) => { const m = rpDo(k)[0]; return `<button data-a="mom:${k}" aria-expanded="${RP.m === k}" class="${m ? 'tem' : ''}"><svg viewBox="0 0 100 100" aria-hidden="true">${v[1]}</svg><b>${MOMENTO[k][0]}</b><span>${m ? h(corta(m.t, 34)) : 'Escolher música'}</span></button>`; }).join('')}`;
}
function rpSug() {
  const tem = new Set(rpDo(RP.m).map(m => m.url || m.t));
  return `${RP.msg ? `<p class="rmsg">${h(RP.msg)}</p>` : ''}${RP.ls?.length ? `<ul>${RP.ls.map((m, i) => `<li><div><b>${h(m.t)}</b><span>${h(m.a)}</span></div><button class="b s" data-a="rpouve:${i}" aria-label="Ouvir prévia de ${h(m.t)}">Ouvir</button>${tem.has(m.url) ? '<em>No repertório</em>' : `<button class="b v" data-a="rppoe:${i}" aria-label="Pôr ${h(m.t)} no repertório">Pôr</button>`}</li>`).join('')}</ul>` : ''}${RP.q && RP.ls && !RP.ls.length ? '<button class="b v" data-a="rpmao">Pôr só com o nome</button>' : ''}`;
}
function rpPainel() {
  const k = RP.m; if (!k) return ''; const [n, r] = MOMENTO[k], ls = rpDo(k), p = podeGrupo();
  return `<div class="mc"><section><h3>${n}: escolhas do grupo</h3>${ls.length ? `<ol>${ls.map((m, i) => { const eu = !!G.amens[G.uid]?.ids?.[m.id]; return `<li${i ? '' : ' class="um"'}><div>${i ? '' : '<i>No repertório</i>'}<b>${h(m.t)}</b><span>${h(m.a || '')}${m.a ? ', ' : ''}por ${h(quem(m.u).nick)}</span></div>${p ? `<button class="vt" data-a="amem:${h(m.id)}" aria-pressed="${eu}" aria-label="${eu ? 'Tirar meu voto de' : 'Votar em'} ${h(m.t)}">${eu ? '♥' : '♡'} ${m.n}</button>` : ''}<button class="b s" data-a="tocar:louvor:${h(m.id)}">Ouvir</button>${m.u === G.uid || G.edita ? `<button class="x" data-a="tira:louvor:${h(m.u)}:${h(m.id)}" aria-label="Tirar ${h(m.t)}">✕</button>` : ''}</li>`; }).join('')}</ol><p class="rmsg">A mais votada fica no repertório.</p>` : '<p class="rvaz">Ninguém escolheu ainda. Ponha a primeira.</p>'}
<blockquote>${h(RP.v)}</blockquote><div class="row">${botRef(r)}</div></section>
<section><h3>Pôr uma música</h3><label>${WEB ? 'Cole o link ou escreva o nome' : 'Escreva o nome ou o artista'}<input id="i-rep" type="search" autocomplete="off" maxlength="120" value="${h(RP.q)}" placeholder="${WEB ? 'Link do YouTube ou do Spotify' : 'Qualquer louvor do Spotify'}"></label><div class="rst"><b>${RP.q ? 'Resultado' : WEB ? '' : 'Sugestões'}</b>${WEB ? '' : '<button class="lk" data-a="rptroca">Trocar sugestões</button>'}</div><div id="rsug" aria-live="polite">${rpSug()}</div></section></div>`;
}
const rpPintaSug = () => { const e = $('#rsug'); if (e) { e.innerHTML = rpSug(); const b = $('.rst b'); if (b) b.textContent = RP.q ? 'Resultado' : WEB ? '' : 'Sugestões'; } };
function rpPinta() { const a = $('.ins'), b = $('#mom'); if (a) a.innerHTML = rpTopo(); if (b) b.innerHTML = rpPainel(); }

// cada pedido sorteia artistas e uma palavra do momento, e pula o que já apareceu
async function rpSorteia() {
  if (WEB) { RP.vez++; RP.q = ''; RP.ls = null; RP.msg = erroSp({ code: 'sem' }) + ' Também dá para escrever só o nome.'; return rpPintaSug(); }
  const vez = ++RP.vez, k = RP.m, pal = MOMENTO[k][2]; RP.q = ''; RP.ls = null; RP.msg = 'Buscando louvores no Spotify…'; const e = $('#i-rep'); if (e) e.value = ''; delete U.campos['i-rep']; rpPintaSug();
  try {
    const ps = mistura(ARTISTAS).slice(0, 3).map((a, i) => procurarSp(`Encontre músicas (faixas) do artista ${a} com o nome "${pal[(vez + i) % pal.length]}"`));
    const rs = await Promise.allSettled(ps); if (vez !== RP.vez) return; if (rs.every(r => r.status === 'rejected')) throw rs[0].reason;
    const ok = new Set(ARTISTAS.map(semAcento)), tit = new Set(), boas = soFaixas(rs.flatMap(r => r.value || [])).filter(m => { const b = semAcento(m.t.split(/ - | \(/)[0]); return m.a.split(', ').some(a => ok.has(semAcento(a))) && !/playback/i.test(m.t) && !tit.has(b) && tit.add(b); });
    const doTema = m => pal.some(p => semAcento(m.t).includes(semAcento(p))), novas = mistura(boas.filter(m => !RP.vistas.has(m.url))).sort((a, b) => doTema(b) - doTema(a));
    RP.ls = (novas.length ? novas : mistura(boas)).slice(0, 4); RP.ls.forEach(m => RP.vistas.add(m.url)); RP.msg = RP.ls.length ? '' : 'Não veio nada desta vez. Toque em Trocar sugestões ou escreva o nome.';
  } catch (x) { if (vez !== RP.vez) return; RP.ls = null; RP.msg = (x?.code === 'sem' || !window.claude ? WEB ? erroSp({ code: 'sem' }) : 'Nesta visualização não dá para procurar no Spotify.' : erroSp(x)) + ' Você ainda pode escrever o nome da música.'; }
  rpPintaSug();
}
async function rpBusca(q) {
  const vez = ++RP.vez; RP.q = q; RP.ls = null; RP.msg = WEB ? 'Abrindo o link…' : 'Procurando no Spotify…'; rpPintaSug();
  try { const r = (await procurarMusicas(q)).slice(0, 5); if (vez !== RP.vez) return; RP.ls = r; RP.msg = r.length ? '' : 'Não achei no Spotify.'; }
  catch (x) { if (vez !== RP.vez) return; RP.ls = []; RP.msg = !window.claude || x?.code === 'sem' ? WEB ? erroSp({ code: 'sem' }) : 'Nesta visualização não dá para procurar no Spotify.' : erroSp(x); }
  rpPintaSug();
}
document.addEventListener('input', e => { if (e.target.id !== 'i-rep') return; const q = e.target.value.trim(); clearTimeout(RP.t); if (q === RP.q) return; if (!q) return void rpSorteia(); RP.vez++; if (q.length > 2) RP.t = setTimeout(() => rpBusca(q), 650); });
const rpLista = () => Object.keys(MOMENTO).map(k => [MOMENTO[k][0], rpDo(k)[0]]).filter(x => x[1]).map(([n, m]) => `${n}: ${m.t}${m.a ? `, ${m.a}` : ''}`).join('\n');
async function rpPoe(m) {
  if (!podeGrupo()) return avisar(estadoGrupo());
  const ok = await porItem('louvor', { id: novoId(), ts: Date.now(), t: m.t, a: m.a || '', url: m.url || '', uri: m.uri || '', mo: RP.m, sm: semK() });
  avisar(ok ? `“${m.t}” entrou em ${MOMENTO[RP.m][0]}.` : 'Não consegui salvar agora.'); desenhar();
}
const REP = {
  mom: async k => { try { soa(k); } catch {} RP.m = RP.m === k ? '' : k; RP.ls = null; RP.msg = ''; RP.q = ''; RP.vez++; delete U.campos['i-rep']; if (RP.m) RP.v = await versos(MOMENTO[k][1]); rpPinta(); $(`[data-a="mom:${k}"]`)?.focus({ preventScroll: true }); if (!RP.m) return; $('#mom')?.scrollIntoView({ block: 'nearest', behavior: parado() ? 'auto' : 'smooth' }); rpSorteia(); },
  rptroca: () => rpSorteia(), rpouve: i => tocar(RP.ls[+i]), rppoe: i => rpPoe(RP.ls[+i]), rpmao: () => rpPoe({ t: RP.q }),
  rpcopia: async () => { try { await navigator.clipboard.writeText('Repertório da semana\n' + rpLista()); avisar('Lista copiada.'); } catch { avisar('Não consegui copiar nesta visualização.'); } },
  rpmural: async () => { if (!podeGrupo()) return avisar(estadoGrupo()); if (!meuNome()) return avisar('Escreva seu nome no perfil para o grupo saber quem compartilhou.'); avisar(await porItem('mural', { id: novoId(), ts: Date.now(), tipo: 'pensamento', txt: 'Repertório da semana\n' + rpLista() }) ? 'O repertório está no mural.' : 'Não consegui publicar agora.'); },
};
