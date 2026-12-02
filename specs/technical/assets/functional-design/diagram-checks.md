# F1–F7 技术设计交付检查

日期：2026-12-01（Asia/Shanghai）。本记录只证明设计文档和图示检查，不证明产品已实现或任何 PoC 已通过。

## 结构校验

3 张新增图使用 archify 生成并最终 deliver；各图 showcase 9/9、0 errors、0 warnings。JSON/HTML 的精确 SHA-256 和字节数见对应 receipt，SVG 绑定 HTML 的摘要和导出方法见 export.json。SVG 通过原生 `Archify.exportMenu.run('svg')` 导出，保留内联样式和独立深浅色支持，不用截图替代矢量原图。XML、相对链接及输入基线摘要见 [静态检查](document-checks.json)。

| 图 | SVG | 可维护源 | 交互版 | 回执 / 导出 |
|---|---|---|---|---|
| 核心实体关系（逻辑 ER 子集） | [SVG](core-er.svg) | [JSON](core-er.architecture.json) | [HTML](core-er.architecture.html) | [receipt](core-er.architecture.receipt.json) / [export](core-er.export.json) |
| F1 登记与重复提交 | [SVG](registration.svg) | [JSON](registration.sequence.json) | [HTML](registration.sequence.html) | [receipt](registration.sequence.receipt.json) / [export](registration.export.json) |
| F7 历史分页与修订 | [SVG](history.svg) | [JSON](history.sequence.json) | [HTML](history.sequence.html) | [receipt](history.sequence.receipt.json) / [export](history.export.json) |

各 `.validation.json` 留最终结构结果；`.receipt.json` 为 deliver 接受后的精确产物。`export-svg.mjs` 是图示导出和独立 SVG 截图辅助脚本，依赖本机 archify 已有 Chrome 检查工具；不是业务或 PoC 代码。

## 浏览器检查

`browser_evidence: passed`。最终 3 份 HTML 的 archify visual-check 均 exit 0 / status=pass，检查 1440×900、1600×1000、1920×1080、2048×1320，均无横纵溢出；保留 1440×900 与 2048×1320 的浅/深色截图和 contact sheet。详见 [ER](core-er.architecture.visual-check.json)、[登记](registration.sequence.visual-check.json)、[历史](history.sequence.visual-check.json)。

独立 SVG 另在 Chrome 1600×1000 按系统 prefers-color-scheme 浅/深色打开并截图，见各 export.json 和 `.standalone.light/dark.png`；其补充测量不替代 HTML 的自动状态。未改动受信任 HTML。初次序列图桌面溢出，调整源 viewBox 后重新 validate/deliver/visual-check，最终均通过；ER 首轮修正两处标签位置，第二轮收紧冗余下部留白，未删除业务连线。

## 实际视觉检查

`visual_review: passed`。已实际查看三图最终 HTML 2048×1320 浅/深色截图，以及独立 SVG 1600×1000 浅/深色截图。检查节点文字、边方向、标签/连线遮挡、布局和图例，未见裁切或节点穿线。两张时序图的成功/冲突（或 revision 变/不变）互斥条件已在图旁正文说明，不能将分行画法误读为失败后继续成功。ER 是明确标注的核心关系子集，省略支撑实体和部分外键在正文完整表格补充。

修正轮数：registration/history 各1；core-er 2。该视觉结论不等于交互工具所有功能或产品 UI 验收。

## 文档一致性与独立审阅

F1–F7 均包含需求映射、架构、数据、接口、流程、实现逻辑、边界、复用、依赖、验收；共13个顶层章节。统一 boat/assignment/alarm 身份，沿用通信 v0.3 的来源准入、计划双层整数顺序、lastValid 旁路、同船事务和 SSE 水位。C01–C10/D01–D06保持待定，尤其 C05/P3-06 未被判通过，“一月”未被改成固定30天。

独立 builder check 提出4项补充，均已落实：route_context_version 历次版本适用依据；摘要/详情分层缓存；coverage 证据判据；告警证据分页。审阅是文档静态检查，未执行数据库、业务接口、设备、容量或清理测试。

正文复用通信文档中的6张既有SVG，只检查引用文件存在/有效XML；其浏览器和视觉证据沿用 [通信图示记录](../communication-link/diagram-checks.md)，不声称本轮重新审阅了这些图。

仅新增 `04-功能模块技术设计.md` 和本目录图示/检查资产，既有PRD/UX/AC/ADR/通信与评审文件未改。未提交Git、未部署、未执行PoC；完成后等待用户审核。


## v0.2 五项审查修订检查（2026-12-02）

补充R1跨船摘要固定锁序/原子贡献差值、R2受控绑定切换与吊销栅栏、R3按证据发布水位分页、R4每版本适用区间响应、R5 latest/候选/任务/分页引用保护；正文§13.3新增10个未来验收场景，全部未执行。新增技术细节保持J，C02–C06等政策未被视为已批准。

- 结构检查：正文13章、链接与SVG XML、基线及产物摘要重新核对，结果见document-checks.json的reviewRevisionChecks；旧检查字段保留为首次交付记录。
- 浏览器检查：本轮未改变JSON/HTML/SVG或截图，沿用原产物的既有通过记录，未重新运行。
- 实际视觉检查：沿用相同字节产物的既有审阅结论，本轮未重新查看或声明新视觉验收。
- 仅修订功能技术设计、本文及静态检查JSON；PRD/UX/AC/ADR/通信设计、图示资产及业务代码均保持原字节。没有部署、测试业务实现或执行PoC，完成后停止等待审核。


## v0.3 两项P2边界修订（2026-12-02）

补充证据token/快照/响应的streamEpoch绑定、恢复后失效与迟到响应拒绝；补充历史计划跨上下文/调配/绑定资格终止时的派生区间闭合、依据字段、revision与查询错误。新增R3-03/04、R4-03/04四个未来场景，累计14个审查补充场景，全部未执行。C02/C05/C10等规则仍待审核。

- 结构检查：正文链接、SVG XML、基线及图示摘要重新核对，结果见document-checks.json的p2BoundaryChecks。
- 浏览器检查：图示JSON/HTML/SVG和截图未变，沿用相同字节产物的既有记录，本轮未重跑。
- 实际视觉检查：本轮未重新查看图示，沿用既有记录，不声明新的视觉验收。
- 仅修改功能设计及检查记录，未改业务代码、未部署、未执行PoC，完成后等待审核。
