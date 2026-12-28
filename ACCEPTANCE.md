# 逐条验收 · 外链入口质量

1. 一道完整的「网站流量·Visual Coding 数据看板·中等」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。

brief/ 两轮业务委托和 inputs/ 五行模拟输入、数据字典、原始样本生成器与两种布局标注可单独发题。评测方保留 reference/ 完整源码、静态成品 dist/ 及 rubric/ 判分程序、定量对照和记录。

2. 参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。

在仓库根用 Node.js 22 和 npm 执行 npm ci、npm run build，再执行 npm run preview 打开终端地址。按 README.md 可复跑买方浏览器流程。无需业务账号或线上接口。需求 R1 至 R6 对应操作与证据列在 ACCEPTANCE.md。

3. rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。

rubric/README.md 按视觉、功能、定量分别列是非条件和文件。ego lite 双宽合计 24 步、24 张截图、12 份真实 CSV，逐项见 rubric/evidence/verdict.json。故意把「目录站」的 CSV 用在「合作站」，即使主指标为 55%，仍在导出编号的第一处差异退出 1。

4. 附素材来源与授权说明（覆盖训练并允许改写）。

SOURCES.md 与 rubric/inventory.json 登记逐文件来源、生成办法和许可。原创需求、数据、布局稿、代码和成品授权覆盖 AI 模型训练、评测、改写加工及必要再分发。Playwright 只用于买方自动化复跑，附锁定版本、上游来源、许可及第三方声明。

5. 属指定场景与题型，不与其他单重复。

本题独立核验入口流向图与有效会话率。各引荐页沿曲线指向同一到站节点。有效占比以入口进度条及总览圆环表示，流向图下可切分高质量来源。 开关保留有效会话率至少为 50% 的引荐页，恰好一半也计入。 rubric/uniqueness.md 对照相近题目的业务、数据、核算、交互和判错条件。

## 两轮需求对照

|条款|源文件或处理|实测对照|
|---|---|---|
|R1 核算|[算法](reference/rules.mjs)|[独立期望](rubric/expected.json) 与 [24 步读数](rubric/evidence/verdict.json)|
|R2 图形拾取|[SVG 绘制](reference/chart.js)|[图选 221-B](rubric/evidence/1280-pick.png) · [表选 221-B](rubric/evidence/390-row.png)|
|R3 双宽|[布局](reference/styles.css)|[宽屏](rubric/evidence/1280-all.png) · [手机宽度](rubric/evidence/390-all.png)|
|R4 联动|[状态与筛选](reference/interactions.js)|[首组选择](rubric/evidence/390-pick.png) · [次组清除](rubric/evidence/390-other.png) · [有效率 ≥ 50%](rubric/evidence/1280-special.png)|
|R5 导出|[会话流程](rubric/session.mjs)|[空集](rubric/evidence/1280-empty.png) · [首组 CSV](rubric/evidence/390-first.csv) · [重建 CSV](rubric/evidence/390-changed.csv)|
|R6 构建|[生成器](reference/build.mjs) · [规则测试](rubric/rules.test.mjs)|[复验日志](rubric/evidence/run.log) · [反例](rubric/evidence/fault.log)|

实际采集采用 ego lite 的 1280×900 和 390×844 两个模拟视口。新输入分别写入三份工程副本，每份重新构建并打开新文档。公开的 Playwright 复跑脚本供评测方独立操作，本机未用它启动浏览器。离线记录核对命令为 `node verify.mjs --records-only`。
