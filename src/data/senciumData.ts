import { SITE_CONFIG } from '../config/siteConfig';

export interface ArticleEntry {
  id: string;
  slug?: string;
  title: string;
  category: 'jmp' | 'nber' | 'methods' | 'project' | 'status';
  catLabel: string;
  date: string;
  reads: number;
  shares: number;
  author: string;
  deck: string;
  summary: string;
  points: string[];
  externalUrl?: string;
  routeLink?: string;
}

export interface SubProductItem {
  name: string;
  nameEn?: string;
  desc: string;
  href: string;
  external?: boolean;
  ctaLabel?: string;
}

export interface LifeIssueSummary {
  id: string;
  issueNumber: string;
  seasonLabel: string;
  shortSeason: string;
  title: string;
  subtitle: string;
  coverStoryTitle: string;
  image: string;
  href: string;
}

export interface LifeRubricItem {
  id: string;
  name: string;
  desc: string;
  href: string;
}

export const LIFE_RECENT_ISSUES: LifeIssueSummary[] = [
  {
    id: '2026-winter',
    issueNumber: '总第 04 期',
    seasonLabel: '2026 冬',
    shortSeason: '冬',
    title: '波动中的落脚点',
    subtitle: '平台用工保障、留学流向改变、通胀选票与家庭成本交织的年末现场。',
    coverStoryTitle: '一份工作应当提供什么',
    image: '/images/life-si.jpg',
    href: 'https://life.sencium.org/issues/2026-winter',
  },
  {
    id: '2026-autumn',
    issueNumber: '总第 03 期',
    seasonLabel: '2026 秋',
    shortSeason: '秋',
    title: '安顿与注意力',
    subtitle: '从现房交付、新人学徒期到数字成年年龄，追问人怎样才能真正安顿下来。',
    coverStoryTitle: '交房之前，与一生租房',
    image: '/images/life-lao.jpg',
    href: 'https://life.sencium.org/issues/2026-autumn',
  },
  {
    id: '2026-summer',
    issueNumber: '总第 02 期',
    seasonLabel: '2026 夏',
    shortSeason: '夏',
    title: '高度、速度与边界',
    subtitle: '人类阔别五十四年再次绕月，地上却正围绕工时、电力与票价重新划线。',
    coverStoryTitle: '再次望向月球',
    image: '/images/life-bing.jpg',
    href: 'https://life.sencium.org/issues/2026-summer',
  },
  {
    id: '2026-spring',
    issueNumber: '总第 01 期',
    seasonLabel: '2026 春',
    shortSeason: '春',
    title: '风起与账本',
    subtitle: '长护险三年实施方案、霍尔木兹油轮与家庭风险预算，看世界风波写进日常。',
    coverStoryTitle: '一个家庭的照护日历',
    image: '/images/life-sheng.jpg',
    href: 'https://life.sencium.org/issues/2026-spring',
  },
];

export const LIFE_RUBRICS: LifeRubricItem[] = [
  {
    id: 'cover',
    name: '封面故事',
    desc: '聚焦正在改变普通人日常的时代命题，拆解背后的运行机制与个人处境。',
    href: 'https://life.sencium.org/sections/cover',
  },
  {
    id: 'society',
    name: '社会',
    desc: '观察人群流动、教育分流、城市空间与老龄照护，记录公共制度的真实落点。',
    href: 'https://life.sencium.org/sections/society',
  },
  {
    id: 'economy',
    name: '经济',
    desc: '梳理技术周期、就业分化、平台规则与家庭账本，呈现普通人读得懂的经济观察。',
    href: 'https://life.sencium.org/sections/economy',
  },
  {
    id: 'culture',
    name: '文化',
    desc: '追踪书本、影像、建筑与媒介习惯的转向，在加速的屏幕时代留住慢读与定力。',
    href: 'https://life.sencium.org/sections/culture',
  },
  {
    id: 'living',
    name: '生活',
    desc: '回到睡眠、饮食、居住、体能与时间秩序，记录诚实而经得起推敲的日常经验。',
    href: 'https://life.sencium.org/sections/living',
  },
  {
    id: 'special',
    name: '特刊',
    desc: '收录深度长访谈、专题田野档案与年度长评，为跨领域观察留出从容篇幅。',
    href: 'https://life.sencium.org/sections/special',
  },
];

