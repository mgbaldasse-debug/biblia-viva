// Menu das abas. No celular é uma pílula solta da borda: a marca dourada corre até a aba e cada ícone tem o próprio movimento ao tocar.
const DK = {
  inicio: [['M3 11l9-8 9 8v10H3z', 'k-casa'], ['M9 21v-6h6v6', 'k-porta']],
  devocional: [['M6 18a6 6 0 0112 0', 'k-sobe'], ['M12 4v4M4 9l2 2M20 9l-2 2', 'k-raio'], ['M3 18h18M8 22h8']],
  plano: [['M4 5h16v16H4zM4 10h16'], ['M8 3v4M16 3v4', 'k-sobe'], ['M8.500 15l2.500 2.500 4.500-4.500', 'k-cruz']],
  ler: [['M12 6v15'], ['M12 6Q8 3 3 4v15q5-1 9 2', 'k-pagE'], ['M12 6q4-3 9-2v15q-5-1-9 2', 'k-pagD']],
  estudar: [['M10 3a7 7 0 100 14 7 7 0 000-14zM15.500 15.500L21 21', 'k-lupa']],
  tempo: [['M3 12h18'], ['M6 8v8', 'k-t1'], ['M12 5v14', 'k-t2'], ['M18 8v8', 'k-t3']],
  apostolos: [['M9 11a4 4 0 100-8 4 4 0 000 8zM2 21q0-7 7-7t7 7', 'k-a1'], ['M16 4a4 4 0 010 7M18 14q4 1 4 7', 'k-a2']],
  jogar: [['M7 8h10q5 0 5 6t-4 5l-3-3H9l-3 3q-4 1-4-5t5-6z'], ['M8 11v4M6 13h4', 'k-cruz'], ['M16 12h.1M18 14h.1', 'k-bot']],
  ranking: [['M8 21h8M12 17v4M6 4h12v5a6 6 0 01-12 0zM6 6H2q0 6 5 6M18 6h4q0 6-5 6', 'k-taca'], ['M12 6.500v4', 'k-um']],
  mural: [['M4 4h16v12H10l-6 5z', 'k-bil'], ['M8 8h8', 'k-l1'], ['M8 12h5', 'k-l2']],
  chat: [['M3 5h13v9H9l-4 4v-4H3z', 'k-c1'], ['M19 9h2v9h-2v3l-3-3h-5', 'k-c2']],
  acessos: [['M3 21V8h4v3h3V8h4v3h3V8h4v13z'], ['M9.500 21v-4a2.500 2.500 0 015 0v4', 'k-portao']],
};
const dkEl = $('#dock');
dkEl.innerHTML = '<i class="bolha" aria-hidden="true"></i>' + ABAS.map(([k, n]) => `<a href="#${k}"><svg class="ic d-${k}" viewBox="0 0 24 24" aria-hidden="true">${DK[k].map(([d, c]) => `<path d="${d}"${c ? ` class="${c}"` : ''}/>`).join('')}</svg>${n}</a>`).join('');
const dkBolha = dkEl.firstElementChild;
function dkBordas() { dkEl.classList.toggle('ini', dkEl.scrollLeft < 6); dkEl.classList.toggle('fim', dkEl.scrollLeft + dkEl.clientWidth > dkEl.scrollWidth - 6); }
function dkPoe() { const at = $('[aria-current]', dkEl); if (at) { dkBolha.style.width = at.offsetWidth + 'px'; dkBolha.style.transform = `translateX(${at.offsetLeft}px)`; } dkBordas(); return at; }
function dkAnima(a) { if (!a || parado()) return; a.classList.remove('toca'); void a.offsetWidth; a.classList.add('toca'); clearTimeout(a.fimToque); a.fimToque = setTimeout(() => a.classList.remove('toca'), 950); }
function doca(aba, toque) {
  const antes = $('[aria-current]', dkEl), at = $(`a[href="#${dona(aba)}"]`, dkEl), mudou = at !== antes;
  if (mudou) { antes?.removeAttribute('aria-current'); at?.setAttribute('aria-current', 'page'); }
  dkPoe(); if (!at) return;
  if (toque || mudou && antes) dkAnima(at);
  if (mudou) { const x = at.offsetLeft - dkEl.clientWidth / 2 + at.offsetWidth / 2; antes && !parado() ? dkEl.scrollTo({ left: x, behavior: 'smooth' }) : dkEl.scrollLeft = x; }
  if (!antes) requestAnimationFrame(() => requestAnimationFrame(() => dkEl.classList.add('pronto')));
}
dkEl.addEventListener('click', e => { const a = e.target.closest('a'); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) doca(a.hash.slice(1), true); });
dkEl.addEventListener('scroll', dkBordas, { passive: true });
new ResizeObserver(dkPoe).observe(dkEl); document.fonts?.ready.then(dkPoe);
