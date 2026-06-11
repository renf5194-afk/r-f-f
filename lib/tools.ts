export const categories = [
  "AI聊天",
  "AI编程",
  "Agent",
  "自动化",
  "内容创作",
  "视频生成",
  "图像生成",
  "办公效率",
  "流量增长"
] as const;

export type Category = (typeof categories)[number];

type RawTool = {
  name: string;
  slug: string;
  category: Category;
  url: string;
  summary: string;
};

export type Tool = RawTool & {
  id: string;
  logoUrl: string;
  audience: string[];
  scenarios: string[];
  practicalCases: string[];
  startupCase: string;
  learningPath: string[];
  tags: string[];
  accent: string;
};

const categoryProfiles: Record<
  Category,
  {
    audience: string[];
    scenarios: string[];
    startupCase: string;
    learningPath: string[];
    tags: string[];
    accent: string;
  }
> = {
  AI聊天: {
    audience: ["独立创业者", "知识工作者", "需要快速验证想法的普通人"],
    scenarios: ["商业想法拆解", "客户访谈脚本", "产品文案", "日常决策顾问"],
    startupCase: "一名咨询型创业者用它梳理细分人群痛点，生成落地页文案和销售问答，在两周内完成首批客户验证。",
    learningPath: ["掌握提示词结构", "建立常用角色模板", "用真实业务问题迭代", "沉淀为可复用 SOP"],
    tags: ["对话", "研究", "决策"],
    accent: "from-emerald-500 to-cyan-500"
  },
  AI编程: {
    audience: ["零基础产品创作者", "独立开发者", "需要快速做 MVP 的创业者"],
    scenarios: ["原型开发", "Bug 修复", "代码解释", "后台工具搭建"],
    startupCase: "一人团队用它把需求文档转成可演示原型，再通过持续对话补齐支付、登录和管理后台功能。",
    learningPath: ["学习基础 Web 概念", "从小功能开始结对开发", "用 Git 管理变更", "部署第一个可收费版本"],
    tags: ["MVP", "代码", "原型"],
    accent: "from-blue-500 to-indigo-500"
  },
  Agent: {
    audience: ["流程型业务负责人", "自动化爱好者", "希望减少重复劳动的一人公司"],
    scenarios: ["多步骤任务执行", "资料收集", "销售线索处理", "内部助手搭建"],
    startupCase: "一名服务商把获客、资料整理和邮件跟进封装成 Agent，每天自动处理线索并输出优先级清单。",
    learningPath: ["梳理任务边界", "定义输入输出", "接入工具和知识库", "设置人工审核节点"],
    tags: ["智能体", "流程", "执行"],
    accent: "from-violet-500 to-blue-500"
  },
  自动化: {
    audience: ["运营人员", "自由职业者", "需要跨工具协作的小团队"],
    scenarios: ["表单到 CRM", "邮件通知", "数据同步", "订单处理"],
    startupCase: "一名线上课程创业者用自动化串联报名、付款、开课提醒和售后表单，把交付流程缩短到每天 20 分钟。",
    learningPath: ["画出当前流程", "选择触发器", "连接关键应用", "记录异常并逐步加固"],
    tags: ["工作流", "集成", "提效"],
    accent: "from-amber-500 to-rose-500"
  },
  内容创作: {
    audience: ["自媒体创作者", "课程讲师", "品牌主理人"],
    scenarios: ["选题策划", "长文写作", "社媒内容", "销售页面"],
    startupCase: "一名垂直博主用它建立选题库和发布节奏，把一篇长文拆成邮件、短帖和脚本，形成稳定引流系统。",
    learningPath: ["确定人设和受众", "搭建内容栏目", "批量生成初稿", "用数据复盘标题和转化"],
    tags: ["写作", "营销", "内容"],
    accent: "from-teal-500 to-lime-500"
  },
  视频生成: {
    audience: ["短视频创业者", "课程团队", "电商品牌"],
    scenarios: ["广告短片", "口播视频", "课程剪辑", "产品演示"],
    startupCase: "一名知识付费创业者把文章转成脚本，再生成口播和切片视频，用一套素材覆盖多个平台。",
    learningPath: ["写清镜头脚本", "准备品牌素材", "生成并剪辑版本", "测试前三秒留存"],
    tags: ["短视频", "脚本", "剪辑"],
    accent: "from-red-500 to-orange-500"
  },
  图像生成: {
    audience: ["设计新手", "电商卖家", "品牌和内容创作者"],
    scenarios: ["封面图", "广告素材", "产品概念图", "视觉风格探索"],
    startupCase: "一名数字产品卖家用它快速生成封面和宣传图，测试不同视觉风格后再投入设计资源。",
    learningPath: ["收集参考图", "学习构图和风格词", "生成多版草图", "建立品牌视觉模板"],
    tags: ["图片", "设计", "素材"],
    accent: "from-fuchsia-500 to-pink-500"
  },
  办公效率: {
    audience: ["管理者", "研究人员", "远程团队", "高频会议参与者"],
    scenarios: ["会议纪要", "文档问答", "任务追踪", "知识管理"],
    startupCase: "一人公司用它记录客户会议、自动提炼需求和待办，减少漏跟进并沉淀可复用知识库。",
    learningPath: ["统一资料入口", "设定命名规则", "把会议转成任务", "每周复盘知识资产"],
    tags: ["办公", "会议", "知识库"],
    accent: "from-sky-500 to-emerald-500"
  },
  流量增长: {
    audience: ["增长负责人", "独立站卖家", "B2B 服务商", "个人品牌创业者"],
    scenarios: ["SEO 研究", "社媒排程", "广告素材", "线索培育"],
    startupCase: "一名 SaaS 创业者用它规划关键词、生成社媒内容和广告素材，把内容生产变成可重复的获客流水线。",
    learningPath: ["明确转化目标", "建立关键词和内容池", "批量发布并追踪", "把高转化内容产品化"],
    tags: ["增长", "SEO", "获客"],
    accent: "from-cobalt to-moss"
  }
};

