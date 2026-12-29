// Avatares: personagens bíblicos desenhados em SVG a partir de uma lista de traços.
const PELE = ['#f0c4a0', '#f4cdab', '#f7d6ba', '#edbd97', '#f9dcc4'];
// cada pessoa pode trocar o tom no perfil; fica guardado junto do personagem, como em "ester~2"
const TOM_PELE = [['Claro', ''], ['Médio', '#dba679'], ['Moreno', '#a9704a'], ['Escuro', '#70432b']];
const AVATARES = [
  // id, nome, referência, pele, cabelo, barba (0 a 3), cabeça, cor da roupa, cor do adorno, objeto
  ['noe', 'Noé', 'GEN 6:9', 1, '#efe9df', 3, 'capuz', '#1d3fd6', '#1d3fd6', 'pomba'],
  ['abraao', 'Abraão', 'GEN 12:1', 2, '#d9d2c7', 3, 'turbante', '#8a5a16', '#f2c230', 'cajado'],
  ['sara', 'Sara', 'GEN 21:6', 2, '#4a2b1b', 0, 'veu', '#e0213f', '#e8883f', ''],
  ['jose', 'José', 'GEN 37:3', 1, '#23150f', 0, 'faixa', '#e0213f', '#f2c230', 'listras'],
  ['moises', 'Moisés', 'EXO 3:10', 0, '#cfc7ba', 3, 'capuz', '#a3172e', '#a3172e', 'tabuas'],
  ['miria', 'Miriã', 'EXO 15:20', 0, '#1d120d', 0, 'veu', '#0c8f86', '#0c8f86', 'pandeiro'],
  ['josue', 'Josué', 'JOS 1:9', 1, '#2b1a12', 2, 'elmo', '#5b1a6e', '#c9a227', 'espada'],
  ['debora', 'Débora', 'JDG 4:4', 3, '#160d09', 0, 'veu', '#2f8f3a', '#f2c230', 'palmeira'],
  ['gideao', 'Gideão', 'JDG 6:12', 1, '#3a2316', 2, 'faixa', '#c4561a', '#ffffff', 'trombeta'],
  ['sansao', 'Sansão', 'JDG 16:17', 2, '#2a170e', 2, 'longo', '#a3172e', '#a3172e', ''],
  ['rute', 'Rute', 'RUT 1:16', 1, '#3b2115', 0, 'veu', '#c4561a', '#f4ead5', 'espiga'],
  ['samuel', 'Samuel', '1SA 3:10', 4, '#5a3823', 0, 'curto', '#f4ead5', '#1d3fd6', 'lampada'],
  ['davi', 'Davi', '1SA 16:12', 2, '#7a3b17', 0, 'coroa', '#1d3fd6', '#f2c230', 'harpa'],
  ['salomao', 'Salomão', '1KI 3:9', 1, '#1f130d', 2, 'coroa', '#5b1a6e', '#f2c230', ''],
  ['elias', 'Elias', '1KI 18:36', 0, '#8b8178', 3, 'longo', '#6b4a2b', '#6b4a2b', 'fogo'],
  ['ester', 'Ester', 'EST 4:14', 2, '#1a0f0b', 0, 'rainha', '#5b1a6e', '#f2c230', ''],
  ['daniel', 'Daniel', 'DAN 6:10', 1, '#24150e', 1, 'turbante', '#0c8f86', '#ffffff', 'leao'],
  ['jonas', 'Jonas', 'JON 2:1', 2, '#4b2d1c', 2, 'curto', '#1d7fb8', '#1d7fb8', 'peixe'],
  ['maria', 'Maria', 'LUK 1:38', 2, '#3a2115', 0, 'veu', '#ffffff', '#2f62d9', ''],
  ['joaobatista', 'João Batista', 'MAT 3:4', 0, '#2d1a10', 3, 'longo', '#8a5a2b', '#8a5a2b', 'agua'],
  ['pedro', 'Pedro', 'MAT 4:18', 1, '#a69c90', 2, 'curto', '#1d3fd6', '#1d3fd6', 'peixe'],
  ['madalena', 'Maria Madalena', 'JHN 20:18', 4, '#7b3a1c', 0, 'veu', '#e0213f', '#a3172e', ''],
  ['paulo', 'Paulo', 'ACT 9:15', 2, '#4a3626', 2, 'calvo', '#a3172e', '#a3172e', 'rolo'],
  ['lidia', 'Lídia', 'ACT 16:14', 3, '#1b100b', 0, 'veu', '#7a1f8f', '#7a1f8f', 'tecido'],
].map(([id, nome, ref, pele, cabelo, barba, cabeca, roupa, adorno, obj]) => ({ id, nome, ref, pele: PELE[pele], cabelo, barba, cabeca, roupa, adorno, obj }));

