# FROOT Lab design studies · 文案与素材来源

核对基准为 [Froot-NetSys 原仓库的 85f8950 提交](https://github.com/Froot-NetSys/frootlab.cs.umd.edu/tree/85f8950edf17bdee1b74acc817eff33b5e95a758)。下文的“改写”指 Codex 为设计预览起草的英文文案，尚未经实验室审定。这里只核对内容出处。

## 首页文案

| 版本 | 取自原站 | 为预览新增或改写 |
| --- | --- | --- |
| A 学刊 | 项目和论文资料 | 研究问题、导读与分组 |
| B 网络 | 论文分类、项目与负责人信息 | 首页介绍、研究短文与招募引导 |
| C 校园 | 项目资料、成员和新闻信息 | 首页介绍、四组研究方向的归纳与摘要、招募引导 |
| D 研究目录 | [原首页](https://github.com/Froot-NetSys/frootlab.cs.umd.edu/blob/85f8950edf17bdee1b74acc817eff33b5e95a758/index.html)的实验室介绍、招募段落和三条新闻标题 | 四个方向及摘要沿用 C 版的改写，另有负责人引导语、导航和链接文字。调整了两条同月新闻的顺序及标点 |

**原站与 D** 使用同一句话。

> We design and evaluate next-generation cloud and AI infrastructure to make computing robust for society.

**C** 的下面这句话由 Codex 起草。

> We build reliable cloud systems and tools to understand how networks and AI models behave.

## 内页和研究图

- [论文库](../assets/data/publications.bib)沿用原仓库的 52 条记录，包括题目、作者、会议、年份与分类。论文缩略图也来自原仓库。
- [项目页](../projects.html)保留了[原站](https://github.com/Froot-NetSys/frootlab.cs.umd.edu/blob/85f8950edf17bdee1b74acc817eff33b5e95a758/projects.html)六个研究方向的长文，以及 R2CC 和 Faultline 的项目介绍。DMXLab 与 ProjectASAP 的短介绍经过压缩改写，B、C、D 共用这两段。
- B 首页的[网络图](network.js)由 Codex 用 SVG 绘制。五条路径链接到论文库中的五个分类。一篇论文可属于多个分类。曲线、颜色、宽度和位置仅用于视觉区分，无流量、篇数或排名含义。
- D 研究页按首页的四个方向展示近期论文。每个方向按论文库的第一分类选取最近三篇，同年沿用原顺序。“Networks and measurement”合并 Network Telemetry 和 Programmable Networks。进入完整分类时会包含使用该分类作为次要标签的论文。
- [团队](../team.html)和[新闻](../news.html)的人员信息及新闻事件来自原仓库，页面重新编排。招募 PDF 和大部分成员照片沿用原文件。
- [Wei Wang](https://wweione.github.io/) 和 [Yibo Zhao](https://zhaoyboo.github.io/) 的照片分别取自 [Wei 的主页头像](https://wweione.github.io/images/profile.jpg)和 [Yibo 的主页头像](https://zhaoyboo.github.io/images/profile.jpg)，图片保存在仓库的 `assets/img/team/` 目录中。

- D 首页的两条 LinkedIn 帖子沿用原站 News 页已有的官方嵌入，分别是博士后招聘与 DMI 介绍。帖子在 LinkedIn 上更新，选登列表本身没有开启定时同步。

## 外部素材与新绘图形

- C、D 使用 Blacktupelo 拍摄的 [Iribe Center 校园照片](https://commons.wikimedia.org/wiki/File:Iribe_Center_UMD_College_Park_MD.jpg)，采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可。页面和截图中的彩色裁切版本沿用相同许可。
- A 使用 [Henriette Vincent 的红醋栗版画](https://commons.wikimedia.org/wiki/File:Vincent_ribes-rubrum-1820.jpg)，属于公有领域。
- B、D 的[双行标志](../assets/img/logo/froot-lab.png)由实验室提供，网页保留原图，B 的深色背景通过 CSS 显示浅色字。标签页图标取自第一个 o 和上方的红叶。
- [早期方案中的浆果和网络图形](media/marks.svg)由 Codex 绘制，浆果造型参考原站标志。
- D 版 Research 页采用 [AsapDB 标志](https://projectasap.github.io/assets/img/brand/asapdb-mark.svg)和 [Faultline 站点图标](https://faultline-project.github.io/website/icon.svg)（收紧 viewBox）。四个方向以及 R2CC、DMXLab 的图示均为本站绘制。
