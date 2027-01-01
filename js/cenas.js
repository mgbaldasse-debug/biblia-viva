// Cada aba tem a própria cena, montada com o que existe de verdade naquela aba.
const COR_ABA = { estudar: ['#43307f', '#fff'], tempo: ['#ffc486', '#3a0d1c'], apostolos: ['#0f4a5c', '#fff'], jogar: ['#ff8a75', '#3d0a14'], ranking: ['#2f0a20', '#fff'], louvor: ['#cdb6fb', '#25103f'], mural: ['#f9ccd8', '#3f0a24'], chat: ['#3a1a5e', '#fff'] };
const corta = (s, n) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s; };
const rodaDe = (a, n) => Array.from({ length: n }, (_, i) => a[i % a.length]);

// o que cada apóstolo tem de mais próprio no texto bíblico, com a referência e o desenho
const FEITO = {
  'Pedro': ['Recebeu as chaves do reino', 'MAT 16:19', '<circle cx="34" cy="34" r="16"/><path d="M46 46l34 34M68 68l10-10M58 58l8-8"/>'],
  'André': ['Lançava as redes ao mar', 'MAT 4:18', '<path d="M14 28q36 26 72 0M22 34q6 40 28 48 22-8 28-48M34 39l32 36M66 39L34 75M50 41v41M27 56q23 12 46 0"/>'],
  'Tiago, filho de Zebedeu': ['Chamado dentro do barco', 'MAT 4:21', '<path class="f" d="M12 58h76q-6 24-22 24H34Q18 82 12 58z"/><path d="M50 58V16M50 20q26 10 26 30H50"/>'],
  'João': ['Chamado filho do trovão', 'MRK 3:17', '<path class="f" d="M56 12L24 56h22l-8 32 38-48H53z"/>'],
  'Filipe': ['Ouviu a pergunta sobre o pão', 'JHN 6:5', '<path class="f" d="M12 62q0-30 38-30t38 30q0 12-12 12H24q-12 0-12-12z"/><path d="M34 40l8 14M50 37l8 14M66 40l6 12"/>'],
  'Bartolomeu': ['Contado entre os doze', 'MAT 10:3', '<g class="d">' + Array.from({ length: 12 }, (_, i) => `<circle cx="${20 + i % 4 * 20}" cy="${30 + (i / 4 | 0) * 20}" r="6"/>`).join('') + '</g>'],
  'Mateus': ['Estava sentado na alfândega', 'MAT 9:9', '<ellipse class="f" cx="42" cy="72" rx="26" ry="10"/><ellipse class="f" cx="42" cy="58" rx="26" ry="10"/><ellipse class="f" cx="42" cy="44" rx="26" ry="10"/><circle class="f" cx="72" cy="34" r="16"/>'],
  'Tomé': ['Viu as mãos de Jesus', 'JHN 20:27', '<path class="f" d="M34 88q-4-14-16-26-5-6 1-9t13 6V24q0-6 5-6t5 6v22-32q0-6 5-6t5 6v32-28q0-6 5-6t5 6v32-20q0-6 5-6t5 6v32q0 20-10 32z"/><path d="M50 62v.1"/>'],
  'Tiago, filho de Alfeu': ['Estava no cenáculo', 'ACT 1:13', '<path class="f" d="M16 40h68v46H16z"/><path d="M10 40h80M30 86V68h14v18M58 52h14v12H58zM16 40V26h68v14"/>'],
  'Tadeu': ['Fez uma pergunta a Jesus', 'JHN 14:22', '<path class="f" d="M14 18h72v50H48L30 84V68H14z"/><path d="M42 36q0-8 8-8t8 8-8 12M50 58v.1"/>'],
  'Simão, o zelote': ['Escolhido entre os discípulos', 'LUK 6:15', '<path d="M50 20v60M24 34l26 14 26-14"/><circle class="f" cx="50" cy="20" r="10"/><circle class="f" cx="24" cy="32" r="8"/><circle class="f" cx="76" cy="32" r="8"/><path d="M34 82h32"/>'],
  'Judas Iscariotes': ['Combinou trinta moedas de prata', 'MAT 26:15', '<path class="f" d="M38 32q-26 22-22 42 4 14 34 14t34-14q4-20-22-42z"/><path d="M34 32h32M38 32l-6-14h36l-6 14M50 52v20M42 62h16"/>'],
  'Matias': ['Escolhido por sortes', 'ACT 1:26', '<path class="f" d="M12 66q2-20 20-20t18 20-18 18-20-18zM52 62q2-18 18-18t18 18-18 18-18-18zM34 30q2-14 16-14t16 14-16 14-16-14z"/>'],
  'Paulo': ['Fazia tendas', 'ACT 18:3', '<path class="f" d="M50 20L10 82h80z"/><path d="M50 20v-8M50 38L34 82h32z"/>'],
  'Barnabé': ['Vendeu um campo e deu o valor', 'ACT 4:37', '<path class="f" d="M8 84V56q22-18 42-4t42-8v40z"/><path d="M24 84q4-16 14-28M48 84q0-16 4-30M72 84q-2-18-6-32"/><circle cx="74" cy="24" r="9"/>'],
  'Tiago, irmão do Senhor': ['Falou na reunião em Jerusalém', 'ACT 15:13', '<path class="f" d="M12 20h52v36H38L24 70V56H12z"/><path d="M24 32h28M24 43h18M72 38h16v32H78v12L66 70H50"/>'],
};
const sinal = n => `<svg class="sinal" viewBox="0 0 100 100" aria-hidden="true">${FEITO[n][2]}</svg>`;

