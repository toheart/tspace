export interface CourseLesson {
  num: string;
  title: string;
  focus: string;
  artifact: string;
}

export interface CourseStage {
  id: string;
  label: string;
  range: string;
  theme: string;
  summary: string;
  lessons: CourseLesson[];
}

export const COURSE_DATA = {
  badge: "体系化实战专栏 · 16 讲完整稿件",
  title: "《AI 辅助编码工程化》",
  promise: "帮助开发者从零搭建一套可复用、可验证、可演进的 AI 辅助编码工作流。",
  audience:
    "适合已经在使用 Cursor、Codex、Claude Code 等工具，但缺少项目级规则、Skill 沉淀、分层测试与流水线约束的工程师。",
  outcome:
    "学完可在真实项目中完整落地 AGENTS.md / CLAUDE.md、环境事实索引、Rule / Skill 分层、OpenSpec、测试边界与跨 Agent Feature Pipeline。",
  repos: [
    {
      name: "go-react-openspec-starter",
      role: "全栈脚手架模板",
      url: "https://github.com/toheart/go-react-openspec-starter",
    },
    {
      name: "team-task-demo",
      role: "专栏配套实战仓库",
      url: "https://github.com/toheart/team-task-demo",
    },
  ],
  stages: [
    {
      id: "foundation",
      label: "第一阶段",
      range: "第 01 – 03 讲",
      theme: "认知分层与效率模型",
      summary: "先分清模型、产品、Agent、工具协议与成本结构，建立工程化视角而不是追逐提示词技巧。",
      lessons: [
        {
          num: "01",
          title: "AI 辅助编码不是提示词技巧",
          focus: "分清模型、产品、Agent、客户端与工具协议边界",
          artifact: "个人 AI 编码问题诊断清单",
        },
        {
          num: "02",
          title: "Token、成本与 Prompt Engineering",
          focus: "上下文如何进入模型、成本估算与 Prompt 向工程约束演化",
          artifact: "Token 成本估算表 & Prompt 分层图",
        },
        {
          num: "03",
          title: "MCP、Skill、Subagent 到底解决什么",
          focus: "区分工具接入、流程封装与上下文隔离，推导 AI 辅助编码效率公式",
          artifact: "三层边界图 & 效率公式判断框架",
        },
      ],
    },
    {
      id: "architecture",
      label: "第二阶段",
      range: "第 04 – 06 讲",
      theme: "面向 AI 的全栈与 DDD 架构",
      summary: "搭建 Go + React + OpenSpec 实战底座，讲清楚为什么 DDD 分层与依赖倒置能显著降低 AI 改错代码的概率。",
      lessons: [
        {
          num: "04",
          title: "搭好 AI 编码环境，初始化第一个全栈项目",
          focus: "跑通统一实战环境与 Go + React + OpenSpec 模板",
          artifact: "可启动的全栈项目底座",
        },
        {
          num: "05",
          title: "后端结构：先看目录，代码应该放在哪里",
          focus: "建立清晰的分层职责、依赖方向与边界共识",
          artifact: "后端目录导览 & 代码归属判断表",
        },
        {
          num: "06",
          title: "为什么这种后端结构更适合 AI 编码",
          focus: "分层、Port-Adapter 依赖倒置与可测试性如何压缩 AI 幻觉面",
          artifact: "DDD 收益清单 & 分层测试检查表",
        },
      ],
    },
    {
      id: "determinism",
      label: "第三阶段",
      range: "第 07 – 12 讲",
      theme: "工程确定性与分层测试体系",
      summary: "自然语言天然具备概率性。用项目入口、规则分层、确定性检查与多层级测试把关键环节钉死。",
      lessons: [
        {
          num: "07",
          title: "用 AGENTS.md / CLAUDE.md 建立项目入口",
          focus: "让不同 Agent 进场即读懂业务、目录、环境边界与验证命令",
          artifact: "项目入口规范 & 环境事实索引",
        },
        {
          num: "08",
          title: "AGENTS.md 还需要哪些工程规范",
          focus: "区分业务入口与语言/配置/日志/接口/测试规范的分层放置",
          artifact: "工程规范索引 & Rule / Skill 分层图",
        },
        {
          num: "09",
          title: "在不确定性中寻求确定性：用软件工程约束 AI",
          focus: "把自然语言规则转化为结构化产物、自动检查、Gate 与可回放记录",
          artifact: "不确定性 → 工程约束转换清单",
        },
        {
          num: "10",
          title: "测试该写在哪里，先看测试体系",
          focus: "明确测试边界、目标、执行阶段与断言来源（业务契约优先）",
          artifact: "测试术语与边界判断清单",
        },
        {
          num: "11",
          title: "测试边界与可测试架构",
          focus: "沿后端分层确定单测、皮下测试与接口测试的真实参与范围",
          artifact: "各层测试入口与独有证明矩阵",
        },
        {
          num: "12",
          title: "从 AI 浏览器验收到可重复的 E2E 测试",
          focus: "把逐项人工/AI 浏览器验收沉淀为可稳定复跑的 Playwright 回归",
          artifact: "验收计划 & Playwright 系统 E2E 用例",
        },
      ],
    },
    {
      id: "practice",
      label: "第四阶段",
      range: "第 13 – 16 讲",
      theme: "跨 Agent 工作流与全栈实战",
      summary: "从单点操作升级为 feature-design / feature-exec 双阶段流水线，在真实任务协作项目中走完设计、跨 Agent 交接与 E2E 回归。",
      lessons: [
        {
          num: "13",
          title: "创建 AI 开发工作流",
          focus: "从 SDD、上下文膨胀到 SubAgent 分工与主 Agent 编排的演进逻辑",
          artifact: "AI Feature 交付工作流设计图",
        },
        {
          num: "14",
          title: "搭建实战环境，初始化团队任务协作项目",
          focus: "使用脚手架初始化独立实战仓，跑通环境检查与工作流入口",
          artifact: "team-task-demo (lesson-14 基线)",
        },
        {
          num: "15",
          title: "第一次使用工作流交付功能",
          focus: "完整走通 proposal / specs / design / tasks、AI 审查与交接执行",
          artifact: "完整设计交接材料与检查报告",
        },
        {
          num: "16",
          title: "复杂需求实战：从功能实现到 E2E 回归",
          focus: "状态机与异常规则设计、跨 Agent 接续实现与完整用户旅程回归",
          artifact: "复杂状态功能 & 三场景 E2E 回归报告",
        },
      ],
    },
  ] satisfies CourseStage[],
};
