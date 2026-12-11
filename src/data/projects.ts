export interface ProjectItem {
  name: string;
  repo: string;
  url: string;
  category: string;
  year: string;
  oneLiner: string;
  proof: string;
  description: string;
  techStack: string[];
  featured: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    name: "GoAnalysis",
    repo: "toheart/goanalysis",
    url: "https://github.com/toheart/goanalysis",
    category: "STATIC & RUNTIME",
    year: "2025",
    oneLiner: "AST/SSA 静态分析 + 低侵入插桩，可视化追踪 Go 调用链与 MR 影响面。",
    proof: "存储压缩 1.6GB → 11MB",
    description:
      "结合 AST/SSA 静态分析与低侵入运行时插桩，捕获真实 Goroutine 调用链并生成交互式 Mermaid 流程图；支持性能瓶颈定位、百万级调用数据压缩与 GitLab MR 变更影响分析。",
    techStack: ["Go", "AST/SSA", "Kratos", "Vue3"],
    featured: true,
  },
  {
    name: "CoCursor",
    repo: "toheart/cocursor",
    url: "https://github.com/toheart/cocursor",
    category: "LOCAL AI TEAMWORK",
    year: "2026",
    oneLiner: "100% 本地运行的 Cursor 协作平台：对话 RAG 检索、自动提炼 Rules 与 P2P Skill 共享。",
    proof: "纯本地隐私 · Qdrant RAG + mDNS",
    description:
      "围绕真实 AI 编程数据构建的本地增强平台：沉淀开发会话与工作分析面板，提供基于 Qdrant 的对话语义检索，自动从历史对话提取技术偏好生成 Cursor Rules，并支持局域网 P2P Skill 共享。",
    techStack: ["Go", "DDD", "React", "Qdrant"],
    featured: true,
  },
  {
    name: "go-react-openspec-starter",
    repo: "toheart/go-react-openspec-starter",
    url: "https://github.com/toheart/go-react-openspec-starter",
    category: "STARTER CLI",
    year: "2026",
    oneLiner: "一条命令初始化面向 AI 编码的 Go DDD + React + OpenSpec 全栈脚手架。",
    proof: "跨 Cursor / Claude Code / Codex 同源",
    description:
      "面向 AI 辅助编码设计的 Go + React 工程起点（@toheart/create-go-react-app）。内置四层 DDD 后端、React 前端、AGENTS.md 入口、OpenSpec Schema 与 $feature-design / $feature-exec 状态机。",
    techStack: ["Go", "React", "OpenSpec", "Docker"],
    featured: true,
  },
  {
    name: "team-task-demo",
    repo: "toheart/team-task-demo",
    url: "https://github.com/toheart/team-task-demo",
    category: "COLUMN REFERENCE",
    year: "2026",
    oneLiner: "《AI 辅助编码工程化》16 讲配套全栈实战仓，含完整设计交接与 Playwright E2E。",
    proof: "16 讲完整基线 + 系统回归",
    description:
      "完整示范架构、工程规范、Skill 与分层测试如何在真实项目中配合 AI 交付业务功能。涵盖任务状态机、Port-Adapter 仓储隔离以及可重复运行的 Playwright 系统级 E2E 回归。",
    techStack: ["Go", "React", "OpenSpec", "Playwright"],
    featured: true,
  },
  {
    name: "cursor-agent",
    repo: "toheart/cursor-agent",
    url: "https://github.com/toheart/cursor-agent",
    category: "GATEWAY PLUGIN",
    year: "2026",
    oneLiner: "让 AI 编程走出 IDE：聊天窗口通过 /cursor 直连本地 Agent CLI，原样返回结果。",
    proof: "支持 agent / ask / plan 三模式",
    description:
      "OpenClaw 网关插件，在聊天会话中通过 /cursor 指令直连本地 Cursor Agent CLI，零二次总结原样返回结果，自动复用项目级 MCP、Rules 与 Skill 配置。",
    techStack: ["TypeScript", "OpenClaw", "MCP"],
    featured: false,
  },
];

export const TRACKED_REPOS = PROJECTS.map((p) => p.repo);
