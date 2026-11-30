# 候选 A 独立立场：让自有领域事实成为系统中心

日期：2026-11-30（Asia/Shanghai）｜阶段 1：独立立论｜角色：代理人 A

## 1. 主张及证据纪律

我的主张是：在当前首版范围内，优先验证调研 §7.1 的 **EasySail 只读桥接 + 成熟组件 + 自有领域服务**。理由不是“自研天然简单”，而是本产品最难复用的部分恰是跨项目历史、持续告警身份、分项可信状态与只读边界；把这些放在一个受事务约束的领域服务中，可以直接对照验收契约，不必先把资产平台的通用语义解释成本产品语义。

这是一项有条件的工程判断，不是 A 已获胜、已部署、已验证容量或更便宜的结论。B 严格指调研 §7.2 的 EasySail 桥接 + OpenRemote 平台扩展；两者共享现场入口问题，不能用 EasySail 复用证明 A 独占优势，也不提出第三候选。

- **事实**：来自本次读取的四份基线、本地工作树或官方固定提交。源码存在只证明静态行为。
- **推断/建议**：我为 A 提出的设计与取舍，未实现。
- **待验证**：设备、人员、部署与数据条件不足时保留未知。
- 不使用 Star、最新版本、当前社区热度或厂商吞吐宣传作胜负证据。调研的 2026-11-28 元数据仅为原快照，本报告没有刷新其排名和最近提交。
- 本次未安装、编译、运行设备、部署、执行代码测试或 PoC；未读取其他角色立场或裁决。

基线：[PRD](../../prd.md) §6–7、[UX](../../ux-design.md) §2–5、[验收](../../acceptance-criteria.md) AC01–10/TC10/TC19/TC25/TC26、[原调研](../01-开源项目与技术架构调研.md) §4–7。所有阈值、采样/刷新周期、性能门槛及“一月”精确定义继续待定。

## 2. 可复核证据索引

下列官方源码均在 2026-11-30 实际打开核验，固定 SHA 沿用调研，**并非推荐上线版本**。

