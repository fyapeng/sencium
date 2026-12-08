export const SITE_CONFIG = {
  brandZh: '申椿',
  brandEn: 'Sencium',
  domain: 'sencium.org',
  wechatName: '申椿',
  wechatId: 'sencium',
  contactEmail: 'contact@sencium.org',
  turnstileSiteKey:
    (import.meta as ImportMeta & { env?: Record<string, string> }).env?.VITE_TURNSTILE_SITE_KEY ||
    '0x4AAAAAAGh6MYH-PBnnSiT1',

  currentIssue: {
    season: '冬季选篇',
    slug: '2026-11-29-health-economics-thirty-years',
    title: '如此健康三十年：健康经济学的发展',
    subtitle:
      '以两版《健康经济学手册》及近十五年顶刊文献为坐标，沿现实制度问题与实证方法两条线索梳理学科演进，并讨论中国医改与临床人工智能的新议题。',
    cover: '/images/health-30-cover.jpg',
  },

  urls: {
    lifeHub: '/life',
    econHub: '/econ',
    projectsHub: '/projects',
    life: 'https://life.sencium.org/',
    ocw: 'https://ocw.sencium.org/',
    med: 'https://med.sencium.org/',
    liuyao: 'https://liuyao.sencium.org/',
    liuren: 'https://liuren.sencium.org/',
    cuelab: 'https://cuelab.sencium.org/',
    healthecon: 'https://healthecon.sencium.org/',
    methods: 'https://methods.sencium.org/',
    ume: 'https://ume.sencium.org/',
    senlab: 'https://senlab.sencium.org/',
    nber: 'https://nber.sencium.org/',
    top5papers: 'https://top5papers.sencium.org/',
  },
} as const;
