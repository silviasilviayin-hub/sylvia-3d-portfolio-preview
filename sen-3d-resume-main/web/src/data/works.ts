// Sylvia's selected work. Four professional case studies + a separate personal practice section.
export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}
export interface WorkSection {
  groups?: { heading: string; items: string[] }[]
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  awards?: string[]
  footer?: string
}
export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const zhSections: WorkSection[] = [
  { id: 'annual-report', no: '01', title: '网易音乐人年度报告', tagline: '因乐不凡，因为有你', items: [{ name: '2021 音乐人年度报告', meta: '3 天话题阅读 1800w+', tags: ['参与 5w+'], slug: 'annual-report' }] },
  { id: 'beatsoul', no: '02', title: 'BeatSoul 激励计划', tagline: '从 0 到 1 的 Beat 交易专区', items: [{ name: 'Beat 交易专区搭建与运营', meta: '首月交易量 5w+', tags: ['1w+ 制作人入驻'], slug: 'beatsoul' }] },
  { id: 'musician-growth', no: '03', title: '潜力音乐人扶持企划', tagline: '让好作品被更多人听见', items: [{ name: '潜力音乐人发现与扶持', meta: '案例：约 200 → 1w+ 粉丝', tags: ['筛选 SOP · 资源推荐'], slug: 'musician-growth' }, { name: '《武家坡2021》冷启动与出圈', meta: '单日播放峰值 150 万+', tags: ['原创榜 #1'], slug: 'wujiapo' }] },
  { id: 'user-ops', no: '04', title: '用户分层与精细化运营', tagline: '让不同阶段的创作者获得合适的支持', items: [{ name: '音乐人分层策略与运营触达', meta: '分层 · 成长 · 留存', slug: 'user-ops' }] },
  { id: 'personal', no: '05', title: 'Personal Explorations', tagline: '绘画、针织与日常观察', items: [{ name: '绘画与彩铅', meta: 'Illustration', slug: 'illustration' }, { name: '钩织与纤维创作', meta: 'Crochet', slug: 'crochet' }, { name: '视觉灵感档案', meta: 'Fashion · Music · Everyday', slug: 'visual-notes' }] },
]
const enSections: WorkSection[] = [
  { id: 'annual-report', no: '01', title: 'NetEase Musician Annual Report', tagline: 'Different through music, together with you', items: [{ name: '2021 Musician Annual Report', meta: '18M+ reads in 3 days', tags: ['50K+ participants'], slug: 'annual-report' }] },
  { id: 'beatsoul', no: '02', title: 'BeatSoul Creator Program', tagline: 'Building a Beat marketplace from zero to one', items: [{ name: 'Beat marketplace launch & operations', meta: '50K+ first-month transactions', tags: ['10K+ creators'], slug: 'beatsoul' }] },
  { id: 'musician-growth', no: '03', title: 'Emerging Musician Program', tagline: 'Helping good music find its audience', items: [{ name: 'Musician discovery & development', meta: 'Case: ~200 → 10K+ followers', tags: ['Screening SOP · Promotion'], slug: 'musician-growth' }, { name: 'Wujiapo 2021 — From discovery to viral hit', meta: '1.5M+ peak daily streams', tags: ['Original chart #1'], slug: 'wujiapo' }] },
  { id: 'user-ops', no: '04', title: 'User Segmentation & Operations', tagline: 'The right support for every creator stage', items: [{ name: 'Musician segmentation strategy', meta: 'Lifecycle · Growth · Retention', slug: 'user-ops' }] },
  { id: 'personal', no: '05', title: 'Personal Explorations', tagline: 'Drawing, crochet and everyday observations', items: [{ name: 'Drawing & colored pencil', meta: 'Illustration', slug: 'illustration' }, { name: 'Crochet & fiber practice', meta: 'Crochet', slug: 'crochet' }, { name: 'Visual reference archive', meta: 'Fashion · Music · Everyday', slug: 'visual-notes' }] },
]

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: { title: 'Selected Works', closeLabel: '返回', openLabel: '展开作品', hint: '继续下滑', awardsLabel: '项目', visitLabel: '查看项目', detailPlaceholder: '项目介绍', phImageLabel: '项目图片', phButtonLabel: '查看详情', countLabel: (n) => `${n} 件作品`, sections: zhSections },
  en: { title: 'Selected Works', closeLabel: 'Back', openLabel: 'Explore', hint: 'Keep scrolling', awardsLabel: 'Projects', visitLabel: 'View project', detailPlaceholder: 'Project overview', phImageLabel: 'Project image', phButtonLabel: 'View details', countLabel: (n) => `${n} works`, sections: enSections },
}
export const SECTION_COVERS: Record<string, string> = {
  'annual-report': `${import.meta.env.BASE_URL}works/covers/ad.jpg`,
  beatsoul: `${import.meta.env.BASE_URL}works/covers/maker.jpg`,
  'musician-growth': `${import.meta.env.BASE_URL}works/covers/product.jpg`,
  'user-ops': `${import.meta.env.BASE_URL}works/covers/graphics.jpg`,
}
export function sectionCount(section: WorkSection): number { return section.items?.length ?? 0 }
