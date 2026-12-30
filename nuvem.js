// Versão aberta da Bíblia Viva: entrada com e-mail ou Google e dados guardados no Firebase.
// Entrega ao app o mesmo "banco" e a mesma "conta" que ele já usa, sem mudar as telas.
(() => {
  const $n = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const LINK = location.origin + location.pathname.replace(/index\.html$/, ''), ls = { ler: k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, por: (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch { /* sem armazenamento */ } } };
  { const c = new URLSearchParams(location.search).get('convite'); if (c) { ls.por('bv-convite', c.trim().toUpperCase().slice(0, 20)); history.replaceState(null, '', location.pathname + location.hash); } }
  { const t = location.hash.match(/^#trazer=([\w-]{10,900000})$/); if (t) { ls.por('bv-trazer', JSON.stringify(t[1])); history.replaceState(null, '', location.pathname + '#acessos'); } }
  const N = { fb: null, auth: null, bd: null, eu: null, dona: false, codigo: '', membros: {}, nome: '', tela: 'espera', msg: '', bom: false, indo: false, instala: null };
  let entrou; const dentro = new Promise(r => { entrou = r; });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); N.instala = e; });

  const novoCodigo = () => { const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint8Array(8)); return [...r].map(x => a[x % a.length]).join(''); };
  const ref = c => { const p = c.split('/'); return N.fb.doc(N.bd, ...p); };
  const foto = s => ({ id: s.id, exists: s.exists(), data: () => s.data(), metadata: s.metadata });
  const COD = { 'permission-denied': 'permission_denied', 'resource-exhausted': 'quota_exceeded', unavailable: 'unavailable' };
  const troca = p => Promise.race([p, new Promise((_, n) => setTimeout(() => n({ code: 'unavailable' }), 12000))]).catch(e => { throw { code: COD[e?.code] || e?.code || 'erro', message: e?.message }; });
  const limpo = d => JSON.parse(JSON.stringify(d));
  const db = {
    doc: c => ({ get: async () => foto(await troca(N.fb.getDoc(ref(c)))), set: d => troca(N.fb.setDoc(ref(c), limpo(d))), delete: () => troca(N.fb.deleteDoc(ref(c))), onSnapshot: (f, e) => N.fb.onSnapshot(ref(c), s => { if (!s.metadata.hasPendingWrites) f(foto(s)); }, e) }),
    collection: c => ({ onSnapshot: (f, e) => N.fb.onSnapshot(N.fb.collection(N.bd, ...c.split('/')), q => f({ docs: q.docs.map(foto), metadata: q.metadata }), e) }),
  };
  const user = { id: async () => N.eu.uid, isOwner: async () => N.dona, canEdit: async () => N.dona, can: async () => true, profiles: async ids => Object.fromEntries(ids.filter(i => N.membros[i]).map(i => [i, { name: N.membros[i].nome }])) };
  window.claude = { use: async n => { if (n !== 'db' && n !== 'user') return null; await dentro; return n === 'db' ? db : user; } };

  // ---------- telas de entrada ----------
  const ERRO = { 'auth/invalid-email': 'Esse e-mail não parece certo.', 'auth/missing-password': 'Escreva a senha.', 'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.', 'auth/email-already-in-use': 'Esse e-mail já tem conta. Use “Já tenho conta”.', 'auth/invalid-credential': 'E-mail ou senha não conferem.', 'auth/user-not-found': 'Não achei conta com esse e-mail.', 'auth/wrong-password': 'E-mail ou senha não conferem.', 'auth/too-many-requests': 'Muitas tentativas seguidas. Espere alguns minutos.', 'auth/network-request-failed': 'Sem internet agora. Tente de novo.', 'auth/popup-closed-by-user': 'A janela do Google foi fechada antes de terminar.', 'auth/cancelled-popup-request': 'A janela do Google foi fechada antes de terminar.', 'auth/popup-blocked': 'O navegador bloqueou a janela do Google. Libere a janela ou entre com e-mail e senha.', 'auth/operation-not-allowed': 'Esse jeito de entrar ainda não foi ligado no Firebase.', 'auth/unauthorized-domain': 'Este endereço ainda não foi autorizado no Firebase.' };
  const erro = e => { console.error(e); N.msg = ERRO[e?.code] || 'Não consegui agora. Tente de novo.'; N.bom = false; N.indo = false; pinta(); };
  const google = '<button type="button" class="ngo" data-n="google"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23 12.300c0-.8-.1-1.600-.2-2.300H12v4.400h6.200a5.300 5.300 0 01-2.300 3.500v2.900h3.700c2.200-2 3.400-5 3.400-8.500z"/><path fill="#34A853" d="M12 23.500c3.100 0 5.700-1 7.600-2.800l-3.700-2.900c-1 .7-2.300 1.100-3.900 1.100-3 0-5.500-2-6.400-4.700H1.800v3A11.500 11.500 0 0012 23.500z"/><path fill="#FBBC05" d="M5.600 14.200a6.900 6.900 0 010-4.400v-3H1.800a11.500 11.500 0 000 10.400z"/><path fill="#EA4335" d="M12 5.100c1.700 0 3.200.6 4.400 1.700l3.300-3.300A11.500 11.500 0 001.800 6.800l3.800 3C6.500 7.100 9 5.100 12 5.100z"/></svg>Entrar com o Google</button>';
  const TELAS = {
    tenta: () => '<h1>Sem internet agora</h1><p>Você já entrou, mas a internet não respondeu. Vou tentar de novo sozinho.</p><button class="ngv" data-n="denovo">Tentar agora</button>',
    espera: () => '<i class="efio"></i><p>Abrindo…</p>',
    config: () => '<h1>Falta um passo</h1><p>O banco de dados ainda não foi ligado. Falta colar a configuração do Firebase no arquivo firebase-config.js.</p>',
    entrar: () => `<h1>Entrar</h1><p>Entre para ler, jogar e guardar tudo na sua conta.</p>${google}<form data-n="entra"><label>E-mail<input id="n-em" name="email" type="email" autocomplete="username" required value="${esc(ls.ler('bv-email'))}"></label><label>Senha<input name="password" id="n-se" type="password" autocomplete="current-password" required></label><button class="ngv">Entrar</button></form><div class="nli"><button data-n="vai:criar">Criar conta</button><button data-n="esqueci">Esqueci minha senha</button></div>`,
    criar: () => `<h1>Criar conta</h1>${google}<form data-n="cria"><label>Seu nome<input id="n-no" autocomplete="name" maxlength="60" required></label><label>E-mail<input id="n-em" name="email" type="email" autocomplete="username" required></label><label>Senha, com 6 ou mais caracteres<input id="n-se" type="password" autocomplete="new-password" minlength="6" required></label>${aviso}<button class="ngv">Criar minha conta</button></form><div class="nli"><button data-n="vai:entrar">Já tenho conta</button></div>`,
    primeira: () => `<h1>Criar o grupo</h1><p>Esta é a primeira conta deste app. Ela vai cuidar do grupo: convidar pessoas e tirar itens do mural.</p><form data-n="funda"><label>Seu nome<input id="n-no" maxlength="60" required value="${esc(N.nome)}"></label><button class="ngv">Criar o grupo</button></form><div class="nli"><button data-n="sai">Usar outra conta</button></div>`,
    convite: () => `<h1>Código do convite</h1><p>Peça o código a quem convidou você, ou abra o link do convite.</p><form data-n="junta"><label>Seu nome<input id="n-no" maxlength="60" required value="${esc(N.nome)}"></label><label>Código<input id="n-co" maxlength="20" autocapitalize="characters" autocomplete="off" required value="${esc(ls.ler('bv-convite'))}"></label>${aviso}<button class="ngv">Entrar no grupo</button></form><div class="nli"><button data-n="sai">Usar outra conta</button></div>`,
  };
  const aviso = '<label class="nch"><input type="checkbox" id="n-ok" required><span>Li o <button type="button" data-n="lgpd">aviso de dados</button> e concordo.</span></label>';
  const LGPD = '<h2>Aviso de dados</h2><p>O app guarda seu nome, e-mail e o que você faz aqui: pontos, níveis, capítulos lidos, grifos, anotações e o que publicar.</p><p><b>O grupo vê:</b> nome, personagem, pontos, níveis, último dia de uso, se você está on-line, mensagens do chat, mural, votos e as anotações que você compartilhar. <b>Só você vê</b>, dentro do app, as anotações privadas, os grifos e os capítulos lidos. Quem administra o banco no Firebase tem acesso técnico a ele.</p><p>Os dados ficam no Firebase, um serviço do Google, e servem só para o app funcionar. Você pode apagar tudo quando quiser, em Acessos.</p><button class="ngv" data-n="fechalgpd">Entendi</button>';
  function pinta() {
    let e = $n('#entrada'); if (!e) { e = document.createElement('div'); e.id = 'entrada'; e.innerHTML = `${window.BV_CENA || ''}<p class="ett" role="heading" aria-level="1" aria-label="Bíblia Viva">${[...'Bíblia Viva'].map((c, i) => c === ' ' ? ' ' : `<span aria-hidden="true" style="--d:${120 + i * 55}ms">${c}</span>`).join('')}</p><section class="ncx" aria-live="polite"></section><dialog id="nlg">${LGPD}</dialog>`; document.body.append(e); document.body.classList.add('fora'); }
    e.classList.toggle('abre', N.tela === 'espera'); const cx = $n('#entrada .ncx');
    const v = Object.fromEntries([...e.querySelectorAll('input')].map(i => [i.id, i.type === 'checkbox' ? i.checked : i.value]));
    if (cx.dataset.t !== N.tela) { cx.dataset.t = N.tela; cx.style.animation = 'none'; void cx.offsetWidth; cx.style.animation = ''; e.scrollTop = 0; }
    cx.innerHTML = `${TELAS[N.tela]()}${N.msg ? `<p class="nms${N.bom ? ' bom' : ''}" role="alert">${esc(N.msg)}</p>` : ''}`;
    for (const k in v) { const i = document.getElementById(k); if (i && e.contains(i) && !(k === 'n-se')) i.type === 'checkbox' ? i.checked = v[k] : v[k] && (i.value = v[k]); }
    if (N.indo) e.querySelectorAll('.ncx button').forEach(b => { b.disabled = true; });
  }
  const vai = (t, m = '', b = false) => { N.tela = t; N.msg = m; N.bom = b; N.indo = false; pinta(); };
  const val = i => (document.getElementById(i)?.value || '').trim();

  async function verifica(u) {
    N.eu = u; N.nome = u.displayName || N.nome || '';
    const eraDaqui = ls.ler('bv-membro') === u.uid;
    try {
      const d = await troca(N.fb.getDoc(ref('config/dona')));
      if (!d.exists()) { if (d.metadata.fromCache) throw { code: 'unavailable' }; return vai('primeira'); }
      N.donaUid = d.data().uid; N.dona = N.donaUid === u.uid;
      const m = await troca(N.fb.getDoc(ref('membros/' + u.uid)));
      if (m.exists()) return abre();
      if (m.metadata.fromCache) throw { code: 'unavailable' };
      if (N.dona) return await junta(N.nome || 'Quem cuida do grupo');
      if (N.nome && ls.ler('bv-convite') && N.aceitou) return await junta(N.nome, ls.ler('bv-convite'));
      vai('convite');
    } catch (e) { // quem já entrou nunca volta para a tela de login por falha de rede
      console.error(e); if (eraDaqui) return abre(); vai('tenta'); clearTimeout(N.relogio); N.relogio = setTimeout(() => N.tela === 'tenta' && FAZ.denovo(), 6000); }
  }
  async function junta(nome, cod) {
    try { await troca(N.fb.setDoc(ref('membros/' + N.eu.uid), { nome, ts: Date.now(), ...(cod ? { cod } : {}) })); await abre(); }
    catch (e) { if (e?.code === 'permission_denied') return vai('convite', 'Esse código não vale mais. Peça outro a quem convidou você.'); erro(e); }
  }
  async function abre() {
    ls.por('bv-membro', N.eu.uid); ls.por('bv-email', N.eu.email || ''); ls.por('bv-convite', '');
    const fb = N.fb; if (N.dona) try { const c = await troca(fb.getDoc(ref('config/convite'))); N.codigo = c.exists() ? c.data().codigo : ''; if (!c.exists()) { N.codigo = novoCodigo(); await troca(fb.setDoc(ref('config/convite'), { codigo: N.codigo })); } } catch (e) { console.error(e); }
    let primeira; const veio = new Promise(r => { primeira = r; });
    fb.onSnapshot(fb.collection(N.bd, 'membros'), q => { const antes = JSON.stringify(N.membros); N.membros = Object.fromEntries(q.docs.map(d => [d.id, d.data()])); primeira(); if (!q.metadata.fromCache && !N.membros[N.eu.uid]) return void sai(); const outro = antes !== JSON.stringify(N.membros); nomear().then(n => (n || outro) && G.pronto && G.mudou('pontos')); }, async () => { primeira(); try { const m = await troca(fb.getDoc(ref('membros/' + N.eu.uid))); if (!m.exists() && !m.metadata.fromCache) sai(); } catch { /* sem internet: segue com a cópia daqui */ } });
    await Promise.race([veio, new Promise(r => setTimeout(r, 4000))]);
    entrou();
    // dá tempo de a cena se levantar; enquanto isso o app já carrega por trás
    const e = $n('#entrada'), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches; if (!e) return; vai('espera');
    await new Promise(r => setTimeout(r, calmo ? 0 : Math.max(0, 2300 - performance.now()))); document.body.classList.remove('fora'); e.classList.add('sai'); setTimeout(() => e.remove(), calmo ? 0 : 480);
  }
  const sai = async () => { ls.por('bv-membro', ''); ls.por('bv-email', ''); try { await N.fb.signOut(N.auth); } catch { /* segue */ } location.reload(); };

  const FAZ = {
    denovo: () => { clearTimeout(N.relogio); vai('espera'); verifica(N.eu); },
    vai: t => vai(t), lgpd: () => $n('#nlg').showModal(), fechalgpd: () => $n('#nlg').close(), sai,
    google: async () => { N.indo = true; try { await N.fb.signInWithPopup(N.auth, new N.fb.GoogleAuthProvider()); } catch (e) { erro(e); } },
    esqueci: async () => { const em = val('n-em'); if (!em) return vai('entrar', 'Escreva seu e-mail acima e toque de novo.'); try { await N.fb.sendPasswordResetEmail(N.auth, em); vai('entrar', 'Se esse e-mail tiver conta, chega um link para trocar a senha.', true); } catch (e) { erro(e); } },
    entra: async () => { N.indo = true; try { await N.fb.signInWithEmailAndPassword(N.auth, val('n-em'), document.getElementById('n-se').value); } catch (e) { erro(e); } },
    cria: async () => { N.indo = true; N.nome = val('n-no'); N.aceitou = true; try { const r = await N.fb.createUserWithEmailAndPassword(N.auth, val('n-em'), document.getElementById('n-se').value); await N.fb.updateProfile(r.user, { displayName: N.nome }).catch(() => {}); } catch (e) { erro(e); } },
    funda: async () => { const nome = val('n-no'); N.indo = true; try { await troca(N.fb.setDoc(ref('config/dona'), { uid: N.eu.uid, ts: Date.now() })); N.dona = true; N.donaUid = N.eu.uid; await junta(nome); } catch (e) { if (e?.code === 'permission_denied') return verifica(N.eu); erro(e); } },
    junta: async () => { N.indo = true; await junta(val('n-no'), val('n-co').toUpperCase()); },
  };
  document.addEventListener('click', e => { const b = e.target.closest('button[data-n]'); if (!b) return; e.preventDefault(); const [k, ...a] = b.dataset.n.split(':'); FAZ[k]?.(...a); });
  document.addEventListener('submit', e => { const k = e.target.dataset.n; if (!k) return; e.preventDefault(); e.stopPropagation(); if (!N.indo) FAZ[k]?.(); }, true);

  // ---------- o que o app usa em Acessos e no tocador ----------
  window.BV_WEB = {
    link: () => LINK + (N.codigo ? `?convite=${N.codigo}` : ''),
    codigo: () => N.codigo, dona: () => N.dona, email: () => N.eu?.email || '', nome: () => N.membros[N.eu?.uid]?.nome || N.nome, membros: () => Object.fromEntries(Object.entries(N.membros).map(([u, m]) => [u, { nome: m.nome, adm: u === N.donaUid }])),
    trocaCodigo: async () => { const c = novoCodigo(); await troca(N.fb.setDoc(ref('config/convite'), { codigo: c })); N.codigo = c; },
    trocaNome: async nome => { await troca(N.fb.updateDoc(ref('membros/' + N.eu.uid), { nome })); N.membros[N.eu.uid] = { ...N.membros[N.eu.uid], nome }; await nomear(); },
    tiraPessoa: async u => { for (const c of ['pontos', 'mural', 'louvor', 'notas', 'amens', 'membros']) await troca(N.fb.deleteDoc(ref(`${c}/${u}`))); },
    podeInstalar: () => !!N.instala, instala: async () => { const i = N.instala; N.instala = null; await i?.prompt(); }, sai,
    apaga: async () => {
      const u = N.eu.uid, fb = N.fb; if (Date.now() - new Date(N.eu.metadata.lastSignInTime) > 27e4) throw { code: 'auth/requires-recent-login' };
      const ns = await troca(fb.getDocs(fb.collection(N.bd, 'data', 'users', u, 'lists', 'notas'))); for (const d of ns.docs) await troca(fb.deleteDoc(d.ref));
      for (const c of [`data/users/${u}/progresso`, 'pontos/' + u, 'mural/' + u, 'louvor/' + u, 'notas/' + u, 'amens/' + u, 'membros/' + u]) await troca(fb.deleteDoc(ref(c)));
      await fb.deleteUser(N.eu); ['bv-prog', 'bv-notas', 'bv-dono', 'bv-membro', 'bv-email', 'bv-raros'].forEach(k => ls.por(k, '')); location.reload();
    },
    faixa: async q => { // link colado: o próprio site da música devolve o nome dela
      const y = ytId(q.trim()); if (y) { const url = 'https://www.youtube.com/watch?v=' + y; let d = {}; try { d = await (await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(url))).json(); } catch { /* fica o nome genérico */ } return [{ t: String(d.title || 'Louvor no YouTube').slice(0, 120), a: String(d.author_name || '').slice(0, 80), url, uri: '' }]; }
      const m = q.match(/open\.spotify\.com\/(?:intl-[\w-]+\/)?track\/([A-Za-z0-9]{10,40})/); if (!m) throw { code: 'sem' };
      const url = 'https://open.spotify.com/track/' + m[1]; let t = 'Música do Spotify'; try { t = (await (await fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(url))).json()).title || t; } catch { /* fica o nome genérico */ }
      return [{ t: String(t).slice(0, 120), a: '', url, uri: 'spotify:track:' + m[1] }];
    },
  };

  // o ícone do celular volta sem recarregar: ao reabrir, confere se há versão nova e troca sozinho, sem interromper jogo, texto ou música
  const VS = { nova: '', toque: 0, vendo: 0 };
  const ocupado = () => { try { if (typeof Q !== 'undefined' && Q) return true; } catch { return true; }
    return !!document.querySelector('dialog[open],#tocador:not([hidden]),input:focus,textarea:focus') || Date.now() - VS.toque < 3000 ||
      [...document.querySelectorAll('textarea,input:not([type=checkbox]):not([type=radio])')].some(e => e.offsetParent && e.value !== e.defaultValue); };
  const troca1 = () => { if (!VS.nova || document.hidden || ocupado()) return;
    let j = {}; try { j = JSON.parse(sessionStorage.getItem('bv-troca') || '{}'); } catch { /* começa de novo */ } if (j.v === VS.nova && Date.now() - j.t < 6e5) return;
    try { sessionStorage.setItem('bv-troca', JSON.stringify({ v: VS.nova, t: Date.now() })); } catch { return; } location.reload(); };
  const confere = async () => { if (document.hidden || !window.BV_VERSAO || Date.now() - VS.vendo < 5000) return; VS.vendo = Date.now();
    try { const r = await fetch('versao.txt', { cache: 'no-store' }), v = r.ok ? (await r.text()).trim() : ''; if (/^[0-9a-f]{10}$/.test(v)) VS.nova = v === window.BV_VERSAO ? '' : v; } catch { /* sem internet */ } troca1(); };
  document.addEventListener('visibilitychange', confere); addEventListener('pageshow', e => e.persisted && confere()); addEventListener('hashchange', () => setTimeout(troca1, 3500));
  ['pointerdown', 'keydown'].forEach(k => addEventListener(k, () => { VS.toque = Date.now(); }, true)); setInterval(confere, 3e5); setInterval(troca1, 2e4);

  (async () => {
    pinta(); if (document.readyState === 'loading') await new Promise(r => document.addEventListener('DOMContentLoaded', r));
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
    let cfg; try { cfg = (await import('./firebase-config.js')).default; } catch (e) { console.error(e); } if (!cfg?.apiKey) return vai('config');
    try {
      const fb = N.fb = await import('./firebase.js'), app = fb.initializeApp(cfg);
      N.auth = fb.initializeAuth(app, { persistence: [fb.browserLocalPersistence, fb.indexedDBLocalPersistence], popupRedirectResolver: fb.browserPopupRedirectResolver }); navigator.storage?.persist?.().catch(() => {}); N.auth.languageCode = 'pt-BR';
      N.bd = fb.initializeFirestore(app, cfg.emulador ? {} : { localCache: fb.persistentLocalCache({ tabManager: fb.persistentMultipleTabManager() }) });
      if (cfg.emulador) { fb.connectAuthEmulator(N.auth, 'http://127.0.0.1:9099', { disableWarnings: true }); fb.connectFirestoreEmulator(N.bd, '127.0.0.1', 8180); }
      let visto = ''; fb.onAuthStateChanged(N.auth, u => { if (!u) { visto = ''; if (N.tela === 'espera' || N.tela === 'convite') vai('entrar'); return; } if (visto === u.uid) return; visto = u.uid; if (!N.nome) N.nome = u.displayName || ''; verifica(u); });
    } catch (e) { console.error(e); vai('config', 'Não consegui ligar o banco. Confira a internet e recarregue a página.'); }
  })();
})();
