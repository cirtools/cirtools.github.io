// 只管選單這一頁：先拿手機裡存的馬上顯示，背後再抓新的，下次開就是新的
var C='menu-1',F=['menu.html','list.js','menu.webmanifest','portal-180.png','portal-192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(f){return new Request(f,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('menu-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  var f=u.pathname.split('/').pop();if(f!=='menu.html'&&f!=='list.js')return;
  if(f==='list.js'&&!/\/menu\.html$/.test((e.request.referrer||'').split(/[?#]/)[0])&&e.request.referrer)return;
  e.respondWith(caches.open(C).then(function(c){return c.match(f).then(function(hit){
    var net=fetch(f,{cache:'no-cache'}).then(function(r){if(r.ok)return c.put(f,r.clone()).then(function(){return r});return r});
    if(hit){e.waitUntil(net.catch(function(){}));return hit}return net})}))});
