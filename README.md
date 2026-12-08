# VPNGo 机场百科 (`vpngo.wiki`) — 纯 HTML + 原生 CSS 静态博客

本项目已移除所有构建器与重型依赖，采用**纯 HTML5 + 原生 CSS3** 构建，全站资源与跳转链接严格使用**标准相对路径**（不含任何以 `/` 开头的根绝对路径）：

- **本地直接双击打开**：直接双击 `index.html`（`file://` 协议）即可完整加载 CSS、SVG 图片、纯 CSS 移动端菜单、离线站内搜索及所有站内页面跳转。
- **线上秒开部署**：无需 `npm install` 或构建步骤，可直接上传整个目录到 Cloudflare Pages、GitHub Pages、Vercel 或 Nginx 托管并绑定 `https://vpngo.wiki`。

## 1. 目录与页面路径对照

| 页面 / 栏目 | 相对路径（本地与线上通用） | 说明 |
| --- | --- | --- |
| 首页 | `index.html` | 站点定位、核心主题「首选VPN机场推荐」、6 大栏目卡片、精选与近期更新 |
| 机场推荐 | `recommend/index.html` | 场景选型对照表、专题文章与 FAQ |
| 机场排行 | `ranking/index.html` | 评估权重说明、榜单文章与 FAQ |
| 机场测评 | `reviews/index.html` | 测评记录规范与实测文章 |
| 知识库 | `knowledge/index.html` | 协议与中转专线词条 |
| 使用教程 | `tutorials/index.html` | 全平台客户端配置教程 |
| 博客文章 | `blog/index.html` | 全站文章列表与栏目筛选 |
| 时间归档 | `archives/index.html` | 按年份排列的文章归档 |
| 关于页面 | `about/index.html` | 站点定位与内容核验规范 |
| 联系页面 | `contact/index.html` | 勘误与更新反馈 |
| 隐私说明 | `privacy/index.html` | 纯静态站点隐私说明 |
| 站内搜索 | `search/index.html` | 离线可用本地搜索（加载 `../js/search.js`） |
| 404 页面 | `404.html` | 404 引导页 |
| 文章目录 | `posts/*.html` | 6 篇完整示例文章 |
| 文章模板 | `templates/post-template.html` | 复制即可新增标准 SEO/GEO 文章 |
| 样式与资源 | `css/style.css`、`images/*.svg`、`js/search.js` | 原生 CSS、语义 SVG 配图、搜索脚本 |
| SEO 文件 | `sitemap.xml`、`robots.txt`、`CNAME` | 站点地图、爬虫规则、自定义域名 |

## 2. 新增文章与维护方式

1. 复制 `templates/post-template.html` 到 `posts/your-article.html`。
2. 替换 `<title>`、`description`、`canonical`、JSON-LD、数据核验日期与正文内容。
3. 在对应栏目页、`blog/index.html`、`archives/index.html`、`sitemap.xml` 及 `js/search.js` 中补充一条记录即可。

## 3. 部署到 `vpngo.wiki`

- **Cloudflare Pages**：连接仓库，构建命令留空，输出目录填 `.`（项目根目录），绑定自定义域 `vpngo.wiki`。
- **GitHub Pages**：直接发布主分支根目录（已包含 `CNAME` 文件内容 `vpngo.wiki`）。
- **Nginx**：将整个文件夹上传至 `/var/www/vpngo.wiki`，配置 `error_page 404 /404.html;` 即可。