export const PROJECT_PRODUCTS: SubProductItem[] = [
  {
    name: '诊疗手册',
    nameEn: 'Sencium Medical Manual',
    desc: '收录常见疾病的临床症状、检查路径与常规治疗方案，支持实验室参考值查阅。',
    href: SITE_CONFIG.urls.med,
    external: true,
    ctaLabel: '进入诊疗手册',
  },
  {
    name: '小六壬',
    nameEn: 'Sencium Xiao Liu Ren',
    desc: '支持按月将、日辰与时辰快速起课，直观展示三宫落位与简明断辞参考。',
    href: SITE_CONFIG.urls.liuren,
    external: true,
    ctaLabel: '打开小六壬',
  },
  {
    name: '六爻排盘',
    nameEn: 'Sencium Liu Yao',
    desc: '支持铜钱、时间、数字与手动起卦，自动完成装卦并推演纳甲六亲与动变。',
    href: SITE_CONFIG.urls.liuyao,
    external: true,
    ctaLabel: '打开六爻排盘',
  },
  {
    name: '台球物理实验室',
    nameEn: 'Sencium CueLab',
    desc: '模拟台球刚体碰撞与加塞旋转轨迹，实时演算走位线路、进袋容错与落点。',
    href: SITE_CONFIG.urls.cuelab,
    external: true,
    ctaLabel: '打开台球实验室',
  },
];

export const SENECON_PRODUCTS: SubProductItem[] = [
  {
    name: '申椿学堂',
    nameEn: 'Sencium OpenCourseWare',
    desc: '面向研究生与青年学者的开放课程讲义，收录《结构估计导论》与《最优运输理论》及随章代码。',
    href: SITE_CONFIG.urls.ocw,
    external: true,
    ctaLabel: '进入申椿学堂',
  },
  {
    name: '健康经济学观察',
    nameEn: 'Sencium Health Economics',
    desc: '梳理五大刊与 NBER 历年健康经济学文献，呈现学科议题与实证方法的演进。',
    href: SITE_CONFIG.urls.healthecon,
    external: true,
    ctaLabel: '访问观察站',
  },
  {
    name: '实证研究方法',
    nameEn: 'Sencium Empirical Methods',
    desc: '汇总主流微观计量与因果推断框架，对照经典文献说明识别假设与实现细节。',
    href: SITE_CONFIG.urls.methods,
    external: true,
    ctaLabel: '打开方法工具箱',
  },
  {
    name: '理解现代经济学',
    nameEn: 'Understanding Modern Economics',
    desc: '重读科斯、萨缪尔森、凯恩斯与 Arrow 等原典，梳理现代经济学的奠基论证。',
    href: SITE_CONFIG.urls.ume,
    external: true,
    ctaLabel: '阅读原典导读',
  },
  {
    name: '经济学前沿',
    nameEn: 'Sencium Frontier',
    desc: '持续收录 ASSA 年会日程、诺奖与克拉克奖评述，以及名校博士求职论文。',
    href: '/frontier',
    external: false,
    ctaLabel: '查看前沿追踪',
  },
  {
    name: 'SenLab 文献库',
    nameEn: 'Sencium Literature Lab',
    desc: '按研究主题、发表年份与引文脉络检索文献，覆盖健康经济学与产业组织方向。',
    href: SITE_CONFIG.urls.senlab,
    external: true,
    ctaLabel: '打开文献库',
  },
  {
    name: 'NBER 每周论文',
    nameEn: 'Sencium NBER Weekly',
    desc: '按周摘译 NBER 新发工作论文，整理学科分类、核心研究问题与实证结论。',
    href: SITE_CONFIG.urls.nber,
    external: true,
    ctaLabel: '浏览本周论文',
  },
  {
    name: '五大刊最新论文',
    nameEn: 'Sencium Top 5 Economics Papers',
    desc: '同步追踪五大经济学顶刊新上线论文，提炼研究问题、识别策略与主要发现。',
    href: SITE_CONFIG.urls.top5papers,
    external: true,
    ctaLabel: '浏览期刊速览',
  },
];