const CENA = {
  estudar: () => estante(),
  tempo: () => panorama(),
  apostolos() {
    const ns = PESSOAS.apostolos.slice(0, 12).map(a => a.n.split(',')[0]), linha = a => a.join('  ·  ') + '  ·  ', s = Math.random().toString(36).slice(2, 7);
    const onda = (y, a) => `M-400 ${y}` + Array.from({ length: 9 }, () => `q50 ${-a} 100 0t100 0`).join('');
    const faixa = (y, a, cor, nomes, c) => `<g class="${c}"><path d="${onda(y, a)}V320H-400z" fill="${cor}"/><path id="${s}${c}" d="${onda(y + 32, a)}" fill="none"/><text><textPath href="#${s}${c}">${h(linha(nomes).repeat(5))}</textPath></text></g>`;
    return `<svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="488" cy="92" r="42" fill="#ffd9a0"/><path d="M-10 170Q90 96 200 140t190-14 260 34v90H-10z" fill="#2c7180"/>${faixa(158, 12, '#1f8a96', ns.slice(0, 4), 'o1')}<g class="barco"><path d="M306 44v140" stroke="#3b1a10" stroke-width="7"/><path d="M314 50q92 34 86 112h-86z" fill="#fff3e4"/><path d="M314 50q34 50 22 112h-22z" fill="#f3d3c0"/><path d="M296 70q-52 40-54 92h54z" fill="#ff9d8a"/><path d="M206 160h212q-16 72-62 72h-92q-44 0-58-72z" fill="#7a3a22"/><path d="M206 160h212l-5 14H211z" fill="#a85a36"/></g>${faixa(206, 14, '#14707f', ns.slice(4, 8), 'o2')}${faixa(250, 12, '#0c5566', ns.slice(8), 'o3')}</svg>`;
  },
  jogar: () => jornada(),
  ranking() {
    const ps = { ...G.pontos }; if (P.xp) ps[G.uid || 'eu'] = meusPontos();
    const ls = Object.entries(ps).filter(([, p]) => +p?.xp > 0).sort((a, b) => b[1].xp - a[1].xp);
    return `<div class="pdm">${[1, 0, 2].map(i => { const x = ls[i]; return `<div>${x ? `${avatarSVG(x[1].av || 'noe', false)}<span>${h((nomeDe(x[0]) || (x[0] === (G.uid || 'eu') ? 'Você' : 'Alguém')).split(' ')[0])}</span>` : '<u></u><span>Livre</span>'}<b style="height:${[62, 44, 30][i]}%">${i + 1}<small>${x ? +x[1].xp : ''}</small></b></div>`; }).join('')}</div>`;
  },
  corrida: () => corrida(),
  palco: () => palco(),
  louvor() {
    const ls = itensDe('louvor').slice(0, 3);
    return `<div class="disco"><i></i></div><div class="lmus">${ls.length ? ls.map(m => `<p><b>${h(corta(m.t, 34))}</b><span>${h(corta(m.a, 30))}</span></p>`).join('') : '<p><b>A lista está vazia</b><span>Sugira a primeira música</span></p>'}<div class="eq">${rodaDe([5, 9, 6, 12, 8, 14, 7, 11, 5, 10, 13, 6], 22).map((n, i) => `<i style="--n:${n};--d:${(i * 137 % 900)}ms"></i>`).join('')}</div></div>`;
  },
  varal() {
    const ls = itensDe('mural').slice(0, 5), des = {
      versiculo: '<path d="M50 30Q28 14 8 22v52q22-8 42 6 20-14 42-6V22Q72 14 50 30z" fill="#fff"/><path d="M50 30v50M18 36q12-3 22 3M18 50q12-3 22 3M82 36q-12-3-22 3M82 50q-12-3-22 3" stroke="#c2255f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 30Q28 14 8 22v52q22-8 42 6 20-14 42-6V22Q72 14 50 30z" fill="none" stroke="#c2255f" stroke-width="5" stroke-linejoin="round"/>',
      musica: '<path d="M36 74V24l44-10v50" stroke="#6a3fc0" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M36 38l44-10" stroke="#6a3fc0" stroke-width="7"/><ellipse cx="25" cy="75" rx="14" ry="11" fill="#6a3fc0"/><ellipse cx="69" cy="65" rx="14" ry="11" fill="#6a3fc0"/>',
      pensamento: '<path d="M14 16h72v48H46L28 82V64H14z" fill="#ff9d7a"/><path d="M50 54q-18-11-16-22 3-10 12-5l4 4 4-4q9-5 12 5 2 11-16 22z" fill="#fff"/>',
    }, cv = [['versiculo', 'Um versículo', 'Que falou com você'], ['musica', 'Uma música', 'Para o grupo ouvir'], ['pensamento', 'Um pensamento', 'Com as suas palavras']], n = 5;
    const papel = Array.from({ length: n }, (_, i) => { const m = ls[i], c = cv[i % 3], t = (i + .5) / n, k = m ? m.tipo : c[0], q = m && quem(m.u); return `<${m ? 'div' : 'button'} class="bil b-${des[k] ? k : 'pensamento'}" style="--y:${(4 * t * (1 - t)).toFixed(3)};--d:${i * 370}ms"${m ? '' : ` data-a="escreve:${c[0]}"`}><i class="peg"></i><svg viewBox="0 0 100 92" aria-hidden="true">${des[k] || des.pensamento}</svg>${m ? `<span>${h(corta(m.verso || m.txt || m.refn, 62))}</span><em>${avatarSVG(q.av, false)}${h(q.nick.split(' ')[0])}</em>` : `<b>${c[1]}</b><span>${c[2]}</span>`}</${m ? 'div' : 'button'}>`; }).join('');
    const nota = (x, d, s, c) => `<g class="flutua" style="--d:${d}ms"><path d="M${x} 250v-${34 * s}l${22 * s}-6v${32 * s}" stroke="${c}" stroke-width="5" fill="none"/><ellipse cx="${x - 7}" cy="250" rx="9" ry="7" fill="${c}"/><ellipse cx="${x + 22 * s - 7}" cy="${250 - 7}" rx="9" ry="7" fill="${c}"/></g>`;
    return `<svg class="paisv" viewBox="0 0 1200 380" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="930" cy="120" r="66" fill="#fff0c9"/><g transform="translate(0 0)">${nuvem(650, 96, .9)}${nuvem(800, 44, .7, '#fff3ee', 700)}${nuvem(1060, 90, .9, '#fff3ee', 300)}</g><path d="M0 270q200-120 420-40t400-20 380 10v160H0z" fill="#f08fa6"/><path d="M0 320q260-90 560-30t640-30v120H0z" fill="#d95f86"/>${casa(520, 318, 54, 44)}${casa(584, 312, 70, 62)}${casa(664, 320, 50, 42)}<path d="M0 346q300-46 600-10t600-10v54H0z" fill="#8f2f5c"/>${nota(330, 0, 1, '#fff6ea')}${nota(476, 1500, .9, '#ffe08f')}${nota(772, 700, 1, '#fff6ea')}${nota(900, 2200, .9, '#ffe08f')}<g class="flutua" style="--d:1100ms">${coracao(414, 240, .5, '#fff6ea')}</g><g class="flutua" style="--d:2700ms">${coracao(836, 240, .5, '#e2476f')}</g></svg>
<svg class="arv a1" viewBox="0 0 220 400" aria-hidden="true">${oliveira(96, 392, 2)}</svg><svg class="arv a2" viewBox="0 0 220 400" aria-hidden="true">${oliveira(124, 392, 2)}</svg>
<svg class="corda" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0Q50 200 100 0" fill="none" stroke="#5b2338" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><div class="bils">${papel}</div>
<svg class="pomba" viewBox="0 0 120 80" aria-hidden="true"><path class="asa2" d="M52 40Q40 4 78 2q-2 24-10 36z" fill="#ffe3ea"/><path d="M8 44q22-16 44-8 16-16 34-10 8 2 12 8l12 4-12 5q-6 22-32 24-20 0-32-14z" fill="#fffaf6"/><circle cx="90" cy="33" r="2.500" fill="#3a0d1c"/><path d="M104 40l14 12-20 12-10-14z" fill="#ffe08f"/><path d="M104 40l-2 14-14-4" stroke="#c98a2c" stroke-width="2" fill="none"/></svg>`;
  },
  mural() {
    const ls = itensDe('mural').slice(0, 3);
    const ps = ls.map(m => [corta(m.verso || m.txt || m.refn, 84), quem(m.u).nick.split(' ')[0]]); while (ps.length < 3) ps.push([['Um versículo', 'Uma música', 'Um pensamento'][ps.length], '']);
    return `<div class="nts3">${ps.map(p => `<p><span>${h(p[0])}</span>${p[1] ? `<b>${h(p[1])}</b>` : ''}</p>`).join('')}</div>`;
  },
};
const cena = (k, alt) => `<div class="cena c-${alt || k}"${k === 'jogar' || k === 'tempo' || k === 'estudar' || alt ? '' : ' aria-hidden="true"'}>${CENA[alt || k]()}</div>`;

function atalhos() {
  const nm = itensDe('mural').length;
  return `<nav class="abas" aria-label="Abas do app">${dvInicio()}${plInicio()}${[
    ['mapa', 'Mapa da Bíblia', 'As viagens, passo a passo'],
    ['apostolos', 'Apóstolos', 'As histórias dos doze'], ['ranking', 'Ranking', 'Pontos do grupo'],
    ['chat', 'Chat', 'Conversa ao vivo'],    ['mural', 'Mural', nm ? `${nm} ${nm > 1 ? 'mensagens' : 'mensagem'} do grupo` : 'Compartilhe com todos'],
  ].map(x => `<article class="aba a-${x[0]}" style="--f:${COR_ABA[x[0]][0]};--t:${COR_ABA[x[0]][1]}"><a href="#${x[0]}"><b>${x[1]}</b><span>${h(x[2])}</span></a>${cena(x[0])}</article>`).join('')}</nav>`;
}
