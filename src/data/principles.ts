export interface PrincipleItem {
  index: string;
  title: string;
  stance: string;
}

export const PRINCIPLES: PrincipleItem[] = [
  {
    index: "01",
    title: "架构优先级：合适 > 简单 > 演化",
    stance:
      "认知负载是技术决策的隐藏度量。不照搬大厂模板，不过度抽象，让系统边界随业务与团队规模自然演进。",
  },
  {
    index: "02",
    title: "AI 是杠杆，不是替代品",
    stance:
      "杠杆会同时放大好实践与坏实践。扎实的分层与测试叠加 AI 是十倍产出；没有工程纪律叠加 AI，只是十倍技术债。",
  },
  {
    index: "03",
    title: "自然语言描述意图，软件工程制造确定性",
    stance:
      "不要指望 AI 靠自觉遵守大段文档。必须用脚手架、状态机、Lint、测试与质量 Gate 把关键环节固定下来。",
  },
  {
    index: "04",
    title: "编程是翻译，Skill 是组织记忆的外化",
    stance:
      "Skill 补齐自然语言编程的精确性缺口，让团队的隐性经验直接参与生产流程——一旦过时立刻暴露，持续迭代。",
  },
  {
    index: "05",
    title: "测试是设计活动，而非事后验证",
    stance:
      "任务分解是工程实践的第零步，TDD 驱动出清晰的可测试边界；测试与可观测性本质上是同一光谱的两端。",
  },
  {
    index: "06",
    title: "演化优于重写，反馈循环是共同骨架",
    stance:
      "几乎所有方法论的差异都在如何缩短反馈时延。先定义「完成」的标准，小步高频验证，比追求一步到位可靠得多。",
  },
];
