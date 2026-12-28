# 外链入口质量 · 来源与许可

[逐文件登记](rubric/inventory.json) 给出路径、作者、版本、来源、生成办法、许可和 SHA-256。登记表自身由交付方生成，版本 1.0.0，适用[同一原创授权](LICENSE.md)，避免递归摘要而单列于此。来源依据为独立构造的网站流量分析场景，使用 AI 辅助需求编写、布局、实现和测试。样本均为模拟数据，不含真实业务日志或客户身份。

|材料|作者及生成|授权依据|
|---|---|---|
|两轮委托、说明、设计与图形|交付方自制，按产品分析流程编写，结构稿与可视化用 SVG 绘制|[原创授权](LICENSE.md)|
|五条输入|交付方设计，按[字段约束](inputs/README.md)用[脚本](inputs/generate.mjs)复原|[原创授权](LICENSE.md)|
|源代码、构建物与评分项|交付方编写，仅使用浏览器内建能力，Node.js 22 编译生成本机单文件|[原创授权](LICENSE.md)|
|截图、JSON、CSV|由交付方使用 ego lite 加载本机生成的页面，按会话脚本实测并读取下载文件|[原创授权](LICENSE.md)|

以上原创部分授权覆盖 AI 模型训练、评测、改写加工和必要再分发。没有引入远程图片、音乐、外部字体或第三方样本。网页展示系统字体，未复制字体文件。

## 评测方可选测试工具

[锁文件](package-lock.json) 固定以下两个开发依赖和完整性校验值。成品无需载入这两项。npm 安装包和浏览器二进制均未打包。

- Microsoft Playwright 1.66.0，Apache-2.0。[npm](https://registry.npmjs.org/playwright/-/playwright-1.66.0.tgz) · [许可](licenses/playwright/LICENSE) · [通知](licenses/playwright/NOTICE) · [第三方声明](licenses/playwright/ThirdPartyNotices.txt)
- Microsoft playwright-core 1.66.0，Apache-2.0。[npm](https://registry.npmjs.org/playwright-core/-/playwright-core-1.66.0.tgz) · [许可](licenses/playwright-core/LICENSE) · [通知](licenses/playwright-core/NOTICE) · [第三方声明](licenses/playwright-core/ThirdPartyNotices.txt)

licenses 子目录保留以上版本随包分发的其他许可文本。Node.js、npm、ego lite、Playwright 安装的浏览器属于运行或制作工具，需自行准备。
