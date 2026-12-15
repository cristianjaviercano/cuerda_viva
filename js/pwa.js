// ============================================================================
// pwa.js — Instalación de CuerdaViva! como aplicación (tablet, celular o PC)
// Registra el service worker (uso sin conexión) y muestra el botón "Instalar".
// En iPad/iPhone (Safari) no existe el aviso automático: se explica el paso manual.
// ============================================================================

export function isStandalone() {
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

export function isAppleTouchDevice() {
  const ua = navigator.userAgent || '';
  // iPadOS se presenta como Mac: se distingue por la pantalla táctil.
  return /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => console.warn('Service worker no registrado:', err?.message || err));
  });
}

/**
 * @param {HTMLElement|null} button  botón "Instalar" (oculto por defecto)
 * @param {(title: string, detail: string) => void} notify  muestra un aviso al usuario
 */
export function setupInstallButton(button, notify) {
  if (!button || isStandalone()) return;
  let deferredPrompt = null;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    button.classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    button.classList.add('hidden');
    notify('📲 ¡CuerdaViva instalada!', 'Ábrela desde el ícono en tu pantalla de inicio.');
  });

  if (isAppleTouchDevice()) button.classList.remove('hidden');

  button.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice.catch(() => null);
      deferredPrompt = null;
      button.classList.add('hidden');
    } else if (isAppleTouchDevice()) {
      notify('📲 Instalar en iPad / iPhone', 'En Safari toca Compartir (□↑) y luego «Agregar a pantalla de inicio».');
    } else {
      notify('📲 Instalar CuerdaViva', 'Abre el menú del navegador (⋮) y elige «Instalar aplicación» o «Agregar a pantalla de inicio».');
    }
  });
}
