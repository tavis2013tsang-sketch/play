/* 残烛石枰 · 离线缓存 (容错版)
   页面走 cache-first + 后台更新; 断网时导航一律回退到缓存里的 index.html */
const CACHE='canzhu-shiping-v16';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    // index.html 是唯一离线本体, 必须成功(失败就让 install 整体失败, 下次访问自动重试)
    await c.add('./index.html');
    // 其余四项尽力而为: 旧版 addAll 是原子的, 少一个就整批回滚 → 缓存全空
    await Promise.all(ASSETS.filter(u=>u!=='./index.html').map(u=>c.add(u).catch(()=>{})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  const isNav=r.mode==='navigate';
  e.respondWith((async()=>{
    const hit=await caches.match(r);
    if(hit){
      // 后台静默更新, 不阻塞本次响应
      fetch(r).then(res=>{
        if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}
      }).catch(()=>{});
      return hit;
    }
    try{
      const res=await fetch(r);
      if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}
      return res;
    }catch(err){
      // 关键兜底: 目录 URL("./")没装进缓存时, 也能用 index.html 出棋盘
      if(isNav){const fb=await caches.match('./index.html');if(fb)return fb;}
      throw err;
    }
  })());
});
