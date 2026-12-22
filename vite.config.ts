import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Emits a service worker that precaches every built file.
const offline = (): Plugin => ({
  name: 'offline-sw',
  generateBundle(_, bundle) {
    const files = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'routine.json', ...Object.keys(bundle)];
    const name = 'classmate-' + Date.now();
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: `
const C=${JSON.stringify(name)};
const F=${JSON.stringify([...new Set(files)])};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('classmate-')&&x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
if(new URL(e.request.url).pathname.endsWith('/routine.json')){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('routine.json',x)));return r;}).catch(()=>caches.match('routine.json')));return;}
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))));});` });
  },
});

export default defineConfig({ base: './', plugins: [react(), offline()] });