const OBJ = {
  pomba: '<path d="M73 80q8-9 16-4l5 1-4 3q-3 9-12 8l-7 4 2-7z" fill="#fff"/><path d="M78 80q-1-9 6-13 2 8-1 13z" fill="#e8e2f0"/><circle cx="89" cy="78" r="1" fill="#2a0f38"/>',
  cajado: '<path d="M84 100V52q0-9 7-9t6 8" fill="none" stroke="#6b3f1c" stroke-width="4" stroke-linecap="round"/>',
  tabuas: '<path d="M68 98V80q0-6 6-6t6 6v18zM81 98V80q0-6 6-6t6 6v18z" fill="#d8d3c8"/><path d="M71 83h6M71 88h6M71 93h6M84 83h6M84 88h6M84 93h6" stroke="#8d867a" stroke-width="1.5"/>',
  pandeiro: '<circle cx="83" cy="83" r="11" fill="#f4ead5" stroke="#a3172e" stroke-width="4"/><circle cx="74" cy="78" r="2" fill="#f2c230"/><circle cx="92" cy="78" r="2" fill="#f2c230"/><circle cx="83" cy="94" r="2" fill="#f2c230"/>',
  espada: '<path d="M84 97V66l3-6 3 6v31z" fill="#d6dbe6"/><path d="M79 88h16v4H79z" fill="#c9a227"/>',
  palmeira: '<path d="M85 100q-2-14 1-24" stroke="#7a4a20" stroke-width="4" fill="none"/><path d="M86 76q-10-8-16 0 8-2 16 0zm0 0q10-8 14 1-7-3-14-1zm0 0q-4-12-12-10 7 2 12 10zm0 0q3-12 11-9-7 2-11 9z" fill="#1c6b2b"/>',
  trombeta: '<path d="M66 92q14 2 20-14l8 3q-7 19-28 15z" fill="#e9d3a4"/><path d="M85 79l10 3 1-7-8-3z" fill="#c9a227"/>',
  espiga: '<g stroke="#c9922a" stroke-width="2" fill="#f2c230"><path d="M82 100V68M88 100q0-16 5-28" fill="none"/><ellipse cx="82" cy="70" rx="3.5" ry="8"/><ellipse cx="94" cy="72" rx="3.5" ry="8" transform="rotate(18 94 72)"/></g>',
  lampada: '<path d="M70 88q0 9 11 9t13-11l-7 3q-9-5-17-1z" fill="#c4561a"/><path d="M94 85q-5-6 0-13 5 7 0 13z" fill="#f2c230"/>',
  harpa: '<path d="M72 97q-4-24 8-30 6 8 15 6-2 18-15 24z" fill="none" stroke="#c9922a" stroke-width="4"/><path d="M77 93V74M82 92V74M87 86V75" stroke="#fff" stroke-width="1.2"/>',
  fogo: '<path d="M85 98q-13-3-10-15 2-6 7-9-1 6 3 8 1-10 7-15 0 9 4 14 4 14-11 17z" fill="#e0213f"/><path d="M85 97q-7-3-4-10l4 3q1-5 4-7 4 12-4 14z" fill="#f2c230"/>',
  leao: '<circle cx="83" cy="84" r="12" fill="#a8571a"/><circle cx="83" cy="85" r="8" fill="#eeb04c"/><circle cx="80" cy="83" r="1.2"/><circle cx="86" cy="83" r="1.2"/><path d="M81 87h4l-2 2z" fill="#5a2b10"/>',
  peixe: '<path d="M66 85q10-11 22-1l8-6v14l-8-6q-12 9-22-1z" fill="#f2a03d"/><circle cx="72" cy="84" r="1.5" fill="#2a0f38"/>',
  agua: '<path d="M83 66q12 15 9 22-3 8-9 8t-9-8q-3-7 9-22z" fill="#58b7e8"/><path d="M78 86q1 5 5 6" stroke="#fff" stroke-width="2" fill="none"/>',
  rolo: '<path d="M70 76h22v20H70z" fill="#f4ead5"/><path d="M68 73h26v5H68zM68 94h26v5H68z" fill="#c9922a"/><path d="M74 82h14M74 86h14M74 90h9" stroke="#8d6a3a" stroke-width="1.5"/>',
  tecido: '<path d="M68 78q12-6 26 0v20H68z" fill="#b02fcf"/><path d="M68 85q12-6 26 0M68 92q12-6 26 0" stroke="#e7a9f4" stroke-width="2" fill="none"/>',
  listras: '<path d="M22 100l6-24M34 100l3-27M66 100l-3-27M78 100l-6-24" stroke="#f2c230" stroke-width="5"/><path d="M50 100V76" stroke="#0c8f86" stroke-width="6"/>',
};
const FUNDO = ['#ffd45c', '#8fd3ff', '#ffb3a7', '#c9b1ff', '#a6e3b0'];

