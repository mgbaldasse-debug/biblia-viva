// Acessos e dados: o que está salvo na conta de cada pessoa, o avanço nos níveis e como convidar o grupo.
const LINK_APP = 'https://claude.ai/artifact/PJD9NHpyeznbVrb7rMBQd7';
COR_ABA.acessos = ['#ffb56b', '#3a1020'];
const diaBR = d => { if (!/^\d{4}-\d\d-\d\d$/.test(d || '')) return ''; const o = new Date(); o.setDate(o.getDate() - 1); return d === diaK() ? 'hoje' : d === diaK(o) ? 'ontem' : d.split('-').reverse().join('/'); };
const acGente = () => Object.entries({ ...G.pontos, [euId()]: meusPontos() }).filter(([, p]) => p && typeof p === 'object').map(([u, p]) => ({ u, p, xp: +p.xp || 0 })).sort((a, b) => b.xp - a.xp);

CENA.acessos = () => {
  const ameia = (x, n, y, c) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 44} ${y}h28v24h-28z" fill="${c}"/>`).join('');
  const torre = (x, d) => `<path d="M${x} 176h130v230h-130z" fill="#d98a5b"/><path d="M${x + 88} 176h42v230h-42z" fill="#bd6f48"/><path d="M${x - 10} 158h150v24h-150z" fill="#eda873"/>${ameia(x - 6, 4, 136, '#eda873').replace(/h28v24h-28z/g, 'h24v24h-24z').replaceAll('44', '40')}<path d="M${x + 46} 236q19-24 38 0v44h-38z" fill="#5a2030"/><path class="clarao" d="M${x + 52} 240q13-16 26 0v38h-26z" fill="#ffd98a"/><path d="M${x + 65} 136V74" stroke="#5a2030" stroke-width="5"/><path class="folhas" style="--d:${d}ms" d="M${x + 65} 76q26-12 44 4t40 0v32q-22 12-42 0t-42 4z" fill="#c2255f"/>`;
  return `<svg class="acs" viewBox="0 0 1200 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="clarao" cx="600" cy="230" r="190" fill="#fff0c2" opacity=".9"/>${estrela(90, 60, 9, 0)}${estrela(1090, 50, 10, 900)}<path d="M0 290q150-90 320-40t300-30 300 10 280-20v270H0z" fill="#e8785f" opacity=".6"/>
<path d="M0 262h1200v150H0z" fill="#c97a50"/>${pedras(0, 270, 26, 5, 48, 28, '#d58a5e', '#c27249')}${ameia(4, 28, 240, '#d98a5b')}
${torre(420, 0)}${torre(650, 700)}<path d="M548 214h106v198H548z" fill="#eda873"/><path d="M546 412V300q0-56 54-56t54 56v112z" fill="#5a2030"/><path class="clarao" d="M554 412V302q0-50 46-50t46 50v110z" fill="#ffe3a0"/><path d="M554 412V302q0-26 14-38l-4 156zM646 412V302q0-26-14-38l4 156z" fill="#8a3f2c"/>
<path d="M0 404q600-22 1200 0v76H0z" fill="#f2b67c"/><path d="M566 396h68l90 84H476z" fill="#ffe3b3"/>${palmeira(210, 424, 1.25)}${palmeira(300, 430, .85)}${palmeira(960, 424, 1.3)}${palmeira(1060, 432, .9)}</svg>
<ul class="acg">${acGente().slice(0, 7).map((x, i) => `<li style="--d:${i * 180}ms">${avatarSVG(x.p.av || 'noe', false)}<span>${h((nomeDe(x.u) || (x.u === euId() ? 'Você' : 'Alguém')).split(' ')[0])}</span></li>`).join('')}</ul>`;
};

function acSalvo() {
  if (!G.pronto) return ['espera', 'Seus dados estão guardados neste aparelho.'];
  if (!G.db || !G.uid || G.grava === false) return ['falta', WEB ? 'O grupo ainda não respondeu. Seus dados estão guardados neste aparelho.' : 'Você entrou só para ver. Seus dados ficam apenas neste aparelho até você receber o convite como Editor.'];
  if (G.falha) return ['falta', 'A última gravação não chegou à sua conta. Está guardada neste aparelho.'];
  return G.salvo ? ['certo', `Tudo salvo na sua conta às ${new Date(G.salvo).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}.`] : ['espera', 'Salvando na sua conta…'];
}
const pintaSalvo = () => { const e = document.querySelector('#ac-s'); if (e) { const s = acSalvo(); e.className = 'acst ' + s[0]; e.querySelector('span').textContent = s[1]; const b = e.querySelector('button'); if (b) b.hidden = s[0] !== 'falta' || !podeGrupo(); } };

