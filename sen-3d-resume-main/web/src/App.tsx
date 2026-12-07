import { Suspense, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import NoiseOverlay from './ui/NoiseOverlay'
import Resume from './ui/Resume'
import Works from './ui/Works'
import LoadingScreen from './ui/LoadingScreen'
import { useStore } from './store'

function Backdrop() {
  const setActive = useStore((s) => s.setActive)
  return (
    <mesh position={[0, 0, -40]} onClick={() => setActive(null)}>
      <planeGeometry args={[600, 300]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

type Lang = 'en' | 'zh'

const COPY = {
  en: {
    title: 'Sylvia Yin',
    paragraphs: [
      "I work at the intersection of creator ecosystems, music content and operations strategy. I turn audience signals into practical growth paths, and help good music find the people ready to hear it.",
    ],
  },
  zh: {
    title: 'Sylvia Yin',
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
      <LoadingScreen />
      <div className="scene-bg">
        <Canvas shadows={{ type: THREE.PCFShadowMap }} dpr={[1, 1.5]} camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }} gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}>
          <color attach="background" args={['#101811']} />
          <Suspense fallback={null}><Backdrop /><Scene /></Suspense>
        </Canvas>
      </div>
      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />
      <motion.div className="stage-fog" style={{ background: fogBg }} aria-hidden="true" />
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />
      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span><span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span><span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl"><span className="hm-name">Sylvia Yin</span><span>Creator Ecosystem Operations</span></div>
        <div className="hero-meta hm-tr">Portfolio — 2026</div>
        <div className="hero-meta hm-bl">Music · Creators · Strategy</div>
        <div className="hero-meta hm-right">NetEase Cloud Music · 3 Years</div>
      </motion.div>
      <NoiseOverlay />
      <main className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
      </main>
    </>
  )
}
