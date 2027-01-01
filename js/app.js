// Telas do app. Cada aba é uma função que devolve HTML; os cliques passam por data-a.
const I = {
  inicio: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z', ler: 'M12 6Q8 3 3 4v15q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v15', estudar: 'M10 3a7 7 0 100 14 7 7 0 000-14zM15.500 15.500L21 21',
  tempo: 'M3 12h18M6 8v8M12 5v14M18 8v8', mapa: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15', apostolos: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21q0-7 7-7t7 7M16 4a4 4 0 010 7M18 14q4 1 4 7', jogar: 'M7 8h10q5 0 5 6t-4 5l-3-3H9l-3 3q-4 1-4-5t5-6zM8 11v4M6 13h4M16 12h.1M18 14h.1',
  ranking: 'M8 21h8M12 17v4M6 4h12v5a6 6 0 01-12 0zM6 6H2q0 6 5 6M18 6h4q0 6-5 6', louvor: 'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z', mural: 'M4 4h16v12H10l-6 5z',
  plano: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8.500 15l2.500 2.500 4.500-4.500',
  devocional: 'M3 18h18M6 18a6 6 0 0112 0M12 4v4M4 9l2 2M20 9l-2 2M8 22h8',
  chat: 'M3 5h13v9H9l-4 4v-4H3zM19 9h2v9h-2v3l-3-3h-5',
  acessos: 'M3 21V8h4v3h3V8h4v3h3V8h4v13zM9.500 21v-4a2.500 2.500 0 015 0v4',
  sol: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', lua: 'M20 14A8 8 0 0110 4a8 8 0 1010 10z', x: 'M5 5l14 14M19 5L5 19',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const ABAS = [['inicio', 'Home'], ['devocional', 'Devocional'], ['plano', 'Plano'], ['ler', 'Ler'], ['estudar', 'Estudar'], ['tempo', 'Tempo'], ['apostolos', 'Apóstolos'], ['jogar', 'Jogar'], ['ranking', 'Ranking'], ['mural', 'Mural'], ['chat', 'Chat'], ['acessos', 'Acessos']];
// o mapa mora dentro da aba Tempo
const dona = a => a === 'mapa' ? 'tempo' : a;
const tempoMapa = a => `<div class="tmp" role="group" aria-label="Tempo">${[['tempo', 'Linha do tempo'], ['mapa', 'Mapa']].map(x => `<a href="#${x[0]}"${x[0] === a ? ' aria-current="page"' : ''}>${ic(x[0])}${x[1]}</a>`).join('')}</div>`;
const CORG = VIDRO;
const TONS = ['#ff4b8b', '#8a5cf2', '#ff7d68', '#7080f5', '#c552dd', '#f7b765'];
const U = { aba: 'inicio', sel: [], livro: null, filtro: '', tempo: 'personagens', apo: null, rk: 'sem', mu: 'todos', busca: '', nota: null, nv: 'minhas', sp: { estado: '', res: null }, campos: {} };
const tela = $('#tela'), dlg = $('#dlg'), barra = $('#barra');
let tAviso;
function avisar(t, ref) { const a = $('#aviso'); a.innerHTML = h(t) + (ref ? ' ' + botRef(ref) : ''); a.hidden = false; clearTimeout(tAviso); tAviso = setTimeout(() => a.hidden = true, 5500); }
const eu = () => ({ nick: meuNome() || 'Você', av: P.av || 'noe' });
const quando = ts => { const m = (Date.now() - ts) / 6e4; return m < 2 ? 'agora' : m < 60 ? `há ${Math.floor(m)} min` : m < 1440 ? `há ${Math.floor(m / 60)} h` : new Date(ts).toLocaleDateString('pt-BR'); };
const saudacao = () => { const n = new Date().getHours(); return n < 5 || n >= 18 ? 'Boa noite' : n < 12 ? 'Bom dia' : 'Boa tarde'; };
const versoDia = () => JOGOS.lacunas[Math.floor((new Date().setHours(12, 0, 0, 0) / 864e5)) % JOGOS.lacunas.length].v;

function ir(aba, topo) { if (location.hash.slice(1) !== aba) { U.topo = 1; location.hash = aba; } else desenhar(topo); }
addEventListener('hashchange', () => desenhar(true));

const TELAS = {
  acessos: () => telaAcessos(), devocional: () => telaDevocional(), plano: () => telaPlano(),
  async inicio() {
    const r = versoDia(), t = await versos(r), jogou = P.dia === diaK(), l = porCod[P.ondeL], lidos = Object.keys(P.lidos).length, nv = Object.values(P.niveis).filter(n => n >= 7).length, ontem = new Date(); ontem.setDate(ontem.getDate() - 1);
    const seq = [diaK(), diaK(ontem)].includes(P.seqD) ? P.seq : 0, hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    return `<section class="hero"><div class="cx hx">${campoBusca()}<div class="ht"><header class="oi">${avatarSVG(eu().av)}<div><h1>${saudacao()}${meuNome() ? ', ' + h(meuNome().split(' ')[0]) : ''}</h1><p>${hoje[0].toUpperCase() + hoje.slice(1)}</p></div><button class="b s" data-a="perfil">${P.av ? 'Perfil' : 'Escolher avatar'}</button></header>
<figure class="pd vdia">${arte('ler')}<figcaption>Versículo do dia</figcaption><blockquote${t.length > 170 ? ' class="lg"' : ''}>${h(t)}</blockquote><b>${h(nomeRef(r))}<span>Almeida</span></b><div class="ac"><button data-a="contexto:${r}">Ler no capítulo</button><button data-a="promural:${r}">Compartilhar</button><button data-a="copiar:${r}">Copiar</button></div></figure>
<button class="pd tj" data-a="ir:ler">${ic('ler')}<span>${lidos ? 'Continue lendo' : 'Comece a ler'}</span><b>${h(l.n)} ${P.ondeC}</b><span>${lidosDe(l)} de ${l.cap} ${l.cap > 1 ? 'capítulos' : 'capítulo'}</span><i style="--p:${lidosDe(l) / l.cap * 100}%"></i></button>
<button class="pd tj" data-a="${jogou ? 'ir:ranking' : 'jogo:dia'}">${ic('jogar')}<span>Desafio de hoje</span><b>${jogou ? `${P.diaPts} pontos` : '5 perguntas'}</b><span>${jogou ? 'Feito. Veja o ranking' : 'As mesmas para todos'}</span><i style="--p:${jogou ? 100 : 0}%"></i></button>
<dl class="pd num">${[['Dias seguidos', seq], ['Capítulos lidos', lidos], ['Níveis vencidos', nv], ['Pontos', P.xp]].map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div><div class="ros">${rosacea()}</div><p class="dica">Toque em um livro para ler. O vidro dele acende conforme você lê os capítulos.</p></div></section>
<section class="cx mi" id="mi" aria-label="Últimas do mural">${muralInicio()}</section>
<section class="cx gp" id="gp" aria-label="Quem está no grupo">${faixaGrupo()}</section>
<div class="cx st" style="padding-block:0 60px;gap:26px">${atalhos()}</div>`;
  },

  async ler() {
    const l = porCod[P.ondeL], v = versao(P.ver), tv = textoDe(P.ver), c = P.ondeC = Math.min(P.ondeC, l.cap);
    const t = (await texto(tv, l.c))[c - 1], t2 = U.par && !versao(U.par).fora ? (await texto(U.par, l.c))[c - 1] : null, notados = new Set(Object.values(G.minhas).map(n => n.ref));
    const bloco = (t, pri) => t.map((x, i) => { if (!x) return pri ? '' : ''; const r = `${l.c} ${c}:${i + 1}`; return pri ? `<p data-v="${i + 1}" role="button" tabindex="0" class="${P.marca[r] ? 'm' + P.marca[r] : ''}" aria-selected="${U.sel.includes(i + 1)}"><sup>${i + 1}</sup>${h(x)}${notados.has(r) ? '<span class="nt" title="Tem anotação sua"></span>' : ''}</p>` : x ? `<p><sup>${i + 1}</sup>${h(x)}</p>` : ''; }).join('');
    const lido = P.lidos[`${l.c}.${c}`];
    return `<div class="lt"><label>Livro<select id="s-livro">${['AT', 'NT'].map((k, j) => `<optgroup label="${j ? 'Novo' : 'Antigo'} Testamento">${LIVROS.slice(j ? 39 : 0, j ? 66 : 39).map(x => `<option value="${x.c}"${x.c === l.c ? ' selected' : ''}>${x.n}</option>`).join('')}</optgroup>`).join('')}</select></label>
<label>Capítulo<select id="s-cap">${Array.from({ length: l.cap }, (_, i) => `<option${i + 1 === c ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></label>
<label>Tradução<select id="s-ver">${VERSOES.map(x => `<option value="${x.id}"${x.id === v.id ? ' selected' : ''}>${x.n}</option>`).join('')}</select></label></div>
${lerFora().map(f => `<div class="naa"><p><strong>${v === f ? '' : 'Comparar '}${h(l.n)} ${c} ${v === f ? 'na' : 'com a'} ${f.id}</strong>${v === f ? `A ${f.id} abre no YouVersion. Abaixo está o mesmo capítulo na Almeida.` : `A ${f.id} abre no YouVersion, neste mesmo capítulo. Toque em um versículo para abrir só ele.`}</p><a class="b o" href="${linkFora(f, l.c, c)}" target="_blank" rel="noopener">Abrir na ${f.id}</a></div>`).join('')}
<div class="row sp" style="margin:16px 0"><div class="row"><button class="b s" data-a="fonte:-2" aria-label="Diminuir letra">A−</button><button class="b s" data-a="fonte:2" aria-label="Aumentar letra">A+</button><button class="b s" data-a="livro:${l.c}">Sobre o livro</button></div><label style="flex:0 1 260px">Comparar com<select id="s-par"><option value="">Nenhuma</option>${VERSOES.filter(x => x.id !== tv && x.id !== v.id).map(x => `<option value="${x.id}"${x.id === U.par ? ' selected' : ''}>${x.n}</option>`).join('')}</select></label></div>
<h1 style="text-align:center;margin:10px 0 18px">${h(l.n)} ${c}</h1>
${t2 ? `<div class="duas txt" id="txt" style="--fs:${P.fs}px"><h3>${versao(tv).n}</h3><h3>${versao(U.par).n}</h3>${Array.from({ length: Math.max(t.length, t2.length) }, (_, i) => `<div class="vp">${bloco(t.map((x, j) => j === i ? x : ''), 1) || '<p></p>'}${bloco(t2.map((x, j) => j === i ? x : '')) || '<p></p>'}</div>`).join('')}</div>` : `<div style="--fs:${P.fs}px"><div class="txt" id="txt">${bloco(t, 1)}</div></div>`}
<div class="row" style="justify-content:center;margin:26px 0"><button class="b s" data-a="cap:-1">Anterior</button><button class="b ${lido ? 's' : 'g'}" data-a="lido">${lido ? 'Capítulo lido' : 'Marcar como lido (+5)'}</button><button class="b" data-a="cap:1">Próximo</button></div>
<section class="card st"><h2>Procurar na Bíblia</h2><form class="row" data-f="busca"><input id="i-busca" style="flex:1 1 220px" value="${h(U.busca)}" placeholder="Palavra ou referência, como João 3:16" aria-label="Palavra ou referência"><button class="b">Procurar</button></form><div id="res" class="nts">${U.resBusca || ''}</div></section>`;
  },

  async estudar() {
    if (U.livro) return telaLivro(porCod[U.livro]);
    const n = semAcento(U.filtro), gs = [...new Set(LIVROS.map(l => l.g))];
    return `<div class="topo"><h1>Os 66 livros</h1><p>Toque em um livro para ver a época, quem escreveu, para quem, o contexto e fazer a revisão.</p></div>
<label style="max-width:420px;margin-bottom:20px">Achar um livro<input id="i-filtro" value="${h(U.filtro)}" placeholder="Nome do livro"></label>
<div class="st" style="gap:22px">${gs.map(g => { const ls = LIVROS.filter(l => l.g === g && semAcento(l.n).includes(n)); return ls.length ? `<section class="st" style="gap:9px"><h3>${g}</h3><div class="lv">${ls.map(l => `<button data-a="livro:${l.c}" style="--c:${CORG[g]}" >${figura(l.c)}<b>${l.n}</b><small>${l.cap} ${l.cap > 1 ? 'capítulos' : 'capítulo'}</small></button>`).join('')}</div></section>` : ''; }).join('') || '<p class="vz">Nenhum livro com esse nome.</p>'}</div>`;
  },

  async tempo() {
    const cores = ['#e8386f', '#ff4b8b', '#ff7d68', '#f7a765', '#f7b765', '#ff7db0', '#c552dd', '#a65cf0', '#8a5cf2', '#7080f5', '#c0459b'];
    const per = `<div class="st" style="gap:0">${PESSOAS.eras.map((e, i) => `<section class="era" style="--c:${cores[i]}"><i></i><div><h2>${h(e.n)}</h2><p style="margin:5px 0 8px">${h(e.m)} ${e.v.map(botRef).join('')}</p><p class="mute">Livros que contam ou falam a esta época:</p><p>${e.l.map(c => `<button class="ref" data-a="livro:${c}">${porCod[c].n}</button>`).join('')}</p><div class="pe">${e.p.map(p => `<article><h3>${h(p.n)}</h3><p>${h(p.t)}</p>${p.v.map(botRef).join('')}</article>`).join('')}</div></div></section>`).join('')}</div><p class="av1">Jó e Joel não aparecem em um período porque o texto desses livros não diz em que época os fatos aconteceram.</p>`;
    const cr = [...LIVROS].sort((a, b) => a.ano - b.ano), x = a => (a + 1450) / 1550;
    const liv = `<p class="av1" style="margin-bottom:16px">A Bíblia quase nunca informa a data em que um livro foi escrito. Estas datas são estimativas da tradição e de estudiosos, e várias são debatidas. Alguns livros dão marcos no próprio texto, como ${botRef('HAG 1:1')}</p><div class="reg">${cr.map(l => `<button data-a="livro:${l.c}" style="--x:${Math.max(0, Math.min(1, x(l.ano))).toFixed(3)};--c:${CORG[l.g]}">${l.n}<span></span><em>${l.c === 'JOB' || l.c === 'JOL' ? 'incerta' : `c. ${Math.abs(l.ano)} ${l.ano < 0 ? 'a.C.' : 'd.C.'}`}</em></button>`).join('')}</div>`;
    return `${tempoMapa('tempo')}<div class="topo"><h1>Linha do tempo</h1><p>Os personagens seguem a ordem do relato bíblico, com as idades e os anos que o próprio texto informa. Toque em uma cena para ir até a época.</p></div><div class="chips" style="margin-bottom:22px">${[['personagens', 'Personagens e épocas'], ['livros', 'Quando os livros foram escritos']].map(o => `<button data-a="tempo:${o[0]}" aria-pressed="${U.tempo === o[0]}">${o[1]}</button>`).join('')}</div>${U.tempo === 'livros' ? liv : per}`;
  },

  async apostolos() {
    
    if (U.apo !== null) {
      const a = PESSOAS.apostolos[U.apo];
      return `<button class="lk" data-a="apo:">Todos os apóstolos</button><div class="fx cs" style="--c:${TOM_AP[U.apo % 5]};margin:12px 0 22px">${sinal(a.n)}<h1>${h(a.n)}</h1>${a.o ? `<p>Também citado como: ${h(a.o)}</p>` : ''}<p>${h(a.q)}</p><div>${a.v.map(botRef).join('')}</div></div>
<div class="g2"><section class="card"><h2 style="margin-bottom:18px">A história dele na Bíblia</h2><ol class="tr">${a.h.map(x => `<li><h3>${h(x[0])}</h3><p>${h(x[1])}</p>${x[2].map(botRef).join('')}</li>`).join('')}</ol></section><section class="card st"><h2>O que a Bíblia diz do fim</h2><p>${h(a.f[0])}</p><div>${a.f[1].map(botRef).join('')}</div><button class="b v" data-a="notar:${h(a.v[0])}">Anotar</button></section></div>
<div class="row sp" style="margin-top:20px"><button class="b s" data-a="apo:${(U.apo + 15) % 16}">Anterior</button><button class="b" data-a="apo:${(U.apo + 1) % 16}">Próximo</button></div>`;
    }
    const lista = (a, b) => `<div class="ap">${PESSOAS.apostolos.slice(a, b).map((x, i) => `<button data-a="apo:${a + i}" style="--c:${TOM_AP[(a + i) % 5]}">${sinal(x.n)}<b>${h(x.n)}</b><span>${FEITO[x.n][0]}</span><small>${h(nomeRef(FEITO[x.n][1]))}</small></button>`).join('')}</div>`;
    return `<div class="topo"><h1>Os apóstolos</h1><p>Só o que está escrito na Bíblia, com a referência em cada fato. Quando o texto não conta algo, está dito.</p></div><section class="st" style="margin-bottom:28px"><h2>Os doze</h2>${lista(0, 12)}</section><section class="st"><h2>Depois dos doze</h2><p class="mute">Matias tomou o lugar de Judas. Paulo e Barnabé são chamados de apóstolos em ${botRef('ACT 14:14')} e Tiago, irmão do Senhor, aparece junto deles em ${botRef('GAL 1:19')}</p>${lista(12, 16)}</section>`;
  },

  async jogar() {
    document.body.dataset.jogo = Q ? '1' : '';
    if (Q) return telaPartida();
    return `<div class="topo"><h1>Jornada de níveis</h1><p>Acerte 7 de 10 para abrir o próximo nível. A cada 10 níveis, abrem mais 10.</p></div>
${mapaNv()}
${mlEntrada()}<h2 style="margin-bottom:12px">Outros jogos</h2><div class="g3 jg">${[['dia', '#c4142f', 'Desafio de hoje', P.dia === diaK() ? `Feito: ${P.diaPts} pontos` : 'As mesmas 5 perguntas para todos'], ['quem', '#7a1f8f', 'Quem sou eu?', 'Menos pistas, mais pontos'], ['lacuna', '#1d3fd6', 'Complete o versículo', 'Ache a palavra que falta'], ['ordem', '#14713a', 'Coloque em ordem', 'Organize os acontecimentos'], ['memoria', '#b4500f', 'Pares da memória', 'Junte personagem e pista'], ['erros', '#0a6f8f', 'Revisar meus erros', `${Object.keys(P.err).length} para revisar`]].map(j => `<button data-a="jogo:${j[0]}">${j[2]}<small>${j[3]}</small></button>`).join('')}</div>`;
  },

  async ranking() {
    const ps = { ...G.pontos }, k = U.rk; if (P.xp) ps[G.uid || 'eu'] = meusPontos();
    const val = p => +(k === 'sem' ? p.sem === semK() ? p.semXp : 0 : k === 'dia' ? p.dia === diaK() ? p.diaPts : 0 : p.xp) || 0;
    const ls = Object.entries(ps).filter(([, p]) => p && typeof p === 'object').map(([u, p]) => ({ u, p, v: val(p) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v), meu = G.uid || 'eu', nome = x => h(nomeDe(x.u) || (x.u === meu ? 'Você' : 'Alguém do grupo'));
    return `<div class="topo"><h1>Ranking</h1><p>${estadoGrupo()}</p></div><div class="chips" style="margin-bottom:20px">${[['sem', 'Esta semana'], ['dia', 'Desafio de hoje'], ['geral', 'Geral']].map(o => `<button data-a="rk:${o[0]}" aria-pressed="${k === o[0]}">${o[1]}</button>`).join('')}</div>
${podio(ls, nome)}
${ls.length ? `<ol class="rk">${ls.map((x, i) => `<li class="${x.u === meu ? 'eu2' : ''}" style="--p:${x.v / ls[0].v * 100}%"><span>${i + 1}º</span>${avatarSVG(x.p.av || 'noe')}<div>${nome(x)}<small>${titulo(+x.p.xp || 0)[1]}, nível ${+x.p.nivel || 0} da jornada${x.p.seq > 1 ? `, ${+x.p.seq} dias seguidos` : ''}</small><i class="bp"></i></div><span>${x.v}</span></li>`).join('')}</ol>` : `<div class="vz st" style="justify-items:center"><p>Ninguém pontuou ${k === 'dia' ? 'hoje' : k === 'sem' ? 'nesta semana' : 'ainda'}. A primeira posição está livre.</p><button class="b v" data-a="jogo:dia">Fazer o desafio de hoje</button></div>`}
${comparacao()}
<section class="card st" style="margin-top:24px"><h2>Como os pontos funcionam</h2><p>Cada pergunta nova vale de 10 a 50 pontos, conforme o nível, com bônus por acertos seguidos. As perguntas do topo de Jogar valem o mesmo, sem o bônus. Repetir uma pergunta já acertada vale 2. O devocional vale 10, e escrever sua resposta soma mais 10. Cada dia concluído no plano de leitura vale 10. O desafio de hoje vale 20 por acerto e só pode ser feito uma vez. O ranking da semana recomeça na segunda-feira.</p><p class="mute">Títulos: ${TITULOS.map(t => `${t[1]} (${t[0].toLocaleString("pt-BR")})`).join(', ')}.</p></section>`;
  },

  async louvor() {
    const ls = itensDe('louvor').map(m => ({ ...m, n: contaAmem(m.id) })).sort((a, b) => b.n - a.n || b.ts - a.ts), con = U.sp.estado === 'ok', p = podeGrupo();
    return `<div class="topo"><h1>Louvor</h1><p>A playlist do grupo: todos sugerem, todos escutam.</p></div>
<section class="sp1"><h2>${WEB ? 'Ouvir com o grupo' : 'Conectar o Spotify'}</h2>${WEB ? `<ul class="ouv"><li><b>Pelo YouTube</b><p>Cole o link do louvor. A música inteira toca aqui dentro, sem precisar de conta.</p></li><li><b>Pelo Spotify</b><p>Cole o link da música. Sem entrar na conta, toca só uma prévia.</p><a class="b v" href="https://accounts.spotify.com/pt-BR/login?continue=https%3A%2F%2Fopen.spotify.com%2F" target="_blank" rel="noopener">Entrar no Spotify</a></li></ul><h3>Playlist do grupo no Spotify</h3>` : ''}
${G.lista ? `<p>A playlist do grupo está conectada.</p><div class="row"><a class="b o" href="${h(G.lista)}" target="_blank" rel="noopener">Abrir a playlist no Spotify</a></div>` : '<p>Crie uma playlist no Spotify, convide o grupo como colaborador e cole o link aqui. Assim todos adicionam e escutam a mesma lista.</p>'}
${G.edita || !G.db ? `<form class="row" data-f="lista"><input id="i-lista" type="url" style="flex:1 1 260px" value="${h(U.campos['i-lista'] ?? G.lista)}" placeholder="https://open.spotify.com/playlist/…" aria-label="Link da playlist do grupo"><button class="b g">Conectar playlist</button></form>` : ''}
${WEB ? '' : `<div class="row"><button class="b ${con ? 's' : 'o'}" data-a="spotify">${con ? 'Meu Spotify está ligado' : U.sp.estado === 'indo' ? 'Conectando…' : 'Entrar com meu Spotify'}</button><button class="b s" data-a="vincula">Vincular minha conta</button><span class="mute">${U.sp.html && !U.sp.conta ? U.sp.html : h(U.sp.msg || 'Com ele você procura músicas e ouve prévias aqui dentro.')}</span></div>`}
${con ? `<form class="row" data-f="procura"><input id="i-procura" style="flex:1 1 220px" placeholder="Música ou artista" aria-label="Procurar no Spotify"><button class="b g">Procurar</button></form>${U.sp.res ? `<ul class="mus">${U.sp.res.map((m, i) => `<li><div><b>${h(m.t)}</b><span style="color:var(--mute)">${h(m.a)}</span></div><button class="b" data-a="addsp:${i}">Adicionar</button><button class="b g" data-a="tocar:busca:${i}">Ouvir aqui</button></li>`).join('') || '<li>Nada encontrado.</li>'}</ul>` : ''}` : ''}</section>
<div class="g2" style="margin-top:22px"><section class="st"><h2>Músicas do grupo</h2>${ls.length ? `<ul class="mus">${ls.map(m => `<li><div><b>${h(m.t)}</b><span class="mute">${h(m.a)}${m.a ? ', ' : ''}por ${h(quem(m.u).nick)}</span></div>${p ? `<button class="b s" data-a="amem:${h(m.id)}" aria-pressed="${!!G.amens[G.uid]?.ids?.[m.id]}">${G.amens[G.uid]?.ids?.[m.id] ? '♥' : '♡'} ${m.n}</button>` : ''}<button class="b g" data-a="tocar:louvor:${h(m.id)}">Ouvir aqui</button>${con && m.uri ? `<button class="b s" data-a="salvasp:${h(m.uri)}">Salvar</button>` : ''}${m.u === G.uid || G.edita ? `<button class="lk" data-a="tira:louvor:${h(m.u)}:${h(m.id)}">Tirar</button>` : ''}</li>`).join('')}</ul>${con ? '<button class="b" data-a="gerasp">Criar playlist com estas músicas (Spotify Premium)</button>' : ''}` : '<p class="vz">Nenhuma música ainda. Sugira a primeira.</p>'}</section>
<section class="card st"><h2>Sugerir uma música</h2>${p ? '<form class="st" data-f="musica"><label>Nome da música<input id="i-mus" required maxlength="120"></label><label>Artista<input id="i-art" maxlength="120"></label><label>' + (WEB ? 'Link do YouTube ou do Spotify' : 'Link do Spotify') + ' (opcional)<input id="i-link" type="url" placeholder="' + (WEB ? 'https://youtu.be/…' : 'https://open.spotify.com/track/…') + '"></label><button class="b v">Adicionar para todos</button></form>' : `<p>${estadoGrupo()}</p>`}</section></div>`;
  },

  async mural() {
    const ls = itensDe('mural').filter(m => U.mu === 'todos' || m.tipo === U.mu), p = podeGrupo(), rot = { versiculo: 'Versículo', musica: 'Música', pensamento: 'Pensamento' }, tp = U.mt || 'versiculo';
    return `<div class="topo"><h1>Mural</h1><p>Um versículo, uma música ou um pensamento para todo o grupo.</p></div>
<section class="card st" style="margin-bottom:24px">${p ? `<div class="chips">${Object.keys(rot).map(k => `<button data-a="mt:${k}" aria-pressed="${tp === k}">${rot[k]}</button>`).join('')}</div><form class="st" data-f="mural">${meuNome() ? `<p class="quem">${avatarSVG(eu().av, false)}<span>Publicando como <b>${h(meuNome())}</b></span></p>` : '<label>Seu nome<input id="i-mnome" maxlength="24" required placeholder="Aparece junto do que você compartilhar"></label>'}${tp === 'versiculo' ? '<label>Versículo<input id="i-mref" type="search" autocomplete="off" required maxlength="160" placeholder="João 3:16, ou um trecho do versículo"></label><div id="mv" class="mm" aria-live="polite">' + (vs.nota ? '' : listaVer()) + '</div><label>Quer acrescentar algo? (opcional)<textarea id="i-mtxt" maxlength="800"></textarea></label>' : tp === 'musica' ? '<label>Nome da música<input id="i-mmus" type="search" autocomplete="off" required maxlength="160" placeholder="Bondade de Deus"></label><div id="mm" class="mm" aria-live="polite">' + listaMus() + '</div><label>Por que você indica? (opcional)<textarea id="i-mtxt" maxlength="800"></textarea></label>' : '<label>Seu pensamento<textarea id="i-mtxt" required maxlength="1500"></textarea></label>'}<div><button class="b v">Publicar no mural</button></div></form>` : `<p>${estadoGrupo()}</p>`}</section>
<div class="chips" style="margin-bottom:16px">${[['todos', 'Tudo'], ['versiculo', 'Versículos'], ['musica', 'Músicas'], ['pensamento', 'Pensamentos']].map(o => `<button data-a="mu:${o[0]}" aria-pressed="${U.mu === o[0]}">${o[1]}</button>`).join('')}</div>
${ls.length ? `<div class="mu">${ls.map(cartaoMural).join('')}</div>` : '<p class="vz">O mural está vazio. A primeira mensagem pode ser sua.</p>'}`;
  },
};

function telaLivro(l) {
  const i = LIVROS.indexOf(l);
  return `<button class="lk" data-a="livro:">Todos os livros</button><div class="fx lvt" style="--c:${CORG[l.g]};margin:12px 0 22px">${ilustra(l)}<h1>${l.n}</h1><p>${h(l.tema)}. ${l.cap} ${l.cap > 1 ? 'capítulos' : 'capítulo'}, ${l.g}.</p><div class="row"><button class="b o" data-a="lerl:${l.c}">Ler ${l.n}</button><button class="b v" data-a="revisar:${l.c}">Fazer a revisão</button><button class="b s" data-a="notar:${l.c} 1:1">Anotar</button></div>${legenda(l)}</div>
<div class="g2"><section class="card st"><h2>No texto bíblico</h2><dl class="i"><div><dt>Quem escreveu, segundo o próprio texto</dt><dd>${h(l.provat)} ${l.prova ? botRef(l.prova) : ''}</dd></div><div><dt>Para que serve o livro</dt><dd>${h(l.prop)}</dd></div><div><dt>Contexto</dt><dd>${h(l.ctx)}</dd></div><div><dt>Versículo-chave</dt><dd>${botRef(l.chave)}</dd></div><div><dt>Ligação com Jesus</dt><dd>${ligaRefs(l.cristo)}</dd></div><div><dt>Você sabia?</dt><dd>${ligaRefs(l.cur)}</dd></div></dl></section>
<div class="st"><section class="card fora st"><h2>Autor, época e lugar</h2><p class="mute">Estes dados vêm da tradição e de estudiosos. Quando a Bíblia informa, está no quadro “No texto bíblico”.</p><dl class="i"><div><dt>Autor</dt><dd>${h(l.aut)}</dd></div><div><dt>Época em que foi escrito</dt><dd>${h(l.data)}</dd></div><div><dt>Onde</dt><dd>${h(l.loc)}</dd></div><div><dt>Para quem</dt><dd>${h(l.para)}</dd></div></dl></section>
<section class="card st"><h2>Como o livro se divide</h2><ul class="est">${l.estr.map(x => `<li>${h(x)}</li>`).join('')}</ul></section></div></div>
<div class="row sp" style="margin-top:20px">${i ? `<button class="b s" data-a="livro:${LIVROS[i - 1].c}">${LIVROS[i - 1].n}</button>` : '<span></span>'}${i < 65 ? `<button class="b" data-a="livro:${LIVROS[i + 1].c}">${LIVROS[i + 1].n}</button>` : ''}</div>`;
}
// transforma (Gl 3:16; Mt 1:5) em botões que abrem o versículo
function ligaRefs(s) {
  return h(s).replace(/((?:[1-3])?[A-ZÊÉ][a-zêéô]{1,2}) (\d+):(\d+)(?:-(\d+))?/g, (m, a, c, v, f) => { const l = LIVROS.find(x => x.a === a); return l && +c <= l.cap ? `<button class="ref" data-ref="${l.c} ${c}:${v}${f ? '-' + f : ''}">${m}</button>` : m; });
}
// só no site: links do YouTube tocam a música inteira aqui dentro, sem conta
const ytId = u => WEB ? String(u || '').match(/^https:\/\/(?:(?:www|m|music)\.)?(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/)|youtu\.be\/)([\w-]{11})(?![\w-])/)?.[1] || '' : '';
const linkMusica = m => ytId(m.url) ? 'https://www.youtube.com/watch?v=' + ytId(m.url) : /^https:\/\/(open\.spotify\.com|spotify\.link)\//.test(m.url || '') ? m.url : 'https://open.spotify.com/search/' + encodeURIComponent(`${m.t} ${m.a || ''}`.trim());
function estadoGrupo() {
  if (!G.pronto) return 'O grupo ainda não carregou. Enquanto isso, o que você fizer fica guardado neste aparelho.';
  if (podeGrupo()) return meuNome() ? `Seus pontos contam para o grupo como ${h(meuNome())}.` : 'Escreva seu nome no perfil, no alto da tela, para o grupo saber quem é você no ranking.';
  if (WEB) return 'O grupo ainda não respondeu. Seu progresso fica neste aparelho enquanto isso.';
  return 'Você está vendo o grupo sem poder publicar. Para entrar na competição e compartilhar, peça a quem criou o app um convite por e-mail como Editor. Enquanto isso, seu progresso fica neste aparelho.';
}

const corMural = { versiculo: '#c2456f', musica: '#7f5fc4', pensamento: '#b8674f' }, oque = { versiculo: 'um versículo', musica: 'uma música', pensamento: 'um pensamento' };
function cartaoMural(m) {
  const p = podeGrupo(), cor = corMural; const q = quem(m.u), j = !!G.amens[G.uid]?.ids?.[m.id]; return `<article style="--c:${cor[m.tipo] || '#8b4a78'}"><div class="q">${avatarSVG(q.av)}<span>${h(q.nick)}<br><span style="font-weight:500">compartilhou ${oque[m.tipo] || 'algo'}, ${quando(+m.ts)}</span></span></div>${m.verso ? `<blockquote>${h(m.verso)}</blockquote>` : ''}${m.ref ? `<b>${h(m.refn || m.ref)}</b>` : ''}${m.txt ? m.tipo === 'pensamento' ? `<blockquote>${h(m.txt)}</blockquote>` : `<p style="white-space:pre-wrap;overflow-wrap:anywhere">${h(m.txt)}</p>` : ''}<div class="row">${p ? `<button data-a="amem:${h(m.id)}" aria-pressed="${j}">Amém ${contaAmem(m.id) || ''}</button>` : ''}${m.tipo === 'musica' ? `<button data-a="tocar:mural:${h(m.id)}">Ouvir aqui</button>` : ''}${m.u === G.uid || G.edita ? `<button data-a="tira:mural:${h(m.u)}:${h(m.id)}">Apagar</button>` : ''}</div></article>`; 
}
// versículo do mural: aceita livro, capítulo, referência completa ou um trecho, e mostra o texto antes de publicar
const vs = { nota: false, q: '', r: '', txt: '', livros: [], res: null, msg: '', vez: 0, t: 0 };
const zeraVer = () => { clearTimeout(vs.t); Object.assign(vs, { q: '', r: '', txt: '', livros: [], res: null, msg: '', vez: vs.vez + 1 }); };
function listaVer() {
  if (vs.r) return `<figure class="pv"><blockquote>${h(vs.txt)}</blockquote><figcaption><b>${h(nomeRef(vs.r))}</b> ${h(versao(textoDe(P.ver)).n)}</figcaption></figure>${vs.nota ? '' : '<p class="mute">Assim vai aparecer no mural. Publique só o versículo ou acrescente algo abaixo.</p>'}`;
  const l = vs.livros.length ? `<div class="row">${vs.livros.map(x => `<button type="button" class="lvr" data-a="mlivro:${x.c}">${h(x.n)}</button>`).join('')}</div>` : '';
  const v = vs.res?.length ? `<div class="mm rola">${vs.res.map(([ref, t]) => `<button type="button" data-a="mver:${ref}"><span><b>${h(nomeRef(ref))}</b>${h(t)}</span></button>`).join('')}</div>` : '';
  return l + v + (vs.msg ? `<p class="mute">${h(vs.msg)}</p>` : l || v ? '' : '<p class="mute">Comece a escrever e o versículo aparece aqui.</p>');
}
const campoVer = () => $(vs.nota ? '#n-ref' : '#i-mref');
const pintaVer = () => { const e = $(vs.nota ? '#n-mv' : '#mv'); if (e) e.innerHTML = vs.nota && !vs.q ? '' : listaVer(); };
// a mesma busca serve ao mural e às anotações; ao trocar de lugar, recomeça
const usaVer = nota => { if (vs.nota !== nota) { zeraVer(); vs.nota = nota; } };
async function buscaVer(q) {
  clearTimeout(vs.t); const vez = ++vs.vez, v = textoDe(P.ver), fim = o => { if (vez === vs.vez) { Object.assign(vs, { q, r: '', txt: '', livros: [], res: null, msg: '' }, o); pintaVer(); } };
  try {
    const r = /\d\s*[:.,]\s*\d/.test(q) && acharRef(q);
    if (r) { const t = await versos(r, v); return fim(!t ? { msg: 'Esse capítulo não tem esse versículo.' } : t.length > 2000 ? { msg: 'Essa passagem é longa demais. Escolha menos versículos.' } : { r, txt: t }); }
    const c = q.match(/^(.*[^\d\s].*?)\s*(\d+)\s*[:.,]?$/), rc = c && acharRef(`${c[1]} ${c[2]}:1`);
    if (rc) { const x = lerRef(rc), t = (await texto(v, x.l))[x.c - 1]; if (t) return fim({ res: t.map((y, i) => [`${x.l} ${x.c}:${i + 1}`, y]) }); }
    const n = semAcento(q), junto = n.replace(/\s+/g, ''), livros = LIVROS.filter(l => semAcento(l.n).replace(/\s+/g, '').startsWith(junto) || semAcento(l.a).replace(/\s+/g, '') === junto || (junto.length > 1 && semAcento(l.n).replace(/^\d\s*/, '').startsWith(n))).slice(0, 8);
    if (n.length < 4 || /\d/.test(n)) return fim(livros.length ? { livros } : { msg: /\d/.test(n) ? 'Não achei essa passagem. Escreva como João 3:16.' : 'Continue escrevendo.' });
    fim({ livros, msg: 'Procurando na Bíblia…' });
    const b = await buscaTudo(q); if (vez !== vs.vez) return; const res = [...(b.tema?.vs || []), ...b.vs].slice(0, 20);
    if (v !== PADRAO) for (const x of res) x[1] = await versos(x[0], v);
    fim({ livros, res, msg: res.length || livros.length ? '' : 'Não achei nada com essas palavras. Tente outras ou a referência, como João 3:16.' });
  } catch (e) { console.error(e); fim({ msg: 'Não consegui carregar o texto agora. Verifique a internet e tente de novo.' }); }
}
// música do mural: escreve o nome, o Spotify responde e a primeira já vem escolhida
const ms = { q: '', res: null, i: 0, msg: '', vez: 0, t: 0 };
const zeraMus = () => { clearTimeout(ms.t); Object.assign(ms, { q: '', res: null, i: 0, msg: '', vez: ms.vez + 1 }); };
function listaMus() {
  if (ms.msg) return `<p class="mute">${h(ms.msg)}</p>`;
  if (!ms.res) return '<p class="mute">Escreva o nome e escolha a música que o Spotify encontrar.</p>';
  return ms.res.map((m, i) => `<button type="button" data-a="mmus:${i}" aria-pressed="${i === ms.i}"><span><b>${h(m.t)}</b>${h(m.a)}</span><em>${i === ms.i ? 'Escolhida' : 'Escolher'}</em></button>`).join('');
}
const pintaMus = () => { const e = $('#mm'); if (!e) return; const f = e.contains(document.activeElement) ? document.activeElement.dataset.a : ''; e.innerHTML = listaMus(); if (f) $$('button', e).find(b => b.dataset.a === f)?.focus(); };
async function buscaMus(q) {
  clearTimeout(ms.t); const vez = ++ms.vez; Object.assign(ms, { q, res: null, i: 0, erro: false, msg: 'Procurando no Spotify…' }); pintaMus();
  try {
    const res = (await procurarMusicas(q)).slice(0, 6); if (vez !== ms.vez) return;
    ms.res = res.length ? res : null; ms.msg = res.length ? '' : 'O Spotify não encontrou essa música. Tente incluir o nome de quem canta.';
  } catch (e) { if (vez !== ms.vez) return; ms.erro = true; ms.msg = (e?.code === 'sem' && !WEB ? 'Nesta visualização não dá para procurar no Spotify.' : erroSp(e)) + ' Se preferir, publique só com o nome.'; }
  pintaMus();
}
function muralInicio() {
  const ls = itensDe('mural'), v = ls.slice(0, 3);
  return `<div class="row sp"><h2>Compartilhado no mural</h2><div class="row"><button class="b v" data-a="ir:mural">Compartilhar algo</button>${ls.length > 3 ? `<button class="b s" data-a="ir:mural">Ver tudo (${ls.length})</button>` : ''}</div></div>
${v.length ? `<div class="mu n${v.length}">${v.map(cartaoMural).join('')}</div>` : `<p class="vz">${G.pronto ? 'Ninguém compartilhou nada ainda. O que for publicado no mural aparece aqui, com o nome de quem enviou.' : 'O que o grupo publicar no mural aparece aqui, com o nome de quem enviou.'}</p>`}`;
}
// no início só o mural é refeito, para a rosácea não piscar a cada mensagem do grupo
function redesenha() {
  if (U.aba === 'chat') return chPinta(); const e = U.aba === 'inicio' && $('#mi'); if (!e) return desenhar();
  const f = e.contains(document.activeElement) ? document.activeElement.dataset.a : ''; e.innerHTML = muralInicio(); { const g = $('#gp'); if (g) { const r = $('.gpl', g).scrollLeft; g.innerHTML = faixaGrupo(); $('.gpl', g).scrollLeft = r; } } for (const k of ['ranking', 'mural', 'chat']) { const c = $('.aba .c-' + k); if (c) c.innerHTML = CENA[k](); } if (f) $$('[data-a]', e).find(b => b.dataset.a === f)?.focus({ preventScroll: true });
}

const joga = p => Promise.resolve(p).catch(() => avisar('Não consegui abrir as perguntas. Verifique a internet e tente de novo.'));
async function telaPartida() {
  if (Q.tipo === 'mil') return telaMil();
  const sair = `<div class="row sp"><h1 style="font-size:24px">${h(Q.nome)}</h1><button class="lk" data-a="sair">Sair do jogo</button></div>`;
  if (Q.fim) {
    const n = Q.ps?.length, passou = Q.tipo === 'nivel' && Q.certas >= 7;
    return `<div class="qz"><section class="fx fim" style="--c:${passou || Q.tipo !== 'nivel' ? '#c2456f' : '#7f5fc4'}"><div style="width:110px">${avatarSVG(eu().av)}</div><h1>${Q.tipo === 'nivel' ? passou ? Q.n % 10 ? `${nomeNv(Q.n)} concluído` : `Etapa ${etapaDe(Q.n)} completa` : 'Quase lá' : 'Fim de jogo'}</h1><p class="n">+${Q.pts}</p><p>${n ? `${Q.certas} de ${n} certas.` : `Todos os pares. Tentativas: ${Q.jog}.`} ${Q.tipo === 'nivel' && !passou ? 'Você precisa de 7 para abrir o próximo nível.' : passou && Q.n % 10 === 0 ? `Mais 10 níveis foram abertos: ${ETAPAS[temaEt(etapaDe(Q.n) + 1)][0]}.` : ''}</p><div class="row" style="justify-content:center">${passou ? `<button class="b o" data-a="nivel:${Q.n + 1}">${Q.n % 10 ? `Ir para ${nomeNv(Q.n + 1)}` : `Começar a etapa ${etapaDe(Q.n) + 1}`}</button>` : Q.tipo === 'nivel' ? `<button class="b o" data-a="nivel:${Q.n}">Tentar de novo</button>` : Q.tipo === 'livro' ? `<button class="b o" data-a="livro:${Q.b}">Voltar ao livro</button>` : Q.tipo !== 'dia' ? `<button class="b o" data-a="jogo:${Q.tipo}">Jogar de novo</button>` : ''}<button class="b s" data-a="verrank">Ver ranking</button><button class="b s" data-a="sair">Outros jogos</button></div></section></div>`;
  }
  if (Q.tipo === 'ordem') {
    return `<div class="qz">${sair}<p>Coloque do primeiro ao último, na ordem do relato bíblico.</p><div class="op">${Q.o.map((x, i) => `<div class="card row sp" style="padding:10px 14px;flex-wrap:nowrap;${Q.feito ? `background:var(--${x === i ? 'okbg' : 'nobg'})` : ''}"><b>${i + 1}. ${h(Q.e[x][0])}</b>${Q.feito ? '' : `<span class="row" style="flex-wrap:nowrap"><button class="b s" data-a="mov:${i}:-1" ${i ? '' : 'disabled'} aria-label="Subir">↑</button><button class="b s" data-a="mov:${i}:1" ${i < Q.o.length - 1 ? '' : 'disabled'} aria-label="Descer">↓</button></span>`}</div>`).join('')}</div>${Q.feito ? `<section class="ex ${Q.pts ? 'sim' : 'nao'}"><h3>${Q.pts ? `Ordem certa: +${Q.pts} pontos` : 'Ainda não é essa a ordem'}</h3><p>A sequência no texto é:</p><ol>${Q.e.map(e => `<li>${h(e[0])} ${botRef(e[1])}</li>`).join('')}</ol><button class="b" data-a="jogo:ordem">Outra sequência</button></section>` : '<button class="b v" data-a="conferir">Conferir</button>'}</div>`;
  }
  if (Q.tipo === 'memoria') {
    return `<div class="qz">${sair}<p>Junte cada personagem à pista que fala dele. Tentativas: ${Q.jog}.</p>${Q.msg ? `<section class="ex ${Q.msg.ok ? 'sim' : 'nao'}"><p>${h(Q.msg.t)}</p>${Q.msg.v ? `<div>${botRef(Q.msg.v)}</div>` : '<button class="b" data-a="memok">Continuar</button>'}</section>` : ''}<div class="mem">${Q.c.map((c, i) => { const ok = Q.ok.includes(c.k), ab = ok || Q.ab.includes(i); return `<button class="${ok ? 'ok' : ab ? 'ab' : ''}" data-a="virar:${i}" aria-label="${ab ? h(c.t) : `Carta ${i + 1}, fechada`}">${ab ? h(c.t) : '?'}</button>`; }).join('')}</div></div>`;
  }
  const p = Q.ps[Q.i], r = Q.resp, certa = r === p.r, [v, trad] = r !== null ? await versoJogo(p.v) : ['', ''];
  return `<div class="qz">${sair}<div class="pg" role="progressbar" aria-valuenow="${Q.i + 1}" aria-valuemax="${Q.ps.length}" aria-label="Progresso"><i style="width:${(Q.i + (r !== null ? 1 : 0)) / Q.ps.length * 100}%"></i></div><p class="mute">Pergunta ${Q.i + 1} de ${Q.ps.length}. ${Q.pts} pontos${Q.seguidas > 1 ? `, ${Q.seguidas} acertos seguidos` : ''}.</p><h2>${h(p.q)}</h2>
${p.cit ? `<blockquote class="card" style="margin:0;font:19px/1.6 var(--ler)">${h(p.cit)}</blockquote>` : ''}${p.dicas ? `<ol class="card" style="padding-left:42px;font-size:19px">${p.dicas.slice(0, r !== null ? 3 : p.nd).map(d => `<li>${h(d)}</li>`).join('')}</ol>${p.nd < 3 && r === null ? '<button class="b s" data-a="dica">Quero mais uma pista (vale menos)</button>' : ''}` : ''}
<div class="op">${p.o.map((o, i) => `<button data-a="resp:${i}" ${r !== null ? 'disabled' : ''} class="${r !== null ? o === p.r ? 'certa' : o === r ? 'errada' : '' : ''}">${h(o)}</button>`).join('')}</div>
${r !== null ? `<section class="ex ${certa ? 'sim' : 'nao'}" id="ex"><h3>${certa ? `Isso mesmo: +${Q.ganho} pontos` : `A resposta certa é: ${h(p.r)}`}</h3>${certa ? '' : `<p>Você marcou “${h(r)}”.</p>`}<p>${ligaRefs(p.x)}</p><blockquote>${h(v.length > 460 ? v.slice(0, 460).replace(/\s\S*$/, '') + '…' : v)}</blockquote><div class="row">${botRef(p.v)}<span class="mute">${trad}</span></div><div><button class="b" data-a="prox">${Q.i + 1 < Q.ps.length ? 'Próxima pergunta' : 'Ver resultado'}</button></div></section>` : ''}</div>`;
}

// desenha a aba atual, guardando o que está digitado e o foco
let vez = 0;
const campos = () => { $$('input[id],textarea[id]', tela).forEach(e => { if (e.id[0] === 'i') U.campos[e.id] = e.value; }); $$('input[id],textarea[id]', dlg).forEach(e => U.campos[e.id] = e.type === 'checkbox' ? e.checked : e.value); };
async function desenhar(topo) {
  const n = ++vez, a = location.hash === '#mapa' || ABAS.some(x => x[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'inicio', outra = a !== U.aba; campos();
  U.aba = a; if (a !== 'jogar') document.body.dataset.jogo = ''; if (outra) { U.sel = []; }
  let t; try { t = await TELAS[a](); } catch (e) { console.error(e); t = '<div class="vz st" style="justify-items:center"><p>Não consegui carregar esta parte. Verifique a internet.</p><button class="b" data-a="denovo">Tentar de novo</button></div>'; }
  if (n !== vez) return;
  campos(); const f = document.activeElement, fid = tela.contains(f) ? f.id : '', ss = f?.selectionStart;
  tela.className = a === 'inicio' ? 'cheio' : ''; tela.innerHTML = t; $('.topo', tela)?.insertAdjacentHTML('beforeend', cena(a, { ranking: 'corrida', mural: 'varal', louvor: 'palco', chat: 'roda', mapa: 'atlas', plano: 'lampadas' }[a] || '')); if (COR_ABA[a]) { tela.style.setProperty('--f', COR_ABA[a][0]); tela.style.setProperty('--t', COR_ABA[a][1]); } if (a === 'estudar' && !U.livro) { esCentra(true); ES.ate = Math.max(ES.ate, Date.now() + 4500); } if (a === 'inicio') { mostraVidro(P.ondeL, true); if (BZ.r) luzBusca(); };
  $$('input[id],textarea[id]', tela).forEach(e => { if (U.campos[e.id] && !['i-filtro', 'i-busca'].includes(e.id)) e.value = U.campos[e.id]; });
  if (fid && $('#' + fid)) { const e = $('#' + fid); e.focus({ preventScroll: true }); try { e.setSelectionRange(ss, ss); } catch { /* tipo sem seleção */ } }
  U.primeira = 1; doca(a);
  bordas(); recados(); chDepois(); mpLiga(); $('#bt-eu').innerHTML = avatarSVG(eu().av, false) + `<span>${h(meuNome().split(' ')[0] || 'Meu perfil')}</span>`;
  mostrarBarra(); if (topo || U.topo) { U.topo = 0; scrollTo(0, 0); }
}
const lerFora = () => [...new Set([versao(P.ver), U.par && versao(U.par)])].filter(x => x && x.fora);
function mostrarBarra() {
  barra.hidden = !(U.aba === 'ler' && U.sel.length); if (barra.hidden) return;
  const r = refSel(), x = lerRef(r);
  barra.innerHTML = `<b style="flex-basis:100%;text-align:center">${h(nomeRef(r))}</b>${[1, 2, 3].map(i => `<button class="cor" style="--c:${['', '#eed27a', '#b9a2e6', '#f09cbc'][i]}" data-a="marca:${i}" aria-label="Destacar com a cor ${i}"></button>`).join('')}<button data-a="notar:${r}">Anotar</button>${podeGrupo() ? `<button data-a="promural:${r}">Pôr no mural</button>` : ''}<button data-a="copiar:${r}">Copiar</button>${lerFora().map(f => `<a href="${linkFora(f, x.l, x.c, x.a)}" target="_blank" rel="noopener">Ver na ${f.id}</a>`).join('')}<button data-a="solta">Fechar</button>`;
}
const refSel = () => { const s = [...U.sel].sort((a, b) => a - b); return `${P.ondeL} ${P.ondeC}:${s[0]}${s.length > 1 ? '-' + s.at(-1) : ''}`; };

// painéis
let painel = '';
function abrirDlg(n, html) { painel = n; $('#dlg-c').innerHTML = html; if (!dlg.open) dlg.showModal(); }
const fecha = '<button class="rd" style="color:inherit" data-a="fechar" aria-label="Fechar">' + ic('x') + '</button>';
async function verRef(r) {
  const x = lerRef(r), v = textoDe(P.ver), t = (await texto(v, x.l))[x.c - 1];
  if (painel === 'nota') return lerNaBiblia(x);
  abrirDlg('ref', `<div class="row sp"><h2>${h(nomeRef(r))}</h2>${fecha}</div><div class="txt" style="--fs:19px">${t.slice(x.a - 1, x.b).map((s, i) => s ? `<p><sup>${x.a + i}</sup>${h(s)}</p>` : '').join('')}</div><p class="mute">${versao(v).n}</p><div class="row"><button class="b" data-a="contexto:${r}">Ler no contexto</button><button class="b s" data-a="notar:${r}">Anotar</button></div>`);
}
function lerNaBiblia(x) { P.ondeL = x.l; P.ondeC = x.c; U.sel = []; U.alvo = x.a; dlg.close(); salvar(); ir('ler'); setTimeout(() => { const e = $(`#txt [data-v="${x.a}"]`); if (e) { e.scrollIntoView({ block: 'center' }); e.animate([{ background: '#f3a3c3' }, {}], 2200); } }, 500); }
function perfil() {
  const nick = U.campos['p-nick'] ?? P.nick;
  abrirDlg('perfil', `<div class="row sp"><h2>Meu perfil</h2>${fecha}</div><form class="st" data-f="perfil">${G.nomes[G.uid] ? `<p class="quem">${avatarSVG(eu().av, false)}<span><b>${h(G.nomes[G.uid])}</b>${WEB ? 'Nome da sua conta. Você pode mudar em Acessos.' : 'Nome da sua conta Claude. Só você publica com ele.'}</span></p>` : `<label>Seu nome<input id="p-nick" value="${h(nick)}" maxlength="24" placeholder="Como o grupo vai te ver"></label>`}<div class="tons" role="group" aria-label="Tom de pele"><b>Tom de pele</b>${TOM_PELE.map((t, i) => `<button type="button" data-a="tom:${i}" aria-pressed="${(+P.av?.match(/~(\d)$/)?.[1] || 0) === i}" aria-label="${t[0]}" title="${t[0]}" style="--c:${t[1] || PELE[1]}"></button>`).join('')}</div><p style="font-weight:600;font-size:15px">Escolha seu personagem</p><div class="avs">${AVATARES.map(a => `<button type="button" data-a="av:${a.id}" aria-pressed="${(P.av || 'noe').split('~')[0] === a.id}">${avatarSVG(a.id + (P.av?.match(/~\d$/)?.[0] || ''), false)}${a.nome}</button>`).join('')}</div><label class="sw"><input type="checkbox" id="p-bichos" ${P.bichos ? 'checked' : ''}>Mostrar os bichinhos na tela</label><button class="b v">Salvar perfil</button><p class="mute">${P.xp} pontos, ${titulo(P.xp)[1]}. ${Object.keys(P.lidos).length} de 1189 capítulos lidos.</p><button type="button" class="b s" data-a="veracessos">Ver meus dados e acessos</button></form>`);
}
function notas() {
  const n = U.nota || (U.nota = { id: '', ref: refAtual(), txt: '', comp: false }), g = U.nv === 'grupo', ls = g ? itensDe('notas') : Object.values(G.minhas).sort((a, b) => b.ts - a.ts);
  abrirDlg('nota', `<div class="row sp"><h2>${n.id ? 'Editar anotação' : 'Anotar'}</h2>${fecha}</div><form class="st" data-f="nota"><label>Passagem (opcional)<input id="n-ref" value="${h(U.campos['n-ref'] ?? (n.ref ? nomeRef(n.ref) : ''))}" type="search" autocomplete="off" placeholder="João 3:16, ou um trecho do versículo"></label><div id="n-mv" class="mm" aria-live="polite"></div><label>Anotação<textarea id="n-txt" maxlength="4000">${h(U.campos['n-txt'] ?? n.txt)}</textarea></label><label class="sw"><input type="checkbox" id="n-comp" ${(U.campos['n-comp'] ?? n.comp) ? 'checked' : ''} ${podeGrupo() ? '' : 'disabled'}><span>Compartilhar com o grupo<br><span class="mute" style="font-weight:400">${podeGrupo() ? 'Desligado, só você vê.' : 'Disponível para quem participa do grupo como Editor.'}</span></span></label><div class="row"><button class="b v">Salvar</button>${n.id ? '<button type="button" class="b s" data-a="notanova">Nova anotação</button>' : ''}</div></form>
<div class="chips"><button data-a="nv:minhas" aria-pressed="${!g}">Minhas</button><button data-a="nv:grupo" aria-pressed="${g}">Do grupo</button></div><div class="nts">${ls.map(x => `<article>${x.ref ? `<div>${botRef(x.ref)}</div>` : ''}${x.verso ? `<blockquote class="nvs">${h(corta(x.verso, 420))}</blockquote>` : ''}${x.txt ? `<p>${h(x.txt)}</p>` : ''}<div class="row sp"><span class="mute">${g ? h(quem(x.u).nick) + ', ' : x.comp ? 'Compartilhada, ' : 'Só você vê, '}${quando(+x.ts)}</span>${g ? G.edita && x.u !== G.uid ? `<button class="lk" data-a="tira:notas:${h(x.u)}:${h(x.id)}">Tirar</button>` : '' : `<span class="row"><button class="lk" data-a="notaed:${h(x.id)}">Editar</button><button class="lk" data-a="notaap:${h(x.id)}">Apagar</button></span>`}</div></article>`).join('') || `<p class="vz">${g ? 'Ninguém compartilhou anotações ainda.' : 'Suas anotações aparecem aqui.'}</p>`}</div>`);
  const v = $('#n-ref').value.trim(); usaVer(true); v ? buscaVer(v) : zeraVer();
}
const refAtual = () => U.aba === 'ler' ? U.sel.length ? refSel() : `${P.ondeL} ${P.ondeC}:1` : U.aba === 'estudar' && U.livro ? U.livro + ' 1:1' : U.aba === 'apostolos' && U.apo !== null ? PESSOAS.apostolos[U.apo].v[0] : Q?.ps?.[Q.i] && Q.resp !== null ? Q.ps[Q.i].v : '';
const limpaNota = r => { ['n-ref', 'n-txt', 'n-comp'].forEach(k => delete U.campos[k]); U.nota = { id: '', ref: r ?? refAtual(), txt: '', comp: false }; };

// Spotify pelo conector da pessoa
async function spotify(ferr, dados) {
  const mcp = await claude.use('mcp'); if (!mcp) throw { code: 'sem' };
  const r = await mcp.callTool('Spotify', ferr, dados); return r.payload ?? r.structuredContent;
}
const erroSp = e => ({ sem: WEB ? 'Cole o link da música: no YouTube ou no Spotify, toque em Compartilhar e em Copiar link.' : 'Nesta visualização não dá para ligar o Spotify. Use o link da playlist, que funciona para todos.', server_not_connected: 'Ligue o conector do Spotify nas configurações de conectores do Claude e tente de novo.', needs_reauth: 'O acesso ao Spotify venceu. Entre de novo nas configurações de conectores do Claude.', approval_required: 'O Spotify precisa da sua permissão para esta ação.' }[e?.code] || 'O Spotify não respondeu. Tente de novo daqui a pouco.');
const entidades = d => (Array.isArray(d?.entities) ? d.entities : []).filter(x => /^https:\/\/open\.spotify\.com\//.test(x.url || '')).map(x => ({ t: String(x.name || ''), a: (x.creators || []).map(c => c.name).join(', '), url: x.url.split('?')[0], uri: x.uri }));
async function procurarSp(q) { return entidades(await spotify('search', { prompt: q, language: 'pt-BR', limit: 10 })); }

// o pedido precisa dizer que são faixas: só com o nome, o Spotify às vezes devolve apenas playlists (foi o caso de "morada")
const soFaixas = ls => { const v = new Set(); return ls.filter(m => { const k = semAcento(m.t + '|' + m.a); return /^spotify:track:/.test(m.uri || '') && !v.has(k) && v.add(k); }); };
async function procurarMusicas(q) {
  if (WEB) return WEB.faixa(q);
  const n = q.replace(/["“”]/g, '').slice(0, 200), ls = soFaixas(await procurarSp(`Encontre músicas (faixas) com o nome "${n}" ou do artista "${n}"`));
  return ls.length ? ls : soFaixas(await procurarSp(n));
}

// tocador: mostra o app do Spotify dentro da página, fora das abas, para a música seguir enquanto a pessoa lê
let toc = null;
async function tocar(m) {
  tocar.m = m; const cx = $('#toc-c'), est = $('#toc-e'), aviso = t => { est.textContent = t; est.hidden = !t; };
  $('#tocador').hidden = false; minimiza(false); $('#toc-t').textContent = m.a ? `${m.t}, ${m.a}` : m.t; $('#toc-l').href = linkMusica(m); aviso(WEB ? 'Abrindo a música…' : 'Abrindo o Spotify…');
  if (WEB) {
    const id = (m.url || '').match(/open\.spotify\.com\/(?:intl-[\w-]+\/)?track\/([A-Za-z0-9]+)/)?.[1]; $('#toc-s')?.remove(); $('#toc-l').hidden = false; $('#toc-v').hidden = true; const yt = ytId(m.url); $('#toc-l').textContent = yt ? 'Abrir no YouTube' : 'Abrir no Spotify';
    if (yt) { const d = document.createElement('div'); d.id = 'toc-s'; d.innerHTML = `<iframe class="ytf" title="YouTube" src="https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`; cx.append(d); return aviso(''); }
    if (!id) return aviso('Esta música foi escrita sem link. Use “Abrir no Spotify” para procurar.');
    const d = document.createElement('div'); d.id = 'toc-s'; d.innerHTML = `<iframe class="spf" title="Spotify" src="https://open.spotify.com/embed/track/${id}" allow="autoplay; encrypted-media; clipboard-write"></iframe>`; cx.append(d); return aviso('');
  }
  const chamada = { server: 'Spotify', tool: 'search', input: { prompt: m.pede || `Encontre a música (faixa) "${m.t}"${m.a ? ` de ${m.a}` : ''}`.slice(0, 900), language: 'pt-BR', limit: 1 } }, vez = tocar.vez = (tocar.vez || 0) + 1;
  try {
    const embed = window.claude?.use ? await claude.use('embed') : null; if (vez !== tocar.vez) return;
    if (!embed?.render) return $('#toc-l').hidden = false, aviso('O tocador não funciona nesta visualização. Use “Abrir no Spotify”.');
    if (toc) return void await toc.update(chamada);
    const d = document.createElement('div'); d.id = 'toc-s'; d.title = 'Spotify'; cx.append(d);
    const r = await embed.render(d, chamada); if (vez !== tocar.vez && !$('#toc-s')) return void r.remove(); toc = r;
    const estado = s => ($('#toc-l').hidden = s === 'loading' || s === 'live', aviso(s === 'loading' ? 'Abrindo o Spotify…' : s === 'live' ? '' : 'Não consegui abrir o tocador. Ligue o conector do Spotify na sua conta Claude ou use “Abrir no Spotify”.'));
    toc.onStatus(e => estado(e.status)); estado(toc.status);
  } catch (e) { console.error(e); $('#toc-l').hidden = false; aviso('Não consegui abrir o tocador agora. Use “Abrir no Spotify”.'); }
}
const medeToc = new ResizeObserver(() => document.body.style.setProperty('--toc', Math.max($('#tocador').offsetHeight + 8, 130) + 'px')); medeToc.observe($('#tocador'));
function minimiza(m) { $('#tocador').classList.toggle('min', m); const b = $('#toc-m'); b.textContent = m ? '▴' : '▾'; b.setAttribute('aria-expanded', !m); b.setAttribute('aria-label', m ? 'Abrir o tocador' : 'Recolher o tocador'); }

async function poeLouvor(m) { if (!podeGrupo()) return avisar(estadoGrupo()); await porItem('louvor', { id: novoId(), ts: Date.now(), t: m.t, a: m.a, url: m.url, uri: m.uri }) ? avisar(`“${m.t}” entrou na lista do grupo.`) : avisar('Não consegui salvar agora.'); desenhar(); }
const TOM_AP = ['#0f6b7a', '#c2255f', '#6a4bc0', '#c65a2e', '#a4508b'];
const A = {
  compara: u => { if (u !== euId()) U.cmp = u; const c = $('#cmp'); if (c) { c.outerHTML = comparacao(); $('#cmp').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } },
  ...REP, ...ACE, ...GRP, ...LEV, ...DVA, ...PLA, ...MLA,
  plvai: d => plVai(+d, 1), plsug: () => { const e = $('#i-mus') || $('#i-procura') || $('.sp1'); e.scrollIntoView({ block: 'center' }); e.focus?.({ preventScroll: true }); },
  es: d => esVai(ES.i + +d, 1), esvai: i => esVai(+i, 1), esabre: () => A.livro(esLivro().c), espara: () => { ES.para = !ES.para; const b = $('#es-p'); b.setAttribute('aria-label', ES.para ? 'Continuar' : 'Pausar'); $('path', b).setAttribute('d', ES.para ? 'M8 5l11 7-11 7z' : 'M8 5v14M16 5v14'); if (!ES.para) { b.blur(); ES.ate = Date.now() + 1200; } },
  escreve: t => { U.mt = t; desenhar().then(() => { const f = $('[data-f=mural]'); f?.scrollIntoView({ behavior: 'smooth', block: 'center' }); (f && $('#i-mref,#i-mmus,#i-mtxt', f))?.focus({ preventScroll: true }); }); },
  era: async i => { if (U.tempo !== 'personagens') { U.tempo = 'personagens'; await desenhar(); } $$('.era')[i]?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }); },
  jr: i => { if (JR.r !== null) return; JR.r = +i; const p = JR.ps[JR.i]; jrPontua(p); jrPinta('#jr-p'); }, jrprox: () => { JR.i++; JR.r = null; jrPinta('.jo button,.jb button'); }, jrnova: () => { jrSorteia(); jrPinta('.jo button'); },
  tocar: (o, id) => { const m = o === 'busca' ? U.sp.res[+id] : itensDe(o).find(x => x.id === id); if (m) tocar(o === 'mural' ? { t: m.t || m.ref, a: m.a || '', url: m.url } : m); },
  vincula: async () => {
    // esta consulta exige login, e é ela que faz o Claude abrir o pedido de entrada do Spotify
    const v = $('#toc-v'), diz = t => { v.innerHTML = t + ' <button class="b s" data-a="vincula">Tentar de novo</button>'; };
    avisar('Abrindo a entrada do Spotify…');
    try {
      await spotify('get_currently_playing', {}); U.sp.conta = 1; v.innerHTML = '<span>Para ouvir sem sair do app, use “Ouvir prévia”. O botão redondo de play leva para o app do Spotify.</span>'; avisar('Conta do Spotify vinculada.');
      const m = tocar.m; if (m && !$('#tocador').hidden) { toc?.remove(); toc = null; $('#toc-s')?.remove(); tocar(m); }
    } catch (e) {
      const t = e?.code === 'sem' ? 'Nesta visualização não dá para vincular o Spotify.' : 'Falta entrar no Spotify. Abra os <a href="https://claude.ai/customize/connectors" target="_blank" rel="noopener">conectores do Claude</a>, escolha Spotify, entre com sua conta e volte aqui.';
      diz(`<span>${t}</span>`); U.sp.html = t; avisar('O Spotify ainda não está vinculado.');
    } desenhar();
  },
  tocmin: () => minimiza(!$('#tocador').classList.contains('min')),
  tocfim: () => { tocar.vez = (tocar.vez || 0) + 1; toc?.remove(); toc = null; $('#toc-s')?.remove(); $('#tocador').hidden = true; },
  ir, fechar: () => dlg.close(), denovo: () => desenhar(), perfil: () => { delete U.campos['p-nick']; perfil(); },
  fonte: d => { P.fs = Math.max(15, Math.min(32, P.fs + +d)); salvar(); desenhar(); },
  cap: d => { const i = LIVROS.indexOf(porCod[P.ondeL]); P.ondeC += +d; if (P.ondeC < 1) { if (!i) { P.ondeC = 1; return; } P.ondeL = LIVROS[i - 1].c; P.ondeC = LIVROS[i - 1].cap; } else if (P.ondeC > porCod[P.ondeL].cap) { if (i === 65) { P.ondeC = 22; return; } P.ondeL = LIVROS[i + 1].c; P.ondeC = 1; } U.sel = []; salvar(); desenhar(true); },
  lido: () => { const k = `${P.ondeL}.${P.ondeC}`; if (!P.lidos[k]) { P.lidos[k] = 1; pontuar(5); avisar('Capítulo lido: +5 pontos.'); } desenhar(); },
  livro: c => { U.livro = c || null; ir('estudar', true); }, tentab: x => { const e = $('#i-bz'); e.value = x; e.focus({ preventScroll: true }); buscar(x); }, maisb: () => { BZ.mais += 20; const e = $('#b-res'), y = e.scrollTop; e.innerHTML = painelBusca(); e.scrollTop = y; }, livros: () => abrirDlg('livros', `<div class="row sp"><h2>Escolha o livro</h2>${fecha}</div>${listaLivros()}`), lerl: c => { if (dlg.open) dlg.close(); P.ondeL = c; P.ondeC = 1; salvar(); ir('ler', true); }, revisar: c => joga(comeca.livro(c)),
  tempo: t => { U.tempo = t; desenhar(); }, apo: i => { U.apo = i === '' ? null : +i; ir('apostolos', true); }, rk: k => { U.rk = k; desenhar(); }, mu: k => { U.mu = k; desenhar(); }, mt: k => { U.mt = k; desenhar(); }, mlivro: c => { const e = campoVer(); e.value = porCod[c].n + ' '; e.focus(); Object.assign(vs, { q: e.value.trim(), r: '', livros: [], res: null, msg: `Agora escreva o capítulo, de 1 a ${porCod[c].cap}.` }); pintaVer(); }, mver: async (...x) => { const e = campoVer(); e.value = nomeRef(x.join(':')); await buscaVer(e.value); $(vs.nota ? '#n-txt' : '#i-mtxt')?.focus({ preventScroll: true }); }, mmus: i => { ms.i = +i; pintaMus(); },
  nivel: n => joga(comeca.nivel(+n)), etapa: e => { U.et = +e; desenhar(); }, jogo: j => joga(comeca[j]()), sair: () => { Q = null; ir('jogar', true); }, verrank: () => { Q = null; ir('ranking', true); },
  resp: async i => { responder(Q.ps[Q.i].o[+i]); await desenhar(); $('#ex')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, prox: () => { proxima(); desenhar(true); }, dica: () => { Q.ps[Q.i].nd++; desenhar(); },
  mov: (i, d) => { i = +i; const j = i + +d; [Q.o[i], Q.o[j]] = [Q.o[j], Q.o[i]]; desenhar(); }, conferir: () => { Q.feito = true; if (Q.o.every((x, i) => x === i)) { Q.pts = 40; pontuar(40); } desenhar(); },
  virar: i => { virar(+i); desenhar(); }, memok: () => { Q.ab = []; Q.msg = null; desenhar(); },
  marca: c => { const s = [...U.sel]; const r = v => `${P.ondeL} ${P.ondeC}:${v}`, tira = s.every(v => P.marca[r(v)] === +c); s.forEach(v => tira ? delete P.marca[r(v)] : P.marca[r(v)] = +c); U.sel = []; salvar(); desenhar(); },
  solta: () => { U.sel = []; desenhar(); }, notar: r => { limpaNota(r); notas(); },
  copiar: async r => { const t = `${await versos(r, textoDe(P.ver))} (${nomeRef(r)}, ${versao(textoDe(P.ver)).n})`; try { await navigator.clipboard.writeText(t); avisar('Versículo copiado.'); } catch { avisar('Não consegui copiar neste aparelho.'); } },
  promural: r => { usaVer(false); U.mt = 'versiculo'; U.campos['i-mref'] = nomeRef(r); buscaVer(nomeRef(r)); U.sel = []; ir('mural', true); }, contexto: r => lerNaBiblia(lerRef(r)),
  tom: t => { campos(); P.av = (P.av || 'noe').split('~')[0] + (+t ? '~' + t : ''); salvar(); perfil(); desenhar(); },
  av: a => { campos(); P.av = a + (P.av?.match(/~\d$/)?.[0] || ''); salvar(); perfil(); desenhar(); },
  nv: k => { campos(); U.nv = k; notas(); }, notanova: () => { limpaNota(''); notas(); }, notaed: id => { limpaNota(); U.nota = { ...G.minhas[id] }; notas(); }, notaap: async id => { campos(); if (U.nota?.id === id) limpaNota(''); await apagarNota(id); notas(); avisar('Anotação apagada.'); },
  tira: async (c, u, id) => { campos(); await tirarItem(c, u, id); painel === 'nota' && dlg.open ? notas() : redesenha(); }, amem: async id => { const f = trocaAmem(id); await Promise.resolve(); redesenha(); if (await f === false) avisar('Não consegui salvar agora.'); redesenha(); },
  spotify: async () => { if (U.sp.estado === 'indo') return; U.sp = { estado: 'indo' }; desenhar(); try { U.sp.res = await procurarSp('louvor evangélico brasileiro'); U.sp.estado = 'ok'; U.sp.msg = 'Procure uma música e adicione para todos.'; } catch (e) { U.sp = { estado: '', msg: window.claude ? erroSp(e) : erroSp({ code: 'sem' }) }; } desenhar(); },
  addsp: i => poeLouvor(U.sp.res[+i]),
  salvasp: async (...u) => { try { await spotify('save_to_library', { uri: u.join(':') }); avisar('Salva na sua biblioteca do Spotify.'); } catch (e) { avisar(erroSp(e)); } },
  gerasp: async () => { avisar('Pedindo a playlist ao Spotify…'); try { let t = 'Crie uma playlist com estas músicas: '; for (const m of itensDe('louvor')) { const s = `${m.t}${m.a ? ' de ' + m.a : ''}; `; if ((t + s).length > 980) break; t += s; } const d = await spotify('generate_playlist', { prompt: t, language: 'pt-BR' }); const s = JSON.stringify(d || ''); avisar(/PREMIUM_REQUIRED|NOT_SUBSCRIBED/.test(s) ? 'O Spotify só cria a playlist por aqui em contas Premium. Você pode criar a playlist no Spotify e colar o link acima.' : 'Pronto. A playlist está no seu Spotify. Copie o link dela e cole acima para conectar o grupo.'); } catch (e) { avisar(erroSp(e)); } },
};
const F = {
  async busca() {
    const q = $('#i-busca').value.trim(); U.busca = q; if (!q) return; const r = acharRef(q); if (r) { U.resBusca = ''; return lerNaBiblia(lerRef(r)); }
    const v = textoDe(P.ver), n = semAcento(q), res = []; let total = 0;
    for (let i = 0; i < 66; i += 11) {
      const e = $('#res'); if (e) e.textContent = `Procurando… ${Math.round(i / 66 * 100)}%`;
      const ls = LIVROS.slice(i, i + 11), ts = await Promise.all(ls.map(l => texto(v, l.c)));
      ts.forEach((t, k) => t.forEach((c, ci) => c.forEach((x, vi) => { if (semAcento(x).includes(n)) { total++; if (res.length < 60) res.push([`${ls[k].c} ${ci + 1}:${vi + 1}`, x]); } })));
    }
    U.resBusca = `<p><b>${total} ${total === 1 ? 'versículo' : 'versículos'} em ${versao(v).n}</b>${total > 60 ? ', mostrando os 60 primeiros' : ''}</p>` + res.map(([r, x]) => `<article><div>${botRef(r)}</div><p>${h(x)}</p></article>`).join(''); const e = $('#res'); if (e) e.innerHTML = U.resBusca;
  },
  perfil() { if ($('#p-nick')) P.nick = $('#p-nick').value.trim(); P.bichos = $('#p-bichos').checked; P.av ||= 'noe'; Bichos.ligar(P.bichos); $('#gato').hidden = !P.bichos; delete U.campos['p-nick']; salvar(); dlg.close(); desenhar(); avisar(meuNome() ? 'Perfil salvo.' : 'Perfil salvo. Sem nome, o grupo não sabe quem é você.'); },
  async devocional() { const s = await dvSalva(); avisar(s === 10 ? 'Resposta salva: +10 pontos.' : s ? 'Resposta salva nas suas observações.' : 'Escreva sua resposta primeiro.'); desenhar(); },
  async nota() {
    const rt = $('#n-ref').value.trim(), ref = rt ? acharRef(rt) : ''; if (rt && !ref) return avisar('Não achei essa passagem. Escreva como João 3:16.');
    const n = { id: U.nota.id || novoId(), ref, txt: $('#n-txt').value.trim(), comp: $('#n-comp').checked, ts: Date.now() }; if (!n.txt && !ref) return avisar('Escreva a anotação ou escolha um versículo.');
    if (ref) { const v = await versos(ref, textoDe(P.ver)).catch(() => ''); if (v && v.length <= 2000) n.verso = v; }
    limpaNota(''); U.nv = 'minhas'; await salvarNota(n); notas(); if (U.aba === 'ler') desenhar(); avisar(n.comp ? 'Anotação salva e compartilhada com o grupo.' : 'Anotação salva. Só você vê.');
  },
  async nomeconta() { const n = $('#c-nome').value.trim(); if (!n) return; await tentaWeb(() => WEB.trocaNome(n), 'Nome salvo.'); desenhar(); },
  async lista() {
    const u = $('#i-lista').value.trim(), m = u.match(/^https:\/\/open\.spotify\.com\/(?:intl-[\w-]+\/)?playlist\/([A-Za-z0-9]+)(\?[^\s]*)?$/);
    if (u && !m && !/^https:\/\/spotify\.link\/\w+$/.test(u)) return avisar('Cole o link de uma playlist, que começa com https://open.spotify.com/playlist/.');
    if (!G.edita) return avisar(estadoGrupo()); const antes = G.lista; G.lista = u;
    if (await gravar('config/spotify', { url: u })) { delete U.campos['i-lista']; avisar(u ? 'Playlist conectada para todo o grupo.' : 'Playlist desconectada.'); } else { G.lista = antes; avisar('Não consegui salvar o link agora.'); } desenhar();
  },
  async bz() { const q = $('#i-bz').value; if (q.trim() !== BZ.q || BZ.t) await buscar(q); const r = BZ.r; if (!r) return; if (r.ref) return A.contexto(r.vs[0][0]); if (r.cap) return A.contexto(`${r.cap.l} ${r.cap.c}:1`); const n = limpaB(q), l = r.livros.find(l => limpaB(l.n) === n); if (l) return A.lerl(l.c); abreBusca(painelBusca()); $('#b-res button')?.focus(); },
  async procura() { const q = $('#i-procura').value.trim(); if (!q) return; avisar('Procurando no Spotify…'); try { U.sp.res = await procurarMusicas(q); $('#aviso').hidden = true; } catch (e) { avisar(erroSp(e)); } desenhar(); },
  async musica() {
    const m = { id: novoId(), ts: Date.now(), t: $('#i-mus').value.trim(), a: $('#i-art').value.trim(), url: $('#i-link').value.trim() }; if (!m.t) return; if (m.url && !ytId(m.url) && !/^https:\/\/(open\.spotify\.com|spotify\.link)\//.test(m.url)) return avisar(WEB ? 'O link precisa ser do YouTube ou do Spotify.' : 'O link precisa ser do Spotify.');
    ['i-mus', 'i-art', 'i-link'].forEach(k => { $('#' + k).value = ''; delete U.campos[k]; }); avisar(await porItem('louvor', m) ? 'Música adicionada para todos.' : 'Não consegui salvar agora.'); desenhar();
  },
  async mural() {
    const tipo = U.mt || 'versiculo', txt = $('#i-mtxt')?.value.trim() || '', m = { id: novoId(), ts: Date.now(), tipo, txt };
    if (tipo === 'versiculo') {
      usaVer(false); const q = $('#i-mref').value.trim(); if (!q) return; if (q !== vs.q || vs.t) { vs.t = clearTimeout(vs.t) || 0; await buscaVer(q); }
      if (!vs.r) return avisar(vs.res?.length ? 'Escolha um versículo da lista.' : vs.msg || 'Complete a referência, como João 3:16.');
      Object.assign(m, { ref: vs.r, refn: nomeRef(vs.r), verso: vs.txt });
    }
    else if (tipo === 'musica') {
      const q = $('#i-mmus').value.trim(); if (!q) return;
      if (q !== ms.q) { await buscaMus(q); if (ms.res) return avisar('Confira a música escolhida e publique.'); }
      const x = ms.res?.[ms.i]; if (!x && !ms.erro) return avisar(ms.msg);
      if (x) Object.assign(m, { t: x.t, a: x.a, url: x.url, uri: x.uri, ref: x.a ? `${x.t}, ${x.a}` : x.t }); else m.ref = q;
    }
    else if (!txt) return;
    const nome = $('#i-mnome')?.value.trim(); if (!meuNome()) { if (!nome) return avisar('Escreva seu nome para o grupo saber quem compartilhou.'); P.nick = nome; P.av ||= 'noe'; delete U.campos['i-mnome']; salvar(); }
    if (tipo === 'musica') zeraMus(); if (tipo === 'versiculo') zeraVer(); ['i-mref', 'i-mmus', 'i-mtxt'].forEach(k => { const e = $('#' + k); if (e) e.value = ''; delete U.campos[k]; }); avisar(await porItem('mural', m) ? 'Publicado no mural.' : 'Não consegui publicar agora.'); desenhar();
  },
};
document.addEventListener('click', e => {
  const r = e.target.closest('[data-ref]'); if (r) return void verRef(r.dataset.ref);
  const b = e.target.closest('[data-a]'); if (b && !b.disabled) { const [a, ...x] = b.dataset.a.split(':'); if (a === 'notar' || a === 'copiar' || a === 'promural' || a === 'contexto' || a === 'tentab') return void A[a](x.join(':')); return void A[a](...x); }
  const v = e.target.closest('#txt [data-v]'); if (v) escolher(+v.dataset.v);
  if (e.target === dlg) dlg.close();
});
function escolher(n) { U.sel = U.sel.includes(n) ? U.sel.length > 1 ? [n] : [] : U.sel.length ? Array.from({ length: Math.abs(n - U.sel[0]) + 1 }, (_, i) => Math.min(n, U.sel[0]) + i) : [n]; $$('#txt [data-v]').forEach(p => p.setAttribute('aria-selected', U.sel.includes(+p.dataset.v))); mostrarBarra(); }
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('#txt [data-v]')) { e.preventDefault(); escolher(+e.target.dataset.v); } });
document.addEventListener('submit', async e => { e.preventDefault(); const b = $('button:not([type=button])', e.target); if (b?.disabled) return; if (b) b.disabled = true; try { await F[e.target.dataset.f](); } catch (x) { console.error(x); avisar('Algo não funcionou. Tente de novo.'); } finally { if (b) b.disabled = false; } });
document.addEventListener('change', e => { const i = e.target.id, v = e.target.value; if (i === 's-livro') { P.ondeL = v; P.ondeC = 1; } else if (i === 's-cap') P.ondeC = +v; else if (i === 's-ver') { P.ver = v; if (U.par === textoDe(v) || U.par === v) U.par = ''; } else if (i === 's-par') U.par = v; else return; U.sel = []; salvar(); desenhar(); });
document.addEventListener('input', e => { if (e.target.id === 'i-mref' || e.target.id === 'n-ref') { usaVer(e.target.id === 'n-ref'); const q = e.target.value.trim(); if (q === vs.q && !vs.t) return; if (!q) { zeraVer(); return pintaVer(); } clearTimeout(vs.t); vs.vez++; vs.t = setTimeout(() => { vs.t = 0; buscaVer(q); }, 250); return; } if (e.target.id === 'i-mmus') { const q = e.target.value.trim(); if (q === ms.q) return; zeraMus(); if (q.length > 2) { ms.msg = WEB ? "Abrindo o link…" : "Procurando no Spotify…"; ms.t = setTimeout(() => buscaMus(q), 700); } pintaMus(); return; } if (e.target.id === 'i-filtro') { U.filtro = e.target.value; desenhar(); } });
dlg.addEventListener('close', () => { painel = ''; if (vs.nota) { usaVer(false); const v = $('#i-mref')?.value.trim(); if (v) buscaVer(v); } });

// bolinha de anotações: arraste para mudar de lugar, toque para abrir
{ const b = $('#bola'); let ini = null, moveu = false;
  const por = p => { b.style.left = Math.max(6, Math.min(innerWidth - 66, p[0])) + 'px'; b.style.top = Math.max(66, Math.min(innerHeight - 66, p[1])) + 'px'; b.style.right = b.style.bottom = 'auto'; };
  let sal = guarda.ler('bv-bola', null); if (sal) por(sal); addEventListener('resize', () => sal && por(sal));
  b.onpointerdown = e => { const r = b.getBoundingClientRect(); ini = [e.clientX - r.left, e.clientY - r.top, e.clientX, e.clientY]; moveu = false; b.setPointerCapture(e.pointerId); };
  b.onpointermove = e => { if (!ini) return; if (Math.hypot(e.clientX - ini[2], e.clientY - ini[3]) > 7) moveu = true; if (moveu) { sal = [e.clientX - ini[0], e.clientY - ini[1]]; por(sal); } };
  b.onpointerup = b.onpointercancel = () => { ini = null; if (moveu) guarda.por('bv-bola', sal); };
  b.onclick = () => { if (moveu) { moveu = false; return; } if (!U.nota || (!U.nota.id && !U.campos['n-txt'])) limpaNota(); notas(); }; }

// claro e escuro
const escuro = () => { const m = document.documentElement.dataset; return m.modo ? m.modo === 'dark' : m.theme ? m.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; };
const pintaModo = () => { $('#bt-modo').title = escuro() ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'; $('#bt-modo').innerHTML = ic(escuro() ? 'sol' : 'lua'); };
$('#bt-modo').onclick = () => { const m = escuro() ? 'light' : 'dark'; document.documentElement.dataset.modo = m; try { localStorage.setItem('bv-modo', m); } catch { /* só nesta visita */ } pintaModo(); };
$('#bt-eu').onclick = () => A.perfil();

G.mudou = c => {
  if (c === 'louvor') return LIVROS.length ? chChegou() : undefined;
  if (c === 'amens') { onChegou(); if (!LIVROS.length) return; onPinta(); { const e = $('#pl-g'); if (e) e.innerHTML = plGrupo(); } if (!onVotos()) return; if (U.aba === 'chat') return chPinta(); }
  if (c === 'acesso' && G.pronto && !document.hidden) { ON.t = Date.now(); onBate(); }
  if (c === 'pontos' && LIVROS.length) { onPinta(); if (U.aba === 'chat') return chPinta(); }
  if (LIVROS.length && c !== 'notas' && c !== 'louvor') recados(c);
  if (c === 'notas' && dlg.open && painel === 'nota') { const f = document.activeElement?.id; campos(); if (!f) notas(); }
  const usa = { acesso: 1, progresso: ['inicio', 'devocional', 'plano', 'ler', 'ranking', 'acessos'], pontos: ['ranking', 'mural', 'inicio', 'acessos', 'devocional'], mural: ['mural', 'inicio'], amens: ['mural', 'inicio'], notas: ['ler', 'acessos'] }[c];
  if (LIVROS.length && (usa === 1 || usa?.includes(U.aba)) && !(U.aba === 'ler' && U.sel.length)) usa === 1 ? desenhar() : redesenha();
};
async function iniciar(est) {
  if (est?.campos) { U.campos = est.campos; Q = est.Q || null; Object.assign(U, est.u || {}); }
  pintaModo(); $('#gato').innerHTML = GATO; $('#gato').hidden = !P.bichos;
  $('#gato').onclick = () => pegaBicho(GATINHO, 'gato');
  try { let j; [LIVROS, JOGOS, PESSOAS, PLANO] = await Promise.all(['data/livros.json', 'data/jogos.json', 'data/pessoas.json', 'data/plano.json'].map(pega)); LIVROS.forEach(l => porCod[l.c] = l); if (document.readyState === 'loading') await new Promise(r => document.addEventListener('DOMContentLoaded', r)); }
  catch { tela.innerHTML = '<div class="vz st" style="justify-items:center"><p>Não consegui abrir a Bíblia. Verifique a internet.</p></div>'; tela.firstChild.insertAdjacentHTML('beforeend', '<button class="b" id="re">Tentar de novo</button>'); $('#re').onclick = () => iniciar(); return; }
  await desenhar(); Bichos.iniciar($('#palco'), pegaBicho); Bichos.ligar(P.bichos);
  if (est?.nota) { U.nota = est.nota; notas(); }
  ligarGrupo().catch(e => console.error(e));
}
{ const hot = window.claude?.hot;
  hot?.snapshot?.(() => { campos(); return { aba: 1, campos: U.campos, Q, nota: dlg.open && painel === 'nota' ? U.nota : null, u: { livro: U.livro, apo: U.apo, mt: U.mt, tempo: U.tempo } }; });
  hot?.ready ? hot.ready(iniciar) : iniciar(hot?.data); }
