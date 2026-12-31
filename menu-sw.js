// 只管選單這一頁：先拿手機裡存的馬上顯示，背後再抓新的，下次開就是新的
var C='menu-5',F=['menu.html','list.js?v=5','menu.webmanifest','portal-180.png','portal-192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(f){return new Request(f,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('menu-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  var f=u.pathname.split('/').pop();if(f!=='menu.html'&&f!=='list.js?v=5')return;
  if(f==='list.js?v=5'&&!/\/menu\.html$/.test((e.request.referrer||'').split(/[?#]/)[0])&&e.request.referrer)return;
  e.respondWith(caches.open(C).then(function(c){return c.match(f).then(function(hit){
    var old=hit?hit.clone().text():'',net=fetch(f,{cache:'no-cache'}).then(function(r){if(!r.ok)return r;return Promise.all([r.clone().text(),old]).then(function(t){return c.put(f,r.clone()).then(function(){
      if(!hit||t[0]===t[1])return r;return new Promise(function(k){setTimeout(k,1500)}).then(function(){return self.clients.matchAll()}).then(function(l){l.forEach(function(x){x.postMessage('new')});return r})})})});
    if(hit){e.waitUntil(net.catch(function(){}));return hit}return net})}))});