| ID | 证据与本次核对所得 |
|---|---|
| U1 | [Traccar PostProcessHandler，ca8b6ae…](https://github.com/traccar/traccar/blob/ca8b6aecd870265ef582496d8190bc2d76e9984f/src/main/java/org/traccar/handler/PostProcessHandler.java#L42)：比较 fixTime，不早于缓存位置才推进 positionId/latest；文件标 Apache-2.0。支持“历史接收与当前推进分离”的参考模式，不证明本项目乱序已解决。 |
| U2 | [Mosquitto LICENSE，7ae66ca…](https://github.com/eclipse-mosquitto/mosquitto/blob/7ae66ca5cf5e75dca18ba2f6cbdd21453c8e51a5/LICENSE.txt)：EPL-2.0 OR BSD-3-Clause。 |
| U3 | [Mosquitto 官方配置手册](https://mosquitto.org/man/mosquitto-conf-5.html)：TLS、listener、ACL、持久化相关配置可用；配置正确及故障恢复仍需本项目验证。2026-11-30 查阅，动态文档不视作固定发行配置。 |
| U4 | [OpenRemote Asset，1f5c93e…](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/model/src/main/java/org/openremote/model/asset/Asset.java#L63)：以 parentId 组织当前资产树并以 realm 控制访问；该模型不能单独证明具有项目归属有效期及告警首次项目快照。不是宣称整个仓库不存在任何扩展办法。 |
| U5 | [OpenRemote AssetProcessingService，同 SHA](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/manager/src/main/java/org/openremote/manager/asset/AssetProcessingService.java#L56)：处理属性事件、检查授权；类说明明确失败没有现成 dead-letter/retry 处理，异常路由也记录队列满等问题。这是此路径的边界，不等于平台所有链路都无重试。 |
| U6 | [OpenRemote LICENSE，同 SHA](https://github.com/openremote/core/blob/1f5c93ed04d955a71043ccaa4873033207d6da94/LICENSE.txt)：AGPL-3.0-or-later，并列依赖许可。许可义务按具体修改/部署/提供方式核验，不表述为不能商业使用。 |
| U7 | [HTML SSE 标准](https://html.spec.whatwg.org/multipage/server-sent-events.html)：EventSource 单向流、重连和 Last-Event-ID 机制；不提供应用的持久事件日志与回放保证。2026-11-30 查阅。 |

本地 EasySail 取证先读根目录、source、commonbusiness 及 cloudiot 的 AGENTS。复核主仓 HEAD=`95bd7a0fa70c9d70b59ee0739cd0abcb48259279`，子模块 HEAD=`cabffd8878018a514f6b73f8d7266b799bbde332`，与原调研一致。以下是当前工作树证据，不据此断言文件与 HEAD blob 逐字相同。没有输出凭据。

| ID | 本地证据与事实 |
|---|---|
| L1 | [ShipInfoReporter](D:/code/EasySail2.2/EasySail/source/commonbusiness/src/main/java/com/huace/commonbusiness/cloudiot/report/thingmodel/ShipInfoReporter.java:59)：10 秒周期；142 行检查 MILEAGE_REPORT；154 行标明部分数据未实现；184 行的 SHIP_CURRENT_TIME 使用当前格式化时间。现有物模型不是完整监控契约，周期不是云端业务标准。 |
| L2 | [CloudIotMqttClient](D:/code/EasySail2.2/EasySail/source/commonbusiness/src/main/java/com/huace/commonbusiness/cloudiot/mqtt/CloudIotMqttClient.java:171)：MqttAsyncClient 使用 MemoryPersistence，177 行设置自动重连，180 行 cleanSession=true。无法据此主张有重启保留的上报积压。 |
| L3 | [PlatformMqttManager](D:/code/EasySail2.2/EasySail/source/commonbusiness/src/main/java/com/huace/commonbusiness/platform/PlatformMqttManager.java:353)：连接后订阅命令，402 行发布 PlatformTaskReceivedEvent。直接复用此通道会带入下行能力，必须重新约束入口。 |
| L4 | [hyperlink/build.gradle](D:/code/EasySail2.2/EasySail/source/hyperlink/build.gradle:1)：java-library，依赖 javautils/datastructure/thirdpartylibs/mavlinkbase/EventBus；[device/build.gradle](D:/code/EasySail2.2/EasySail/source/device/build.gradle:1) 是 Android library。局部纯 Java 配置不能证明传递依赖已经可以在服务器运行。 |
| L5 | [BoatPositionInfo](D:/code/EasySail2.2/EasySail/source/datastructure/src/main/java/com/huace/datastructure/boatinfo/survey/BoatPositionInfo.java:75)：有 timestamp，以及经纬度、RTK 状态字段；168 行提供时间戳写入。时间单位/时钟可信性仍须按来源核实。 |

## 3. A 的完整架构与技术栈

以下每个“新增”模块均是提案。先采用分层单体，避免为了目标规模直接拆成多服务。既有地面站继续承担必要协议心跳；新增云端通道不含船舶指令。

```mermaid
flowchart TB
  subgraph FIELD[现场采集边界]
    BOAT[无人船与测量设备]
    ES[EasySail 既有连接与解析]
    CACHE[领域接口与连接事实]
    ROUTE[现有计划航点及版本来源]
    AD[新增监控适配器\nboat/source/session/采集时间/有效性]
    Q[新增有界持久队列\n补传策略待定]
    BOAT -->|既有协议| ES --> CACHE --> AD
    ROUTE --> AD --> Q
  end
  subgraph CLOUD[内部服务部署边界]
    MQ[Mosquitto\nTLS/来源认证/按船ACL]
    IN[Spring Boot 接入模块\nschema/大小/身份/幂等/顺序]
    DOM[自有领域模块\n可信状态/归属/轨迹/告警实例]
    DB[(PostgreSQL 主库\n归属区间/轨迹/航线/告警/事件)]
    LATEST[可重建 latest 快照]
    EVENT[事务提交后的事件投递\n游标/去重/重同步]
    READ[鉴权 REST 查询与 SSE\n快照水位/有界慢客户端缓冲]
    MGMT[鉴权项目与船舶管理 REST\n事务与并发冲突处理]
    AUTH[内部身份接入\n方案待定]
    MQ --> IN --> DOM
    DOM --> DB
    DOM --> LATEST
    DB --> EVENT --> READ
    DB --> READ
    LATEST --> READ
    AUTH --> READ
    AUTH --> MGMT
    MGMT --> DOM
  end
  Q -->|仅出站遥测 MQTT/TLS| MQ
  PROXY[TLS反向代理]
  READ --> PROXY --> WEB[React/TypeScript/Ant Design\nMapLibre 只读监控地图]
  WEB -->|创建/登记/调配| MGMT
  TILE[单独选定底图与坐标策略] --> WEB
  OPS[内部日志/健康检查/备份恢复\n工程观测不新增业务通知渠道]
  CLOUD -.-> OPS
```

推荐组合：Android Java 适配、Mosquitto、Java/Spring Boot、PostgreSQL、React/TypeScript/Ant Design、MapLibre、REST/SSE、TLS 反向代理；无既有运维规范时评估 Compose 试运行。版本待锁定。PostGIS 仅在明确空间查询需求后引入；Redis/Kafka/Kubernetes 不作为未经负载验证的默认依赖。认证可接既有内部身份，未核验是否已有，不默认自制密码系统或新增 Keycloak。

SSE 沿用 U7 的机制，管理写操作仍走 REST。浏览器不持原始 MQTT 凭据，原生 EventSource 可采用同源安全 Cookie；会话失效、Origin 和管理写操作 CSRF 防护需实际设计。慢消费者超过窗口时重取快照，而不是无限排队；不能补齐的历史缺口明确告知。以上均需实现与验证。

## 4. 统一八维立论

### 4.1 整体架构

**事实：** PRD 只需内部全项目可见和有限管理写入，未要求多租户、任意协议平台或控制中心。B 有 Asset/Attribute 和授权处理实码（U4/U5），确有可复用基础。

**A 的推断：** 单主库和单领域服务让归属、告警与提交后事件共用明确事务边界；减少应用同时维护“平台当前资产树”和“自有历史事实”两种解释的机会。自研模块数量少不等于代码少，关键是业务主权清楚。

**待验证：** 事务隔离/并发调配策略、重建 latest 的信息完备性、事件交付和恢复方案，团队能否维护服务端。A 还没有现成业务实现。

### 4.2 功能覆盖

**事实：** TC19 要求同一持续告警从 A→B→未分配仍保持原实例和发生项目；TC10 要求按历史归属回查；TC26 排除远程控制/任务下发。U4 的 parentId 不能单独交付这些契约。

**A 的推断：** 明确建模 Boat、AssignmentHistory、TelemetrySample、LatestState、RouteVersion、TrackSegment、AlarmOccurrence。告警保存不可随调配变更的 projectAtStart，当前异常通过当前归属查询；活动实例按 boat/type/device 区分，恢复更新原实例，再发才新建。归属不作为告警身份的一部分。

**待验证：** 首批载荷字段、设备实例身份、触发恢复规则 D01、补传/调配时间归属 D04、历史保留 D02、通知范围 D03。字段不可取得时展示未知，不能靠模型补造正常。

### 4.3 通信可靠性

**事实：** L1/L2 表明已有上报框架，但缓存采样、自动重连和内存持久化不等于观测连续或业务落库可靠。U5 也不能给 B 无条件可靠重试保证。两候选共同依赖现场网络与 Android 生命周期。

**A 的推断：** 按来源持久队列、幂等键及会话/序号设计重传，区分 MQTT 投递确认与云端持久提交；若要求确认后删除本地记录，需定义应用层收据。按船串行处理或使用等效版本约束；历史与 latest 分流参考 U1；先提交领域事实，再推送事件。

**待验证：** SN 切换、防串船、时钟跳变、乱序、重复、重启恢复、断网与队列满政策、双网络路由、后台休眠。是否补传以及保留多少数据由最终策略定；不把 MQTT QoS 说成业务恰好一次。转报在线、船端连接、载荷有效与浏览器更新四层分开。

### 4.4 EasySail 源码复用

**事实：** L1–L5 与原调研 §5 支持“保留现场已有解析、从领域接口映射字段”这条路径。L4 反对把 device 模块整体搬入云端；L3 表明既有平台通道带控制入口。

**A 的推断：** 当前在 Android 内复用通信/解析比先抽取全套服务器协议库更聚焦；新适配遵循 SimpleFactory 接口与现有生命周期，独立监控身份/Topic/凭据，不绕过隐私决定。若独立协议抽取确有必要，再审计 scanner/parser、protobuf、消息注册、事件总线和传递依赖。

**待验证：** 四类告警所需字段是否都可得、来源采集时刻是否可追、航线版本是否可靠、一台 App 与船的实际对应方式。无复用百分比。B 可同样使用此桥接，这是共享资产。

### 4.5 开源生态与 license

**事实：** A 直接使用组件，U2 已核 Mosquitto 双许可；参考 U1 不等于复制其代码。B 的 OpenRemote 为 U6 的 AGPL 及依赖组合，不得当作未经义务核验的任意闭源代码库。

**A 的推断：** 不 Fork 平台可以缩小与平台内部模型和升级合并的耦合；通常可以分别更新组件。但仍要负责依赖、漏洞修补、迁移和制品来源，不能由组件“成熟”推导端到端可靠。

**待验证：** 最终锁版后逐个制品与依赖许可清单、分发/部署方式、MapLibre 插件及底图/字形/服务条款、PostGIS 使用方式、Java 发行版。此处不作最终法律结论；未核许可证的候选栈不称“全部无条件免费”。不把 ThingsBoard/EMQX 引入 B 作为攻击对象，B 就是 OpenRemote。

### 4.6 性能与扩展性

**事实：** 1000 登记/约 500 在线/20 人实际使用及一月代表历史是 AC10 目标，所有场景未执行。U1 提供 latest 更新参考，不是本项目吞吐证据。

**A 的推断：** 主库按船和时间索引、范围查询、轨迹先分段再显示抽稀、列表与地图局部更新、有界推送和按范围订阅，是可测量的优化方向。将查询历史与最新状态分开，有助于定位瓶颈；需要横向拆分时以观测为依据，不能先承诺单机足够。

**待验证：** 报文大小/频率、有效轨迹密度、告警量、历史查询组合、终端与网络、响应和资源门槛 D05。存储关系仅可写为“在线船数×有效上报时长×采样率×样本及索引开销”，实际值待采集；不指定 1 Hz、两秒、30 天或服务器规格。

### 4.7 开发与部署成本

**事实：** A 要自建云端业务、UI、身份接入和可靠性；B 已有通用资产/事件/规则/地图/身份集成（原调研 §3.2/§7.2），可以减少重复建设。不能把 B 说成从零开发，也不能把 A 称为现成薄层。

**A 的推断：** 在仅需首版特定规则且团队熟悉 Java/SQL/Web 的条件下，直接维护领域代码可能比持续解释/裁剪平台更可控。A 单体让业务升级集中，组件独立更换；B 若团队已有平台经验，可能更省建设时间。

**待验证：** 人员技能与可投入时间、已有身份和运维、部署可用性要求、升级兼容成本。不给人周、金额、复用率。用同一功能纵切的实际差异清单、代码边界和维护演练衡量，而非凭服务数量计费。Compose 单服务器只是起点，不是 HA；备份恢复、迁移和日志增长治理仍是必要工作。

### 4.8 安全风险

**事实：** L3 存在自动命令订阅；U5 的平台属性事件也有写授权语义。PRD 只读监控要求在后端路径落地，隐藏按钮不够。

**A 的推断：** 新桥接身份仅允许在其授权船舶命名空间发布遥测；云端消费只接固定 schema，不提供任意控制 Topic/原始帧转发。管理 API 仅写项目、登记和归属；浏览器不能写设备属性。为身份吊销、轮换、输入大小限制、重放隔离与脱敏日志预留实现职责。最小暴露面有利于审计，但 A 的认证/ACL 配错同样危险。

**待验证：** 证书签发及撤销、SN 绑定可信来源、泄露凭据隔离、越权上报、Cookie/CSRF/会话失效、队列污染、反向代理限流与恢复。不得将公网开放原船控端口作为捷径。安全工程不扩展产品为 remote control，也不新增业务告警渠道。

## 5. 源码复用的明确边界

| 类别 | A 的处理 | 尚欠工作 |
|---|---|---|
| Android 既有通信与解析 | 在原 App 保留，不整体迁到服务器；通过既有领域接口读取 | 字段/时间/身份及启用状态核验，订阅生命周期，现场真实数据 |
| ShipInfoReporter/CloudIot 生命周期 | 借鉴 SN 就绪、连接启停和隐私门禁；不直接复用原云凭据 | 独立只读 Reporter、schema、会话、队列、确认语义；不要把当前时间当观测时间 |
| PlatformMqttManager/模型 | 可参考状态、航点结构；不将现有命令订阅接入新云 | 下行隔离，稳定身份/routeVersion/坐标参考；整测次轨迹不冒充通用逐点遥测 |
| Hyperlink 解析核心 | 是未来抽取候选，不是首版桥接前置 | 完整依赖及按船实例隔离审计、无 Android 运行证明；L4 只证明局部构建类型 |
| Traccar 等平台管线 | 参考模式，不默认为直接复制 | 如复制再逐文件核许可和依赖，记录具体取用范围 |
| 地图、UI、云库与领域 | 使用成熟组件；自建 Web 与业务 | Android View/Presenter、全局单船缓存、作业文件均不能当作现成多船云实现 |

## 6. 对 B 最有力但有限的质疑

1. **平台抽象不是本产品语义。** U4 支持当前父子结构，不能单靠移动父节点实现 TC10/TC19；B 必须给出持久归属区间、稳定告警实例、当前/发生项目双视图的扩展证据。A 也必须写同样的模型，但无需先把核心事实适配成 Asset/Attribute。
2. **现成框架不消除投递缺口。** U5 的失败边界意味着 B 仍要明确哪些失败可重试、是否幂等、哪里记录未处理事件；不能用“平台成熟”代替端到端链路证明。A 没有天然优势，优点仅是可以自行界定提交与确认边界。
3. **只读裁剪需要后端证明。** OpenRemote 的通用属性写路径有用，却超出本版船端只读需求。B 须证明鉴权/API/Protocol 一起阻断控制，而非隐藏 UI。A 通过不建设控制通道降低审阅范围，但 L3 的复用风险仍须消除。
4. **体系收益要覆盖体系成本。** B 的资产、历史、规则、身份和地图已有代码，是真正优势；但首次项目、时效规则、轨迹切段仍自定义，须用实际纵切证明节省超过模型适配、组件耦合与升级成本。AGPL 接受与否也是前置条件，不能仅凭许可名称裁定 B 失败。

这些是对 B 证明责任的定位，不是“B 做不到”。若 B 在受支持扩展点内用少量清晰代码实现核心语义，并保留上游升级路径，这一组质疑可以被推翻。

## 7. A 的假设、缺陷与后续验证（均未执行）

最薄弱假设是现场允许依赖 EasySail 常驻、所需字段/时间可用、有人维护 Java+SQL+Web。A 还承担身份接入、迁移、告警状态机、重放/补发、可观测性和恢复设计，低估其中任何一项都会把“薄领域服务”变成欠账。桥接每轮读缓存尤其可能把旧值包装成新数据；持久队列加上去也不能恢复从未采集的样本。

建议下一阶段批准后才做的同条件 PoC：

| 顺序 | 要回答的问题与证据 | 对照验收与决策用途 |
|---|---|---|
| P1 数据契约与现场入口 | 核对真实首批船/载荷字段、坐标、观测时钟及身份，记录后台/休眠、船网+公网、切船/隐私关闭的实际结果；转报在线但船断连时仍正确分项 | TC08–TC16、D01/D04；若桥接不可持续，则 A/B 都需重估入口，不能自动判 B 胜 |
| P2 可靠入库纵切 | 用显式标为模拟的重复/乱序/迟到/断网/进程重启/队列满/数据库失败输入，核对本地确认、入库及 latest/历史；保存丢失与重复证据 | TC09–TC12、TC20；最终队列与迟报策略确定后才能判定 |
| P3 核心领域反例 | 同一告警在 A 发生，持续至 B 再未分配，恢复后再发；并发调配与迟报；核对稳定 ID、原归属、不重复计数/通知及历史航线 | TC03/TC10/TC19/TC22；A 与 B 使用同一输入与断言，直接比较模型和升级耦合 |
| P4 页面事件与只读边界 | 快照-订阅竞态、重连、游标失效、慢页面、登录失效、管理冲突；尝试越权上报与船端命令路径，记录拒绝结果；地图失败仍能查状态 | TC17/TC21/TC23/TC24/TC26；不引入真实船舶控制测试 |
| P5 组合容量与维护 | D05 确定后按 TC25，1000 登记/约 500 在线/20 会话、一月代表数据，含页面创建/登记/调配、历史查询、多告警及集中重连；另演练重启、备份恢复和版本升级 | 先记录再按约定门槛判；模拟负载和实船分别结论，不能由 20 人登录或单船演示替代 |

### 足以推翻 A 优先性的条件

- B 在上述同一领域纵切中正确实现 TC10/TC19，通过受支持扩展点保持数据契约，且审阅显示其减少的通用建设工作超过扩展/裁剪/升级负担；团队能维护并接受许可。此时应选 B，而非坚持 A 的抽象偏好。
- A 为获得安全登录、会话、历史查询和事件可靠性不得不建设大量通用平台能力，已不能合理称为有限自有领域服务；与此同时 B 已可复用这些能力且不破坏业务边界。
- 锁定部署与负载后，A 的可靠性/延迟/资源要求无法在可接受运维约束中达到，而同条件 B 有可重复证据满足；不得用继续加无边界组件来维护 A 的排名。
- 实际维护团队明显熟悉 OpenRemote、缺乏维护 A 所需服务端能力，且培训/运维演练支持 B 的可维护性。这是条件改变，不是人员能力的当前断言。

若仅证明 Android 常驻不可用，只能推翻当前首选采集前提；两候选都依赖该桥接，不能据此区分云端 A/B。若两边都不能满足阈值/身份/字段前提，应保持待定，不虚构第三方案获胜。

## 8. 阶段 1 请求主审检验的命题

请检验这一命题：**在首版确实只需要有限船队业务、团队能够维护领域服务、桥接可持续的条件下，直接掌控归属/告警/可信状态的事务模型，比先采用通用资产平台再扩展更值得优先验证。** 本立场仅提交论据与可推翻条件，等待阶段 2 质询，不作终局裁决。