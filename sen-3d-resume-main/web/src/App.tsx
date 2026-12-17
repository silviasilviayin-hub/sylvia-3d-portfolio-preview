import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion, type MotionValue } from 'framer-motion'
import portrait from './sylvia-portrait.webp'
import Resume from './ui/Resume'
import Works from './ui/Works'

// V0.4: use the approved clay portrait as a lightweight, scroll-driven 2.5D scene.
// No WebGL dependency for the visible scene; the original GLB remains in the repo.
const clamp01 = (value: number) => Math.max(0, Math.min(1, value))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (t: number) => t * t * (3 - 2 * t)

function PortraitScene() {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const scale = useMotionValue(1)
  const opacity = useMotionValue(1)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const spring = { stiffness: 85, damping: 22, mass: 0.8 }
  const sx = useSpring(x, spring), sy = useSpring(y, spring)
  const sz = useSpring(scale, spring), sa = useSpring(opacity, spring)
  const px = useSpring(mouseX, spring), py = useSpring(mouseY, spring)
  const rx = useSpring(rotateX, spring), ry = useSpring(rotateY, spring)

  useEffect(() => {
    let pending = 0
    const update = () => {
      pending = 0
      const w = window.innerWidth, h = window.innerHeight
      const scroll = window.scrollY
      const mobile = w <= 640
      const anchors = Array.from(document.querySelectorAll<HTMLElement>('.tl-entry[data-point]'))
      const stops = [0, ...anchors.map(el => Math.max(1, scroll + el.getBoundingClientRect().top - h * 0.30))]
      const poses = [{ x: 0, y: 0, z: 1, a: 1 }, ...anchors.map((_, i) => ({
        x: mobile ? -w * 0.08 : -w * 0.25,
        y: [-0.04, 0.06, -0.09, 0.04, -0.03][i % 5] * h,
        z: mobile ? 1.02 : [1.15, 1.32, 1.18, 1.38, 1.2][i % 5],
        a: mobile ? 0.36 : 0.95,
      }))]
      let i = 0
      while (i < stops.length - 2 && scroll > stops[i + 1]) i++
      const a = poses[i], b = poses[Math.min(i + 1, poses.length - 1)]
      const t = stops.length > 1 ? smooth(clamp01((scroll - stops[i]) / Math.max(1, stops[i + 1] - stops[i]))) : 0
      const g = document.querySelector('.wk-gallery')?.getBoundingClientRect()
      const enter = g ? smooth(clamp01(1 - g.top / h)) : 0
      // Let the portrait recede as the original horizontal gallery arrives.
      x.set(reduced ? 0 : mix(mix(a.x, b.x, t), -w * 0.13, enter))
      y.set(reduced ? 0 : mix(a.y, b.y, t))
      scale.set(reduced ? 1 : mix(mix(a.z, b.z, t), 1.04, enter))
      opacity.set(mix(mix(a.a, b.a, t), 0.28, enter))
    }
    const schedule = () => { if (!pending) pending = requestAnimationFrame(update) }
    const reset = () => { mouseX.set(0); mouseY.set(0); rotateX.set(0); rotateY.set(0) }
    const pointer = (e: PointerEvent) => {
      if (reduced || e.pointerType !== 'mouse' || window.innerWidth <= 640) return
      const nx = e.clientX / window.innerWidth * 2 - 1
      const ny = e.clientY / window.innerHeight * 2 - 1
      mouseX.set(nx * 13); mouseY.set(ny * 9)
      rotateX.set(-ny * 2); rotateY.set(nx * 3.5)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('pointermove', pointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    const resizeObserver = new ResizeObserver(schedule)
    const main = document.querySelector('main.content')
    if (main) resizeObserver.observe(main)
    update()
    return () => {
      cancelAnimationFrame(pending)
      resizeObserver.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('pointermove', pointer)
      document.documentElement.removeEventListener('pointerleave', reset)
    }
  }, [reduced, x, y, scale, opacity, mouseX, mouseY, rotateX, rotateY])

  return (
    <div className="scene-bg sylvia-portrait-scene" aria-hidden="true">
      <style>{`
        .sylvia-portrait-scene {
          overflow: hidden;
          background: radial-gradient(ellipse at 50% 38%, #969587 0%, #777e6d 27%, #485746 56%, #25372a 78%, #142219 100%);
        }
        .sylvia-portrait-plane {
          position: absolute; inset: 0;
          display: grid; place-items: center;
          padding-bottom: 12vh;
          perspective: 1400px;
        }
        .sylvia-portrait-frame {
          width: min(66vh, 86vw);
          aspect-ratio: 1114 / 1411;
          transform-origin: 50% 40%;
          will-change: transform, opacity;
        }
        .sylvia-portrait-photo {
          display: block; width: 100%; height: 100%; object-fit: contain;
          user-select: none; pointer-events: none;
          -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 79%, transparent 100%);
          mask-image: linear-gradient(to bottom, #000 0%, #000 79%, transparent 100%);
        }
        .sylvia-portrait-shade {
          position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(to top, rgba(13,26,17,.90) 0%, rgba(13,26,17,.32) 29%, rgba(13,26,17,0) 52%);
        }
        @media (max-width: 640px) {
          .sylvia-portrait-plane { padding-bottom: 18vh; }
          .sylvia-portrait-frame { width: min(94vw, 64vh); }
          .hero .about[lang='zh'] .about-body { font-size: 12px; }
        }
      `}</style>
      <div className="sylvia-portrait-plane">
        <motion.div className="sylvia-portrait-frame" style={{ x: sx, y: sy, scale: sz, opacity: sa }}>
          <motion.img className="sylvia-portrait-photo" src={portrait} alt="" draggable={false} fetchPriority="high" style={{ x: px, y: py, rotateX: rx, rotateY: ry }} />
        </motion.div>
      </div>
      <div className="sylvia-portrait-shade" />
    </div>
  )
}

type Lang = 'en' | 'zh'

const COPY = {
  en: {
    title: 'About Yin',
    paragraphs: [
      "I work at the intersection of creator ecosystems, music content and operations strategy. I turn audience signals into practical growth paths, and help good music find the people ready to hear it.",
    ],
  },
  zh: {
    title: 'About Yin',
    paragraphs: [
      '你好，我是尹思睿。过去三年，我在网易云音乐做音乐人平台运营，关注创作者成长、用户分层与内容策略。我喜欢从数据和真实反馈里找到问题，再把想法变成能落地的运营动作，让好音乐被更多人发现。',
    ],
  },
}

function Hero({ lang, cueOpacity }: { lang: Lang; cueOpacity: MotionValue<number> }) {
  const { title, paragraphs } = COPY[lang]
  const aboutRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: aboutRef, offset: ['start 0.6', 'start start'] })
  const blur = useTransform(scrollYProgress, [0, 0.5], ['blur(0px)', 'blur(16px)'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -96])
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, -52])
  const titleSpacing = useTransform(scrollYProgress, [0, 1], ['0.01em', '0.28em'])
  return (
    <section className="hero">
      <motion.div className="about" lang={lang} ref={aboutRef} style={{ filter: blur, opacity }}>
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing: titleSpacing }}>{title}</motion.h1>
          {paragraphs.map((p, i) => <motion.p key={i} className="about-body" style={{ y: bodyY }}>{p}</motion.p>)}
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">{lang === 'en' ? 'SCROLL' : '向下探索'}</span>
        <span className="scroll-cue-track"><span className="scroll-cue-dot" /></span>
      </motion.div>
    </section>
  )
}

