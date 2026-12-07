// インストール可能にするための最小限のサービスワーカー。
// データは常にApps Scriptから最新を読むので、キャッシュはしない。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
