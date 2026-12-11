export type PostCategoryId =
  | "all"
  | "ai-engineering"
  | "agent-workflow"
  | "kubernetes"
  | "golang";

export interface PostItem {
  title: string;
  summary: string;
  category: Exclude<PostCategoryId, "all">;
  date: string;
  platform: "zhihu" | "wechat";
  url?: string;
}

export const POST_CATEGORIES: { id: PostCategoryId; label: string }[] = [
  { id: "all", label: "全部精选" },
  { id: "ai-engineering", label: "AI 工程化" },
  { id: "agent-workflow", label: "Agent 与工作流" },
  { id: "kubernetes", label: "Kubernetes 源码" },
  { id: "golang", label: "Go 与架构实战" },
];

export const POSTS: PostItem[] = [
  // AI 工程化
  {
    title: "AI 辅助编码半年实战复盘：从 1 万次对话中学到了什么",
    summary:
      "基于上半年 10,162 次有效请求、160 亿 Token 的真实数据复盘，拆解 AI 效率公式、DDD 收益与五条不读代码红线。",
    category: "ai-engineering",
    date: "2026-06",
    platform: "wechat",
  },
  {
    title: "AI 时代的软件工程方法论",
    summary:
      "系统梳理 AI 进入工程团队后的六大支柱：规范、Skill、MCP、DDD、测试与治理，回答为什么软件工程反而更值钱。",
    category: "ai-engineering",
    date: "2026-03",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/2021664384536049100",
  },
  {
    title: "给技术知识建一座有灵魂的 Wiki",
    summary:
      "从编译知识库、挖掘跨域连接到写下 SOUL.md 人格约束，探索 LLM 时代个人技术知识工程的三阶段演化。",
    category: "ai-engineering",
    date: "2026-06",
    platform: "wechat",
  },
  {
    title: "AI 编程心法：架构才是硬道理",
    summary:
      "通过三万行代码的 DDD + 容器化重构实录，说明清晰的边界与模块拆分如何决定 AI 输出上限。",
    category: "ai-engineering",
    date: "2026-01",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/1994358048869851415",
  },
  {
    title: "【AI】实战深度解析辅助工作流 —— OpenSpec",
    summary:
      "拆解 proposal → apply → archive 规范驱动闭环，以及落地过程中约束项目上下文的关键避坑经验。",
    category: "ai-engineering",
    date: "2026-01",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/1992626318148379826",
  },
  {
    title: "为什么要读 AI 写的代码？我不读",
    summary:
      "用 TDD、黑盒集成测试、E2E 与 Skill 门禁替代逐行肉眼审查，推动工程师角色从代码编写者转向质量架构师。",
    category: "ai-engineering",
    date: "2026-01",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/1999782876011575000",
  },
  {
    title: "【AI 工程化】是时候，承担测试工作了",
    summary:
      "从高吞吐监控系统的 API 黑盒测试落地出发，讨论 AI 加速编码之后测试分层与工程责任的重分配。",
    category: "ai-engineering",
    date: "2026-02",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/2002855277716844927",
  },

  // Agent 与工作流
  {
    title: "从「盯着 AI 写」到「启动流水线去忙别的」",
    summary:
      "两个月 58 条流水线、44 条归档的真实实证：用 Skill 编排 + SubAgent 分工 + 质量门禁把工程纪律机械化。",
    category: "agent-workflow",
    date: "2026-06",
    platform: "wechat",
  },
  {
    title: "Orchestrator 模式：当 AI 编码遇上软件工程",
    summary:
      "定义 YAML/脚本编排 + Skill Leader + SubAgent Worker + Gate 质量门禁的多 Agent 协作架构。",
    category: "agent-workflow",
    date: "2026-03",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/2020563537613914747",
  },
  {
    title: "【AI】Skill：给 AI 写一份入职文档",
    summary:
      "拆解 Skill 的流程性、可组合性与渐进式披露结构，解释为什么 Skill 是组织隐性记忆的外化形态。",
    category: "agent-workflow",
    date: "2026-02",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/2004958769797428185",
  },
  {
    title: "你真的会用 SubAgent 吗？",
    summary:
      "深入分析 SubAgent 的上下文隔离、并行压缩反馈与专业化人格注入，避免把多 Agent 用成更贵的单线程。",
    category: "agent-workflow",
    date: "2026-04",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/2022629934191900382",
  },
  {
    title: "MCP 还是 CLI？AI 工具链的两条路",
    summary:
      "从 Token 开销、安全边界、协议生态与稳定性对比 MCP Server 与 CLI 工具链，给出不同场景的选型边界。",
    category: "agent-workflow",
    date: "2026-04",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/2022812647729427415",
  },
  {
    title: "【AI IDE】Hook 机制分析",
    summary:
      "剖析 preToolUse / postToolUse 三种干预模式与 JSON 协议，用 Hook 给 AI 装上确定性安全护栏与审计能力。",
    category: "agent-workflow",
    date: "2026-04",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/2024905222380595075",
  },

  // Kubernetes 源码
  {
    title: "可视化阅读 Kubelet（一）：从宏观架构到启动全流程",
    summary:
      "借助 GoAnalysis 动态调用追踪与架构拆解，理清 Kubelet 从入口初始化到核心模块拉起的完整链路。",
    category: "kubernetes",
    date: "2025-08",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/1938363114698544823",
  },
  {
    title: "跟 K8S 学设计：Informer 全分析 — Reflector",
    summary:
      "逐层拆解 client-go Informer 的 List-Watch、DeltaFIFO 与本地缓存协作设计，提炼高可靠分布式同步范式。",
    category: "kubernetes",
    date: "2025-04",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/1894148676840060283",
  },
  {
    title: "Kubernetes 访问流程深度拆解：从配置加载到 Client 创建",
    summary:
      "梳理 kubeconfig 解析、RESTClient 构造到 kube-apiserver 认证鉴权与请求路由的关键源码路径。",
    category: "kubernetes",
    date: "2025-03",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/32071228517",
  },
  {
    title: "【ANP】K8S 跨云通信组件：请求实现原理与实践",
    summary:
      "分析 apiserver-network-proxy 在边缘与跨云多集群场景下的隧道代理机制与真实生产落地经验。",
    category: "kubernetes",
    date: "2025-07",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/1926359231948394675",
  },

  // Go 与架构实战
  {
    title: "从 1.6GB 到 11MB：GoAnalysis 存储优化分析实战",
    summary:
      "针对运行时调用追踪产生的高频冗余数据，通过数据结构重构与索引治理实现百倍级存储压缩。",
    category: "golang",
    date: "2025-04",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/1891964432705356784",
  },
  {
    title: "和“自己”的战斗：插桩服务性能优化血泪史",
    summary:
      "基于 pprof 定位高频插桩场景的 OOM 与锁争用瓶颈，按 Goroutine 拆锁并引入异步 Pipeline 压榨吞吐。",
    category: "golang",
    date: "2025-08",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/1941642695794759168",
  },
  {
    title: "深入 Go 语言：解锁 channel 内部机制",
    summary:
      "从 runtime hchan 结构、环形缓冲与等待队列源码切入，讲透 Go 并发通信底层的同步与调度设计。",
    category: "golang",
    date: "2025-01",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/2996272789",
  },
  {
    title: "【组件推荐】微服务下长任务该怎么处理 —— Temporal",
    summary:
      "剖析 Durable Execution 如何用确定性工作流替代脆弱的定时任务、自研队列与手工补偿状态机。",
    category: "golang",
    date: "2024-06",
    platform: "zhihu",
    url: "https://zhuanlan.zhihu.com/p/700505367",
  },
];
