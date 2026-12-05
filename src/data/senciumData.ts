export interface NavSubItem {
  label: string;
  en: string;
  desc: string;
  to: string;
}

export interface SplitLabel {
  prefix: string;
  bold: string;
  suffix: string;
}

export interface NavGroup {
  key: 'sheng' | 'lao' | 'bing' | 'si' | 'research' | 'about';
  label: string;
  splitLabel?: SplitLabel;
  to: string;
  items: NavSubItem[];
}

export interface ArticleEntry {
  id: string;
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

export const LEFT_NAV_GROUPS: NavGroup[] = [
  {
    key: 'sheng',
    label: '生活',
    splitLabel: { prefix: '', bold: '生', suffix: '活' },
    to: 'https://sheng.sencium.org/',
    items: [
      { label: '海藻怎样在纸上留下影子', en: '蓝晒手记', desc: '一张没有镜头参与的照片，记下了海藻分叉的样子，也留下一个问题：它在水里是什么模样？', to: 'https://sheng.sencium.org/#feature' },
      { label: '远一点，才能看见春天', en: '一首诗', desc: '韩愈《早春呈水部张十八员外二首》其一', to: 'https://sheng.sencium.org/#reading' },
    ],
  },
  {
    key: 'lao',
    label: '衰老',
    splitLabel: { prefix: '衰', bold: '老', suffix: '' },
    to: 'https://lao.sencium.org/',
    items: [
      { label: '七十岁，再画一次富士山', en: '版画对读', desc: '北斋画《富岳三十六景》时已年过七旬。在最有名的那一张里，他把主角画得很小。', to: 'https://lao.sencium.org/#feature' },
      { label: '轮到山占满纸面', en: '并排看', desc: '葛饰北斋《凯风快晴》', to: 'https://lao.sencium.org/#reading' },
      { label: '阿尔茨海默与照护', en: '专题', desc: '认识与照护记忆变化', to: 'https://lao.sencium.org/topics' },
    ],
  },
  {
    key: 'bing',
    label: '病痛',
    splitLabel: { prefix: '', bold: '病', suffix: '痛' },
    to: 'https://bing.sencium.org/',
    items: [
      { label: '病房外的两把圆扇', en: '读一张图', desc: '一页纸，二十四个月。南丁格尔把病房里的数字摊开，让远在伦敦的读者也能看见疾病留下的痕迹。', to: 'https://bing.sencium.org/#feature' },
      { label: '昨夜睡得好吗？', en: '病房里的文字', desc: '南丁格尔《护理札记》 · “Observation of the Sick”', to: 'https://bing.sencium.org/#reading' },
      { label: '疾病图谱与医学资料', en: '医学资料', desc: '按人体系统浏览疾病图谱', to: 'https://bing.sencium.org/topics' },
      { label: '医学资料查询', en: '查询', desc: '查找馆内医学资料', to: 'https://bing.sencium.org/manual' },
    ],
  },
  {
    key: 'si',
    label: '死亡',
    splitLabel: { prefix: '', bold: '死', suffix: '亡' },
    to: 'https://si.sencium.org/',
    items: [
      { label: '人离开以后，桌上还剩什么', en: '画前读诗', desc: '头骨最先被看见。再停一会儿，倾倒的杯子、书页间的羽毛笔，也会让你想到刚才在这里的人。', to: 'https://si.sencium.org/#feature' },
      { label: '送行的人，各自还家', en: '一首挽歌', desc: '陶渊明《拟挽歌辞三首》其三', to: 'https://si.sencium.org/#reading' },
      { label: '死亡教育四堂课', en: '专题', desc: '临终沟通、哀伤陪伴与告别礼仪', to: 'https://si.sencium.org/topics' },
    ],
  },
];

export const RESEARCH_NAV_GROUP: NavGroup = {
  key: 'research',
  label: '经济学研究',
  to: '/research',
  items: [
    { label: '申椿学堂 SenEcon', en: 'Textbooks & Notes', desc: '《结构估计导论》《最优运输理论》《健康经济学教材》在线讲义', to: 'https://senecon.sencium.org/' },
    { label: '健康经济学观察', en: 'HealthEcon', desc: '五大刊与 NBER 健康经济学文献计量、主题图谱与研究观察平台', to: 'https://healthecon.sencium.org/' },
    { label: '实证研究方法', en: 'Empirical Toolbox', desc: '实证方法年度趋势、计量与写作指南，以及 Stata / R / Python / Julia', to: 'https://methods.sencium.org/' },
    { label: '理解现代经济学', en: 'Modern Economics', desc: '科斯、萨缪尔森、凯恩斯、Solow 与 Arrow 原典导读与理论脉络', to: 'https://ume.sencium.org/' },
    { label: '经济学前沿', en: 'Frontiers · JMP / ASSA', desc: '名校 JMP、诺贝尔经济学奖、克拉克奖与 ASSA 年会前沿追踪', to: '/frontier' },
    { label: 'NBER 最新论文', en: 'NBER Weekly', desc: '每周新发 NBER 工作论文的中文导读与前沿追踪', to: 'https://nber.sencium.org/' },
    { label: 'Top5 最新论文', en: 'Top 5 Papers', desc: 'AER / JPE / QJE / REStud / Econometrica 最新论文速览', to: 'https://top5papers.sencium.org/' },
  ],
};

export const ABOUT_NAV_GROUP: NavGroup = {
  key: 'about',
  label: '关于',
  to: '/about',
  items: [
    { label: '申椿与理念', en: 'About Sencium', desc: '「椿」与「纵浪大化」的精神来源与 .org 机构介绍', to: '/about#manifesto' },
    { label: '正在做', en: 'In Progress', desc: '申椿学堂讲义、教材修订与临床阅读笔记的当前进展', to: '/progress' },
    { label: '开放站点矩阵', en: 'Subdomain Ecosystem', desc: '申椿学堂、健康经济学、理解现代经济学与文献星图', to: '/about#ecosystem' },
    { label: '同行与联络', en: 'Connect', desc: '微信公众号 sencium、勘误反馈与内容协作', to: '/about#connect' },
  ],
};

export const LIFE_PILLARS = [
  {
    key: 'sheng',
    char: '生',
    word: { prefix: '', bold: '生', suffix: '活' },
    en: 'LIFE & VITALITY',
    title: '海藻怎样在纸上留下影子',
    subtitle: '一张没有镜头参与的照片，记下了海藻分叉的样子，也留下一个问题：它在水里是什么模样？',
    image: '/images/life-sheng.jpg',
    accent: '#4E6B58',
    to: 'https://sheng.sencium.org/',
    subs: ['自然观察', '蓝晒印相', '早春诗笺'],
  },
  {
    key: 'lao',
    char: '老',
    word: { prefix: '衰', bold: '老', suffix: '' },
    en: 'AGING & RENEWAL',
    title: '七十岁，再画一次富士山',
    subtitle: '北斋画《富岳三十六景》时已年过七旬。在最有名的那一张里，他把主角画得很小。',
    image: '/images/life-lao.jpg',
    accent: '#9A6F3E',
    to: 'https://lao.sencium.org/',
    subs: ['木版画', '并排看', '记忆与照护'],
  },
  {
    key: 'bing',
    char: '病',
    word: { prefix: '', bold: '病', suffix: '痛' },
    en: 'ILLNESS & MEDICINE',
    title: '病房外的两把圆扇',
    subtitle: '一页纸，二十四个月。南丁格尔把病房里的数字摊开，让远在伦敦的读者也能看见疾病留下的痕迹。',
    image: '/images/life-bing.jpg',
    accent: '#2B5962',
    to: 'https://bing.sencium.org/',
    subs: ['统计图版', '护理札记', '疾病图谱'],
  },
  {
    key: 'si',
    char: '死',
    word: { prefix: '', bold: '死', suffix: '亡' },
    en: 'FINITUDE & CHOICE',
    title: '人离开以后，桌上还剩什么',
    subtitle: '头骨最先被看见。再停一会儿，倾倒的杯子、书页间的羽毛笔，也会让你想到刚才在这里的人。',
    image: '/images/life-si.jpg',
    accent: '#C96442',
    to: 'https://si.sencium.org/',
    subs: ['静物细读', '诗歌', '死亡教育'],
  },
];

export const LAO_ERA_TOPICS = [
  {
    id: 'why-lag',
    label: '01 · 为什么人会“跟不上时代”？',
    title: '认知衰老往往不是脑力下降，而是“旧成功路径”带来的惯性',
    body: '当一个人掌握了一套曾经行之有效的范式（无论是做科研、写作还是行业经验），这套经验就会变成心理保护壳。一旦外部工具或时代规则剧变，继续用旧地图寻找新大陆会带来强烈挫败感；所谓“跟不上时代”，本质上是沉没成本过高导致的不愿重新当初学者。',
    takeaway: '经济学术语里叫“路径依赖”，生活中叫“放不下过去的熟练度”。',
  },
  {
    id: 'filter-new',
    label: '02 · 哪些新事物值得拥抱，哪些不必盲从？',
    title: '用“问题导向”替代“焦虑驱动”：把新技术当杠杆，不当主宰',
    body: '面对 AI 工具、新的研究软件或层出不穷的概念，保持清醒的筛选标准：如果一项新事物能真正扩展你的表达半径、帮你更快验证想法（比如把零散想法变成真实可用的网页和工具），就大方拿来上手；如果它只是制造信息噪音，则完全不必因“怕落伍”而疲于奔命。',
    takeaway: '永远为“解决自己真问题”而学新工具，不为焦虑本身买单。',
  },
  {
    id: 'stay-young',
    label: '03 · 对抗心理衰老的日常练习',
    title: '每年保留一件“完全从零开始”的小事',
    body: '人真正开始显老的瞬间，是从拒绝当“新手”开始的。哪怕已经读到博士或工作多年，依然可以保留一项允许自己笨拙的新探索——像买一套《默克诊疗手册》系统学医学常识，或者亲手写代码搭一个独立站点。保持新手的笨拙感，就是保持年轻。',
    takeaway: '真正的抗衰老，是永远有能力像年轻人一样兴致盎然地学新东西。',
  },
];

export const MERCK_NOTES = [
  {
    system: '心血管系统 · CARDIOLOGY',
    title: '急性冠脉综合征（ACS）与急性心肌梗死（AMI）',
    clinical: '临床要点：从斑块破裂、肌钙蛋白动态演变到“时间就是心肌”的门-球时间（D2B < 90 min）再灌注路径。',
    econ: '经济学对照：急诊转诊网络、医院按病种付费下的选择性收治与救治延迟代价。',
  },
  {
    system: '内分泌与代谢 · ENDOCRINOLOGY',
    title: '2 型糖尿病、胰岛素抵抗与 GLP-1 受体激动剂',
    clinical: '临床要点：从空腹血糖/HbA1c 诊断阈值、微血管并发症筛查，到肠促胰素（GLP-1）的多靶点作用机制。',
    econ: '经济学对照：高价创新慢病药物的跨期成本抵消（ICER）、医保谈判与劳动力产出外溢效应。',
  },
  {
    system: '神经与精神 · NEUROLOGY & PSYCHIATRY',
    title: '慢性应激、睡眠剥夺与心身障碍',
    clinical: '临床要点：HPA 轴长期激活对免疫与心血管的级联影响，区分生理性疲劳与抑郁/焦虑障碍的临床界限。',
    econ: '经济学对照：医生与高压人群的决策疲劳（Decision Fatigue）及心理健康对人力资本的隐性折旧。',
  },
];

export const RESEARCH_PRODUCTS = [
  {
    id: 'ot',
    anchor: 'ot',
    badge: '三卷本 · 25 章',
    title: '最优运输理论',
    en: 'Optimal Transport Theory in Economics',
    cover: '/assets/transport-set.webp',
    coverType: 'wide' as const,
    summary: '从测度论与康托罗维奇对偶的数理基础，到匹配市场与离散选择的微观经济基础，再到经验计量与空间均衡前沿应用，提供全卷在线阅读与代码仓库。',
    url: 'https://senecon-ote.sencium.org/',
    actionLabel: '查看三卷本出版页',
    volumes: ['第一卷 · 数理基础', '第二卷 · 微观经济基础', '第三卷 · 经济学应用'],
  },
  {
    id: 'structural',
    anchor: 'structural',
    badge: '上下两册 · 27 章',
    title: '结构估计导论',
    en: 'Introduction to Structural Estimation',
    cover: '/assets/structural-cover.webp',
    coverType: 'book' as const,
    summary: '从理论模型、参数识别策略与估计量构造出发，在经典产业组织、医疗服务与劳动市场案例及配套程序中对照结构方法与实证应用。',
    url: 'https://senecon-see.sencium.org/',
    actionLabel: '阅读上下两册教材',
    volumes: ['模型与识别基础', '动态规划、BLP 与 AI 提速'],
  },
  {
    id: 'healthecon',
    anchor: 'healthecon',
    badge: '开源平台 · 文献计量',
    title: '健康经济学观察',
    en: 'Health Economics Observatory',
    cover: '/images/life-bing.jpg',
    coverType: 'editorial' as const,
    summary: '面向健康经济学研究者的开源观察站（healthecon.sencium.org），系统追踪五大刊与 NBER 历年健康论文份额、实证方法演进与高频主题图谱。',
    url: 'https://healthecon.sencium.org/',
    actionLabel: '访问健康经济学观察站',
    volumes: ['五大刊与 NBER 趋势', '方法构成演变', '研究主题检索'],
  },
  {
    id: 'ume',
    anchor: 'ume',
    badge: '思想史与原典',
    title: '理解现代经济学',
    en: 'Understanding Modern Economics',
    cover: '/images/the-life-manuscript.png',
    coverType: 'editorial' as const,
    summary: '重返科斯《企业的性质》《生产的制度结构》、萨缪尔森 (1938) 显示偏好、凯恩斯《就业通论》、Solow 与 Arrow 原始文本，以现代理论框架重新注解。',
    url: 'https://ume.sencium.org/',
    actionLabel: '打开理解现代经济学',
    volumes: ['科斯 · 企业与制度', '萨缪尔森 · 揭示偏好', '凯恩斯 · 有效需求'],
  },
];

export const ECOSYSTEM_PLATFORMS = [
  {
    name: '申椿学堂',
    en: 'SenEcon',
    desc: '《结构估计导论》《最优运输理论》《健康经济学教材》与专题课程讲义',
    url: 'https://senecon.sencium.org/',
  },
  {
    name: '实证研究方法',
    en: 'Methods',
    desc: '测度、识别、估计、推断，异质性 DID、Bunching 与研究工具箱',
    url: 'https://methods.sencium.org/',
  },
  {
    name: '健康经济学',
    en: 'HealthEcon',
    desc: '五大刊与 NBER 健康论文库、年度趋势图表及《如此健康三十年》专题',
    url: 'https://healthecon.sencium.org/',
  },
  {
    name: '理解现代经济学',
    en: 'UME',
    desc: '现代经济学原典导读、译注与制度思想史专题站',
    url: 'https://ume.sencium.org/',
  },
  {
    name: '申椿文献库',
    en: 'SenLab',
    desc: '健康经济学与产业组织文献星图，含中文简介、评分与笔记',
    url: 'https://senlab.sencium.org/',
  },
  {
    name: 'NBER 周报',
    en: 'NBER Weekly',
    desc: '每周新发工作论文的分类中文导读与研究趋势追踪',
    url: 'https://nber.sencium.org/',
  },
  {
    name: '五大期刊导读',
    en: 'Top 5 Papers',
    desc: 'AER / JPE / QJE / REStud / Econometrica 最新论文速览',
    url: 'https://top5papers.sencium.org/',
  },
  {
    name: '申椿 · 生活',
    en: 'Sheng',
    desc: '自然观察 · 海藻怎样在纸上留下影子',
    url: 'https://sheng.sencium.org/',
  },
  {
    name: '申椿 · 衰老',
    en: 'Lao',
    desc: '艺术与岁月 · 七十岁，再画一次富士山',
    url: 'https://lao.sencium.org/',
  },
  {
    name: '申椿 · 病痛',
    en: 'Bing',
    desc: '医学与图形 · 病房外的两把圆扇',
    url: 'https://bing.sencium.org/',
  },
  {
    name: '申椿 · 死亡',
    en: 'Si',
    desc: '诗与静物 · 人离开以后，桌上还剩什么',
    url: 'https://si.sencium.org/',
  },
];

export interface InProgressItem {
  id: string;
  title: string;
  stage: string;
  domain: string;
  detail: string;
}

export const IN_PROGRESS_ITEMS: InProgressItem[] = [
  {
    id: 'senecon',
    title: '申椿学堂（senecon.sencium.org）',
    stage: '编写中',
    domain: '教材与讲义',
    detail: '开放《结构估计导论》《最优运输理论》《健康经济学教材》讲义文本与配套复现代码。',
  },
  {
    id: 'structural-v3',
    title: '《结构估计导论》第三版修订',
    stage: '通读校订中',
    domain: '开放教材',
    detail: '结合 Python 与 Julia 实现修订上下两册 27 章正文与习题，并补充 AI 加速结构估计专题。',
  },
  {
    id: 'healthecon-30',
    title: '《如此健康三十年》与研究地图',
    stage: '持续推进',
    domain: '健康经济学',
    detail: '串联健康经济学长篇综述与五大刊/NBER 数据库，整理按主题与识别方法展开的研究图谱。',
  },
  {
    id: 'ume-rebuild',
    title: '《理解现代经济学》原典精读',
    stage: '专题撰写',
    domain: '思想史与原典',
    detail: '围绕科斯、萨缪尔森、凯恩斯、Solow、哈耶克与 Arrow 原典文本展开导读与理论脉络注解。',
  },
  {
    id: 'merck-notes',
    title: '《默克诊疗手册》临床学习笔记',
    stage: '长期阅读',
    domain: '病痛 · 医学通识',
    detail: '以具体疾病病理与诊疗流程为线索做系统札记，补足健康经济学研究对真实临床细节的理解。',
  },
];

export interface ReadingNote {
  id: string;
  category: 'medicine' | 'books' | 'humanities';
  catLabel: string;
  date: string;
  title: string;
  bookOrTopic: string;
  themeTag: '生活' | '衰老' | '病痛' | '死亡';
  summary: string;
  highlights: string[];
}

export const READING_NOTES: ReadingNote[] = [
  {
    id: 'how-doctors-think',
    category: 'medicine',
    catLabel: '医学与诊疗',
    date: '2026-01-27',
    title: '《医生是如何思考的》：最需要医生和患者共同读的书',
    bookOrTopic: 'Jerome Groopman · How Doctors Think',
    themeTag: '病痛',
    summary:
      '不了解真实疾病的诊断流程，仅凭激励模型臆想医生动机往往有失偏颇。书中一个个具体临床误诊与沟通案例，提示做健康经济学研究需要走近更细致的诊疗过程与医嘱决策。',
    highlights: [
      '刻板印象与锚定效应如何在诊室最初几分钟干扰诊断',
      '为什么医疗服务是带有高度不确定性的专业判断，而非标准化买卖',
      '患者与家属如何通过有效提问成为诊疗协作的一部分',
    ],
  },
  {
    id: 'merck-manual',
    category: 'medicine',
    catLabel: '医学与诊疗',
    date: '2026-11-30',
    title: '《默克诊疗手册》临床札记：从病理出发理解医疗支出与选择',
    bookOrTopic: 'The Merck Manual of Diagnosis and Therapy',
    themeTag: '病痛',
    summary:
      '系统梳理心血管急症、代谢综合征与慢性应激等常见疾病的自然病程与一线干预路径，把医学事实与医疗制度、保险设计对照阅读。',
    highlights: [
      '急性冠脉综合征黄金救治窗口与转诊体系的时间成本',
      '2 型糖尿病与 GLP-1 药物的长期健康资本与经济均衡',
      '慢性压力、睡眠剥夺与心身障碍的日常识别',
    ],
  },
  {
    id: 'how-to-read-a-book',
    category: 'books',
    catLabel: '书单与方法',
    date: '2026-02-08',
    title: '如何阅读一本书：值得投入整块时间的经典书单',
    bookOrTopic: '阅读方法与基础书目',
    themeTag: '生活',
    summary:
      '从基础阅读、检视阅读到分析阅读与主题阅读，整理一份不被流行榜单牵着走、适合反复重读的人文与社科经典清单。',
    highlights: [
      '区分“获取资讯的阅读”与“提升理解力的阅读”',
      '用主题阅读串联多本书对同一母题的回答',
      '对抗信息碎片化与观念老化的长期阅读习惯',
    ],
  },
  {
    id: 'luxun-nora',
    category: 'humanities',
    catLabel: '人文与随笔',
    date: '2026-03-28',
    title: '鲁迅《娜拉走后怎样》：离开之后，靠什么立足？',
    bookOrTopic: '鲁迅 · 1923 年北京女子高等师范学校讲演',
    themeTag: '生活',
    summary:
      '重读“娜拉走后不是堕落，就是回来”这句冷静提醒：真正的独立从不是口号式的出走，而是建立起真实可依托的谋生手艺与经济权。',
    highlights: [
      '梦醒了无路可走时，理想主义为何需要现实手艺托底',
      '在漫长的人生周期中保持韧性与清醒',
    ],
  },
  {
    id: 'beyond-ivory-tower',
    category: 'humanities',
    catLabel: '人文与随笔',
    date: '2025-02-05',
    title: '不做书斋里的酸秀才，保持进入具体世界的锐气',
    bookOrTopic: '治学与心境札记',
    themeTag: '生活',
    summary:
      '脱离真实土壤的模型与文章终究显得单薄；保持对真实制度、医院走廊与普通人算盘的敏感，研究才不会变成自说自话的文字游戏。',
    highlights: [
      '从真实困惑而不是纯文献缝隙出发提出问题',
      '允许自己有一张不问短期回报、从容生长的书桌',
    ],
  },
  {
    id: 'dahua-books',
    category: 'books',
    catLabel: '书单与方法',
    date: '2026-10-18',
    title: '大化书单：庄子、陶渊明、蒙田与《最好的告别》',
    bookOrTopic: '有限、衰老与告别主题读本',
    themeTag: '死亡',
    summary:
      '汇总直面时间有限、身体衰变与医学边界的四部核心文本——在理性统计之外，为个体安顿提供温和而坦然的精神参照。',
    highlights: [
      '陶渊明《形影神》三声部对话中的自我和解',
      '蒙田《论经验》对身体不适与日常平静的观察',
      '阿图·葛文德《最好的告别》对现代医疗边界的追问',
    ],
  },
];

export const NEWS_ENTRIES: ArticleEntry[] = [
  {
    id: 'status-redesign',
    title: '申椿 sencium.org 栏目体系与独立专题站点上线',
    category: 'status',
    catLabel: '站点更新',
    date: '2026-12-01',
    reads: 420,
    shares: 38,
    author: '申椿编辑部',
    deck: '以「生 · 老 · 病 · 死」与「经济学研究」双轨架构，展开教材、研究综述与生命随笔。',
    summary: '站群围绕「生 · 老 · 病 · 死」人文策展与「经济学研究 · 阅读札记 · 关于」双轨展开，涵盖《结构估计导论》《最优运输理论》《理解现代经济学》与健康经济学文献矩阵。',
    points: [
      '「生、老、病、死」各自拥有独立的感官视觉与交互节奏，每篇文章配备独立阅读路径。',
      '同步推进 2027 年 ASSA 年会健康经济学论文集锦与健康经济学教材编撰。',
    ],
    routeLink: '/about',
  },
  {
    id: 'health-30',
    title: '《如此健康三十年：健康经济学的发展》全文发表（46,297 字）',
    category: 'project',
    catLabel: '旗舰专著',
    date: '2026-11-29',
    reads: 3298,
    shares: 525,
    author: 'Axel',
    deck: '实质问题与方法演进双线叙事，并专章梳理中国医改与 AI、GLP-1 等前沿议题。',
    summary: '以两版《健康经济学手册》（2000、2011）及过去十五年进展为锚，从 Arrow (1963) 不确定性与 Grossman 健康资本出发，经过可信度革命、选择市场与市场设计，落脚中国三明医改、DRG/DIP 与人工智能临床责任。',
    points: [
      '系统梳理过去三十年健康经济学从理论建构到实证识别与市场设计的演进主线。',
      '相关文献目录已同步纳入健康经济学研究观察站（healthecon.sencium.org）。',
    ],
    externalUrl: 'https://healthecon.sencium.org/',
    routeLink: '/research#healthecon',
  },
  {
    id: 'harvard-jmp',
    title: 'Harvard 经济系 2026–27 届 Job Market Papers 全景整理',
    category: 'jmp',
    catLabel: '名校 JMP',
    date: '2026-11-09',
    reads: 6715,
    shares: 357,
    author: 'Axel',
    deck: '涵盖非结构化数据可解释发现、联邦 AI 算力分配与微观实证前沿。',
    summary: '逐一梳理哈佛大学经济系 2026–27 届求职博士生学术背景、推荐人列表与英文摘要精细中文译注，累计阅读达 6,715 次。',
    points: [
      '包括 Jake Carlson 关于非结构化数据可解释发现（Interpretable Discovery）的前沿方法。',
      '完整记录了 AI 基础设施与科研资源配置等新一代求职论文风向。',
    ],
  },
  {
    id: 'chicago-jmp',
    title: 'Chicago 经济系 2026–27 届 Job Market Papers',
    category: 'jmp',
    catLabel: '名校 JMP',
    date: '2026-11-05',
    reads: 898,
    shares: 54,
    author: 'Axel',
    deck: '覆盖价格理论、空间经济学、金融摩擦与教育劳动力实证。',
    summary: '系统汇编芝加哥大学经济系应届求职论文，补全本季 Top-6 名校 JMP 横向参照系。',
    points: [
      '延续芝加哥价格理论与结构化经验分析紧耦合的鲜明特色。',
    ],
  },
  {
    id: 'princeton-jmp',
    title: 'Princeton 经济系 2026–27 届 Job Market Papers',
    category: 'jmp',
    catLabel: '名校 JMP',
    date: '2026-11-03',
    reads: 4048,
    shares: 200,
    author: 'Axel',
    deck: '国际金融、货币政策微观传导与结构微观理论精选汇总。',
    summary: '完整翻译与梳理普林斯顿大学经济系求职候选人代表作，阅读量突破四千。',
    points: [
      '重点涵盖宏观金融摩擦、贸易网络与结构产业组织研究。',
    ],
  },
  {
    id: 'berkeley-jmp',
    title: 'UC Berkeley 经济系 2026–27 届 Job Market Papers',
    category: 'jmp',
    catLabel: '名校 JMP',
    date: '2026-10-30',
    reads: 1705,
    shares: 96,
    author: 'Axel',
    deck: '发展经济学、公共财政、环境能源与大型行政数据实证样本。',
    summary: '整理加州大学伯克利分校经济系求职论文双语摘要与导师网络。',
    points: [
      '突出大规模田野实验与自然实验在发展中国家公共政策评估中的应用。',
    ],
  },
  {
    id: 'stanford-jmp',
    title: 'Stanford 经济系 2027 届 Job Market Papers',
    category: 'jmp',
    catLabel: '名校 JMP',
    date: '2026-10-28',
    reads: 971,
    shares: 62,
    author: 'Axel',
    deck: '市场设计、结构 IO 与医疗健康市场前沿求职论文。',
    summary: '梳理斯坦福大学经济系最新一届博士生求职代表作。',
    points: [
      '呈现市场设计与结构估计深度融合的斯坦福研究风格。',
    ],
  },
  {
    id: 'mit-jmp',
    title: 'MIT 经济系 2026–27 届 Job Market Papers',
    category: 'jmp',
    catLabel: '名校 JMP',
    date: '2026-10-22',
    reads: 2400,
    shares: 145,
    author: 'Axel',
    deck: '技术变革、劳动经济学与产业组织求职论文专题首发。',
    summary: '2026–27 届名校 JMP 专题系列开篇，完整收录 MIT 候选人研究概要。',
    points: [
      '聚焦人工智能技术扩散、医疗激励机制与劳动力市场摩擦。',
    ],
  },
  {
    id: 'nobel-2026',
    title: '2026 诺贝尔™经济(科)学奖：宏观经济稳定的微观基础',
    category: 'nber',
    catLabel: '学术大奖',
    date: '2026-10-12',
    reads: 476,
    shares: 45,
    author: 'Axel · 8,998 字',
    deck: '解析 Robert E. Hall 与 Michael Woodford，并附数十年诺奖颁奖词词频定量分析。',
    summary: '追踪两位获奖者的学术轨迹——从随机游走消费理论与 NBER 商业周期定年，到新凯恩斯微观基础与神经经济学转向，并用定量文本分析揭示诺奖颁奖词日趋极简的演变。',
    points: [
      '从制度史和学术谱系视角还原获奖工作的思想来路。',
    ],
  },
  {
    id: 'nber-ai-methods',
    title: 'NBER︱AI 时代的经济学研究：测量、估计与推断',
    category: 'nber',
    catLabel: 'NBER 方法',
    date: '2026-07-31',
    reads: 2491,
    shares: 439,
    author: 'Axel · 41,961 字',
    deck: '综合 Dell & Rambachan 2026 NBER 方法讲座，建立非结构化数据推断规范。',
    summary: '系统拆解大语言模型与深度学习将文本、历史档案及卫星遥感转为计量测度时的偏误来源与纠偏统计框架（MAR-S 及假说生成分离）。',
    points: [
      '高转发方法论长文（439 次转发），连接人工智能工具与传统计量推断严格性。',
    ],
    routeLink: '/research#empirical',
  },
  {
    id: 'nber-si-health',
    title: 'NBER Summer Institute︱健康经济学专题 18 篇会议纪要',
    category: 'nber',
    catLabel: 'NBER SI',
    date: '2026-07-30',
    reads: 688,
    shares: 94,
    author: 'Axel · 19,803 字',
    deck: '涵括 Epic 审计日志测度医生认知负荷与 Medicare Part D 纵向整合定价。',
    summary: '逐篇提炼 2026 NBER 夏季学院健康经济学两天全部 18 篇报告的核心发现与识别巧思。',
    points: [
      '呈现电子病历审计日志等新型超细颗粒度医院数据在医生行为研究中的应用。',
    ],
    routeLink: '/research#healthecon',
  },
  {
    id: 'did-modern',
    title: '长文︱理解异质性 DID：现代观点',
    category: 'methods',
    catLabel: '实证方法',
    date: '2026-07-10',
    reads: 837,
    shares: 118,
    author: 'YAPO · 28,055 字',
    deck: '八章体例打通目标估计量定义、禁忌比较诊断与 CS/SA/BJS/ETWFE 现代估计量。',
    summary: '为实证研究者提供交错差分法的完整现代操作手册，涵盖连续处理、非吸收处理与预趋势敏感性检验。',
    points: [
      '明确区分 Estimand（想要估计什么）与 Estimator（用什么权重去估计）。',
    ],
    routeLink: '/research#empirical',
  },
  {
    id: 'assa-2027-draft',
    title: '预告︱2027 年美国社会科学联合年会（ASSA）健康经济学论文简介筹备中',
    category: 'status',
    catLabel: '个人状态',
    date: '2026-12-01',
    reads: 310,
    shares: 22,
    author: 'Axel',
    deck: '草稿箱正在持续整理 2027 ASSA 年会健康经济学专题议程与亮点工作论文。',
    summary: '每年初的 ASSA 年会是观察北美健康经济学与公共政策议题演进的重要风向标，相关中文简介正在整理校对中，将在 sencium.org 陆续更新。',
    points: [
      '重点关注医疗 AI 监管、保险市场选择与老龄化长期照护等议题。',
    ],
  },
];

export const SHENG_MEMOS = [
  {
    num: '01',
    title: '先去广泛地看，不必急着追问“这有什么用”',
    body: '在博士阶段与人生的早春，最容易耗尽灵气的不是困难本身，而是过早地用功利标尺审视每一次阅读。所谓「无用之木」，恰恰因为不被急迫地砍去做某根特定的梁柱，才能长成参天的大椿。',
    tag: '早春备忘 · 其一',
  },
  {
    num: '02',
    title: '保持对具体生活的兴致，而不是只活在进度条里',
    body: '论文审稿周期以年计，研究问题常常反复推翻。如果把全部自我价值都系于一两次发表，人就会变得干枯。清晨的一杯热茶、傍晚巷口刚出锅的吃食、认真读完一本与专业无关的闲书，都在悄悄托住你的精神底盘。',
    tag: '早春备忘 · 其二',
  },
  {
    num: '03',
    title: '把精力留给“生长”，把标准留给“作品”',
    body: '对过程宽容，对作品诚实。前期探索允许笨拙、允许走弯路、允许半途发现更好的问题；真正落笔成文时，再把每一个定义、识别假设和数字核查到底。',
    tag: '早春备忘 · 其三',
  },
  {
    num: '04',
    title: '允许自己有一张“漫无目的的书桌”',
    body: '除了文献文件夹和代码仓库，书桌一角值得永远留给文学、历史或自然科学随笔。不同学科之间的潜流，往往在几年后某个意想不到的时刻汇合。',
    tag: '早春备忘 · 其四',
  },
];

export const LAO_TIMELINE = [
  {
    year: '1900',
    globalLifeExp: '32 岁',
    chinaLifeExp: '约 30 岁',
    aged65Share: '约 4%',
    headline: '高出生率与高婴幼儿死亡率并存，“长寿”属于极少数人的偶然馈赠',
    note: '在抗生素与现代公共卫生普及之前，传染病决定了人类平均寿命的上限，社会结构呈陡峭的金字塔形。',
  },
  {
    year: '1950',
    globalLifeExp: '46 岁',
    chinaLifeExp: '40–44 岁',
    aged65Share: '约 5.1%',
    headline: '公共卫生革命与战后婴儿潮：人口红利窗口悄然开启',
    note: '青霉素、疫苗与基础卫生设施大幅压低早年死亡率，全球人口开启史无前例的快速增长期。',
  },
  {
    year: '2000',
    globalLifeExp: '66.5 岁',
    chinaLifeExp: '71.4 岁',
    aged65Share: '7.0%（中国步入老龄化）',
    headline: '长寿成为普遍现象，慢性病取代传染病成为核心健康议题',
    note: '“未富先老”与家庭结构小型化同时出现，养老金可持续性与医疗支出增速开始进入政策视野中心。',
  },
  {
    year: '2026',
    globalLifeExp: '73.4 岁',
    chinaLifeExp: '79.0 岁',
    aged65Share: '约 15.6%（中国深度老龄化）',
    headline: '照护经济学与银发日常：如何在更长的晚年里保住尊严与体面？',
    note: '失能照护、认知障碍、独居老人支持网络与延迟退休，正从统计报表变成每个家庭餐桌上的真实话题。',
  },
  {
    year: '2050',
    globalLifeExp: '77.2 岁（预测）',
    chinaLifeExp: '82+ 岁（预测）',
    aged65Share: '约 28%–30%',
    headline: '百岁人生社会：重新定义“中年”“退休”与代际契约',
    note: '当人生跨度接近一个世纪，教育、工作与退休的三段式线性模板将被彻底改写，跨代互助与长期照护保险将成为基础制度。',
  },
];

export const BING_DUAL_LENS = [
  {
    id: 'glp1',
    label: 'GLP-1 与代谢医学',
    humanTitle: '减重神药之外：普通人与自己身体的漫长谈判',
    humanBody: '在社交媒体把司美格鲁肽神化为“自律替代品”之前，慢性代谢疾病背后往往缠绕着超加工食品环境、工作时长与羞耻感。医学技术打开了一扇窗，但如何不把体重与健康简化为纯粹的道德审判，需要同样多的人文耐心。',
    econTitle: '健康经济学视角：长期支出净效应、劳动力供给与医保覆盖均衡',
    econBody: '在健康经济学前沿（参见《如此健康三十年》第六章），GLP-1 类药物提出了一个罕见的跨期外部性问题：高昂的短期药费能否通过降低未来心血管住院支出和提升劳动参与率自我抵消？不同保险计划的共付比例与事前授权如何重塑患者筛选？',
    relatedUrl: '/research#healthecon',
  },
  {
    id: 'er-load',
    label: '急诊室与医生决策负荷',
    humanTitle: '深夜诊室里的疲惫：医生也是血肉之躯',
    humanBody: '患者等待的是一个决定生死的诊断，而在另一端，连续值班十余小时的急诊医生面对着不断涌入的病历、警报与沟通压力。看见医疗体系里“人的有限性”，才能理解信任与制度保护的珍贵。',
    econTitle: '健康经济学视角：用 Epic 电子病历审计日志识别认知负荷的因果效应',
    econBody: '2026 NBER Summer Institute 纪要重点介绍了 Handel 等人的最新研究：借助 EHR 秒级审计日志度量医师并发接诊负载，结合外生轮班与患者到达顺序，精确识别认知负荷如何导致检查过度开具、误诊率上升与留观时间延长。',
    relatedUrl: '/research#healthecon',
  },
  {
    id: 'china-reform',
    label: '中国医改：三明与集采',
    humanTitle: '药价降下来之后，诊室里的信任靠什么重建？',
    humanBody: '从“以药养医”走到药品零加成与集采，普通家庭最直观的感受是常用慢性病药便宜了。但医疗的本质不只是买药，医生花在问诊、解释和安抚上的时间值多少钱，决定了就医体验的真正温度。',
    econTitle: '健康经济学视角：从价格扭曲矫正到 DRG/DIP 支付方式改革下的行为激励',
    econBody: '《如此健康三十年》设专章剖析中国医改的制度经济学逻辑：破除药品加成只是第一步，三明“三医联动”试图重构薪酬与财政兜底；而在按病组付费（DRG/DIP）下，如何平衡控费激励与防止推诿重症、编码高套（Upcoding），是实证医疗 IO 的核心课题。',
    relatedUrl: '/research#healthecon',
  },
  {
    id: 'ai-liability',
    label: 'AI 辅助诊断与医疗责任',
    humanTitle: '当算法给出诊断建议，谁来握住患者的手？',
    humanBody: '大模型能在一秒内读完海量文献与影像，但它无法承担告知坏消息时的眼神交流，也无法替患者权衡“多活三个月”还是“回家过完这个春天”。技术的精准，永远不能替代临床现场的人文托底。',
    econTitle: '健康经济学视角：AI 决策权配置、防御性医疗与侵权责任分配',
    econBody: '结合申椿编译的《NBER︱医疗健康领域的 AI 应用》与《RAND︱当医生成为“说服者”》，当医生拥有贝叶斯说服力或 AI 辅助工具时，现行医疗过失侵权法（Malpractice Liability）会决定医生是将其作为“安全网”降低防御性检查，还是因惧怕追责而陷入算法保守。',
    relatedUrl: '/research#empirical',
  },
];

export const TAO_THREE_VOICES = [
  {
    key: 'xing',
    char: '形',
    title: '形赠影 · 身体的诚实与有限',
    original: '天地长不没，山川无改时。草木得常理，霜露荣悴之。谓人最灵智，独复不如兹。适见在世中，奄去靡归期。',
    commentary: '第一声部来自「形」（身体）。人再聪慧，也和草木一样有荣枯霜露。承认肉身的有限与脆弱，不是悲观，而是停止把自己当成一台永不疲倦的机器，学会照料健康、尊重疲劳与规律。',
  },
  {
    key: 'ying',
    char: '影',
    title: '影答形 · 对完美与留名的执念',
    original: '存生不可言，卫生每苦拙。诚愿游昆华，邈然兹道绝。……身没名亦尽，念之五情热。立善有遗爱，胡为不自竭？',
    commentary: '第二声部来自「影」（功名、评价与完美主义）。我们之所以常常深夜焦虑、反复内耗，多半是因为影子太重——总想在每篇论文、每次选择里证明自己“有用”和“出色”。立善尽心固然可敬，但把全部安宁典当给身后名与外界目光，便成了沉重的执念。',
  },
  {
    key: 'shen',
    char: '神',
    title: '神释 · 纵浪大化中的最终宽慰',
    original: '老少同一死，贤愚无复数。……甚念伤吾生，正宜委运去。纵浪大化中，不喜亦不惧。应尽便须尽，无复独多虑。',
    commentary: '第三声部来自「神」（清明自足的心灵）。这是申椿最珍视的精神落点：正因为终点终究相同，“甚念伤吾生”才显得格外徒劳。该做的事倾力做到极致（应尽便须尽），做完之后便坦然放下（无复独多虑），在时代与人生的浪潮里不喜不惧、舒展地活在当下。',
  },
];