function avatarSVG(id, rotulo = true) {
  const [quem1, tom] = String(id || '').split('~'), i = Math.max(0, AVATARES.findIndex(a => a.id === quem1)), a = { ...AVATARES[i] }; a.pele = TOM_PELE[tom]?.[1] || a.pele;
  const claro = a.roupa === '#ffffff' || a.roupa === '#f4ead5';
  const cab = {
    capuz: `<path d="M23 78Q17 18 50 16t27 62l-9-6q4-40-18-41T32 72z" fill="${a.adorno}"/><path d="M68 72q4-40-18-41" fill="none" stroke="#0003" stroke-width="3"/>`,
    veu: `<path d="M20 90Q14 17 50 15t30 75l-13-8q8-42-10-49-17-3-22 8-6 14-2 41z" fill="${a.adorno}"/><path d="M57 33q16 8 10 49l13 8q3-38-6-55z" fill="#0002"/>`,
    turbante: `<path d="M28 38Q24 14 50 13t22 25q-22-10-44 0z" fill="${a.adorno}"/><path d="M29 34q20-20 41-3M35 21q18-2 30 13" stroke="#0002" stroke-width="3" fill="none"/>`,
    faixa: `<path d="M28 42Q26 16 50 16t22 26q-3-13-10-14-14 5-26 1-6 4-8 13z" fill="${a.cabelo}"/><path d="M28 33q22-8 44 0v6q-22-8-44 0z" fill="${a.adorno}"/>`,
    elmo: `<path d="M27 44Q24 16 50 15t23 29l-6-7H33z" fill="${a.adorno}"/><path d="M50 15q-3-8 6-11 10 1 13 12-9-5-19-1z" fill="#e0213f"/><path d="M33 37h34" stroke="#0003" stroke-width="3"/>`,
    longo: `<path d="M24 82Q16 16 50 15t26 67l-9-10q6-26-3-40-16 5-28 0-9 14-3 40z" fill="${a.cabelo}"/>`,
    curto: `<path d="M28 44Q24 16 50 16t22 28q-3-14-9-16-15 6-27 1-6 4-8 15z" fill="${a.cabelo}"/>`,
    calvo: `<path d="M28 52q-3-12 2-20 1 10 3 14zM72 52q3-12-2-20-1 10-3 14z" fill="${a.cabelo}"/>`,
    coroa: `<path d="M27 50Q24 20 50 20t23 30q-3-15-9-18-15 5-28 0-6 4-9 18z" fill="${a.cabelo}"/><path d="M30 31l-3-18 11 8 12-12 12 12 11-8-3 18q-20-6-40 0z" fill="${a.adorno}"/><circle cx="50" cy="23" r="3" fill="#e0213f"/>`,
    rainha: `<path d="M22 84Q16 18 50 17t28 67l-11-8q6-34-6-44-18 4-24 14-6 10-4 30z" fill="${a.cabelo}"/><path d="M33 29l-1-14 9 7 9-10 9 10 9-7-1 14q-17-5-34 0z" fill="${a.adorno}"/><circle cx="50" cy="22" r="2.5" fill="#e0213f"/>`,
  }[a.cabeca];
  const barba = ['',
    `<path d="M33 55q2 17 17 18 15-1 17-18-4 8-17 8t-17-8z" fill="${a.cabelo}" opacity=".55"/>`,
    `<path d="M31 49q1 27 19 28 18-1 19-28-4 11-10 10-9-5-18 0-6 1-10-10z" fill="${a.cabelo}"/>`,
    `<path d="M31 48q-1 32 19 43 20-11 19-43-4 12-10 11-9-5-18 0-6 1-10-11z" fill="${a.cabelo}"/>`][a.barba];
  return `<svg class="av" viewBox="0 0 100 100" ${rotulo ? `role="img" aria-label="${a.nome}"` : 'aria-hidden="true"'}>
<rect width="100" height="100" rx="30" fill="${FUNDO[i % 5]}"/>
<path d="M10 100q3-26 28-28h24q25 2 28 28z" fill="${a.roupa}"/><path d="M62 72q25 2 28 28H72q0-18-10-28z" fill="${claro ? '#0001' : '#0003'}"/>
${a.obj === 'listras' ? OBJ.listras : ''}<path d="M42 62h16v12q-8 8-16 0z" fill="${a.pele}"/><path d="M42 67q8 6 16 0v5q-8 6-16 0z" fill="#0002"/>
<path d="M30 42q0-20 20-20t20 20q0 28-20 28T30 42z" fill="${a.pele}"/><path d="M58 24q12 5 12 18 0 25-17 28 13-22 5-46z" fill="#0001"/>
<ellipse cx="42" cy="46" rx="2.4" ry="3" fill="#22120c"/><ellipse cx="58" cy="46" rx="2.4" ry="3" fill="#22120c"/><circle cx="42.8" cy="45" r=".8" fill="#fff"/><circle cx="58.8" cy="45" r=".8" fill="#fff"/>
<path d="M37 40q5-3 9 0M54 40q5-3 9 0" stroke="${a.barba === 3 ? a.cabelo : '#2a170e'}" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M50 47l-2 7h4" fill="none" stroke="#0003" stroke-width="1.6"/>${barba}
<path d="M44 60q6 5 12 0" fill="none" stroke="${a.barba > 1 ? '#fff' : '#7a2a20'}" stroke-width="2.2" stroke-linecap="round"/>${cab}${a.obj && a.obj !== 'listras' ? OBJ[a.obj] : ''}</svg>`;
}
