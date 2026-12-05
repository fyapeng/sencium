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

export const SENLIFE_PRODUCTS: SubProductItem[] = [
  {
    name: '诊疗手册',
    nameEn: 'Sencium Medical Manual',
    desc: '整理常见疾病的症状体征、检查诊断与常规治疗参考，附实验室正常参考值与医学换算检索。',
    href: SITE_CONFIG.urls.med,
    external: true,
    ctaLabel: '进入诊疗手册',
  },
  {
    name: '四季读本',
    nameEn: 'Sencium Life',
    desc: '围绕生活、衰老、病痛与死亡四重命题，每季从自然、艺术、医学史与文学中选编图版与长文。',
    href: `${SITE_CONFIG.urls.lifeHub}#seasons`,
    external: false,
    ctaLabel: '浏览四季读本',
  },
  {
    name: '六爻排盘',
    nameEn: 'Sencium Liu Yao',
    desc: '支持铜钱摇卦、时间起卦、数字起卦与手动录入，提供装卦、纳甲六亲与动变卦推演。',
    href: SITE_CONFIG.urls.liuyao,
    external: true,
    ctaLabel: '打开六爻排盘',
  },
  {
    name: '小六壬详断',
    nameEn: 'Sencium Liu Ren Studio',
    desc: '结合真太阳时、时间与数字起课，提供三宫详断、分类断事与分层解读。',
    href: SITE_CONFIG.urls.xliuren,
    external: true,
    ctaLabel: '打开小六壬详断',
  },
  {
    name: '小六壬速查',
    nameEn: 'Sencium Xiao Liu Ren',
    desc: '轻量传统小六壬起课工具，快速得出月将日时三宫落位与基本吉凶提示。',
    href: SITE_CONFIG.urls.liuren,
    external: true,
    ctaLabel: '打开小六壬速查',
  },
  {
    name: '台球物理实验室',
    nameEn: 'Sencium CueLab',
    desc: '桌面刚体碰撞与旋转物理模拟，实时计算走位路线、进袋容错窗口与落点分布。',
    href: SITE_CONFIG.urls.cuelab,
    external: true,
    ctaLabel: '打开台球实验室',
  },
];

export const SENECON_PRODUCTS: SubProductItem[] = [
  {
    name: '申椿学堂',
    nameEn: 'Sencium Open Courseware',
    desc: '以完整教材文本为主干，收录《结构估计导论》与《最优运输理论》，附交互阅读与配套代码。',
    href: SITE_CONFIG.urls.ocw,
    external: true,
    ctaLabel: '进入申椿学堂',
  },
  {
    name: '健康经济学观察',
    nameEn: 'Sencium Health Economics',
    desc: '追踪五大期刊与 NBER 健康经济学研究脉络、方法演变与核心议题。',
    href: SITE_CONFIG.urls.healthecon,
    external: true,
    ctaLabel: '访问观察站',
  },
  {
    name: '实证研究方法',
    nameEn: 'Sencium Empirical Methods',
    desc: '梳理主流计量方法的应用趋势、因果识别框架与计算程序。',
    href: SITE_CONFIG.urls.methods,
    external: true,
    ctaLabel: '打开方法工具箱',
  },
  {
    name: '理解现代经济学',
    nameEn: 'Understanding Modern Economics',
    desc: '重读科斯、萨缪尔森、凯恩斯、Solow 与 Arrow 的奠基文献，溯源现代经济学核心观念。',
    href: SITE_CONFIG.urls.ume,
    external: true,
    ctaLabel: '阅读原典导读',
  },
  {
    name: '经济学前沿',
    nameEn: 'Sencium Frontier',
    desc: '整理美国经济学会年会（ASSA）、诺贝尔经济学奖、克拉克奖与名校博士求职论文。',
    href: '/frontier',
    external: false,
    ctaLabel: '查看前沿追踪',
  },
  {
    name: 'SenLab 文献库',
    nameEn: 'Sencium Literature Lab',
    desc: '按主题、发表年份与引文脉络检索健康经济学与产业组织核心文献。',
    href: SITE_CONFIG.urls.senlab,
    external: true,
    ctaLabel: '打开文献库',
  },
  {
    name: 'NBER 每周论文',
    nameEn: 'Sencium NBER Weekly',
    desc: '每周新发 NBER 工作论文分类中文导读与研究趋势速览。',
    href: SITE_CONFIG.urls.nber,
    external: true,
    ctaLabel: '浏览本周论文',
  },
  {
    name: '五大刊最新论文',
    nameEn: 'Sencium Top 5 Economics Papers',
    desc: '汇集 AER、JPE、QJE、REStud 与 Econometrica 最新上线论文摘要与识别策略。',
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

export const LIFE_HALL_CARDS = [
  {
    key: 'sheng',
    char: '生',
    name: '生活',
    title: '海藻怎样在纸上留下影子',
    subtitle: '从安娜·阿特金斯的蓝晒图版到韩愈早春绝句，保留对自然与日常节律的感知。',
    image: '/images/life-sheng.jpg',
    href: 'https://sheng.sencium.org/',
  },
  {
    key: 'lao',
    char: '老',
    name: '衰老',
    title: '七十岁，再画一次富士山',
    subtitle: '葛饰北斋年过七旬的同幅对照，串联岁月变化与家庭照护的温和观察。',
    image: '/images/life-lao.jpg',
    href: 'https://lao.sencium.org/',
  },
  {
    key: 'bing',
    char: '病',
    name: '病痛',
    title: '病房外的两把圆扇',
    subtitle: '从南丁格尔统计玫瑰图到临床诊疗参考，看见疾病背后的真实细节与制度边界。',
    image: '/images/life-bing.jpg',
    href: 'https://bing.sencium.org/',
  },
  {
    key: 'si',
    char: '死',
    name: '死亡',
    title: '人离开以后，桌上还剩什么',
    subtitle: '从虚空派静物画、陶渊明挽歌到安宁照护四堂课，温和而清醒地直面有限。',
    image: '/images/life-si.jpg',
    href: 'https://si.sencium.org/',
  },
];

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
    id: 'med-manual',
    title: '诊疗手册',
    stage: '持续增补',
    domain: '岁年春秋',
    detail: '系统整理常见疾病症状、诊断检查与标准治疗路径，为日常理解医学事实与医疗政策研究提供清晰参照。',
    href: SITE_CONFIG.urls.med,
    external: true,
  },
  {
    id: 'ocw-platform',
    title: '申椿学堂课程讲义',
    stage: '持续整理',
    domain: '经济学研究',
    detail: '围绕《结构估计导论》与《最优运输理论》完善章节讲义与配套代码，提供在线研读体验。',
    href: SITE_CONFIG.urls.ocw,
    external: true,
  },
  {
    id: 'healthecon-30',
    title: '《健康经济学讲义》与学科观察',
    stage: '长期编撰',
    domain: '健康经济学',
    detail: '以《如此健康三十年》为导论，结合五大刊与 NBER 文献数据库整理制度直觉与实证识别脉络。',
    href: '/blogs/2026-11-29-health-economics-thirty-years',
    external: false,
  },
  {
    id: 'ume-rebuild',
    title: '《理解现代经济学》原典导读',
    stage: '专题撰写',
    domain: '思想史与原典',
    detail: '重返科斯、萨缪尔森、凯恩斯、Solow、哈耶克与 Arrow 经典文本，梳理现代经济学的核心观念演进。',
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