const rawTools: RawTool[] = [
  { name: "ChatGPT", slug: "chatgpt", category: "AI聊天", url: "https://chatgpt.com", summary: "通用 AI 助手，适合研究、写作、策划、编程和日常商业问题拆解。" },
  { name: "Claude", slug: "claude", category: "AI聊天", url: "https://claude.ai", summary: "擅长长文本理解、严谨写作和复杂任务协作的对话式 AI。" },
  { name: "Gemini", slug: "gemini", category: "AI聊天", url: "https://gemini.google.com", summary: "Google 的多模态 AI 助手，适合搜索、办公和跨 Google 生态协作。" },
  { name: "Perplexity", slug: "perplexity", category: "AI聊天", url: "https://www.perplexity.ai", summary: "面向答案检索和资料研究的 AI 搜索工具，适合快速建立认知地图。" },
  { name: "Poe", slug: "poe", category: "AI聊天", url: "https://poe.com", summary: "聚合多种模型和 Bot 的对话平台，适合比较模型能力和搭建轻量助手。" },
  { name: "Kimi", slug: "kimi", category: "AI聊天", url: "https://kimi.moonshot.cn", summary: "长文本能力突出的中文 AI 助手，适合文档阅读、总结和商业分析。" },
  { name: "豆包", slug: "doubao", category: "AI聊天", url: "https://www.doubao.com", summary: "中文体验友好的 AI 助手，覆盖聊天、写作、阅读和轻量创作。" },
  { name: "DeepSeek", slug: "deepseek", category: "AI聊天", url: "https://www.deepseek.com", summary: "在推理和编程场景中表现突出的 AI 助手，适合技术和分析任务。" },
  { name: "Mistral Le Chat", slug: "mistral-le-chat", category: "AI聊天", url: "https://chat.mistral.ai", summary: "Mistral 推出的 AI 聊天产品，适合尝试欧洲开源模型生态能力。" },
  { name: "Microsoft Copilot", slug: "microsoft-copilot", category: "AI聊天", url: "https://copilot.microsoft.com", summary: "微软生态中的 AI 助手，适合搜索、Office 工作流和个人生产力。" },
  { name: "Grok", slug: "grok", category: "AI聊天", url: "https://grok.com", summary: "面向实时信息、社交内容和多模态对话的 AI 助手。" },
  { name: "Character.AI", slug: "character-ai", category: "AI聊天", url: "https://character.ai", summary: "角色扮演和虚拟陪伴型 AI 平台，适合探索互动内容产品。" },

  { name: "Cursor", slug: "cursor", category: "AI编程", url: "https://cursor.com", summary: "AI 原生代码编辑器，适合从需求到代码的结对开发。" },
  { name: "GitHub Copilot", slug: "github-copilot", category: "AI编程", url: "https://github.com/features/copilot", summary: "主流 AI 编程助手，能在编辑器中补全、解释和生成代码。" },
  { name: "Windsurf", slug: "windsurf", category: "AI编程", url: "https://windsurf.com", summary: "面向 Agentic coding 的开发环境，适合多文件修改和产品迭代。" },
  { name: "Replit Agent", slug: "replit-agent", category: "AI编程", url: "https://replit.com/ai", summary: "在浏览器里通过 AI 构建、运行和部署应用的开发平台。" },
  { name: "v0", slug: "v0", category: "AI编程", url: "https://v0.dev", summary: "从文字生成 React 界面和前端原型，适合快速搭建产品 UI。" },
  { name: "Bolt.new", slug: "bolt-new", category: "AI编程", url: "https://bolt.new", summary: "浏览器内全栈 AI 开发工具，适合快速生成可运行 Web 应用。" },
  { name: "Lovable", slug: "lovable", category: "AI编程", url: "https://lovable.dev", summary: "把自然语言需求转成全栈应用的 AI 开发工具，适合非技术创业者做 MVP。" },
  { name: "Codeium", slug: "codeium", category: "AI编程", url: "https://codeium.com", summary: "代码补全和对话式编程助手，适合日常开发提速。" },
  { name: "Tabnine", slug: "tabnine", category: "AI编程", url: "https://www.tabnine.com", summary: "面向团队和企业代码库的 AI 编程助手，强调隐私和定制。" },
  { name: "Sourcegraph Cody", slug: "sourcegraph-cody", category: "AI编程", url: "https://sourcegraph.com/cody", summary: "适合理解大型代码库、查找上下文和生成修改建议的编程助手。" },
  { name: "Qodo", slug: "qodo", category: "AI编程", url: "https://www.qodo.ai", summary: "聚焦测试、代码质量和开发流程的 AI 编程工具。" },
  { name: "Continue", slug: "continue", category: "AI编程", url: "https://www.continue.dev", summary: "开源 AI 代码助手，可接入多种模型并嵌入现有编辑器。" },

  { name: "AutoGPT", slug: "autogpt", category: "Agent", url: "https://agpt.co", summary: "早期代表性自主智能体项目，适合理解 Agent 工作流和自动执行思路。" },
  { name: "AgentGPT", slug: "agentgpt", category: "Agent", url: "https://agentgpt.reworkd.ai", summary: "浏览器里的目标驱动 Agent 实验工具，适合快速体验任务拆解。" },
  { name: "CrewAI", slug: "crewai", category: "Agent", url: "https://www.crewai.com", summary: "多 Agent 协作框架，适合把研究、写作、销售等角色拆成团队工作流。" },
  { name: "LangChain", slug: "langchain", category: "Agent", url: "https://www.langchain.com", summary: "构建 LLM 应用和 Agent 的主流开发框架，生态成熟。" },
  { name: "LlamaIndex", slug: "llamaindex", category: "Agent", url: "https://www.llamaindex.ai", summary: "连接企业和个人知识数据到大模型应用的开发框架。" },
  { name: "Dify", slug: "dify", category: "Agent", url: "https://dify.ai", summary: "开源 LLM 应用开发平台，适合搭建聊天机器人、工作流和知识库应用。" },
  { name: "Coze", slug: "coze", category: "Agent", url: "https://www.coze.com", summary: "低代码 AI Bot 和 Agent 平台，适合创建面向用户的智能助手。" },
  { name: "Flowise", slug: "flowise", category: "Agent", url: "https://flowiseai.com", summary: "可视化构建 LLM 流程和聊天应用的开源工具。" },
  { name: "Relevance AI", slug: "relevance-ai", category: "Agent", url: "https://relevanceai.com", summary: "用于构建 AI 员工和自动化任务的 Agent 平台。" },
  { name: "MetaGPT", slug: "metagpt", category: "Agent", url: "https://mgx.dev", summary: "面向软件团队角色协作的多 Agent 项目和产品化平台。" },
  { name: "Manus", slug: "manus", category: "Agent", url: "https://manus.im", summary: "面向通用任务执行的 AI Agent，适合体验复杂任务自动化。" },
  { name: "Genspark", slug: "genspark", category: "Agent", url: "https://www.genspark.ai", summary: "结合 AI 搜索和 Agent 执行的研究型工具，适合生成专题结果页。" },

  { name: "Zapier", slug: "zapier", category: "自动化", url: "https://zapier.com", summary: "连接数千个应用的自动化平台，适合搭建无代码业务流程。" },
  { name: "Make", slug: "make", category: "自动化", url: "https://www.make.com", summary: "可视化自动化工作流工具，适合更复杂的分支和数据处理。" },
  { name: "n8n", slug: "n8n", category: "自动化", url: "https://n8n.io", summary: "可自部署的自动化平台，适合技术型创业者搭建可控工作流。" },
  { name: "Pipedream", slug: "pipedream", category: "自动化", url: "https://pipedream.com", summary: "开发者友好的集成和自动化平台，适合 API 驱动的业务流程。" },
  { name: "IFTTT", slug: "ifttt", category: "自动化", url: "https://ifttt.com", summary: "面向个人和轻量场景的自动化工具，适合快速连接常用服务。" },
  { name: "Bardeen", slug: "bardeen", category: "自动化", url: "https://www.bardeen.ai", summary: "浏览器自动化工具，适合网页抓取、CRM 更新和重复点击任务。" },
  { name: "Gumloop", slug: "gumloop", category: "自动化", url: "https://www.gumloop.com", summary: "用可视化节点构建 AI 自动化流程，适合研究和运营任务。" },
  { name: "Relay.app", slug: "relay-app", category: "自动化", url: "https://www.relay.app", summary: "强调人工审批节点的自动化平台，适合关键业务流程。" },
  { name: "Lindy", slug: "lindy", category: "自动化", url: "https://www.lindy.ai", summary: "AI 助理和自动化工具，适合邮件、日程、销售和运营跟进。" },
  { name: "Airtable Automations", slug: "airtable-automations", category: "自动化", url: "https://www.airtable.com/product/automations", summary: "在 Airtable 数据库上触发通知、同步和业务流程。" },
  { name: "Activepieces", slug: "activepieces", category: "自动化", url: "https://www.activepieces.com", summary: "开源无代码自动化平台，适合控制成本和私有化部署。" },

  { name: "Notion AI", slug: "notion-ai", category: "内容创作", url: "https://www.notion.com/product/ai", summary: "嵌入 Notion 工作区的写作、总结和知识整理助手。" },
  { name: "Jasper", slug: "jasper", category: "内容创作", url: "https://www.jasper.ai", summary: "面向品牌和营销团队的 AI 内容创作平台。" },
  { name: "Copy.ai", slug: "copy-ai", category: "内容创作", url: "https://www.copy.ai", summary: "用于营销文案、销售邮件和内容工作流的 AI 写作工具。" },
  { name: "Writesonic", slug: "writesonic", category: "内容创作", url: "https://writesonic.com", summary: "覆盖文章、广告、SEO 和聊天机器人的内容生成平台。" },
  { name: "Anyword", slug: "anyword", category: "内容创作", url: "https://anyword.com", summary: "面向转化率和广告文案优化的 AI 写作工具。" },
  { name: "Grammarly", slug: "grammarly", category: "内容创作", url: "https://www.grammarly.com", summary: "英文写作润色和语气优化工具，适合外贸、邮件和内容发布。" },
  { name: "QuillBot", slug: "quillbot", category: "内容创作", url: "https://quillbot.com", summary: "改写、总结和语法辅助工具，适合快速整理英文内容。" },
  { name: "Gamma", slug: "gamma", category: "内容创作", url: "https://gamma.app", summary: "用 AI 生成演示文稿、网页和文档，适合销售材料和课程内容。" },
  { name: "Tome", slug: "tome", category: "内容创作", url: "https://tome.app", summary: "AI 叙事型演示工具，适合把商业想法做成视觉化故事。" },
  { name: "Canva Magic Studio", slug: "canva-magic-studio", category: "内容创作", url: "https://www.canva.com/magic/", summary: "Canva 的 AI 设计和内容套件，适合非设计师快速做品牌素材。" },
  { name: "Sider", slug: "sider", category: "内容创作", url: "https://sider.ai", summary: "浏览器侧边栏 AI 助手，适合阅读、翻译和网页内容创作。" },

  { name: "Runway", slug: "runway", category: "视频生成", url: "https://runwayml.com", summary: "AI 视频生成和编辑平台，适合广告、概念片和创意实验。" },
  { name: "Pika", slug: "pika", category: "视频生成", url: "https://pika.art", summary: "文本和图像生成视频工具，适合短片创意和社媒素材。" },
  { name: "Kling AI", slug: "kling-ai", category: "视频生成", url: "https://klingai.com", summary: "高质量视频生成工具，适合镜头感强的短视频和广告片。" },
  { name: "Luma Dream Machine", slug: "luma-dream-machine", category: "视频生成", url: "https://lumalabs.ai/dream-machine", summary: "Luma 的视频生成工具，适合从文字或图片生成动态镜头。" },
  { name: "Synthesia", slug: "synthesia", category: "视频生成", url: "https://www.synthesia.io", summary: "AI 数字人视频平台，适合培训、教程和企业说明视频。" },
  { name: "HeyGen", slug: "heygen", category: "视频生成", url: "https://www.heygen.com", summary: "数字人口播和视频翻译工具，适合跨语言营销和课程内容。" },
  { name: "Descript", slug: "descript", category: "视频生成", url: "https://www.descript.com", summary: "通过编辑文字来剪辑音视频的创作平台，适合播客和课程剪辑。" },
  { name: "OpusClip", slug: "opusclip", category: "视频生成", url: "https://www.opus.pro", summary: "把长视频自动切成短视频片段，适合内容复用和多平台分发。" },
  { name: "CapCut AI", slug: "capcut-ai", category: "视频生成", url: "https://www.capcut.com", summary: "面向短视频剪辑和模板化制作的 AI 视频工具。" },
  { name: "Veo", slug: "veo", category: "视频生成", url: "https://deepmind.google/models/veo/", summary: "Google DeepMind 的视频生成模型，适合关注前沿视频能力。" },
  { name: "Vidnoz AI", slug: "vidnoz-ai", category: "视频生成", url: "https://www.vidnoz.com", summary: "AI 数字人和模板视频平台，适合低成本制作营销视频。" },

  { name: "Midjourney", slug: "midjourney", category: "图像生成", url: "https://www.midjourney.com", summary: "高审美 AI 图像生成工具，适合品牌视觉、概念图和海报探索。" },
  { name: "DALL-E", slug: "dall-e", category: "图像生成", url: "https://openai.com/dall-e-3", summary: "OpenAI 的图像生成能力，适合通过自然语言创建插图和素材。" },
  { name: "Stable Diffusion", slug: "stable-diffusion", category: "图像生成", url: "https://stability.ai", summary: "开源图像生成生态，适合自定义模型、风格和本地工作流。" },
  { name: "Leonardo AI", slug: "leonardo-ai", category: "图像生成", url: "https://leonardo.ai", summary: "面向游戏、产品和商业素材的 AI 图像生成平台。" },
  { name: "Ideogram", slug: "ideogram", category: "图像生成", url: "https://ideogram.ai", summary: "擅长文字排版和海报风格的图像生成工具。" },
  { name: "Adobe Firefly", slug: "adobe-firefly", category: "图像生成", url: "https://firefly.adobe.com", summary: "Adobe 的生成式创意工具，适合商业设计和 Adobe 工作流。" },
  { name: "Playground AI", slug: "playground-ai", category: "图像生成", url: "https://playground.com", summary: "面向快速生成和编辑图片的 AI 设计平台。" },
  { name: "Krea AI", slug: "krea-ai", category: "图像生成", url: "https://www.krea.ai", summary: "实时生成和视觉探索工具，适合快速寻找品牌风格。" },
  { name: "Recraft", slug: "recraft", category: "图像生成", url: "https://www.recraft.ai", summary: "面向矢量、图标和品牌素材的 AI 设计工具。" },
  { name: "Magnific AI", slug: "magnific-ai", category: "图像生成", url: "https://magnific.ai", summary: "AI 图片放大和细节增强工具，适合提升素材质感。" },
  { name: "Freepik AI", slug: "freepik-ai", category: "图像生成", url: "https://www.freepik.com/ai", summary: "结合素材库和 AI 生成的设计平台，适合快速制作商业图片。" },

  { name: "ChatPDF", slug: "chatpdf", category: "办公效率", url: "https://www.chatpdf.com", summary: "上传 PDF 后进行问答和总结，适合研究报告和合同初读。" },
  { name: "NotebookLM", slug: "notebooklm", category: "办公效率", url: "https://notebooklm.google.com", summary: "基于资料源的研究和笔记助手，适合知识整理和内容准备。" },
  { name: "Fireflies.ai", slug: "fireflies-ai", category: "办公效率", url: "https://fireflies.ai", summary: "会议录音、转写和总结工具，适合销售会议和远程协作。" },
  { name: "Otter.ai", slug: "otter-ai", category: "办公效率", url: "https://otter.ai", summary: "实时会议转写和摘要工具，适合英文会议记录。" },
  { name: "Fathom", slug: "fathom", category: "办公效率", url: "https://fathom.video", summary: "视频会议记录和重点提取工具，适合客户访谈和团队同步。" },
  { name: "Read AI", slug: "read-ai", category: "办公效率", url: "https://www.read.ai", summary: "会议分析、摘要和效率洞察工具，适合管理者优化会议质量。" },
  { name: "Mem", slug: "mem", category: "办公效率", url: "https://get.mem.ai", summary: "AI 笔记和个人知识管理工具，适合建立第二大脑。" },
  { name: "Taskade", slug: "taskade", category: "办公效率", url: "https://www.taskade.com", summary: "结合任务、文档、脑图和 AI Agent 的协作工具。" },
  { name: "ClickUp AI", slug: "clickup-ai", category: "办公效率", url: "https://clickup.com/ai", summary: "项目管理中的 AI 写作、总结和任务生成能力。" },
  { name: "Coda AI", slug: "coda-ai", category: "办公效率", url: "https://coda.io/product/ai", summary: "在文档和数据库中嵌入 AI，适合搭建轻量业务系统。" },
  { name: "Slack AI", slug: "slack-ai", category: "办公效率", url: "https://slack.com/features/ai", summary: "Slack 内的对话总结和搜索能力，适合团队知识检索。" },

  { name: "HubSpot AI", slug: "hubspot-ai", category: "流量增长", url: "https://www.hubspot.com/artificial-intelligence", summary: "CRM、营销和销售场景中的 AI 工具，适合搭建获客闭环。" },
  { name: "Semrush", slug: "semrush", category: "流量增长", url: "https://www.semrush.com", summary: "SEO、竞品和关键词研究平台，适合内容驱动增长。" },
  { name: "Ahrefs", slug: "ahrefs", category: "流量增长", url: "https://ahrefs.com", summary: "SEO 和外链分析工具，适合长期内容资产建设。" },
  { name: "Surfer SEO", slug: "surfer-seo", category: "流量增长", url: "https://surferseo.com", summary: "AI 辅助 SEO 内容优化工具，适合把文章写到可排名标准。" },
  { name: "Buffer AI", slug: "buffer-ai", category: "流量增长", url: "https://buffer.com/ai-assistant", summary: "社媒排程和 AI 文案助手，适合个人品牌多平台发布。" },
  { name: "Hootsuite OwlyWriter", slug: "hootsuite-owlywriter", category: "流量增长", url: "https://www.hootsuite.com/products/owlywriter-ai", summary: "Hootsuite 的 AI 社媒写作工具，适合团队化运营社交账号。" },
  { name: "Taplio", slug: "taplio", category: "流量增长", url: "https://taplio.com", summary: "面向 LinkedIn 增长的内容创作和排程工具。" },
  { name: "Tweet Hunter", slug: "tweet-hunter", category: "流量增长", url: "https://tweethunter.io", summary: "面向 X/Twitter 的内容创作、排程和增长分析工具。" },
  { name: "Predis.ai", slug: "predis-ai", category: "流量增长", url: "https://predis.ai", summary: "用 AI 生成社媒帖子、广告创意和短视频内容的增长工具。" }
];

