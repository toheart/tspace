export interface CapabilityPillar {
  id: string;
  index: string;
  period: string;
  title: string;
  summary: string;
  practices: string[];
  stack: string[];
  featured?: boolean;
}

export interface EvolutionStep {
  period: string;
  title: string;
  detail: string;
}

export const SITE_META = {
  brand: "Levi.Tang",
  brandSub: "小唐的技术日志",
  title: "Levi.Tang — 后端架构师 · 云原生与 AI 工程化实践者",
  description:
    "9 年 Go 后端与云原生实践，近两年专注 AI 辅助编码工程化。涵盖 OpenSpec 规范驱动、Skill 体系、MCP 工具链、跨 IDE 工作流编排与测试基础设施，开源多个工程工具并撰写 16 讲实战专栏。",
  email: "523808719@qq.com",
  githubUrl: "https://github.com/toheart",
  zhihuUrl: "https://www.zhihu.com/people/tang-luo-yan",
  zhihuPostsUrl: "https://www.zhihu.com/people/tang-luo-yan/posts",
  wechatName: "小唐的技术日志",
  wechatDesc:
    "持续更新 AI 辅助编码工程化实战、16 讲专栏更新、云原生源码剖析与一线架构复盘。",
} as const;

export const HERO_DATA = {
  eyebrow: "Go 后端架构 · 云原生 · AI 工程化实践者",
  headlineTop: "用软件工程",
  headlineAccent: "把 AI 变成确定性生产力",
  intro:
    "深耕 Go 后端与云原生架构 9 年，近两年把全部精力投入到 AI 辅助编码的工程化落地——从规范驱动、Skill 体系、MCP 工具链到跨 IDE 流水线与系统 E2E 回归。写了 100+ 篇技术长文，开源了 7 个工程工具，并把完整实践沉淀为 16 讲实战专栏。",
  formulaLabel: "核心判断",
  formula: "AI 编码效率 ≈ 模型能力 × 软件工程 × 架构能力 × 基础设施",
  currentFocus: [
    {
      label: "当前主线",
      value: "AI 辅助编码工程化 · OpenSpec / Skill / Feature Pipeline",
    },
    {
      label: "工程底座",
      value: "Go 分布式后端 · DDD 六边形架构 · Kubernetes · Temporal",
    },
    {
      label: "长期建设",
      value: "16 讲系统实战专栏 · 个人 LLM 知识工程（SOUL + Wiki）",
    },
  ],
  metrics: [
    { label: "工程实践", value: "9+ 年" },
    { label: "原创长文", value: "100+ 篇" },
    { label: "系统专栏", value: "16 讲" },
    { label: "开源项目", value: "7 个" },
  ],
} as const;

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: "ai-engineering",
    index: "01",
    period: "2025 – 2026 主攻",
    title: "AI 工程化与编排体系",
    summary:
      "不迷信提示词奇技淫巧，重点解决 AI 进入真实代码库后的上下文漂移、质量失控与成本失衡问题，把自然语言意图转成可执行、可验证、可回放的工程闭环。",
    practices: [
      "规范驱动开发（OpenSpec）与项目入口体系（AGENTS.md / CLAUDE.md / 环境事实索引）",
      "Skill 体系化建设与多 IDE 同源同步，将团队隐性知识外化为可执行资产",
      "MCP 协议服务、CLI 工具链适配与 IDE Hook 安全/审计干预机制",
      "跨 IDE Feature Pipeline 编排（design / exec 状态机、SubAgent 分工与质量 Gate）",
      "Token ROI 成本审计、多模型任务路由与个人 LLM Wiki 知识工程",
    ],
    stack: [
      "OpenSpec",
      "Skill 体系",
      "MCP",
      "Feature Pipeline",
      "SubAgent",
      "Cursor / Claude Code / Codex",
      "LangGraph",
      "RAG",
    ],
    featured: true,
  },
  {
    id: "backend-cloud-native",
    index: "02",
    period: "9 年主线深耕",
    title: "高可靠后端与云原生架构",
    summary:
      "以「合适 > 简单 > 演化」和认知负载为架构尺子，覆盖从单体边界治理、DDD 分层到多集群交付、长周期工作流编排与大规模可观测性。",
    practices: [
      "Go 高并发后端服务、DDD 四层与 Port-Adapter 六边形架构落地",
      "基于 Temporal 的 Durable Execution 长事务与细粒度故障恢复编排",
      "Kubernetes 源码级理解（Informer / Kubelet / APIServer）与多集群镜像/配置交付",
      "服务网格、网关治理（Istio / APISIX）与事件驱动架构设计",
      "高吞吐指标与事件归档（Prometheus / ClickHouse / OpenTelemetry / Jaeger）",
    ],
    stack: [
      "Go",
      "TypeScript",
      "Python",
      "DDD / Port-Adapter",
      "Temporal",
      "Kubernetes",
      "Istio / APISIX",
      "ClickHouse / Prometheus",
    ],
  },
  {
    id: "testing-delivery",
    index: "03",
    period: "工程确定性底座",
    title: "测试基础设施与性能治理",
    summary:
      "测试是设计活动而非事后补丁。在 AI 时代，没有分层测试和自动化回归，AI 只会以十倍速度放大技术债。",
    practices: [
      "任务分解与 TDD 红绿重构，用可测试架构约束代码边界",
      "测试分层落地（单元 / 皮下测试 / API 黑盒集成 / Playwright 系统 E2E）",
      "基于业务契约的断言设计与 Bad Path 四维覆盖（边界 / 冲突 / 依赖 / 权限）",
      "Go AST / SSA 静态分析、运行时插桩与 MR 变更影响面识别",
      "pprof 性能剖析、锁竞争与存储压缩优化、CI/CD 质量门禁",
    ],
    stack: [
      "TDD",
      "Playwright E2E",
      "皮下测试",
      "AST / SSA",
      "pprof",
      "GitHub Actions / GitLab CI",
      "Docker / Helm",
    ],
  },
];

export const EVOLUTION_TIMELINE: EvolutionStep[] = [
  {
    period: "2018 – 2024",
    title: "Go 后端与云原生基座",
    detail: "深耕分布式系统、Kubernetes 源码剖析、多集群交付与大规模性能排障。",
  },
  {
    period: "2025 上半年",
    title: "静态分析与 AI 工具破局",
    detail: "开源 GoAnalysis 并引入 MR 影响面分析；切入 MCP Server、Agent 原理与 LangGraph 实战。",
  },
  {
    period: "2025 下半年 – 2026 初",
    title: "规范驱动与团队协作工具",
    detail: "落地 OpenSpec、Skill 体系与 DDD+AI 重构实践；开源 CoCursor、cursor-agent 与 ai-pipeline。",
  },
  {
    period: "2026 年中 – 至今",
    title: "工程方法论体系化与专栏输出",
    detail: "完成 16 讲《AI 辅助编码工程化》专栏与全栈脚手架，沉淀跨 IDE 流水线、系统 E2E 与 LLM Wiki。",
  },
];
