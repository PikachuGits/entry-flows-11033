# 外链入口质量

《外链入口质量》 · 网站流量 · Visual Coding 数据看板 · 中等 · #02221

运营想知道外部引荐带来的流量质量。只把本次到站后还有后续交互的会话视作有效。 在入口流向图中点选 221-B，可追溯到原始记录。有效会话率按累计有效会话 ÷ 累计到站会话 × 100计算。

打开 dist/index.html 即可离线操作。切至「目录站」应为 40%，选中 221-B 时明细为 40 和 50，切到「合作站」后应为 55% 并解除旧选中。只将 221-B 的 有效会话 从 40 改为 41，重建后首组显示 40.5%，次组仍为 55%，还原后首组回到 40%。

[直接打开本机静态文件](dist/index.html) · [界面截图](rubric/evidence/1280-all.png) · [操作索引](rubric/README.md) · [验收对照](ACCEPTANCE.md)

![外链入口质量桌面界面](rubric/evidence/1280-all.png)

## 启动和复核

在新目录解压或克隆仓库，以下命令均从仓库根目录运行。使用 Node.js 22、npm 10 及可写工作目录。首次安装需要访问 npm 注册表。预览只监听本机地址，读取构建结果并自动分配空闲端口，按 Ctrl+C 结束。也可直接用浏览器打开本机 dist/index.html。

```sh
npm ci
npm run build
npm run preview
```

页面完全离线，构建只依赖 Node 内置模块。审阅原始交付时，在另一个终端执行下列命令。规则、原始输入、本机产物和逐步实测的断言失败时返回非零。

```sh
node verify.mjs --records-only
npm run rules
```

**评测方浏览器复跑**　准备 Playwright 所需系统库和浏览器下载网络。安装开发依赖后执行以下命令。每次新建 reports/run-*，保留原值、改动、还原三套副本、截图、实测和真实 CSV。自动化入口新建浏览器上下文，超时、缺件或指标不符均报错。刻意保留错误导出时，可单独执行 `npm run fault`，预期非零。

```sh
npx playwright install chromium
npm run build
npm test
```

实际采集采用 ego lite 的 1280×900 和 390×844 两个模拟视口。新输入分别写入三份工程副本，每份重新构建并打开新文档。公开的 Playwright 复跑脚本供评测方独立操作，本机未用它启动浏览器。离线记录核对命令为 `node verify.mjs --records-only`。

## 交付内容

- [发给学员的委托](brief/README.md) 与 [输入目录](inputs/README.md) 可单独复制，保留并列关系。
- [实现说明](reference/README.md) 含依赖、构建和显示口径。[验收程序](rubric/audit.mjs) 使用独立算法。
- [数据及材料授权](SOURCES.md) · [授权正文](LICENSE.md) · [题目对照](rubric/uniqueness.md) · [逐文件清单](rubric/inventory.json)

## 五条验收标准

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
