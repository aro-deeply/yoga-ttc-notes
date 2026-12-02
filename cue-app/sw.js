// 큐잉 앱은 aro-deeply.github.io/ttc-cue/ 로 옮김. 예전 캐시를 지우고 스스로 해제함
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("cue-app-")).map(k => caches.delete(k))))
    .then(() => self.registration.unregister()));
});
