// Mostek do powłoki iOS (WKScriptMessageHandlerWithReply). W przeglądarce działa wersja zastępcza.
const handler = window.webkit?.messageHandlers?.native;
export const isNative = !!handler;

async function call(cmd, args = {}) {
  if (!handler) throw new Error('no-native');
  return handler.postMessage({ cmd, ...args });
}

export const native = {
  isNative,
  async haptic(kind) {
    if (handler) { try { await call('haptic', { kind }); } catch {} }
    else if (navigator.vibrate && kind === 'error') navigator.vibrate(30);
  },
  // Zapis stanu do pliku w Dokumentach aplikacji (widoczny w aplikacji Pliki)
  async saveState(json) { if (handler) { try { await call('saveState', { json }); } catch {} } },
  async loadState() { if (!handler) return null; try { return await call('loadState'); } catch { return null; } },
  // Udostępnij/zapisz plik (eksport postępu)
  async shareFile(name, text, mime = 'application/json') {
    if (handler) return call('share', { name, text });
    const file = new File([text], name, { type: mime });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: name }); return true; } catch (e) { if (e.name === 'AbortError') return false; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    return true;
  },
  // Pobranie tekstu z sieci (w iOS przez URLSession — bez problemów z CORS)
  async fetchText(url) {
    if (handler) {
      const r = await call('fetch', { url });
      if (r && r.ok) return r.text;
      throw new Error(r?.error || 'Błąd sieci');
    }
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.text();
  },
  openURL(url) {
    if (handler) call('open', { url }).catch(() => {});
    else window.open(url, '_blank', 'noopener');
  },
  setTheme(mode) { if (handler) call('theme', { mode }).catch(() => {}); },
  async info() {
    if (!handler) return { platform: 'web', version: window.__APP_VERSION__ || 'web' };
    try { return await call('info'); } catch { return { platform: 'ios' }; }
  },
};
