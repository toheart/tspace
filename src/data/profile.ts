export const SITE_META = {
  brand: "LEVI.TANG",
  brandSub: "小唐的技术日志",
  title: "小唐的技术日志 · Levi.Tang",
  description:
    "从网站安全检测、微服务交付到游戏分发和 AI 辅助开发，小唐记录做过的工程、用过的工具和项目复盘。",
  email: "523808719@qq.com",
  githubUrl: "https://github.com/toheart",
  zhihuUrl: "https://www.zhihu.com/people/tang-luo-yan",
  zhihuPostsUrl: "https://www.zhihu.com/people/tang-luo-yan/posts",
  wechatName: "小唐的技术日志",
  wechatDesc: "首发 AI 辅助编码工程化实战、16 讲专栏更新与一线架构复盘。",
} as const;

export const HERO_DATA = {
  intro:
    "我是小唐。2017 年从通信后台入行，后来做过网站安全检测、云游戏分发，也带队做过多集群发布。最近，我用 AI 独立开发了一个团队共用的工具平台。这里记录项目怎么做、遇到过什么问题，以及哪些决定值得重新想一遍。",
  stance: "我更关心一个问题：换一个人、换一个 Agent，这个功能还能按同一套标准验收吗？",
} as const;

export const ENGINEERING_TOPICS = [
  {
    id: "cloud",
    label: "云原生与微服务",
    question: "一组服务要发到多个集群，怎么灰度，怎么回滚？",
    experience:
      "我主导过控制中心的云原生改造，也带队做过多集群交付平台。我们按租户灰度，把一组服务放在一起发布或回滚，典型发布时间从 90 分钟缩短到 10 分钟。",
    reading: "读 Kubernetes 跨集群通信实践",
    href: "https://zhuanlan.zhihu.com/p/1926359231948394675",
  },
  {
    id: "architecture",
    label: "架构重构",
    question: "接手一个老系统，先改哪一块？",
    experience:
      "重构网页篡改检测时，我先顺着爬虫和检测模块读代码，弄清每条告警是怎么来的。后来改变更管控平台，我把部署结果细化到单个实例，这样重试时就能跳过已经成功的实例。",
    reading: "读我对架构与代码边界的复盘",
    href: "https://zhuanlan.zhihu.com/p/1994358048869851415",
  },
  {
    id: "performance",
    label: "性能与排障",
    question: "一次游戏更新要等三小时，时间花在哪？",
    experience:
      "我负责过云游戏主机的内容分发。不同游戏要分发到各地的边缘节点，还要给已经部署的版本做升级。重做分发流程后，一次更新从 3 小时缩短到了 15–30 分钟。",
    reading: "看另一次优化：GoAnalysis 存储从 1.6GB 到 11MB",
    href: "https://zhuanlan.zhihu.com/p/1891964432705356784",
  },
  {
    id: "ai",
    label: "AI 辅助开发",
    question: "一个人怎么把团队用的平台从需求做到上线？",
    experience:
      "做企业 AI 工具平台首版时，我自己定需求、设计架构，用 AI 辅助写前后端、做测试，再部署到 Kubernetes。我把这套做法写成了 16 讲专栏，配了可以跟着做的项目。",
    reading: "看《AI 辅助编码工程化》16 讲目录",
    href: "/course",
  },
] as const;

/**
 * 首页精选文章标题列表（直接引用 writing.ts 中的 5 篇最具锋芒代表作）
 */
export const FEATURED_POST_TITLES = [
  "为什么要读 AI 写的代码？我不读",
  "AI 辅助编码半年实战复盘：从 1 万次对话中学到了什么",
  "从「盯着 AI 写」到「启动流水线去忙别的」",
  "给技术知识建一座有灵魂的 Wiki",
  "从 1.6GB 到 11MB：GoAnalysis 存储优化分析实战",
] as const;
