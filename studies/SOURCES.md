# FROOT Lab design studies · 文案与素材来源

核对基准为 [Froot-NetSys 原仓库的 85f8950 提交](https://github.com/Froot-NetSys/frootlab.cs.umd.edu/tree/85f8950edf17bdee1b74acc817eff33b5e95a758)。下文的“改写”指 Codex 为设计预览起草的英文文案，尚未经实验室审定。这里只核对内容出处。

## 首页文案

| 版本 | 取自原站 | 为预览新增或改写 |
| --- | --- | --- |
| A 学刊 | 项目和论文资料 | 研究问题、导读与分组 |
| B 网络 | 论文分类、项目与负责人信息 | 首页介绍、研究短文与招募引导 |
| C 校园 | 项目资料、成员和新闻信息 | 首页介绍、四组研究方向的归纳与摘要、招募引导 |
| D 研究目录 | 实验室介绍、原招聘资料和 [Alan 的主页](https://zaoxing.github.io/)所列动态 | 四个方向及摘要沿用 C 版的改写。Join us 按申请类型整理，原招聘简章标注为存档。 |

**原站与 D** 使用同一句话。

> We design and evaluate next-generation cloud and AI infrastructure to make computing robust for society.

**C** 的下面这句话由 Codex 起草。

> We build reliable cloud systems and tools to understand how networks and AI models behave.

## 内页和研究图

- [论文库](../assets/data/publications.bib)保留原仓库的 52 篇，根据 [Alan 的论文表](https://zaoxing.github.io/publications/)补入 OptCC。另按 [arXiv 作者列表](https://arxiv.org/search/?query=Liu%2C+Zaoxing&searchtype=author)补入 5 篇 Alan 末位署名的预印本，共 58 篇。[总览图来源](../assets/img/publications/README.md)记录了三处更新。
- [项目页](../projects.html)保留了[原站](https://github.com/Froot-NetSys/frootlab.cs.umd.edu/blob/85f8950edf17bdee1b74acc817eff33b5e95a758/projects.html)六个研究方向的长文，以及 R2CC 和 Faultline 的项目介绍。DMXLab 与 ProjectASAP 的短介绍经过压缩改写，B、C、D 共用这两段。
- B 首页的[网络图](network.js)由 Codex 用 SVG 绘制。五条路径链接到论文库中的五个分类。一篇论文可属于多个分类。曲线、颜色、宽度和位置仅用于视觉区分，无流量、篇数或排名含义。
- D 研究页默认展示 Alan 署名末位或倒数第二位的最新四篇论文。选择方向后，按第一分类展示符合署名条件的最新三篇。同年按论文库顺序排列。完整论文页保留所有署名位置和分类。
- [团队](../team.html)和[新闻](../news.html)的人员信息及新闻事件来自原仓库，页面重新编排。招募 PDF 和大部分成员照片沿用原文件。
- [Wei Wang](https://wweione.github.io/) 和 [Yibo Zhao](https://zhaoyboo.github.io/) 的照片分别取自 [Wei 的主页头像](https://wweione.github.io/images/profile.jpg)和 [Yibo 的主页头像](https://zhaoyboo.github.io/images/profile.jpg)，图片保存在仓库的 `assets/img/team/` 目录中。

- D 首页和 News 保留了原站博士后招聘与 DMI 介绍的官方嵌入，另加入 Alan 的 [NSF CAREER](https://www.linkedin.com/posts/zaoxing_thrilled-to-receive-a-national-science-foundation-activity-7466154199525855232-xn_Y) 和 [NAIC 2026](https://www.linkedin.com/posts/zaoxing_sigcomm-networking-ai-activity-7447449029082415104-EYtD) 两条公开帖。帖子在 LinkedIn 上更新，选登列表本身没有开启定时同步。

## 外部素材与新绘图形

- C、D 使用 Blacktupelo 拍摄的 [Iribe Center 校园照片](https://commons.wikimedia.org/wiki/File:Iribe_Center_UMD_College_Park_MD.jpg)，采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可。页面和截图中的彩色裁切版本沿用相同许可。
- A 使用 [Henriette Vincent 的红醋栗版画](https://commons.wikimedia.org/wiki/File:Vincent_ribes-rubrum-1820.jpg)，属于公有领域。
- B、D 的[双行标志](../assets/img/logo/froot-lab.png)由实验室提供，网页保留原图，B 的深色背景通过 CSS 显示浅色字。标签页图标取自第一个 o 和上方的红叶。
- [早期方案中的浆果和网络图形](media/marks.svg)由 Codex 绘制，浆果造型参考原站标志。
- D 版 Research 页采用 [AsapDB 标志](https://projectasap.github.io/assets/img/brand/asapdb-mark.svg)和 [Faultline 站点图标](https://faultline-project.github.io/website/icon.svg)（收紧 viewBox）。四个方向以及 R2CC、DMXLab 的图示均为本站绘制。
