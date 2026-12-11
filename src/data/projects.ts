export interface ProjectItem {
  name: string;
  repo: string;
  url: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  featured: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    name: "GoAnalysis",
    repo: "toheart/goanalysis",
    url: "https://github.com/toheart/goanalysis",
    category: "Go 静态与动态分析",
    year: "2025",
    tagline: "Go 源码可视化阅读、运行时插桩与 MR 变更影响面分析平台",
    description:
      "结合 AST/SSA 静态分析与低侵入运行时插桩，捕获真实 Goroutine 调用链并生成交互式 Mermaid 流程图；支持性能瓶颈定位、百万级调用数据压缩（1.6GB → 11MB）与 GitLab MR 变更函数影响分析。",
    highlights: [
      "AST/SSA + 运行时函数追踪双引擎",
      "交互式调用图与 GitLab MR 影响面分析",
    ],
    techStack: ["Go", "Kratos", "gRPC", "AST/SSA", "SQLite", "Vue3", "Mermaid"],
    featured: true,
  },
  {
    name: "CoCursor",
    repo: "toheart/cocursor",
    url: "https://github.com/toheart/cocursor",
    category: "AI 协作增强工具",
    year: "2026",
    tagline: "本地优先的 Cursor 团队协作、会话检索与用户画像工具",
    description:
      "围绕真实 AI 编程数据构建的本地增强平台：沉淀开发会话与工作分析面板，提供基于 Qdrant 的对话语义检索（RAG），自动从历史对话提取技术偏好生成 Cursor Rules，并支持局域网 P2P Skill 共享。",
    highlights: [
      "100% 本地运行，保障团队代码与对话隐私",
      "对话 RAG 搜索 + 开发者画像自动生成 Rules",
    ],
    techStack: ["Go", "Gin", "DDD", "React", "TypeScript", "Qdrant", "P2P/mDNS"],
    featured: true,
  },
  {
    name: "go-react-openspec-starter",
    repo: "toheart/go-react-openspec-starter",
    url: "https://github.com/toheart/go-react-openspec-starter",
    category: "AI 工程化脚手架",
    year: "2026",
    tagline: "内置 DDD 分层、OpenSpec 与 Feature Pipeline 的全栈脚手架 CLI",
    description:
      "面向 AI 辅助编码设计的 Go + React 工程起点（@toheart/create-go-react-app）。一条命令生成四层 DDD 后端、React 前端、AGENTS.md 入口、OpenSpec 自定义 Schema、$feature-design / $feature-exec 编排 Skill 与共享状态机。",
    highlights: [
      "跨 Cursor / Claude Code / Codex 同源 Skill 同步",
      "开箱即用的规格驱动与状态机交接流程",
    ],
    techStack: ["Go", "Gin", "React", "TypeScript", "OpenSpec", "Python", "Docker"],
    featured: true,
  },
  {
    name: "team-task-demo",
    repo: "toheart/team-task-demo",
    url: "https://github.com/toheart/team-task-demo",
    category: "专栏全栈实战样本",
    year: "2026",
    tagline: "《AI 辅助编码工程化》16 讲配套全栈实战项目",
    description:
      "完整示范架构、工程规范、Skill 与分层测试如何在真实项目中配合 AI 交付业务功能。涵盖任务状态机、Port-Adapter 仓储隔离、设计审查交接材料以及可重复运行的 Playwright 系统级 E2E 回归。",
    highlights: [
      "附完整 AGENTS.md、设计材料与检查清单",
      "真实前后端协作 + Playwright 系统旅程回归",
    ],
    techStack: ["Go", "React", "DDD", "OpenSpec", "Playwright", "Feature Workflow"],
    featured: true,
  },
  {
    name: "ai-pipeline",
    repo: "toheart/ai-pipeline",
    url: "https://github.com/toheart/ai-pipeline",
    category: "编排 SDK",
    year: "2026",
    tagline: "跨 IDE 的 AI Agent 流水线编排 SDK",
    description:
      "用 TypeScript 或 YAML 声明阶段顺序、角色分工、并行执行、数据传递与人工质量 Gate，不耦合具体模型与提示词，只做纯粹的调度员。",
    highlights: ["支持 Cursor / Claude Code / Codex"],
    techStack: ["TypeScript", "YAML", "Orchestrator", "Quality Gate"],
    featured: false,
  },
  {
    name: "cursor-agent",
    repo: "toheart/cursor-agent",
    url: "https://github.com/toheart/cursor-agent",
    category: "Agent 桥接插件",
    year: "2026",
    tagline: "OpenClaw 网关插件，让 AI 编程走出 IDE 窗口",
    description:
      "在聊天会话中通过 /cursor 指令直连本地 Cursor Agent CLI，零二次总结原样返回结果，自动复用项目级 MCP、Rules 与 Skill 配置。",
    highlights: ["支持 agent / ask / plan 三模式与会话续接"],
    techStack: ["TypeScript", "Node.js", "OpenClaw", "MCP"],
    featured: false,
  },
  {
    name: "claude-code-companion",
    repo: "toheart/claude-code-companion",
    url: "https://github.com/toheart/claude-code-companion",
    category: "可观测性插件",
    year: "2026",
    tagline: "VSCode 旁路观察插件，透视 Claude Code 会话与 SubAgent",
    description:
      "只读解析本地 Claude Code 会话记录，清晰呈现主会话 transcript、普通与工作流 SubAgent 展开以及内部工具调用轨迹，不侵入官方配置。",
    highlights: ["只读零侵入，补齐多 Agent 执行透明度"],
    techStack: ["TypeScript", "VSCode Extension", "Observability"],
    featured: false,
  },
];

export const TRACKED_REPOS = PROJECTS.map((p) => p.repo);
