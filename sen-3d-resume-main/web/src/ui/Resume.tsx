import { motion } from 'framer-motion'
import { FOCUS_POINTS } from '../data/focusPoints'

interface ResumeEntry {
  period: string
  place: string
  role?: string
  points?: string[]
}

const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'Experience',
    entries: [
      { period: '3 YEARS', place: 'NetEase Cloud Music', role: 'Creator Platform · Operations Strategy', points: ['Worked across creator growth, user segmentation and music content operations.', 'Translated behavioral data and creator feedback into labels, operating strategies and repeatable SOPs.', 'Partnered with product and technical teams to improve creator tools, content discovery and growth experiences.'] },
      { period: 'USER STRATEGY', place: 'Segmentation & Lifecycle Operations', role: 'From audience signals to practical actions', points: ['Segmented musicians by fan scale, release frequency, activity and work performance.', 'Designed differentiated touchpoints: growth tasks for emerging creators, interviews and work-based support for mid-tier creators, and collaboration referrals for established creators.'] },
      { period: 'CREATOR GROWTH', place: 'Musician Development', role: 'Discovery · Activation · Retention', points: ['Identified promising musicians whose work had potential but limited exposure.', 'Built screening criteria and operating SOPs, then connected selected creators with platform promotion opportunities.', 'Supported creator growth through song calls, incentive activities and targeted exposure.'] },
      { period: 'CONTENT & CAMPAIGNS', place: 'Music Content Planning', role: 'Research · Editorial · Cross-team Delivery', points: ['Planned creator-facing campaigns and annual report storytelling.', 'Researched creator needs, studied platform trends and refined content based on performance data.', 'Worked with product, design and technical partners to move ideas from proposal to launch.'] },
      { period: 'PERSONAL PRACTICE', place: 'Independent Creative Exploration', role: 'Illustration · Crochet · Visual Research', points: ['I keep an ongoing personal practice in drawing, color-pencil illustration and crochet.', 'I collect visual references across fashion, music and everyday life, and turn them into small independent projects.'] },
    ],
  },
  zh: {
    title: 'Experience',
    entries: [
      { period: '3 YEARS', place: '网易云音乐', role: '音乐人平台 · 产运部 · 用户策略运营', points: ['围绕音乐人创作者生态，参与用户策略、创作者成长与音乐内容运营。', '从行为数据和创作者反馈出发，沉淀用户标签、分层策略与可复用 SOP。', '协同产品、设计和技术团队，推动创作者工具、内容发现与成长体验优化。'] },
      { period: 'USER STRATEGY', place: '用户分层与精细化运营', role: '从用户信号到差异化运营动作', points: ['根据粉丝量、作品发布频率、活跃程度和作品表现，对音乐人进行分层。', '底部音乐人侧重成长任务与歌曲征集；中部音乐人通过一对一访谈和作品触达；头部音乐人推荐联动合作机会。'] },
      { period: 'CREATOR GROWTH', place: '音乐人扶持与成长', role: '发现 · 激活 · 成长', points: ['主动挖掘作品质量不错、但平台曝光不足的潜力音乐人。', '建立筛选标准与运营 SOP，并为合适的音乐人争取平台推广资源。', '通过歌曲征集、创作者激励和定向曝光，帮助创作者获得更多成长机会。'] },
      { period: 'CONTENT & CAMPAIGNS', place: '音乐内容与活动策划', role: '调研 · 策划 · 跨团队落地', points: ['参与音乐人年度报告、Beat 交易专区等项目的策划与运营。', '结合音乐人需求、平台趋势和项目数据持续调整内容与活动。', '与产品、设计、技术等团队协作，推动方案从构思走向上线。'] },
      { period: 'PERSONAL PRACTICE', place: '个人创作与探索', role: '绘画 · 针织 · 视觉研究', points: ['持续进行绘画、彩铅和钩织等个人创作。', '从时装、音乐和日常生活中收集视觉灵感，发展独立的小型创作项目。'] },
    ],
  },
}

const POINT_ORDER = FOCUS_POINTS
const EASE = [0.22, 1, 0.36, 1]
const itemV = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div className="tl-entry" data-point={POINT_ORDER[index]} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-12% 0px -12% 0px' }}>
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>{entry.period}</motion.div>
        <motion.div className="tl-head" variants={itemV}><h3 className="tl-place">{entry.place}</h3></motion.div>
        {entry.role && <motion.div className="tl-role" variants={itemV}>{entry.role}</motion.div>}
        {entry.points && <motion.ul className="tl-points" variants={itemV}>{entry.points.map((p, i) => <li key={i}>{p}</li>)}</motion.ul>}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2 className="resume-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.7, ease: EASE }}>{data.title}</motion.h2>
      <div className="timeline">{data.entries.map((e, i) => <Entry key={i} entry={e} index={i} />)}</div>
      <motion.div className="education" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.7, ease: EASE }}>
        <div className="education-period">2015 — 2020</div>
        <div className="education-school">{lang === 'zh' ? '上海建桥学院' : 'Shanghai Jian Qiao University'}</div>
        <div className="education-major">{lang === 'zh' ? '英语专业' : 'English Major'}</div>
      </motion.div>
    </section>
  )
}