function LangToggle({ lang, onToggle }: { lang: Lang; onToggle: () => void }) {
  return <button className="lang-toggle" onClick={onToggle} aria-label="切换语言 / Switch language">{lang === 'en' ? '中文' : 'EN'}</button>
}

export default function App() {
  const [lang, setLang] = useState<Lang>('zh')
  const { scrollY } = useScroll()
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({ target: worksRef, offset: ['start end', 'start center'] })
  const fogBg = useTransform(worksProgress, [0, 1], ['rgba(8, 13, 10, 0)', 'rgba(8, 13, 10, 0.38)'])
  const fogBlur = useTransform(worksProgress, [0, 1], ['blur(0px)', 'blur(10px)'])
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.34])
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])

  return (
    <>
      <PortraitScene />
      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />
      <motion.div className="stage-fog" style={{ background: fogBg, backdropFilter: fogBlur, WebkitBackdropFilter: fogBlur }} aria-hidden="true" />
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />
      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span><span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span><span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl"><span className="hm-name">尹思睿</span><span>Creator Ecosystem Operations</span></div>
        <div className="hero-meta hm-tr">Portfolio — 2026</div>
        <div className="hero-meta hm-bl">Music · Creators · Strategy</div>
        <div className="hero-meta hm-right">NetEase Cloud Music · 3 Years</div>
      </motion.div>
      <main className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
      </main>
    </>
  )
}
