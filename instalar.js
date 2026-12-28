// Instalação no celular e uso sem internet
(() => {
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  const alone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (alone) { navigator.storage?.persist?.().catch(() => {}); return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  try { if (localStorage.getItem('semInstalar')) return; } catch { }
  let ev = null;
  const show = (html, btn) => {
    if (document.getElementById('inst')) return;
    const d = document.createElement('div'); d.id = 'inst';
    d.innerHTML = `<p>${html}</p><div>${btn ? '<button class="ok">Instalar</button>' : ''}<button class="no">Agora não</button></div>`;
    document.getElementById('main').before(d);
    d.querySelector('.no').onclick = () => { try { localStorage.setItem('semInstalar', 1); } catch { } d.remove(); };
    if (btn) d.querySelector('.ok').onclick = async () => { await ev.prompt(); d.remove(); };
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; show('<b>Instale no seu celular.</b> Abre pelo ícone, em tela cheia, e funciona sem internet.', true); });
  addEventListener('appinstalled', () => document.getElementById('inst')?.remove());
  if (ios) show('<b>Instale no seu iPhone.</b> No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.', false);
})();
