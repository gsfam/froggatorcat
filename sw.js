// Keeps the app opening when the wifi drops, and handles Android's Share menu without sending the text anywhere.
var C='house-brain-2';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('house-brain')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(e.request.method==='POST'&&/\/share$/.test(u.pathname)){
    e.respondWith(e.request.formData().then(function(f){
      var t=[f.get('title'),f.get('text'),f.get('url')].filter(Boolean).join(' ');
      return Response.redirect('./index.html#add='+encodeURIComponent(t),303)}));return}
  if(e.request.method!=='GET')return;
  var key=u.origin+u.pathname;
  e.respondWith(fetch(key,{cache:'no-cache'}).then(function(r){
    if(r.ok){var c=r.clone();e.waitUntil(caches.open(C).then(function(k){return k.put(key,c)}))}return r;
  }).catch(function(){return caches.match(key).then(function(r){return r||Response.error()})}));
});
