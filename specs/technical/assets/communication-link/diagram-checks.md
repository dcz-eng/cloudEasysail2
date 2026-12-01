# 通信与数据链路图示校验记录

日期：2026-11-30｜工具：archify 2.17｜范围：03通信设计的9张图（本次新增08/09）

## 产物与结构校验

9张图均已通过 `validate` 和 `deliver`：9/9 showcase，0 errors，0 warnings。JSON源、可信HTML、SVG与各校验记录的SHA-256已交叉核对；完整摘要见 [manifest.json](manifest.json)。SVG通过原生 `Archify.exportMenu.run("svg")` 导出，`canonicalStateClean=true`，自带字体/样式及浅深色主题规则。

| 图示 | SVG | 交互HTML | 源文件 | 交付回执 |
|---|---|---|---|---|
| 01-end-to-end | [SVG](01-end-to-end.svg) | [HTML](01-end-to-end.architecture.html) | [JSON](01-end-to-end.architecture.json) | [receipt](01-end-to-end.architecture.receipt.json) |
| 02-first-connection | [SVG](02-first-connection.svg) | [HTML](02-first-connection.sequence.html) | [JSON](02-first-connection.sequence.json) | [receipt](02-first-connection.sequence.receipt.json) |
| 03-boat-connectivity | [SVG](03-boat-connectivity.svg) | [HTML](03-boat-connectivity.sequence.html) | [JSON](03-boat-connectivity.sequence.json) | [receipt](03-boat-connectivity.sequence.receipt.json) |
| 04-field-trust | [SVG](04-field-trust.svg) | [HTML](04-field-trust.sequence.html) | [JSON](04-field-trust.sequence.json) | [receipt](04-field-trust.sequence.receipt.json) |
| 05-cloud-pipeline | [SVG](05-cloud-pipeline.svg) | [HTML](05-cloud-pipeline.architecture.html) | [JSON](05-cloud-pipeline.architecture.json) | [receipt](05-cloud-pipeline.architecture.receipt.json) |
| 06-web-sync | [SVG](06-web-sync.svg) | [HTML](06-web-sync.sequence.html) | [JSON](06-web-sync.sequence.json) | [receipt](06-web-sync.sequence.receipt.json) |
| 07-alarm-lifecycle | [SVG](07-alarm-lifecycle.svg) | [HTML](07-alarm-lifecycle.sequence.html) | [JSON](07-alarm-lifecycle.sequence.json) | [receipt](07-alarm-lifecycle.sequence.receipt.json) |

| 08-source-admission | [SVG](08-source-admission.svg) | [HTML](08-source-admission.sequence.html) | [JSON](08-source-admission.sequence.json) | [receipt](08-source-admission.sequence.receipt.json) |
| 09-alarm-assignment-sync | [SVG](09-alarm-assignment-sync.svg) | [HTML](09-alarm-assignment-sync.sequence.html) | [JSON](09-alarm-assignment-sync.sequence.json) | [receipt](09-alarm-assignment-sync.sequence.receipt.json) |

## 浏览器检查

`browser_evidence: passed`。9份最终HTML均在Chrome中检查1440×900、1600×1000、1920×1080、2048×1320的READ/Still视图，均无横向或纵向溢出。每图保留1440×900与2048×1320浅色/深色截图及对应 `.visual-check.json`。该自动结果不代替视觉审阅。

## 实际视觉检查

`visual_review: passed`。逐图查看最终2048×1320浅色和深色截图，核对节点/条件文字、线条方向、分支与文字遮挡；结合自动覆盖检查较小桌面尺寸。没有把有界浏览器检查说成产品功能或实船验证。

三张状态转换图按独立规则分行绘制，保留转换方向和条件，并在文档说明各行不表示时间顺序。告警自身持续（Active→Active）、首次即异常、最后有效值等语义在图示相邻说明中保留。独立规则图隐藏与状态语义不符的请求/安全消息图例。

## 文档与范围

初稿7个Mermaid块已换为SVG引用，本次补充08来源待准入恢复和09调配告警投影两张SVG。原7张源文件/HTML/SVG摘要与既有manifest一致。JSON协议示例和相对链接另做静态检查。后续文档SVG约定写入仓库根AGENTS.md。只更新本次通信文档、图形资产及该约定，不改动历史架构评审稿、业务代码，不部署或执行PoC。

本次修订补充两项P1及四项协议边界，新增P2的8例、P3的6例、P5的5例。浏览器检查只针对图示，无业务代码改动，未执行这些PoC。新增两图浅深色截图已逐张查看，原生SVG通过XML及引用核验。

## v0.3 文档复核（2026-12-01）

本轮仅补正文四项协议边界和验证分支，既有19例增加适用列，新增9例，总计P2 13例、P3 8例、P5 7例。C05/P3-06保留待裁决；没有运行PoC。

- 结构/静态检查：9张SVG及JSON/HTML源与manifest摘要保持一致，SVG XML和文档链接重新核对；消息JSON、航线示例摘要、用例唯一编号/分支列及C05原文另行检查，记录见[本轮检查回执](review-round3-checks.json)。
- 浏览器检查：本轮未改变图示，沿用上文及各`.visual-check.json`中2026-11-30的既有浏览器证据，未重新运行浏览器检查。
- 实际视觉检查：沿用相同字节产物的既有浅深色审阅记录；本轮没有新图或新截图，不将静态核对写成新的视觉验收。
