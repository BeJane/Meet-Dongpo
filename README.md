# 遇见苏东坡 · 东坡漫游记

[访问网站](https://game-immense-cuckoo-d4g2089dg047d0880.webapps.tcloudbase.com/)

从一支诗签开始，跟苏轼走过眉山、杭州、黄州和儋州。网站收录 40 篇诗文、12 站实景、6 条主题阅读路线和 18 则趣谈，还可以拼诗、答题、摘句和写读书手札。

## 预览与部署

直接打开 index.html，或在仓库根目录运行以下命令后访问 http://localhost:8000/ 。

    python -m http.server 8000

部署到静态托管平台时，将仓库根目录作为发布目录，安装和构建命令留空。保留 views 目录结构，无需数据库、密钥或服务器端代码。

## 内容与功能

- index.html 和 style.css 负责页面结构与样式，部分首页样式内嵌于 HTML。
- library.js 收录作品、导读、行程、趣谈、主题路线和资料链接。
- app.js 实现诗签、搜索、手札、问答、拼诗与合成江声。
- 收藏和笔记保存在当前浏览器的 localStorage 中，可导出为 TXT。更换域名或浏览器不会自动迁移记录。添加作品时请追加到列表末尾，并同步添加对应的诗签，避免已有索引错位。

## 图文来源

诗文参见网站页脚的资料出处。导读和趣味解签为现代创作。river.png 为 AI 生成的水墨风插画。实景照片来自 Wikimedia Commons，点击网页中的作者名与许可名称可查阅来源和使用条件。

| 文件 | 地点 | 摄影者 | 许可 |
| --- | --- | --- | --- |
| views/0.jpg | [眉山三苏祠](https://commons.wikimedia.org/wiki/File:Sacrificial_Hall%2C_Sansu_Shrine_(20250115165749).jpg) | N509FZ | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| views/1.jpg | [从铁塔眺望开封](https://commons.wikimedia.org/wiki/File:View_of_Kaifeng_from_Iron_Pagoda_01.jpg) | Gary Todd | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| views/2.jpg | [西湖落日](https://commons.wikimedia.org/wiki/File:West_Lake_(Hangzhou)_sunset_2016_January.jpg) | Morio | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| views/3.jpg | [诸城潍河](https://commons.wikimedia.org/wiki/File:%E6%BF%B0%E6%B2%B3%E5%9C%A8%E8%AB%B8%E5%9F%8E%E7%9A%84%E9%83%A8%E5%88%86.jpg) | Vitsuha | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| views/4.jpg | [徐州云龙湖畔](https://commons.wikimedia.org/wiki/File:%E4%BA%91%E9%BE%99%E6%B9%96.jpg) | Mitch Altman | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| views/5.jpg | [湖州飞英塔](https://commons.wikimedia.org/wiki/File:Feiying_Pagoda_in_Huzhou.jpg) | Dirrival | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| views/6.jpg | [黄州东坡赤壁](https://commons.wikimedia.org/wiki/File:Huanggang_Banner_Dongpo_Chibi.jpg) | 北纬向南 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| views/7.jpg | [庐山云雾](https://commons.wikimedia.org/wiki/File:Lushan_mountains_in_mist_(29934246396).jpg) | Dr. Hans-Günter Wagner | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| views/8.jpg | [杭州苏堤](https://commons.wikimedia.org/wiki/File:Su_Causeway.JPG) | Shizhao | [CC BY-SA 1.0](https://creativecommons.org/licenses/by-sa/1.0/) |
| views/9.jpg | [惠州西湖夜景](https://commons.wikimedia.org/wiki/File:Huizhou_West_Lake.jpg) | travel oriented | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| views/10.jpg | [儋州东坡书院](https://commons.wikimedia.org/wiki/File:Dongpo_Academy_01.jpg) | STW932 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| views/11.jpg | [常州天宁寺](https://commons.wikimedia.org/wiki/File:Changzhou_Tianning_Temple_(20241108).jpg) | Fumikas Sagisavas | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
