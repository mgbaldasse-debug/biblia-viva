// Jogo dos milagres: seis cenas dos evangelhos. Cada acerto muda a cena, até o milagre acontecer.
// p: [pergunta, certa, errada, errada, explicação, referência]
const MILAGRES = [
  { id: 'cana', n: 'Água em vinho', r: 'JHN 2:1-11', modo: 'bt', faz: 'Cada acerto enche uma talha de água.', fim: 'As seis talhas ficaram cheias, e a água virou vinho.', vf: 'JHN 2:9', p: [
    ['Em que cidade foi a festa de casamento?', 'Caná', 'Jericó', 'Belém', 'O casamento foi em Caná da Galileia.', 'JHN 2:1'],
    ['O que faltou na festa?', 'O vinho', 'O pão', 'O azeite', 'Faltou o vinho.', 'JHN 2:3'],
    ['Quem contou a Jesus que tinha faltado?', 'Sua mãe', 'Pedro', 'O noivo', 'A mãe de Jesus lhe disse: “Eles não têm mais vinho”.', 'JHN 2:3'],
    ['Quantas talhas de pedra havia ali?', 'Seis', 'Três', 'Doze', 'Eram seis talhas de pedra.', 'JHN 2:6'],
    ['O que Jesus mandou colocar nas talhas?', 'Água', 'Uvas', 'Azeite', 'Jesus mandou encher as talhas de água, e os empregados encheram.', 'JHN 2:7'],
    ['Quem provou e não sabia de onde o vinho tinha vindo?', 'O mestre de cerimônias', 'Um empregado', 'A mãe de Jesus', 'O mestre de cerimônias provou e não sabia, mas os empregados sabiam.', 'JHN 2:9']] },
  { id: 'pesca', n: 'A grande pesca', r: 'LUK 5:4-11', modo: 'nada', faz: 'Toque no peixe que leva a resposta certa.', fim: 'A rede veio tão cheia que encheu os dois barcos.', vf: 'LUK 5:7', p: [
    ['O que eles pescaram trabalhando a noite toda?', 'Nada', 'Dez peixes', 'Um cesto', 'Simão contou que trabalharam a noite toda e não pegaram nada.', 'LUK 5:5'],
    ['O que Simão lançou na água porque Jesus mandou?', 'A rede', 'O anzol', 'A âncora', 'Simão disse: “se o Senhor diz assim, vamos lançar as redes novamente”.', 'LUK 5:5'],
    ['O que acontecia com a rede cheia de peixes?', 'Começava a rasgar', 'Afundava', 'Sumia', 'As redes ficaram tão cheias que começaram a rasgar.', 'LUK 5:6'],
    ['Quantos barcos ficaram cheios?', 'Dois', 'Um', 'Sete', 'Os companheiros vieram ajudar, e os dois barcos ficaram cheios.', 'LUK 5:7'],
    ['Jesus disse que Simão seria pescador de quê?', 'De homens', 'De pérolas', 'De baleias', 'Jesus disse: “De agora em diante você será pescador de homens!”', 'LUK 5:10']] },
  { id: 'mar', n: 'O mar se acalma', r: 'MRK 4:36-41', modo: 'bt', faz: 'Cada acerto deixa o mar mais calmo.', fim: 'O vento se aquietou, e tudo ficou calmo.', vf: 'MRK 4:39', p: [
    ['Em que parte do barco Jesus estava?', 'Na popa', 'Na proa', 'No mastro', 'Ele estava na popa, a parte de trás do barco.', 'MRK 4:38'],
    ['O que Jesus fazia durante a tempestade?', 'Dormia', 'Pescava', 'Remava', 'Jesus dormia sobre uma almofada.', 'MRK 4:38'],
    ['O que Jesus disse ao mar?', 'Cale-se! Aquiete-se!', 'Abra-se ao meio!', 'Volte para trás!', 'Ele repreendeu o vento e disse ao mar: “Cale-se! Aquiete-se!”', 'MRK 4:39'],
    ['O que Jesus perguntou depois aos discípulos?', 'Vocês ainda não têm fé?', 'Onde está a rede?', 'Quem trouxe o pão?', 'Ele perguntou: “Por que vocês estão com tanto medo? Vocês ainda não têm fé?”', 'MRK 4:40'],
    ['O que obedece a Jesus, segundo os discípulos?', 'Os ventos e as ondas', 'O sol e a lua', 'Os peixes e as aves', 'Eles disseram: “até os ventos e as ondas lhe obedecem”.', 'MRK 4:41']] },
  { id: 'paes', n: 'Pães e peixes', r: 'JHN 6:5-14', modo: 'cai', faz: 'Leve a cesta até a resposta certa. São 5 pães e 2 peixinhos.', fim: 'Todos comeram, e doze cestos ficaram cheios com o que sobrou.', vf: 'JHN 6:13', p: [
    ['Quem contou que um rapaz tinha comida?', 'André', 'Filipe', 'Tomé', 'Foi André, irmão de Simão Pedro.', 'JHN 6:8-9'],
    ['Quantos pães o rapaz tinha?', 'Cinco', 'Sete', 'Doze', 'O rapaz tinha cinco pães.', 'JHN 6:9'],
    ['De que eram feitos os pães?', 'Cevada', 'Trigo', 'Milho', 'Eram pães de cevada.', 'JHN 6:9'],
    ['Quantos peixinhos o rapaz tinha?', 'Dois', 'Três', 'Dez', 'O rapaz tinha dois peixinhos.', 'JHN 6:9'],
    ['Quantos homens se sentaram ali?', 'Cerca de 5 mil', 'Cerca de 500', 'Cerca de 50', 'Só os homens eram cerca de cinco mil.', 'JHN 6:10'],
    ['O que Jesus fez antes de repartir os pães?', 'Deu graças', 'Contou todos', 'Foi embora', 'Jesus tomou os pães, deu graças e os repartiu.', 'JHN 6:11'],
    ['Quantos cestos encheram com as sobras?', 'Doze', 'Cinco', 'Um', 'Recolheram as sobras e encheram doze cestos.', 'JHN 6:13']] },
  { id: 'cego', n: 'O cego vê', r: 'LUK 18:35-43', modo: 'bt', faz: 'Cada acerto clareia o que ele vê.', fim: 'Ele começou a enxergar e seguia Jesus, louvando a Deus.', vf: 'LUK 18:43', p: [
    ['Perto de que cidade o cego estava?', 'Jericó', 'Nazaré', 'Roma', 'Ele estava sentado à beira da estrada, perto de Jericó.', 'LUK 18:35'],
    ['Como o cego chamou Jesus?', 'Filho de Davi', 'Filho de Noé', 'Filho de Levi', 'Ele clamava: “Jesus, Filho de Davi, tenha misericórdia de mim!”', 'LUK 18:38'],
    ['O que as pessoas da frente queriam que ele fizesse?', 'Que ficasse quieto', 'Que cantasse', 'Que fosse pescar', 'Tentaram fazer o homem ficar quieto, mas ele gritava ainda mais alto.', 'LUK 18:39'],
    ['O que ele pediu a Jesus?', 'Eu quero ver', 'Uma casa', 'Dez moedas', 'Ele respondeu: “Senhor, eu quero ver!”', 'LUK 18:41'],
    ['O que Jesus disse que o curou?', 'Sua fé', 'Sua força', 'Sua idade', 'Jesus disse: “Sua fé o curou!”', 'LUK 18:42']] },
  { id: 'lazaro', n: 'Lázaro, venha para fora!', r: 'JHN 11:38-44', modo: 'bt', faz: 'Cada acerto move a pedra um pouco.', fim: 'Lázaro saiu, e Jesus mandou desamarrar as faixas.', vf: 'JHN 11:44', p: [
    ['O que Jesus mandou tirar da entrada do túmulo?', 'A pedra', 'O telhado', 'A escada', 'O túmulo era uma gruta fechada com uma pedra. Jesus disse: “Tirem a pedra”.', 'JHN 11:38-39'],
    ['Que irmã de Lázaro falou com Jesus ali?', 'Marta', 'Raquel', 'Rute', 'Foi Marta, a irmã do morto.', 'JHN 11:39'],
    ['Há quantos dias Lázaro tinha morrido?', 'Quatro', 'Dois', 'Dez', 'Marta disse que ele estava morto havia quatro dias.', 'JHN 11:39'],
    ['Para onde Jesus levantou os olhos ao orar?', 'Para o céu', 'Para o mar', 'Para a cidade', 'Ele levantou os olhos para o céu e disse: “Pai, graças dou ao Senhor, porque me ouviu”.', 'JHN 11:41'],
    ['O que Jesus gritou bem alto?', 'Lázaro, venha para fora!', 'Lázaro, descanse!', 'Lázaro, espere!', 'Jesus gritou: “Lázaro, venha para fora!”', 'JHN 11:43']] },
];
const paoSVG = '<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="44" rx="56" ry="33" fill="#b8662a"/><ellipse cx="60" cy="39" rx="54" ry="31" fill="#eda652"/><path d="M34 24q-6 12 0 24M60 18q-6 14 0 30M86 24q-6 12 0 24" stroke="#fbd79b" stroke-width="7" stroke-linecap="round" fill="none"/></svg>';
const peixinho = (c, d) => `<svg viewBox="0 0 150 80" aria-hidden="true"><g class="nado"><path d="M112 40l34-28q-9 28 0 56z" fill="${d}"/><path d="M50 14Q74-6 92 12l-8 10z" fill="${d}"/><path d="M4 41Q34 2 82 14q26 8 38 26-14 20-38 28Q34 78 4 41z" fill="${c}"/><path d="M12 48q34 28 72 14 22-8 34-22-26 20-60 18-28-1-46-10z" fill="#0002"/><circle cx="26" cy="35" r="5.500" fill="#20101f"/><circle cx="28" cy="33" r="1.800" fill="#fff"/></g></svg>`;
const cestaSVG = (cheia = 0) => `<svg viewBox="0 0 180 130" aria-hidden="true"><path d="M30 60Q90-46 150 60" fill="none" stroke="#8a4f1f" stroke-width="10"/>${cheia ? `<g>${[[46, 56], [78, 46], [112, 48], [138, 58]].slice(0, Math.min(4, cheia)).map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="16" fill="#eda652"/><path d="M${x - 8} ${y - 9}q-3 8 0 14M${x + 6} ${y - 9}q-3 8 0 14" stroke="#fbd79b" stroke-width="4" fill="none"/>`).join('')}${cheia > 4 ? '<path d="M56 44Q66 10 92 16q12 12 6 34z" fill="#ff7a52"/><circle cx="82" cy="24" r="3.500" fill="#20101f"/>' : ''}${cheia > 5 ? '<path d="M100 46q4-32 28-32 12 12 4 36z" fill="#ffc42e"/><circle cx="122" cy="24" r="3.500" fill="#20101f"/>' : ''}</g>` : ''}<path d="M12 60h156l-18 62q-2 6-10 6H40q-8 0-10-6z" fill="#c9822f"/><path d="M17 78h146M22 96h136M27 113h126" stroke="#8a4f1f" stroke-width="5"/><path d="M50 62l10 64M90 62v64M130 62l-10 64" stroke="#8a4f1f" stroke-width="5" opacity=".55"/><rect x="6" y="54" width="168" height="16" rx="8" fill="#e0a04c"/></svg>`;
const barcoM = (x, y, s, f = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-112V6" stroke="#6b3a22" stroke-width="7"/><path d="M6-108Q74-70 70-14H6z" fill="#fff3df"/><path d="M-6-96Q-50-62-52-14h46z" fill="#ffd9a0"/>${f ? `<g>${[-56, -30, -4, 22, 48].map((a, i) => `<path d="M${a} 8q4-${22 + i % 2 * 8} 18-22 12 8 6 22z" fill="${['#ff7a52', '#ffc42e', '#5cc3d0'][i % 3]}"/>`).join('')}</g>` : ''}<path d="M-92 0H92q-10 44-44 44h-96Q-82 44-92 0z" fill="#a8562c"/><path d="M-86 14H86" stroke="#d98a4e" stroke-width="7"/></g>`;
const palmeirinha = (x, y, s) => palmeira(x, y, s);
const cairPontos = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
// k: acertos, n: total, fim: milagre completo
const CENAMIL = {
  cana(k, n, fim) {
    const talha = (x, y, i) => { const cheia = i < k; return `<g transform="translate(${x} ${y})"><path d="M-30-96h60v12q-6 8-4 14 22 14 22 42 0 34-26 40h-44q-26-6-26-40 0-28 22-42 2-6-4-14z" fill="#d9c3b4"/><path d="M-30-96h60v12h-60z" fill="#b99a88"/><path d="M12-70q24 14 22 44 0 30-20 38h8q26-6 26-40 0-28-22-42z" fill="#0001"/><clipPath id="tl${i}"><path d="M-18-62h36q18 12 18 34 0 28-18 32h-36q-18-4-18-32 0-22 18-34z"/></clipPath><g clip-path="url(#tl${i})"><path d="M-40-70h80V12h-80z" fill="#8f7566"/><g class="liq${cheia ? ' sobe' : ''}${fim ? ' vinho' : ''}" style="--d:${i * 170}ms"><path d="M-80-60q10-7 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0V14H-80z"/></g></g></g>`; };
    return `<rect width="800" height="460" fill="#ffd08a"/><circle class="clarao" cx="400" cy="210" r="190" fill="#ffe9b8"/><path d="M0 0h800v120Q700 60 600 120 500 60 400 120 300 60 200 120 100 60 0 120z" fill="#e2476f"/><path d="M0 0h800v74Q700 24 600 74 500 24 400 74 300 24 200 74 100 24 0 74z" fill="#b92556"/>
${cairPontos(13, i => `<g class="balao" style="--d:${i * 210}ms"><path d="M${20 + i * 63} ${118 - (i % 2) * 34}v18" stroke="#8f1f48" stroke-width="2"/><circle cx="${20 + i * 63}" cy="${146 - (i % 2) * 34}" r="11" fill="${['#ffc857', '#fff6e0', '#2ba3ac', '#8a5cf2'][i % 4]}"/></g>`)}
<path d="M0 330h800v130H0z" fill="#c9663f"/><path d="M0 330h800v14H0z" fill="#a84c2c"/><path d="M60 254h680v26H60z" fill="#fff6e8"/><path d="M60 280h680v40q-28 14-57 0t-57 0-57 0-56 0-57 0-57 0-56 0-57 0-57 0-57 0-57 0-55 0z" fill="#ffe3cf"/>
${[[210, 1], [330, 0], [470, 1], [590, 0]].map(([x, u]) => u ? `<g transform="translate(${x} 254)"><path d="M-34 0q0-10 34-10T34 0z" fill="#8a5cf2"/>${[[-14, -14], [0, -14], [14, -14], [-7, -25], [7, -25], [0, -36]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#7c3fc4"/>`).join('')}<path d="M0-44q8-12 18-8-4 12-18 8z" fill="#5cae5a"/></g>` : `<g transform="translate(${x} 254)"><ellipse cy="-13" rx="40" ry="17" fill="#eda652"/><path d="M-16-22q-4 8 0 16M2-24q-4 9 0 18M20-22q-4 8 0 16" stroke="#fbd79b" stroke-width="5" fill="none"/></g>`).join('')}
${`<g transform="translate(400 428) scale(.84) translate(-400 -428)">${[180, 268, 356, 444, 532, 620].map((x, i) => talha(x, 428, i)).join('')}</g>`}`;
  },
  pesca(k, n, fim) {
    return `<rect width="800" height="460" fill="#ffc78f"/><circle class="clarao" cx="560" cy="150" r="80" fill="#fff0c4"/><path d="M0 170q130-90 260-20t260-30 280 10v90H0z" fill="#ef8a76"/><path d="M0 186h800v274H0z" fill="#38a7b8"/><path d="M0 240q100 24 200 0t200 0 200 0 200 0v220H0z" fill="#1f8a9f"/><path d="M0 330q100 24 200 0t200 0 200 0 200 0v130H0z" fill="#14708a"/><path d="M0 460v-30q200-30 400-6t400-10v46z" fill="#e8c088"/>
<g class="boia">${barcoM(fim ? 290 : 400, 190, .92, fim || k > 2)}</g>${fim ? `<g class="boia b2">${barcoM(520, 196, .92, 1)}</g>` : `<path class="redeM" d="M330 236q-10 ${40 + k * 14} 70 ${56 + k * 14} 80-14 70-${56 + k * 14}z" fill="#fff4" stroke="#fff6e0" stroke-width="3" stroke-dasharray="7 6"/>${cairPontos(k * 2, i => `<path transform="translate(${362 + i % 4 * 24} ${262 + (i / 4 | 0) * 20})" d="M-10 0Q0-10 12 0l8-6v12l-8-6Q0 10-10 0z" fill="${['#ff7a52', '#ffc42e', '#fff'][i % 3]}"/>`)}`}
<path d="M120 460q-14-40 4-66 14 26 4 66zM660 460q-20-50 2-84 18 40 6 84z" fill="#3fa67a"/>`;
  },
  mar(k, n) {
    const t = 1 - k / n, on = (y, c, a, d) => `<path class="onda" style="--v:${(9 - t * 6).toFixed(1)}s;--dr:${d}" d="M-400 ${y}${Array.from({ length: 16 }, () => `q50-${6 + a * t} 100 0`).join('')}V470H-400z" fill="${c}"/>`;
    return `<rect width="800" height="460" fill="#ffc08a"/><circle class="clarao" cx="400" cy="170" r="110" fill="#fff0c4"/><path d="M0 230q160-70 330-10t470-20v80H0z" fill="#ef8a76"/><g style="opacity:${t.toFixed(2)};transition:opacity 1.2s"><rect width="800" height="300" fill="#38306a"/><path d="M-20 70q30-60 100-40 40-50 110-20 60-30 110 14 80-40 120 6 70-36 120 8 60-30 110 6 60-24 90 20 60-10 80 30v30H-20z" fill="#5a4f92"/><path d="M-20 40q60-50 140-20 60-40 150-6 90-34 160 6 100-36 170 0 90-20 220 26V0H-20z" fill="#241c4c"/>${cairPontos(34, i => `<path class="gota" style="--d:${i * 137 % 900}ms" d="M${i * 97 % 800} ${90 + i * 53 % 150}l-9 30" stroke="#b9c6ff" stroke-width="3" stroke-linecap="round"/>`)}<path class="raio" d="M610 90l-34 66h28l-22 58 58-78h-30l26-46z" fill="#ffe27a"/></g>
${on(292, '#4fb6c4', 74, 'reverse')}<g class="bal" style="--g:${(t * 11).toFixed(1)}deg;--v:${(3.6 - t * 1.6).toFixed(1)}s">${barcoM(400, 300, 1.15)}<g transform="translate(330 296)"><rect x="-22" y="-8" width="44" height="14" rx="7" fill="#e2476f"/></g></g>${on(342, '#2492a8', 60, 'normal')}${on(400, '#15708a', 44, 'reverse')}`;
  },
  paes(k, n, fim) {
    const gente = (x, y, c, p) => `<g transform="translate(${x} ${y})"><path d="M-17 26q0-26 17-26t17 26z" fill="${c}"/><circle cy="-8" r="11" fill="${p}"/><path d="M-12-8q0-14 12-14T12-8q-12-7-24 0z" fill="${c}"/></g>`;
    return `<rect width="800" height="460" fill="#ffd796"/><circle class="clarao" cx="620" cy="110" r="66" fill="#fff4cf"/>${nuvem(120, 50, .8, '#fff6ea')}${nuvem(380, 34, .6, '#fff6ea', 700)}<path d="M0 210q180-110 400-30t400-40v320H0z" fill="#a8d57f"/><path d="M0 280q200-60 420-10t380-30v220H0z" fill="#7fc06a"/>
${cairPontos(26, i => gente(24 + i * 31, 236 + (i * 37 % 34) - (i > 12 ? 14 : 0), ['#e2476f', '#8a5cf2', '#2ba3ac', '#f59a23', '#fff0dc', '#4d6fd0'][i % 6], ['#c98a5e', '#8f5a3a', '#e3b088'][i % 3]))}<path d="M0 360q200-50 420-10t380-20v130H0z" fill="#5aa85a"/>${cairPontos(16, i => `<path d="M${20 + i * 52} ${430 - i % 3 * 22}q-5-16-10-18M${20 + i * 52} ${430 - i % 3 * 22}q2-18 8-20" stroke="#3f8a48" stroke-width="4" fill="none" stroke-linecap="round"/>`)}
${fim ? cairPontos(12, i => `<g class="pulaC" style="--d:${i * 110}ms"><svg x="${188 + i % 6 * 72}" y="${i < 6 ? 266 : 346}" width="68" height="50" viewBox="0 0 180 130">${cestaSVG(4 + i % 3).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>`) : ''}`;
  },
  cego(k, n) {
    const t = 1 - k / n;
    return `<g style="filter:blur(${(t * 13).toFixed(1)}px) saturate(${(.15 + .85 * (1 - t)).toFixed(2)});transition:filter 1.2s"><rect width="800" height="460" fill="#7fd0e4"/><circle class="clarao" cx="400" cy="130" r="72" fill="#fff4b8"/>${nuvem(210, 70, 1, '#fff')}${nuvem(560, 50, .9, '#fff', 500)}<path d="M0 260q200-90 400-30t400-30v260H0z" fill="#8fce7a"/><g transform="translate(300 150)"><path d="M0 130V30h200v100z" fill="#e0a26e"/><path d="M0 30V14h20v16h25V14h20v16h25V14h20v16h25V14h20v16h25V14h20v16z" fill="#f0bf8a"/><path d="M80 130V86q20-28 40 0v44z" fill="#7a3a22"/><path d="M24 58h24v22H24zM152 58h24v22h-24z" fill="#8f4a2a"/></g><path d="M370 280h60q30 80 190 180H180q160-100 190-180z" fill="#f6d9a0"/>${palmeirinha(210, 350, 1)}${palmeirinha(600, 360, 1.05)}${cairPontos(14, i => { const x = 150 + i * 38, y = 420 - i * 29 % 44; return i > 4 && i < 9 ? '' : `<path d="M${x} ${y}v26" stroke="#3f8a48" stroke-width="4"/>${[0, 1, 2, 3, 4].map(q => `<circle cx="${(x + Math.cos(q * 1.257) * 8).toFixed(1)}" cy="${(y + Math.sin(q * 1.257) * 8).toFixed(1)}" r="6" fill="${['#e2476f', '#8a5cf2', '#ff8a3d', '#fff'][i % 4]}"/>`).join('')}<circle cx="${x}" cy="${y}" r="5" fill="#ffc857"/>`; })}<g class="borbo"><path d="M470 220q-24-26-26 0 2 20 26 6 24 14 26-6-2-26-26 0z" fill="#e2476f"/><path d="M470 212v18" stroke="#3d0a1c" stroke-width="4" stroke-linecap="round"/></g></g><rect width="800" height="460" fill="#120a22" style="opacity:${(t * .86).toFixed(2)};transition:opacity 1.2s"/>`;
  },
  lazaro(k, n, fim) {
    const d = k / n;
    return `<rect width="800" height="460" fill="#ffb27f"/><circle class="clarao" cx="650" cy="120" r="70" fill="#ffe9b8"/>${nuvem(90, 60, .8, '#fff0e4')}<path d="M0 240q180-80 400-30t400-40v290H0z" fill="#e2826a"/><path d="M130 400Q140 120 330 90t290 130q60 80 60 180z" fill="#b98468"/><path d="M130 400Q140 120 330 90q-110 60-130 160t-6 150z" fill="#cf9d80"/><path d="M300 400V290q0-86 90-86t90 86v110z" fill="#3a1a2c"/><path class="luzT" d="M316 400V292q0-72 74-72t74 72v108z" fill="#ffe08a" style="opacity:${(d * .9).toFixed(2)}"/>
${fim ? `<g class="pulaC"><path d="M352 400q-6-96 38-106 44 10 38 106z" fill="#fff8ec"/><circle cx="390" cy="272" r="25" fill="#c98a5e"/><path d="M362 274q-2-34 28-34t28 34q-28-20-56 0z" fill="#fff8ec"/><path d="M354 330q36 14 72 0M352 358q38 14 76 0M351 384q39 12 78 0" stroke="#dcc7b0" stroke-width="6" fill="none"/><path d="M382 272v.1M398 272v.1" stroke="#20101f" stroke-width="6" stroke-linecap="round"/><path d="M382 283q8 7 16 0" stroke="#7a3a22" stroke-width="3" fill="none" stroke-linecap="round"/></g>` : ''}
<path d="M0 392q200-20 400-4t400-6v78H0z" fill="#9a4a4a"/><g class="pedra" style="--x:${(d * 196).toFixed(0)}px;--r:${(d * 118).toFixed(0)}deg"><g><circle cx="390" cy="312" r="98" fill="#a39a94"/><circle cx="390" cy="312" r="98" fill="none" stroke="#7d736e" stroke-width="8"/><path d="M340 270q20-24 46-26M430 360l22-26M352 356l18 14M420 282l20 12" stroke="#7d736e" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="372" cy="316" r="9" fill="#c4bbb4"/></g></g>${palmeirinha(180, 420, .9)}`;
  },
};
const miniMil = (m, k) => `<svg class="mlsvg" viewBox="0 0 800 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${CENAMIL[m.id](k, m.p.length, k >= m.p.length).replace(/id="tl|#tl/g, x => x + m.id)}</svg>`;
const mlFeito = f => !!P.ok['mf:' + MILAGRES[f].id];
const mlAberto = f => !f || mlFeito(f - 1);
const mlCores = [['#ff7a52', '#c93a17'], ['#ffc42e', '#c98300'], ['#ff8fb0', '#c2456f']];
function mlComeca(f) {
  const m = MILAGRES[f]; if (!m || !mlAberto(f)) return;
  Q = { tipo: 'mil', nome: m.n, f, fila: m.p.map((_, i) => i), ok: 0, resp: null, pts: 0, erros: 0, fim2: false }; mlOpcoes(); ir('jogar', true);
}
const mlOpcoes = () => { const p = MILAGRES[Q.f].p[Q.fila[0]]; Q.o = p ? mistura(p.slice(1, 4)) : []; };
function mlEntrada() {
  const n = MILAGRES.filter((_, f) => mlFeito(f)).length, at = MILAGRES.findIndex((_, f) => !mlFeito(f));
  return `<section class="mlin"><div class="mlt"><h2>Milagres de Jesus</h2><p>Pegue pães e peixes na cesta, encha as talhas e acalme o mar. Cada resposta certa faz a cena mudar.</p><button class="b v" data-a="mil:${at < 0 ? 0 : at}">${n === 6 ? 'Jogar de novo' : n ? `Continuar em ${h(MILAGRES[at].n)}` : 'Começar pela festa em Caná'}</button></div>
<ol>${MILAGRES.map((m, f) => { const ab = mlAberto(f), ok = mlFeito(f); return `<li class="${ok ? 'ok' : ab ? 'at' : ''}"><button data-a="mil:${f}" ${ab ? '' : 'disabled'} aria-label="${h(m.n)}${ok ? ', completo' : ab ? '' : ', fechado'}">${miniMil(m, ok ? m.p.length : f === 3 ? 0 : Math.ceil(m.p.length / 2))}<span><b>${h(m.n)}</b><small>${ok ? 'Completo' : ab ? 'Jogar' : 'Fechado'}</small></span></button></li>`; }).join('')}</ol></section>`;
}
function mlItens(m) {
  if (Q.resp !== null || m.modo === 'bt') return '';
  if (m.modo === 'cai') return Q.o.map((o, i) => `<button class="cai" data-a="mlr:${i}" style="--l:${2.5 + i * 32.5}%;--d:${[0, -7.5, -3.7][(i + Q.ok) % 3]}s">${Q.ok < 5 ? paoSVG : peixinho(...mlCores[i])}<b>${h(o)}</b></button>`).join('') + `<div class="cst" id="ml-c">${cestaSVG(Q.ok)}</div>`;
  return Q.o.map((o, i) => `<button class="nad" data-a="mlr:${i}" style="--t:${47 + i * 17}%;--v:${[11, 14, 12][i]}s;--d:${[-1, -9, -5][i]}s">${peixinho(...mlCores[i])}<b>${h(o)}</b></button>`).join('');
}
async function mlCorpo() {
  const m = MILAGRES[Q.f], n = m.p.length;
  if (Q.fim2) return `<div class="mlq"><h2>${h(m.fim)}</h2></div><div class="mlc">${miniMil(m, n)}${confete()}</div><section class="ex sim" role="status"><h3>+${Q.pts} pontos</h3><p>${Q.erros ? `Você acertou todas, com ${Q.erros} ${Q.erros === 1 ? 'tentativa a mais' : 'tentativas a mais'}.` : 'Você acertou todas de primeira.'}</p><blockquote>${h((await versoJogo(m.vf))[0])}</blockquote><div>${botRef(m.r)}</div><div class="row">${Q.f < 5 ? `<button class="b v" id="ml-p" data-a="mil:${Q.f + 1}">Próximo: ${h(MILAGRES[Q.f + 1].n)}</button>` : '<p><strong>Você completou os seis milagres.</strong></p>'}<button class="b s" data-a="mil:${Q.f}">Jogar de novo</button><button class="b s" data-a="sair">Outros jogos</button></div></section>`;
  const p = m.p[Q.fila[0]], r = Q.resp, certa = r !== null && Q.o[r] === p[1];
  return `<div class="mlq"><p>${Q.ok + (certa ? 0 : 1)} de ${n}. ${h(m.faz)}</p><h2>${h(p[0])}</h2></div><div class="mlc m-${m.modo}${certa ? ' foi' : ''}" ${m.modo === 'cai' && r === null ? 'tabindex="0" role="group" aria-label="Mova a cesta com as setas do teclado"' : ''}>${miniMil(m, Q.ok)}${mlItens(m)}${r !== null && m.modo === 'cai' ? `<div class="cst${certa ? ' pula' : ''}" style="left:${Q.cx ?? 50}%">${cestaSVG(Q.ok)}</div>` : ''}${certa ? confete() : ''}</div>
${r === null ? m.modo === 'bt' ? `<div class="mlo">${Q.o.map((o, i) => `<button data-a="mlr:${i}">${h(o)}</button>`).join('')}</div>` : `<p class="mute mld">${m.modo === 'cai' ? 'Arraste o dedo ou o mouse na cena para mover a cesta. Também dá para tocar na resposta.' : 'Os peixes não param: toque no certo.'}</p>` : `<section class="ex ${certa ? 'sim' : 'nao'}" role="status"><h3>${certa ? `Isso mesmo: +${Q.ganho} pontos` : `A resposta certa é: ${h(p[1])}`}</h3>${certa ? '' : `<p>Você escolheu “${h(Q.o[r])}”. Esta pergunta volta no final.</p>`}<p>${h(p[4])}</p><div>${botRef(p[5])}</div><div><button class="b" id="ml-p" data-a="mlprox">${certa && Q.ok === n ? 'Ver o milagre' : 'Continuar'}</button></div></section>`}`;
}
const telaMil = async () => `<div class="qz ml"><div class="row sp"><h1>${h(Q.nome)}</h1><button class="lk" data-a="sair">Sair do jogo</button></div><div id="ml">${await mlCorpo()}</div></div>`;
async function mlPinta(foco) { const e = $('#ml'), t = await mlCorpo(); if (!e?.isConnected) return; e.innerHTML = t; mlLiga(); if (foco) $(foco)?.focus({ preventScroll: true }); }
function mlResponde(i) {
  if (!Q || Q.tipo !== 'mil' || Q.resp !== null || Q.fim2) return;
  const m = MILAGRES[Q.f], k = Q.fila[0], p = m.p[k], id = `ml:${m.id}${k}`; Q.resp = +i;
  const it = $$('#ml .cai')[i]; if (it) Q.cx = (it.offsetLeft + it.offsetWidth / 2) / it.parentElement.offsetWidth * 100;
  if (Q.o[i] === p[1]) { Q.ok++; Q.ganho = P.ok[id] ? 2 : 15; Q.pts += Q.ganho; P.ok[id] = 1; pontuar(Q.ganho); } else Q.erros++;
  mlPinta('#ml-p').then(() => $('#ml .ex')?.scrollIntoView({ block: 'nearest', behavior: parado() ? 'auto' : 'smooth' }));
}
function mlProx() {
  const m = MILAGRES[Q.f], k = Q.fila.shift(), certa = Q.o[Q.resp] === m.p[k][1]; if (!certa) Q.fila.push(k); Q.resp = null;
  if (!Q.fila.length) { Q.fim2 = true; if (!mlFeito(Q.f)) { P.ok['mf:' + m.id] = 1; Q.pts += 30; pontuar(30); } salvar(); } else mlOpcoes();
  mlPinta(Q.fim2 ? '#ml-p' : '.mlo button').then(() => $('.ml')?.scrollIntoView({ block: 'start', behavior: parado() ? 'auto' : 'smooth' }));
}
// a cesta segue o dedo, o mouse ou as setas; o que cair dentro dela é a resposta
function mlLiga() {
  const c = $('#ml .m-cai[tabindex]'), b = $('#ml-c'); if (!c || !b) return;
  let x = 50, moveu = false; const poe = v => { x = Math.max(12, Math.min(88, v)); b.style.left = x + '%'; moveu = true; };
  const dedo = e => { const r = c.getBoundingClientRect(); poe((e.clientX - r.left) / r.width * 100); };
  c.onpointermove = dedo; c.onpointerdown = dedo;
  c.onkeydown = e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); poe(x + (e.key === 'ArrowLeft' ? -11 : 11)); } };
  if (parado()) return;
  const olha = () => {
    if (!c.isConnected || !Q || Q.resp !== null) return;
    if (moveu) { const a = b.getBoundingClientRect(); for (const [i, e] of $$('.cai', c).entries()) { const r = e.getBoundingClientRect(), dx = Math.abs(r.left + r.width / 2 - a.left - a.width / 2), base = r.top + r.height * .5; if (dx < a.width * .42 && base > a.top + a.height * .2 && base < a.top + a.height * .75) return mlResponde(i); } }
    requestAnimationFrame(olha);
  };
  requestAnimationFrame(olha);
}
const MLA = { mil: f => mlComeca(+f), mlr: i => mlResponde(+i), mlprox: () => mlProx() };
