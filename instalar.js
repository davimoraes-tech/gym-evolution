// Instalação no celular e uso sem internet
(() => {
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  const alone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const nunca = () => { try { localStorage.setItem('semInstalar', 1); } catch { } };
  if (alone) { nunca(); navigator.storage?.persist?.().catch(() => {}); return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  try { if (localStorage.getItem('semInstalar')) return; } catch { }
  let ev = null, esp;
  const show = (html, btn) => {
    if (document.getElementById('inst')) return;
    const d = document.createElement('div'); d.id = 'inst';
    d.innerHTML = `<p>${html}</p><div>${btn ? '<button class="ok">Instalar</button>' : ''}<button class="no">Agora não</button></div>`;
    document.getElementById('main').before(d);
    d.querySelector('.no').onclick = () => { nunca(); d.remove(); };
    if (btn) d.querySelector('.ok').onclick = async () => { await ev.prompt(); d.remove(); };
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; clearTimeout(esp); document.getElementById('inst')?.remove(); show('<b>Instale no seu celular.</b> Abre pelo ícone, em tela cheia, e funciona sem internet.', true); });
  addEventListener('appinstalled', () => { nunca(); document.getElementById('inst')?.remove(); });
  // Android sem o botão Instalar: explica o caminho pelo menu
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) esp = setTimeout(() => {
    const menu = 'toque nos três pontinhos e em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.';
    if (/; wv\)|Instagram|FBAN|FBAV/i.test(ua)) show('<b>Instale no seu celular.</b> Primeiro, abra este link no Chrome. Depois, ' + menu, false);
    else show('<b>Instale no seu celular.</b> No menu do navegador, ' + menu + ' Já instalou? Abra pelo ícone.', false);
  }, 5000);
  if (ios) show('<b>Instale no seu iPhone.</b> No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.', false);
})();
