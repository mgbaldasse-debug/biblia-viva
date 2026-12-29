// Topo de Jogar: uma caminhada de 5 perguntas. Cada acerto leva o avatar um passo adiante. Vale pontos como as outras perguntas.
const JR = { ps: null, i: 0, r: null, ok: 0, vistas: new Set() };
function jrSorteia() {
  const serve = JOGOS.quiz.filter(q => q.d <= 3 && q.q.length < 95 && q.x.length < 230 && [q.r, ...q.e].every(x => x.length < 34));
  let ps = serve.filter(q => !JR.vistas.has(q.id)); if (ps.length < 5) { JR.vistas.clear(); ps = serve; }
  JR.ps = mistura(ps).slice(0, 5).map(q => ({ ...monta(q), b: q.b })); JR.ps.forEach(p => JR.vistas.add(p.id)); Object.assign(JR, { i: 0, r: null, ok: 0, pts: 0, g: 0 });
}
function jrPontua(p) {
  JR.g = 0; if (p.o[JR.r] !== p.r) { P.err[p.id] = 1; return salvar(); }
  JR.ok++; JR.g = P.ok[p.id] ? 2 : p.d * 10; JR.pts += JR.g; P.ok[p.id] = 1; delete P.err[p.id]; pontuar(JR.g);
}
const confete = () => `<div class="confete" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 41) % 100}%;--c:${['#ffc857', '#e2476f', '#2ba3ac', '#8a5cf2', '#fff6e0'][i % 5]};--d:${(i * 67) % 480}ms;--g:${(i % 2 ? 1 : -1) * (180 + i * 23)}deg"></i>`).join('')}</div>`;
function jrCarta() {
  if (!JR.ps) jrSorteia();
  const p = JR.ps[JR.i], at = nvAtual();
  if (!p) return `<div class="jc fim2"><div class="jm">${figura('2TI')}</div><div class="jt" role="status"><p class="jn">Fim da caminhada</p><h2>${JR.ok === 5 ? 'Você acertou todas' : `Você acertou ${JR.ok} de 5`}</h2><p>Você ganhou ${JR.pts} pontos. Seu próximo nível na jornada é ${h(nomeNv(at))}.</p></div><div class="jb"><button class="b v" data-a="nivel:${at}">Jogar o nível ${at}</button><button class="b s" data-a="jrnova">Caminhar de novo</button></div></div>${JR.ok > 2 ? confete() : ''}`;
  const r = JR.r, certa = r !== null && p.o[r] === p.r, bk = porCod[p.b] ? p.b : p.v.split(' ')[0];
  return `<div class="jc${r === null ? '' : certa ? ' sim' : ' nao'}"><div class="jm">${figura(bk)}</div><div class="jt"><p class="jn">Pergunta ${JR.i + 1} de 5${r === null ? `, vale ${P.ok[p.id] ? 2 : p.d * 10} pontos` : ''}</p><h2>${h(p.q)}</h2></div>
${r === null ? `<div class="jo">${p.o.map((o, i) => `<button data-a="jr:${i}"><i>${'ABCD'[i]}</i>${h(o)}</button>`).join('')}</div>` : `<div class="jx" role="status"><p><strong>${certa ? `Isso mesmo: +${JR.g} pontos.` : `A resposta é: ${h(p.r)}.`}</strong>${certa ? '' : ` Você marcou ${h(p.o[r])}.`}</p><p>${h(p.x)}</p><div class="jb">${botRef(p.v)}<button class="b v" data-a="jrprox" id="jr-p">${JR.i < 4 ? 'Próxima pergunta' : 'Ver resultado'}</button></div></div>`}</div>${certa ? confete() : ''}`;
}
const jrTrilha = () => `<ol class="jp" style="--n:${JR.ok}" aria-label="${JR.ok} de 5 passos">${[0, 1, 2, 3, 4, 5].map(i => `<li class="${i <= JR.ok ? 'on' : ''}"></li>`).join('')}<li class="jeu"><span>${avatarSVG(eu().av, false)}</span></li></ol>`;
function jornada() {
  const carta = jrCarta(); // sorteia as perguntas antes de desenhar a trilha
  return `<svg class="jpais" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="clarao" cx="300" cy="400" r="84" fill="#fff0c9"/>${nuvem(430, 80, 1.1)}${nuvem(1050, 60, 1, '#fff3ee', 300)}<path d="M0 430q150-150 330-50t330-60 300 40 240-60v320H0z" fill="#f2857a"/><path d="M0 480q200-120 430-30t420-30 350 0v200H0z" fill="#d4586b"/>
<g transform="translate(930 296)"><path d="M0 170V70h230v100z" fill="#e0a26e"/><path d="M0 70V54h16v16h22V54h16v16h22V54h16v16h22V54h16v16h22V54h16v16h22V54h16v16h22V54h18v16z" fill="#f0bf8a"/><path d="M92 170v-58q24-30 48 0v58z" fill="#6b2f22"/>${casa(20, 58, 46, 40)}${casa(160, 58, 50, 46)}<path d="M84 58V10h62v48z" fill="#fff0dc"/><path d="M76 10h78V0H76z" fill="#ffc857"/><path d="M106 58V28h18v30z" fill="#7a3a22"/></g>
${palmeira(56, 486, 1.25)}${palmeira(130, 500, .85)}<path d="M0 500q300-60 640-20t560-26v160H0z" fill="#8f2f4c"/><path d="M0 566q300-52 620-26t580-60v30q-260 74-580 76T0 610z" fill="#f0c08c"/></svg>
<div class="jcx">${carta}</div>${jrTrilha()}`;
}
function jrPinta(foco) {
  const c = $('.c-jogar'); if (!c) return; $('.jcx', c).innerHTML = jrCarta();
  const t = $('.jp', c); t.style.setProperty('--n', JR.ok); t.setAttribute('aria-label', `${JR.ok} de 5 passos`); $$('li:not(.jeu)', t).forEach((e, i) => e.classList.toggle('on', i <= JR.ok));
  if (foco) $(foco, c)?.focus({ preventScroll: true });
}