export const tools: Tool[] = rawTools.map((tool, index) => {
  const profile = categoryProfiles[tool.category];

  return {
    ...tool,
    id: String(index + 1).padStart(3, "0"),
    logoUrl: `https://www.google.com/s2/favicons?sz=128&domain_url=${encodeURIComponent(tool.url)}`,
    audience: profile.audience,
    scenarios: profile.scenarios,
    practicalCases: buildPracticalCases(tool),
    startupCase: profile.startupCase,
    learningPath: profile.learningPath,
    tags: profile.tags,
    accent: profile.accent
  };
});

function buildPracticalCases(tool: RawTool) {
  const cases: Record<Category, string[]> = {
    AI聊天: [
      `用 ${tool.name} 扮演「创业顾问」，输入你的技能、预算和时间，输出 3 个可验证的一人公司方向。`,
      `把客户访谈录音或笔记交给 ${tool.name}，整理成痛点、反对意见、付费意愿和下一步销售话术。`,
      `用 ${tool.name} 生成落地页标题、FAQ、邮件跟进和定价说明，快速测试一个小产品。`
    ],
    AI编程: [
      `用 ${tool.name} 把产品想法拆成页面、数据结构和功能清单，先做一个可演示 MVP。`,
      `把报错、截图和需求描述发给 ${tool.name}，让它定位问题并给出可复制的修复方案。`,
      `用 ${tool.name} 生成管理后台、表单、支付回调或数据看板，减少早期外包成本。`
    ],
    Agent: [
      `用 ${tool.name} 设计一个「市场研究 Agent」，自动收集竞品、用户评价和关键词机会。`,
      `把获客流程交给 ${tool.name} 拆解为线索抓取、筛选、个性化邮件和跟进提醒。`,
      `用 ${tool.name} 搭建内部助手，让它根据你的 SOP 执行资料整理、摘要和任务分派。`
    ],
    自动化: [
      `用 ${tool.name} 把表单、付款、邮件通知和客户表格串起来，做成自动交付流程。`,
      `当潜在客户提交咨询时，用 ${tool.name} 自动创建 CRM 记录、打标签并发送跟进邮件。`,
      `用 ${tool.name} 每天定时同步订单、内容数据和待办清单，减少重复复制粘贴。`
    ],
    内容创作: [
      `用 ${tool.name} 把一个选题扩展成长文、短帖、邮件和短视频脚本，一次创作多平台分发。`,
      `把用户痛点和产品卖点输入 ${tool.name}，生成销售页、广告标题和社媒钩子。`,
      `用 ${tool.name} 建立固定栏目模板，每周批量产出内容并复盘标题表现。`
    ],
    视频生成: [
      `用 ${tool.name} 把文章或产品说明转成 30 秒短视频脚本，再生成口播或镜头素材。`,
      `把一个课程章节交给 ${tool.name} 制作预热视频、知识切片和社媒版本。`,
      `用 ${tool.name} 测试多版广告开头，找到更高停留率的前三秒表达。`
    ],
    图像生成: [
      `用 ${tool.name} 为电子书、课程或 Notion 模板生成封面，快速测试不同视觉风格。`,
      `把产品卖点输入 ${tool.name}，批量生成广告图、社媒配图和落地页视觉素材。`,
      `用 ${tool.name} 先做品牌视觉探索，再沉淀提示词和配色作为长期素材规范。`
    ],
    办公效率: [
      `用 ${tool.name} 记录客户会议并提炼需求、异议、待办和下一封跟进邮件。`,
      `把研究报告、合同或课程资料放进 ${tool.name}，快速提问、总结和建立知识卡片。`,
      `用 ${tool.name} 把会议纪要转成任务清单，自动同步到你的项目管理流程。`
    ],
    流量增长: [
      `用 ${tool.name} 找到细分关键词、竞品内容缺口和可写的长尾选题。`,
      `把产品定位输入 ${tool.name}，生成一周社媒内容、广告创意和转化文案。`,
      `用 ${tool.name} 跟踪内容或广告表现，把高转化主题沉淀成可复用获客资产。`
    ]
  };

  return cases[tool.category];
}

export function getToolBySlug(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}

export function getRelatedTools(tool: Tool, limit = 4) {
  return tools.filter((item) => item.category === tool.category && item.slug !== tool.slug).slice(0, limit);
}

export function getCategoryCount(category: Category) {
  return tools.filter((tool) => tool.category === category).length;
}
