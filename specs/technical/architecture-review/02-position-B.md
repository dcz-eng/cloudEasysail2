# 架构法庭 · 候选 B 独立立论

日期：2026-11-30（Asia/Shanghai）｜阶段 1：独立立论，提交后停止｜代理人 B

候选：**EasySail 只读桥接 + OpenRemote 平台扩展**，对应调研 §7.2。本文不接受先前“备选”排序作为论据，也不另造第三候选。我的主张是：在公司愿意接受相应许可义务、团队能够维护平台扩展的前提下，B 有资格作为首版优先选择。应比较“自建通用能力的完整维护责任”与“采用平台后的剩余差异”，不能只比较几张表或容器数量；这一优势尚待相同用例的差异核验，不能写成已证明更省时。

仅阅读 [PRD](../../prd.md)、[UX](../../ux-design.md)、[验收标准](../../acceptance-criteria.md)、[调研](../01-开源项目与技术架构调研.md)，以及公开官方源码；未读取 architecture-review 其他角色报告。EasySail 静态证据沿用调研 §5 的 2026-11-28 快照，**本轮未重新读取其业务源码**，不将其称为 11/30 当前实现。已读取 EasySail 根 AGENTS 了解访问约束；没有启动索引、应用、设备、构建、部署、测试或 PoC。本文唯一写入文件即本文。

## 证据口径与固定版本

产品不变量以当前三个规格文档为准：内部全项目可见，监控只读而项目/船舶管理可写；四类异常仅页面视觉通知；一个当前项目但允许未分配；持续异常保留首次项目而当前展示随船；轨迹/告警保留一月。1000 登记、约 500 持续在线、20 人实际使用和一月代表历史是组合目标。D01–D06、告警阈值和性能标准仍待定。

OpenRemote 固定到调研已有 SHA `1f5c93ed04d955a71043ccaa4873033207d6da94`。本轮 11/30 联网读取该提交的官方原文，未更新 Star、最新发行版或市场信息；这些动态事实如需引用均仅沿用调研 11/28 快照。下面 [O1]–[O12] 都是固定源码，不等于部署承诺。

