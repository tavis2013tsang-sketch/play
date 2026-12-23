残烛石枰 · 热座对局
================================

【这包里是什么】
  index.html            游戏本体（HTML/CSS/JS 全在里面，零依赖零联网）
  manifest.webmanifest  加到主屏幕用的名字、图标、独立窗口
  sw.js                 离线缓存（Service Worker）
  icon-192/512.png      主屏图标
  README.txt            本文件

只想要纯本地单文件？把 index.html 单独拷走，双击就能玩（桌面 / 安卓选 Chrome）。
iPhone「档案」App 点 .html 只会预览、不跑 JS，请用下面的网址。

【传到 GitHub，拿到链接】
  1. GitHub 右上角 + → New repository
     仓库名建议英文短名，例如 canzhu-shiping（别用中文/空格）
     选 Public，勾不勾 README 都行，Create repository
  2. 进仓库 → Add file → Upload files
     把本包 6 个文件全拖进去 → Commit changes
     （或者 git clone 后把这 6 个文件放进去，git add / commit / push）
  3. 仓库 Settings → 左侧 Pages
     Build and deployment → Deploy from a branch
     Branch 选 main，文件夹选 / (root) → Save
  4. 等 1~2 分钟，Pages 上方出现网址：
     https://你的用户名.github.io/canzhu-shiping/
     手机点这个链接即玩，不用上架、不用服务器、不用一直连网

【iPhone / iPad 变成"像 App 一样"】
  用 Safari 打开上面网址 → 分享按钮 → 添加到主屏幕
  iOS 26 起默认就以独立 Web App 窗口打开；之后断网点主屏图标照样能玩。
  （Service Worker 自 iOS 11.3 起可用，已配好缓存）

【更新游戏】
  改完 index.html 重新 commit/push 即可。要让用户立刻拿到新版，
  把 sw.js 里的 CACHE 名字换个新号（例如 v2），旧缓存会自动清掉。

【开源】
  一个 index.html 就是全部源码，没有构建步骤、没有依赖、没有编译产物。
  协议随你：想省事就在仓库里加一句「随便改，留个名就行」。