export const BLOG_COLLECTIONS = [
  { key: '全部', label: '全部随笔', desc: '按时间轴与主题浏览全部精选长文与札记' },
  { key: '如此健康三十年', label: '如此健康三十年', desc: '健康经济学学科发展史、医疗制度与临床决策系列' },
  { key: '论文精读', label: '论文精读', desc: '顶刊与 NBER 医疗、产业组织及机制设计前沿深读' },
  { key: '理解现代经济学', label: '理解现代经济学', desc: '科斯、萨缪尔森、凯恩斯、Arrow 等原典导读与诺奖解析' },
  { key: '实证研究方法', label: '实证研究方法', desc: '测度识别推断、异质性 DID、高维固定效应与计量工具' },
  { key: '随想与书影', label: '随想与书影', desc: '治学心境、跨学科书单、鲁迅重读与观影随记' },
] as const;

export interface InProgressItem {
  id: string;
  title: string;
  stage: string;
  domain: string;
  detail: string;
  href: string;
  external?: boolean;
}

export const IN_PROGRESS_ITEMS: InProgressItem[] = [
  {
    id: 'life-quarterly',
    title: '《申椿生活季刊》',
    stage: '按季出刊',
    domain: '生活季刊',
    detail: '围绕科技、社会、经济、文化与日常展开深度写作，在快新闻之外留住清晰机制分析与温和的生活质地。',
    href: SITE_CONFIG.urls.life,
    external: true,
  },
  {
    id: 'med-manual',
    title: '诊疗手册',
    stage: '持续增补',
    domain: '项目',
    detail: '持续增补常见病症、检查与标准治疗条目，供日常查阅，也为医疗政策研究提供临床参照。',
    href: SITE_CONFIG.urls.med,
    external: true,
  },
  {
    id: 'ocw-platform',
    title: '申椿学堂课程讲义',
    stage: '持续整理',
    domain: '经济学研究',
    detail: '逐章打磨《结构估计导论》与《最优运输理论》正文推导，并补全随章代码示例。',
    href: SITE_CONFIG.urls.ocw,
    external: true,
  },
  {
    id: 'healthecon-30',
    title: '《健康经济学讲义》与学科观察',
    stage: '长期编撰',
    domain: '健康经济学',
    detail: '以《如此健康三十年》为起点，结合五大刊与 NBER 文献梳理医疗制度与实证识别脉络。',
    href: '/blogs/2026-11-29-health-economics-thirty-years',
    external: false,
  },
  {
    id: 'ume-rebuild',
    title: '《理解现代经济学》原典导读',
    stage: '专题撰写',
    domain: '思想史与原典',
    detail: '回到科斯、萨缪尔森、凯恩斯、Solow、哈耶克与 Arrow 原文，重述现代经济学的奠基论证。',
    href: SITE_CONFIG.urls.ume,
    external: true,
  },
];

