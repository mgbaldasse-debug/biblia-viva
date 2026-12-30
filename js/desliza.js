// Deslizar para o lado muda de aba: dedo na tela, dois dedos no touchpad, arrastar com o mouse no topo, setas do teclado ou as setas nas bordas.
const DZ = { x: 0, y: 0, dx: 0, eixo: '', id: null, roda: 0, trava: 0, fim: 0 };
const parado = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const vizinha = d => ABAS[ABAS.findIndex(x => x[0] === dona(U.aba)) + d];
const TECLA = 'input,textarea,select,[contenteditable]';
// quem rola de lado por conta própria (menu, prateleira, listas) fica com o gesto
const temRolagem = e => { for (; e && e !== document.body; e = e.parentElement) if (e.scrollWidth > e.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(e).overflowX)) return true; return false; };
const livre = e => !dlg.open && !e.closest(`${TECLA},dialog,.mlc,.mpv,#dock,#bola,#tocador,#barra,.bz`) && !temRolagem(e);
function solta(ms = 220) { tela.style.transition = ms && !parado() ? `transform ${ms}ms,opacity ${ms}ms` : ''; tela.style.transform = tela.style.opacity = ''; setTimeout(() => { tela.style.transition = ''; }, ms); }
function muda(d, alvo) {
  if (alvo?.closest?.('.prat')) { solta(0); return A.es(d * 3); } // na prateleira, o gesto passa os livros
  const v = vizinha(d); if (!v || Date.now() < DZ.trava) return solta(); DZ.trava = Date.now() + 520;
  const entra = () => { solta(0); if (parado()) return; tela.animate([{ transform: `translateX(${d * 90}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 330, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
  if (parado()) { ir(v[0]); return entra(); }
  tela.style.transition = 'transform 130ms ease-in,opacity 130ms'; tela.style.transform = `translateX(${-d * 110}px)`; tela.style.opacity = 0;
  setTimeout(() => { const antes = tela.firstElementChild; ir(v[0]); let n = 0; const espera = () => { if (tela.firstElementChild !== antes || n++ > 40) entra(); else setTimeout(espera, 25); }; espera(); }, 130);
}
function anda(dx) { DZ.dx = dx; if (DZ.alvo?.closest('.prat')) return; const v = vizinha(dx < 0 ? 1 : -1); if (!parado()) tela.style.transform = `translateX(${v ? dx * .55 : dx * .15}px)`; }
const larga = () => { const d = DZ.dx, e = DZ.eixo; DZ.id = null; DZ.dx = 0; DZ.eixo = ''; if (e !== 'x') return; DZ.fim = Date.now(); Math.abs(d) > 64 ? muda(d < 0 ? 1 : -1, DZ.alvo) : solta(); };
const decide = (dx, dy) => { if (!DZ.eixo && Math.hypot(dx, dy) > 10) DZ.eixo = Math.abs(dx) > Math.abs(dy) * 1.4 ? 'x' : 'y'; return DZ.eixo === 'x'; };

// dedo
addEventListener('touchstart', e => { const t = e.touches[0]; DZ.alvo = e.target; DZ.eixo = ''; DZ.dx = 0; DZ.id = e.touches.length === 1 && tela.contains(e.target) && livre(e.target) ? 't' : null; DZ.x = t.clientX; DZ.y = t.clientY; }, { passive: true });
addEventListener('touchmove', e => { if (DZ.id !== 't') return; if (e.touches.length > 1) { DZ.eixo = ''; DZ.id = null; return solta(); } const t = e.touches[0], dx = t.clientX - DZ.x; if (decide(dx, t.clientY - DZ.y)) { if (e.cancelable) e.preventDefault(); anda(dx); } }, { passive: false });
addEventListener('touchend', () => DZ.id === 't' && larga()); addEventListener('touchcancel', () => { if (DZ.id === 't') { DZ.id = null; DZ.eixo = ''; solta(); } });
// mouse: só no desenho do topo, para não atrapalhar quem seleciona texto
addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button || !e.target.closest('.topo,.hero') || !livre(e.target)) return; Object.assign(DZ, { id: 'm', alvo: e.target, x: e.clientX, y: e.clientY, dx: 0, eixo: '' }); });
addEventListener('pointermove', e => { if (DZ.id !== 'm') return; if (!e.buttons) return larga(); const dx = e.clientX - DZ.x; if (decide(dx, e.clientY - DZ.y)) { getSelection().removeAllRanges(); anda(dx); } });
addEventListener('pointerup', () => DZ.id === 'm' && larga());
addEventListener('dragstart', e => { if (DZ.id === 'm') e.preventDefault(); });
addEventListener('click', e => { if (Date.now() - DZ.fim < 80) { e.stopPropagation(); e.preventDefault(); } }, true);
// touchpad: dois dedos para o lado
let calma; addEventListener('wheel', e => {
  if (e.ctrlKey || Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.5 || !tela.contains(e.target) || !livre(e.target)) return;
  e.preventDefault(); clearTimeout(calma); calma = setTimeout(() => { DZ.roda = 0; DZ.gasto = false; }, 160);
  if (DZ.gasto) return; DZ.roda += e.deltaX; if (Math.abs(DZ.roda) > 90) { DZ.gasto = true; muda(DZ.roda > 0 ? 1 : -1, e.target); }
}, { passive: false });
// teclado
addEventListener('keydown', e => { if (!/^Arrow(Left|Right)$/.test(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || dlg.open || e.target.closest(TECLA) || temRolagem(e.target) || document.body.dataset.jogo) return; muda(e.key === 'ArrowRight' ? 1 : -1); });
// setas nas bordas, com o nome da aba para onde levam
function bordas() {
  let c = $('#bordas'); if (!c) { c = document.createElement('div'); c.id = 'bordas'; document.body.append(c); c.onclick = e => { const b = e.target.closest('button'); if (b) muda(+b.dataset.d); }; }
  c.innerHTML = [-1, 1].map(d => { const v = vizinha(d); return v ? `<button data-d="${d}" class="${d < 0 ? 'be1' : 'be2'}" aria-label="Ir para ${v[1]}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg><span>${v[1]}</span></button>` : ''; }).join('');
}