| 索引 | 官方证据与定位 |
|---|---|
| O1 | [AgentService.java](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/manager/src/main/java/org/openremote/manager/agent/AgentService.java#L281)：`processAgentChange/deployAgent`，`processAssetChange` 的属性绑定/解绑 |
| O2 | [MQTTProtocol.java](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/agent/src/main/java/org/openremote/agent/protocol/mqtt/MQTTProtocol.java#L54)：`doLinkAttribute`、`doCreateIoClient`；[Protocol 接口](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/model/src/main/java/org/openremote/model/asset/agent/Protocol.java)定位沿用调研 |
| O3 | [AssetProcessingService.java](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/manager/src/main/java/org/openremote/manager/asset/AssetProcessingService.java#L56)：事件处理、拦截与失败限制 |
| O4 | [AssetDatapointService.java](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/manager/src/main/java/org/openremote/manager/datapoint/AssetDatapointService.java#L60)：存储条件、旧事件历史与保留；[AbstractDatapointService.java](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/manager/src/main/java/org/openremote/manager/datapoint/AbstractDatapointService.java#L88)：`upsertValue` 与查询基础 |
| O5 | [RulesService.java](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/manager/src/main/java/org/openremote/manager/rules/RulesService.java#L76)：规则事实、作用域与调度限制 |
| O6 | [ClientEventService.java](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/manager/src/main/java/org/openremote/manager/event/ClientEventService.java#L63)：订阅协议、会话、事件授权和 Undertow WebSocket |
| O7 | [or-map/package.json](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/ui/component/or-map/package.json)：Lit、MapLibre 与平台包依赖 |
| O8 | [docker-compose.yml](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/docker-compose.yml)、[profile/deploy.yml](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/profile/deploy.yml#L105)：组件组织、扩展 JAR 与自定义 Web 目录 |
| O9 | [LICENSE.txt](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/LICENSE.txt)：AGPL-3.0-or-later，具体网络交互条款见 §13 |
| O10 | [AlarmService.java](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/manager/src/main/java/org/openremote/manager/alarm/AlarmService.java)：持久告警、资产关联、API 与事件 |
| O11 | [Alarm.java](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/model/src/main/java/org/openremote/model/alarm/Alarm.java#L23)：工作流状态；[SentAlarm.java](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/model/src/main/java/org/openremote/model/alarm/SentAlarm.java#L28)：持久字段 |
| O12 | [Mosquitto 配置手册](https://mosquitto.org/man/mosquitto-conf-5.html)：可选外部 Broker 的 TLS、ACL、持久化配置，非项目验收证据 |

## 八个统一维度的最强立场

### 1. 整体架构

**事实：** O1/O2/O3/O6/O8 已提供协议实例、属性事件处理、客户端订阅及扩展目录。平台不是空的 MQTT 示例；Manager 可承载定制服务，不必再外围部署一套 Spring Boot 才算可扩展。

**推断：** B 最合理的结构是保留平台核心，增加受控的 USV Protocol/接入适配和领域服务，复用既有认证/事件/历史基础。业务服务集中在 Manager 扩展内，避免业务真相同时散落于规则脚本、资产树和另一个外部后端。现成框架能降低“自己定义每一个通用接口”的维护面。

**待验证：** 自定义服务注册、数据库迁移/事务边界、版本升级兼容与替换平台存储的范围。扩展目录存在不证明无需改核心；应记录每个必须改上游文件的理由。若最终大量绕开事件/历史链，平台优势会缩小。

### 2. 功能

**事实：** O4 有历史服务，O5 有规则，O6 有订阅，O7 有地图组件；O10/O11 表明上游也有 AlarmService/SentAlarm，不能说“平台完全没有告警”。但原生 Alarm 含确认、处理中、指派等本版排除的工作流，所查模型未给出本项目专用首次项目、恢复依据及设备异常身份。

**推断：** 通用能力基础可用，主要自研集中在项目时间语义、船舶字段和界面组合。Rules 可作为检测/编排框架，持续告警事实交给显式 USV 领域服务；原生告警可做适配对象，但不能未经核验直接当唯一业务真相。

**待验证：** F1–F7 的逐项映射，航线版本、定位无效/未知/过期、失联与转报在线分离、轨迹缺口、个人视图与共享事实；TC10/19/22 必须按下文不变量通过。O7 不证明现成工作台符合 UX，不新做 UI 竞品研究。

### 3. 通信可靠性

**事实：** O2 有订阅 Topic、QoS、TLS/会话配置入口，回调可推进绑定属性；默认通用映射使用平台计时入口，不可假设载荷采集时刻天然保真。O3 明示事件处理失败无现成死信/重试。O4 支持过时属性事件入历史，说明“历史接纳”与“当前状态”能够分开，但这不是全信封幂等保证。

**推断：** 可复用 MQTT 接入和属性框架，把工程投入放在来源身份、字段采集时间、会话/序号、去重、落库确认和重放。统一信封应在平台属性映射前处理；字段转换可以使用受控 Protocol 扩展，不能为了表面“零代码”丢掉真实时间。需要持久接收/失败留存与提交后发布时，作为明确新增工作包，不宣称平台已有。

**待验证：** QoS 与业务提交分层确认、重复/乱序/断电重启/集中重连、积压上界、补传时 latest 不倒退且旧正常值不恢复异常；WebSocket 重连重取快照/水位与通知去重。Android 断网及平台断网不能混成全船失联，TC11/12/18 是基本门槛。

### 4. EasySail 复用

**事实（沿用 11/28 调研 §5，不是本轮读取）：** HyperFrameScanner/HyperReceiver、BoatHyperlinkConnection、BoatMainMsgCache/HyperMsgCache 已有解码/缓存；CloudIotInitializer/ShipInfoReporter/CloudIotMqttClient 已有 SN 就绪、MQTT/TLS 和生命周期；另一套 PlatformMqttManager/MqttBoatStatus 更接近船舶状态，同时带下行能力。MqttTrackData 为测次整体数据，不能冒充通用实时轨迹。详见调研所列本地文件与行号。

**推断：** B 与 A 能保留相同的现场解析价值，B 额外复用平台接入与 Web 基础；“A 更接近现有 Java”不能自动排除 B 的 Java Manager。新增独立只读监控 Reporter，输出原始字段/有效性/真实时间，桥接到 USV 属性；不搬 Android UI/全局缓存到服务器，不先拆完整协议模块。

**待验证：** 字段覆盖、稳定 boatId、切船/重启、原隐私开关、证书/Topic 隔离、Android 双网络及后台运行。已有 MemoryPersistence/cleanSession 不能证明跨进程补传；单现场十船也不能证明一台 App 同时接十船。若桥接前提失败，A/B 同受影响，不能单凭此判 B 败。

### 5. 开源 license 与生态

**事实：** 固定提交许可 O9 为 AGPL-3.0-or-later；O7 地图包也有该声明且依赖多个平台包。固定仓库包含服务端、协议、Web 组件及部署资料，是可检查的复用生态；Star/提交活跃不构成支持服务或性能保证。

**推断：** 许可义务可被公司接受时，采用平台比持续自行维护通用层更有意义。保留版本、NOTICE/源码交付流程和扩展边界是采用成本的一部分；不把 AGPL 等同不可商用，也不声称内部网络天然豁免。

**待验证：** 按实际修改、分发、网络使用方式核对 O9 尤其 §13 及依赖义务。没有证据证明存在可用的商业替代许可或其价格，本报告不承诺。O4 的 TimescaleDB/hypercore 路径还需逐版本/镜像核查依赖许可，不能由 OpenRemote AGPL 推定所有组件同许可；or-map 也不是可直接抽成无平台依赖的小包。

### 6. 性能与扩展

**事实：** O4 有 datapoint 写查与保留机制；O6 有会话状态和有界入站处理队列。代码路径存在不证明 500 在线/20 会话；入站队列上限也不能冒充出站推送吞吐保障。没有本项目测量值。

**推断：** 资产/属性与规则作用域给新增设备模型提供既成接口，历史/latest 分离提供优化落点。应按查看范围订阅，地图默认不铺全部历史，按船/时期查询和切段后展示；通用平台可能减少未来扩展协议/字段时的重复建设，但首版不假设一定需要更多协议。

**待验证：** TC25 联合负载，包括真实页面管理、999→1000 添加、项目调配、历史查询、多异常、集中重连；采样率、消息大小、延迟/响应/稳定性标准及环境均按 D05 后定。属性拆分写放大、DB 索引、规则触发开销、慢页面、内存与空间增长都需观察；不宣称自动集群或线性扩容。

### 7. 开发与部署成本

**事实：** O8 给出 proxy、postgresql、keycloak、manager，扩展 JAR/自定义页面有明确装载位置。官方 Compose 使用浮动镜像标签，不能直接作为本项目锁版生产清单。外部 Broker 仅本方案确定接入方式时加入。

**推断：** B 支付平台学习、身份系统和升级兼容成本，换取不从头建设资产/属性 API、历史、规则生命周期和客户端事件设施；这些常驻维护工作是 A 也需支付的，组件少不等于总代价少。有既成平台经验时 B 可能更省，但未核团队能力，不给工期判断。

**待验证：** 相同验收差异清单、团队上手与升级演练；备份/恢复、迁移回滚、持久卷、日志与磁盘治理、固定镜像摘要、DB 扩展实际镜像；同负载同可用性目标报价后比较运维成本。没有人周、月费、复用率或 RAM 承诺。

### 8. 安全风险

**事实：** O1 的职责也包含把属性写送往协议执行器；O6 协议接受客户端 EVENT，并存在事件/订阅授权机制。平台天然包含双向能力。O8 默认配置示例不能直接当生产安全配置。

**推断：** 可复用平台鉴权和订阅授权，结合最小暴露 API 实现仅监控；所有业务人员可看全部项目不等于可改设备属性。创建项目/添加船/调配走 USV 管理端点，设备遥测写只给受限服务身份；Web 用户拒绝设备写事件。Broker 只准 EasySail 上传其绑定身份的遥测，不配置下行 publish/命令 Topic；不把隐藏按钮作为权限控制。

**待验证：** REST 与 WS 双入口越权、伪造 boatId/时间/来源、重放、证书吊销与切船错绑、会话过期、Origin 与管理写请求保护。限制规则编辑/脚本执行、原生控制与外部通知入口，核对原生 Alarm 人工工作流不可被业务用户绕入口调用。不得把 Keycloak 存在等同安全已验收。

## 完整架构与数据链路（提案，不是现状）

```mermaid
flowchart LR
  subgraph FIELD["现场：保留 EasySail"]
    BOAT["船端与测量设备"] -->|"既有 Hyperlink 或已确认的 MAVLink"| ES["现有连接、解码与缓存"]
    ES --> BR["新增只读监控 Reporter<br/>boatId/source/session/seq<br/>observedAt/receivedAt/validity"]
    ROUTE["已有计划航点/航线文件"] --> BR
    BR --> BUF["新增有界持久队列<br/>补传策略待设计"]
  end
  BUF -->|"出站 MQTT/TLS，仅上传"| MQ["选定外部 Broker<br/>Mosquitto：身份与 Topic ACL"]
  subgraph OR["OpenRemote Manager 与定制扩展"]
    AG["AgentService<br/>协议实例与绑定生命周期"] -.-> PRO["MQTTProtocol / USV Protocol 扩展"]
    MQ --> PRO
    PRO --> IN["新增受控接入<br/>身份核验/真实时间/去重<br/>持久失败留存与重放边界待设计"]
    IN --> AP["AssetProcessingService<br/>Asset / Attribute 当前事实"]
    AP --> DP["AssetDatapointService<br/>属性历史"]
    AP --> RS["RulesService<br/>受控检测/编排"]
    RS --> DOM["新增 USV 领域服务<br/>可信度/归属区间/航线版本<br/>轨迹分段/持续告警实例"]
    IN --> DOM
    DOM --> DB["PostgreSQL 领域表<br/>项目/船舶/归属/告警/接收事实"]
    DP --> TS["平台 datapoint 存储<br/>所查快照涉及 TimescaleDB/hypercore"]
    DOM --> EVT["新增提交后领域事件<br/>通知去重/范围变化"]
    EVT --> CE["ClientEventService<br/>经授权 WebSocket 订阅"]
    AP --> CE
    REST["平台鉴权 REST + USV API<br/>快照/历史/项目与船舶管理"] --> DOM
    AUTH["Keycloak / Manager 身份集成"] -.-> CE
    AUTH -.-> REST
  end
  CE -->|"WSS 增量；断连后重新核对快照"| UI["定制 TS/Lit 只读工作台<br/>OpenRemote 组件 + or-map/MapLibre"]
  UI -->|"HTTPS：查询与基础管理<br/>拒绝设备属性写入"| REST
```

实线表示拟定业务流，虚线表示生命周期/认证关联。USV 领域持久事实与事件需在提交成功后关联发布；**图不宣称原生属性、datapoint、自研表和 WS 已在单一事务内**。如何在无静默丢失的前提下重试、补发、重建快照，是后续设计的必答题。Broker→Protocol 是选定的一条入口，不同时要求内置 MQTT Broker/船直报/独立网关。正常遥测可沿通用属性链；项目归属和告警实例不能由多条无序规则各自改写。

技术栈：现场 Android/Java 与既有协议库；MQTT/TLS 和 Mosquitto；OpenRemote Java Manager、Agent/Protocol、Camel、Undertow；PostgreSQL + 该快照 datapoint 所涉及的 TimescaleDB/hypercore；Keycloak；TS/Lit Web Components、or-map/MapLibre；REST/WSS；TLS 代理及锁版 Compose。新增 USV 服务与表为 Java/SQL 扩展，不默认加 Spring、Redis、Kafka 或 Kubernetes。具体发行版、镜像、资源与底图授权/坐标约定未锁定。

## 五项核心复用必须落到哪一步

| 模块 | 上游实际有的东西 | B 要直接复用的职责 | 仍不可省略的工作 |
|---|---|---|---|
| AgentService | Agent 更改部署协议；资产属性变化 link/unlink（O1） | 协议实例生命周期与字段绑定 | boatId 与来源身份、切船隔离；禁止借写属性转成控制 |
| Protocol | MQTT 属性订阅、转换、QoS/TLS/会话入口（O2） | 传输客户端和接入适配骨架 | 统一信封/观测时刻校验、幂等、字段缺失和失败留存 |
| Datapoint | 元数据选择落点，空值不落点；旧事件可写历史（O4） | 合适属性的历史写查基础 | 轨迹缺口和项目时期、有效性历史；不能以无点表示正常 |
| Rules | 作用域规则引擎和属性事实处理（O5） | 规则生命周期与受控检测编排 | 四类判定与新旧数据策略；持久实例/恢复事实/项目冻结另建 |
| WebSocket | `/websocket/events`、订阅/取消、事件与授权（O6） | 已有会话与事件分发设施 | 自研事件类型及其授权、提交水位、重连对账、慢客户端与通知去重 |

**datapoint 快照的新增限制：** O4 源码实际按周配置保留，以 TimescaleDB `drop_chunks` 清理，默认无限；不是“普通 PostgreSQL 加一个月 TTL”。本版“一月”边界待定，不能擅自折成四周、30 天或直接照搬平台清理。应在精确业务窗口查询、底层保留及最终删除之间形成一致设计，必要时扩展清理；未恢复告警与其必要上下文在独立领域表治理。平台镜像是否包含所需扩展、其升级和许可路径仍需核对。这个差异增加 B 成本，但不足以单独否定其全部复用价值。

## 项目历史与持续告警：必须自研的领域边界

下列为建议模型，不是上游现成功能或已选数据库 DDL：

- `Boat` 使用稳定身份，`ProjectAssignment` 保存生效区间；当前归属作为可校验投影。多人调配用事务/并发约束保证唯一当前归属；未分配是有效业务状态。资产父节点仅作当前视图，不能作为历史查询唯一依据。
- 轨迹/计划保留船舶、采集时间、来源会话、有效性和当时归属/可解析区间；航线有版本及项目上下文。历史名单基于查询时期与记录，不能用现在父节点过滤。跨项目点线分段，旧航线不自动进入新项目；补传边界算法待 D04。
- `AlarmOccurrence` 建立稳定实例标识，以船/设备/异常类型及一次持续发生期识别；保存首次发生时间、`originProjectId`（可为空）、依据、持续更新时间、恢复事实。活跃实例约束及事件幂等另设计，不能直接假定 `(boatId,type)` 足够覆盖多电池/多设备。
- 当前异常查询以船当前归属联查；历史以实例首次项目及发生时期查询。A 发生→B→未分配→恢复，全程同一记录归 A，当前显示随船；调配只产生范围变化，不产生新发生/重复通知，全平台计数仍为一。恢复后再发才新建，归新的首次项目。恢复必须来自符合规则的新证据。
- 超期未恢复实例不得被通用历史清理顺带抹掉；一月精确边界、所需上下文及清理政策等待 D02，不擅自承诺永久保存。

原生 SentAlarm 的资产关联与持久 API 可减少部分基础设施工作；但不能把 realm 当项目，因为全员全项目可见且项目会调配。其既有确认/指派状态也不能直接变成本版流程。采用“USV 实例 + 可选原生告警映射”或扩展原生持久模型的最终选择，须证明不产生双份真相，并以 TC10/19/22 对账。本报告主张的是平台基础复用与必要领域自研并存，不是用资产树配置冒充交付。

## 为什么 A 仍有不足

A 是唯一竞争候选：EasySail + 成熟组件 + 自有领域服务。它对特殊业务建模直接、许可组合可能更灵活；不能据此推导它已更省维护。

1. A 同样要维护接入身份、字段模型/API、历史查询、订阅会话/重连、通知去重、日志、规则与认证接合。其“薄领域单体”容易低估通用基础设施的边界和异常路径；B 的 O1–O8 已给出可审查实现，A 的对应自建范围需同样具体。
2. EasySail Java 复用并非 A 独占；B 也是 Java，且现场改造前提相同。若 A 以已有 Android 代码为主要胜因，这一论据不足以区分两者。
3. A 自由决定模型，同时承担接口稳定性、管理工具及迁移长期责任。未来真有更多设备类型/规则需求时，B 的 Agent/Attribute/Rules 可能减少重复建设；这是条件优势，不能以未来假设扩大首版。
4. A 的组件数和架构图较少，不是故障面、开发量或月费的测量。应在相同可靠性/安全要求、相同团队与相同 TC25 条件下比较；不能要求 B 给全套运维证据却让 A 只画理想链路。

## B 的缺点与能推翻本立场的条件

B 的真实代价是平台学习、AGPL 及依赖审阅、TS/Lit 体系、原生写接口裁剪、Timescale 路径与保留适配、事件链事务/重试缺口和升级耦合。PRD 只有四类异常，不足以单独证明引入复杂规则编辑器划算；内部全项目可见也用不到大部分多租户能力。原生告警工作流不吻合，可能出现“已有很多却要绕开很多”的成本。

下列证据可以推翻 B 应优先选择的主张，当前均未取得：

| 可证伪条件 | 足以改变判断的具体证据 |
|---|---|
| 许可路径不被接受 | 固定版本/实际用途/修改方式审阅后，公司不能接受适用 AGPL 或必需依赖条件，且没有已核实可接受路径 |
| 扩展迫使大规模绕过平台 | 同字段/TC10/19/22 差异清单表明需重建属性/历史/事件/权限主链，核心改动跨升级无法局部维护，通用复用收益不抵剩余耦合 |
| 原项目/持续告警无法守恒 | 调配、补传、重复或重启后，首次项目、实例身份、恢复依据或计数无法保持；修正必须牺牲 PRD 不变量 |
| 可靠性与只读边界不可达 | 在约定设计内不能追溯/补偿写入失败，或无法阻止普通业务账号经 WS/REST/规则触达设备控制；A 同条件可满足 |
| 组合负载结果较差且无可接受修正 | D05 确定后 TC25 的响应、完整性或稳定性失败，已定位平台瓶颈；同资源/目标下 A 达标，B 改进成本不被接受 |
| 团队与长期维护不匹配 | 实际技能/扩展升级评审显示团队无法持续维护 Manager/Lit/身份/DB 扩展，而 A 的完整对应职责已有可维护实现和人员 |

反过来，如果上述业务不变量可在局部扩展中守住，安全/可靠性差异有明确补齐路径，且通用服务被实际采用，B 就不应因最初写成“备选”而被降级。现阶段最强可成立结论是 **B 的平台复用有真实源码基础、应与 A 对等评审；是否最终优先，取决于许可接受、领域适配和完整维护差异的证据**。没有运行证据就不把该主张升级为已胜出。

## 本阶段核查与停止点

完成固定官方源码静态核对及需求追溯；本文不包含 PoC 结果、性能数据、复用百分比、人周或费用。TC10/19/22/25 尚未执行，阈值和性能门槛继续待定。未读取其他角色报告，未重新做界面竞品研究，未改规格或 EasySail。提交本独立立论后停止，等待主审进入后续阶段；本文中的验证判据不构成自动执行授权。