export const JMP_ENTRIES: ArticleEntry[] = [
  {
    id: 'harvard-jmp',
    title: 'Harvard 经济系 2026–27 届 Job Market Papers 全景整理',
    category: 'jmp',
    catLabel: 'Harvard',
    date: '2026-11-09',
    reads: 6715,
    shares: 357,
    author: '申椿',
    deck: '涵盖非结构化数据可解释发现、联邦 AI 算力分配、医疗支付激励与微观实证前沿。',
    summary: '逐一梳理哈佛大学经济系 2026–27 届求职博士生研究方向、指导委员会构成与求职代表作中文导读。',
    points: [
      '方法前沿：以大语言模型与非结构化文本构建可解释经济假说检验。',
      '科技与医疗：涵盖联邦科研算力资源配置、医疗保险计划选择摩擦与临床行为实证。',
      '完整候选人名录与逐篇摘要译注首发于「申椿」微信公众号求职论文合集。',
    ],
    routeLink: '/blogs?q=Harvard',
  },
  {
    id: 'chicago-jmp',
    title: 'Chicago 经济系 2026–27 届 Job Market Papers',
    category: 'jmp',
    catLabel: 'Chicago',
    date: '2026-11-05',
    reads: 898,
    shares: 54,
    author: '申椿',
    deck: '覆盖价格理论、空间一般均衡、金融摩擦与人力资本生命周期模型。',
    summary: '系统汇编芝加哥大学经济系应届博士求职论文，呈现价格理论直觉与结构计量紧耦合的研究传统。',
    points: [
      '延续芝加哥学派将微观价格理论直接映射至经验参数识别的鲜明风格。',
      '重点关注空间贸易网络、家庭教育投资与医疗市场竞争均衡。',
    ],
    routeLink: '/blogs?q=NBER',
  },
  {
    id: 'princeton-jmp',
    title: 'Princeton 经济系 2026–27 届 Job Market Papers',
    category: 'jmp',
    catLabel: 'Princeton',
    date: '2026-11-03',
    reads: 4048,
    shares: 200,
    author: '申椿',
    deck: '国际宏观金融、异质性代理人货币传导与结构产业组织代表作汇总。',
    summary: '完整翻译与梳理普林斯顿大学经济系求职候选人代表作核心识别策略与理论贡献。',
    points: [
      '宏观金融板块聚焦主权债务、汇率传导与异质性家庭资产负债表渠道。',
      '微观实证涵盖平台规制、劳动搜寻匹配与公共政策福利评估。',
    ],
  },
  {
    id: 'berkeley-jmp',
    title: 'UC Berkeley 经济系 2026–27 届 Job Market Papers',
    category: 'jmp',
    catLabel: 'UC Berkeley',
    date: '2026-10-30',
    reads: 1705,
    shares: 96,
    author: '申椿',
    deck: '公共财政、税收群聚（Bunching）、环境能源转型与大型行政数据自然实验。',
    summary: '整理加州大学伯克利分校经济系求职论文双语摘要，突出公共政策与劳动经济学传统优势。',
    points: [
      '依托大规模税务、医保与卫星行政数据识别制度改革的分配效应。',
      '多篇论文结合准实验设计与福利充分统计量框架。',
    ],
  },
  {
    id: 'stanford-jmp',
    title: 'Stanford 经济系 2026–27 届 Job Market Papers',
    category: 'jmp',
    catLabel: 'Stanford',
    date: '2026-10-28',
    reads: 971,
    shares: 62,
    author: '申椿',
    deck: '市场设计、数字平台算法经济、结构 IO 与医疗卫生体系效率。',
    summary: '梳理斯坦福大学经济系最新一届博士求职代表作，聚焦机制设计与经验产业组织深度融合。',
    points: [
      '医疗健康板块重点探讨医院纵向整合、医生转诊网络与医疗人工智能辅助决策。',
      '平台与拍卖设计关注算法推荐外部性与动态资源分配机制。',
    ],
  },
  {
    id: 'mit-jmp',
    title: 'MIT 经济系 2026–27 届 Job Market Papers',
    category: 'jmp',
    catLabel: 'MIT',
    date: '2026-10-22',
    reads: 2400,
    shares: 145,
    author: '申椿',
    deck: '人工智能与自动化冲击、劳动市场技能重塑、医疗激励与计量新方法。',
    summary: '收录 MIT 经济系应届求职候选人研究主旨与方法亮点。',
    points: [
      '深入探讨生成式人工智能扩散对不同技能劳动者生产率与岗位结构的因果影响。',
      '计量理论板块提出针对高维非结构化文本与面板网络的新型稳健推断工具。',
    ],
  },
];