async function telaAcessos() {
  const s = acSalvo(), at = nvAtual(), et = etapaVista(), ns = Object.values(G.minhas).sort((a, b) => b.ts - a.ts), gs = acGente(), cv = G.edita || G.dono;
  const num = [[P.xp, 'pontos'], [at - 1, at === 2 ? 'nível concluído' : 'níveis concluídos'], [Object.keys(P.lidos).length, 'capítulos lidos'], [Object.keys(P.marca).length, 'versículos grifados'], [ns.length, 'observações']];
  return `<div class="topo"><h1>Acessos</h1><p>Cada pessoa entra com a própria conta e encontra tudo como deixou.</p></div>
<section class="acd"><h2>Seus dados</h2><p id="ac-s" class="acst ${s[0]}" role="status"><i></i><span>${h(s[1])}</span><button class="b s" data-a="salvaja" ${s[0] === 'falta' && podeGrupo() ? '' : 'hidden'}>Tentar de novo</button></p>
<dl class="acn">${num.map(n => `<div><dd>${n[0]}</dd><dt>${n[1]}</dt></div>`).join('')}</dl></section>
<div class="acc"><section class="card"><h2>Avanço nos níveis</h2><div class="row sp ace"><button class="b s" data-a="etapa:${et - 1}" ${et > 1 ? '' : 'disabled'} aria-label="Etapa anterior">‹</button><b>Etapa ${et}: ${h(ETAPAS[temaEt(et)][0])}</b><button class="b s" data-a="etapa:${et + 1}" ${et < etapaDe(at) ? '' : 'disabled'} aria-label="Próxima etapa">›</button></div><ol class="acv">${Array.from({ length: 10 }, (_, i) => { const n = (et - 1) * 10 + i + 1, nome = nomeNv(n), m = P.niveis[n] || 0, t = P.tent[n] || 0, ok = m >= 7, ab = n <= at; return `<li class="${ok ? 'ok' : n === at ? 'at' : ''}"><b class="nv">${ok ? '✓' : n}</b><div><b>${nome}</b><span>${ok ? `Concluído${P.feito[n] ? ' ' + (/\d{2}\//.test(diaBR(P.feito[n])) ? 'em ' : '') + diaBR(P.feito[n]) : ''}, melhor resultado ${m} de 10` : m ? `Melhor resultado ${m} de 10. Faltam ${7 - m} para passar` : n === at ? 'Seu próximo nível' : 'Abre quando você concluir o anterior'}${t > 1 ? `, ${t} tentativas` : ''}</span></div>${ab ? `<div class="row"><button class="b s" data-a="nivel:${n}">${m ? 'Repetir' : 'Jogar'}</button><button class="b s" data-a="obsnivel:${n}">Observação</button></div>` : ''}</li>`; }).join('')}</ol></section>
<div class="acr"><section class="card"><h2>Suas observações</h2>${ns.length ? `<ul class="aco">${ns.slice(0, 5).map(n => `<li><p>${h(corta(n.txt || n.verso, 140))}</p><span>${n.ref ? h(nomeRef(n.ref)) + ', ' : ''}${n.comp ? 'compartilhada com o grupo' : 'só você vê'}</span></li>`).join('')}</ul>` : '<p>Você ainda não escreveu nenhuma. Anote um versículo, um nível ou o que aprendeu hoje.</p>'}<div class="row"><button class="b v" data-a="obsnova">Escrever observação</button>${ns.length ? '<button class="b s" data-a="verobs">Ver todas</button>' : ''}</div></section><section class="card acq"><div><h2>O grupo vê</h2><p>Nome, personagem, pontos, níveis, quantidade de capítulos lidos, último dia de uso, louvores, mural, votos e as observações que você decidir compartilhar.</p></div><div><h2>Só você vê</h2><p>Observações privadas, versículos grifados, quais capítulos você leu, o ponto em que parou e as perguntas que errou.</p></div></section></div></div>
${colecao()}
<section class="card acp"><h2>Quem já entrou</h2><ul>${gs.map(x => { const p = x.u === euId() ? meusPontos() : G.pontos[x.u] || {}, nv = Math.max(0, Math.floor(+p.nivel || 0)); return `<li>${avatarSVG(p.av || 'noe', false)}<div><b>${h(nomeDe(x.u) || (x.u === euId() ? 'Você' : 'Alguém do grupo'))}</b><span>${titulo(+p.xp || 0)[1]}, ${+p.xp || 0} pontos</span></div><div class="acb"><i style="--p:${nv ? (nv - 1) % 10 * 10 + 10 : 0}%"></i><span>${nv === 1 ? '1 nível' : `${nv} níveis`}, etapa ${etapaDe(nv + 1)}${p.lidos ? `, ${+p.lidos} ${+p.lidos === 1 ? 'capítulo' : 'capítulos'}` : ''}${p.bic ? `, ${+p.bic} ${+p.bic === 1 ? 'bichinho' : 'bichinhos'}` : ''}</span></div><span class="acu">${p.ult ? 'Entrou ' + (/\d{2}\//.test(diaBR(p.ult)) ? 'em ' : '') + diaBR(p.ult) : ''}${WEB?.dona() && x.u !== G.uid && G.pontos[x.u] ? `<button class="lk" data-a="foragente:${h(x.u)}">Tirar do grupo</button>` : ''}</span></li>`; }).join('')}</ul></section>
${WEB ? acWeb() : cv ? `<section class="card acv2"><div><h2>Convidar uma pessoa</h2><ol><li>Abra <b>Compartilhar</b>, no alto desta página no Claude.</li><li>Escreva o e-mail da conta Claude da pessoa.</li><li>Escolha <b>Editor</b>. Só assim os dados dela ficam salvos.</li><li>Mande a mensagem de convite abaixo.</li></ol></div><div><p class="acm" id="ac-m">${h(CONVITE)}</p><button class="b v" data-a="convite">Copiar convite</button><p class="mute">Quem entra como Editor também consegue alterar o app. Convide só pessoas de confiança.</p></div></section>` : ''}`;
}
const convite = () => WEB ? `Oi! Entre na Bíblia Viva para ler, estudar e jogar com o nosso grupo. É só abrir o link e criar sua conta com e-mail ou Google: ${WEB.link()}` : CONVITE;
const CONVITE = `Oi! Estou usando a Bíblia Viva para ler, estudar e jogar em grupo. Entre com a sua conta Claude pelo link: ${LINK_APP}`;
const novaObs = txt => { limpaNota(''); U.nota = { id: '', ref: '', txt, comp: false }; U.nv = 'minhas'; notas(); };
// só na versão aberta: convite com link e código, e a conta da pessoa
function acWeb() {
  const zap = 'https://wa.me/?text=' + encodeURIComponent(convite());
  return `${WEB.dona() ? `<section class="card acv2"><div><h2>Convidar uma pessoa</h2><p>Mande a mensagem ao lado. A pessoa cria a conta com e-mail ou Google, sem precisar do Claude, e já entra no grupo.</p><p class="mute" style="margin-top:12px">Código do grupo: <b>${h(WEB.codigo())}</b>. Se ele cair em mãos erradas, troque: o antigo para de valer e quem já entrou continua.</p><button class="lk" data-a="trocacod">Trocar o código</button></div><div><p class="acm" id="ac-m">${h(convite())}</p><div class="row"><a class="b v" href="${h(zap)}" target="_blank" rel="noopener">Mandar no WhatsApp</a><button class="b s" data-a="convite">Copiar convite</button></div></div></section>` : ''}
<section class="card cta"><h2>Sua conta</h2><p>Você entrou com ${h(WEB.email())}.</p><form data-f="nomeconta"><label>Seu nome no grupo<input id="c-nome" maxlength="60" required value="${h(WEB.nome())}"></label><button class="b v">Salvar nome</button></form><div class="row">${WEB.podeInstalar() ? '<button class="b v" data-a="instala">Instalar no aparelho</button>' : ''}<button class="b s" data-a="saiconta">Sair da conta</button>${WEB.dona() ? '' : '<button class="lk" data-a="apagaconta">Apagar meus dados</button>'}</div><p class="mute">Para ter o app na tela do celular: no iPhone, abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início. No Android, use o menu do Chrome e Instalar app.</p></section>`;
}
const pergunta = (t, txt, a, bt) => abrirDlg('confirma', `<div class="row sp"><h2>${t}</h2>${fecha}</div><p>${txt}</p><div class="row" style="margin-top:18px"><button class="b v" data-a="${a}">${bt}</button><button class="b s" data-a="fechar">Cancelar</button></div>`);
const tentaWeb = async (f, bom) => { try { await f(); if (bom) avisar(bom); } catch (e) { console.error(e); avisar(e?.code === 'auth/requires-recent-login' ? 'Por segurança, saia da conta, entre de novo e apague em seguida.' : 'Não consegui agora. Verifique a internet e tente de novo.'); } };
const ACE = {
  instala: () => WEB.instala(), saiconta: async () => { await new Promise(r => { salvar(false); setTimeout(r, 2900); avisar('Salvando antes de sair…'); }); WEB.sai(); },
  apagaconta: () => pergunta('Apagar meus dados', 'Isto apaga sua conta, seus pontos, anotações e o que você publicou. Não dá para desfazer.', 'apagasim', 'Apagar tudo'), apagasim: () => { dlg.close(); tentaWeb(() => WEB.apaga()); },
  trocacod: () => pergunta('Trocar o código', 'O link de convite antigo para de funcionar. Quem já entrou continua no grupo.', 'trocasim', 'Trocar'), trocasim: async () => { dlg.close(); await tentaWeb(() => WEB.trocaCodigo(), 'Código trocado.'); desenhar(); },
  foragente: u => pergunta('Tirar do grupo', `${h(nomeDe(u) || 'Esta pessoa')} sai do grupo, e os pontos e publicações dela são apagados. Para ela não voltar, troque também o código.`, `forasim:${h(u)}`, 'Tirar'), forasim: async u => { dlg.close(); await tentaWeb(() => WEB.tiraPessoa(u), 'Pessoa retirada do grupo.'); desenhar(); },
  veracessos: () => { dlg.close(); ir('acessos', true); },
  obsnivel: n => novaObs(`Nível ${n}, ${nomeNv(n)}: `), obsnova: () => novaObs(''), verobs: () => { U.nv = 'minhas'; notas(); },
  salvaja: () => { G.falha = 0; pintaSalvo(); salvar(false); },
  convite: async () => { try { await navigator.clipboard.writeText(convite()); avisar('Convite copiado.'); } catch { getSelection().selectAllChildren($('#ac-m')); avisar('Texto selecionado. Copie com Ctrl+C.'); } },
};

// coleção de bichinhos: quem toca num bicho que aparece na tela guarda ele aqui
const GATINHO = { nome: 'Gato', ref: '', v: 'O gato doméstico não aparece nos 66 livros da Bíblia.', svg: GATO.split('<span')[0] };
const raroFim = a => a.sort((x, y) => !!x[1].raro - !!y[1].raro);
const ALBUM = () => raroFim([...Object.entries(BICHOS), ['gato', GATINHO]]);
function pegaBicho(b, id) {
  const nova = !P.bic[id], tinha = abriuTurma2(); P.bic[id] = (P.bic[id] || 0) + 1;
  if (nova) {
    const n = b.raro ? 50 : 10; pontuar(n); const abriu = !tinha && abriuTurma2();
    avisar(`${b.raro ? `Você achou um raro, ${b.nome.toLowerCase()}` : `${b.nome} na coleção`}: +${n} pontos. ${abriu ? 'Mais 10 bichinhos foram liberados.' : b.v}`, b.ref);
  } else { salvar(); avisar(b.v, b.ref); }
  if (U.aba === 'acessos') { const e = $('.bca'); if (e) e.outerHTML = colecao(); }
}
const fichaBicho = ([k, b]) => { const q = P.bic[k] || 0; return `<li class="${q ? 'ok' : ''}${b.raro ? ' raro' : ''}"><div aria-hidden="true">${b.svg}</div>${b.raro ? '<em>Raro</em>' : ''}<strong>${q ? h(b.nome) : 'Ainda não achado'}</strong><span>${q ? `${q} ${q === 1 ? 'vez' : 'vezes'}` : b.raro ? 'Vale 50 pontos' : 'Vale 10 pontos'}</span></li>`; };
function colecao() {
  const a = ALBUM(), b = raroFim(Object.entries(BICHOS2)), abriu = abriuTurma2(), n = x => x.filter(([k]) => P.bic[k]).length, falta = a.length - n(a), tot = n(a) + (abriu ? n(b) : 0);
  return `<section class="bca"><div class="bct"><h2>Coleção de bichinhos</h2><p>${tot === 20 ? 'Coleção completa. Você achou os vinte, até os raros.' : 'Eles aparecem na tela de vez em quando, em qualquer aba. Toque em cada um antes que vá embora. O gato dorme no fim da página, e os raros vêm no máximo uma vez por hora.'}</p><b>${tot} de ${abriu ? 20 : 10}</b></div>
<ul>${a.map(fichaBicho).join('')}</ul>${abriu ? `<h3>Segunda turma, ${n(b)} de 10</h3><ul>${b.map(fichaBicho).join('')}</ul>` : `<p class="bcf">${falta === 1 ? 'Falta 1' : `Faltam ${falta}`} para liberar mais 10 bichinhos diferentes. Estes continuam na coleção.</p>`}${P.bichos ? '' : '<p class="bcd">Os bichinhos estão desligados no seu perfil. Ligue para completar a coleção.</p>'}</section>`;
}
