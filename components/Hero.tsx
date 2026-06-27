'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { Download, Play, Sparkles } from 'lucide-react'

const HeroCanvas = dynamic(() => import('./three/HeroCanvas'), { ssr: false })

interface Stats { installs: number; itemsSaved: number; stars: number }

const MOCK_CARDS = [
  { type: 'Article', title: 'The future of AI in design tools',  tags: ['#ai', '#design'] },
  { type: 'Video',   title: 'React 19 New Features Overview',    tags: ['#dev'] },
  { type: 'Product', title: 'Mechanical Keyboard MK Ultra',       tags: ['#buy'] },
  { type: 'Note',    title: 'Ideas for side project v2',          tags: ['#ideas'] },
]

const TYPE_COLORS: Record<string, string> = {
  Article: 'text-blue-400',
  Video:   'text-red-400',
  Product: 'text-emerald-400',
  Note:    'text-[var(--accent)]',
}

export default function Hero() {
  const [stats, setStats] = useState<Stats>({ installs: 10482, itemsSaved: 98241, stars: 4.9 })

  useEffect(() => {
    fetch('/api/stats')
      .then(r => r.json())
      .then(j => j.success && setStats(j.data))
      .catch(() => {})
  }, [])

  return (
    <section
      className="relative min-h-screen flex items-center pt-24 pb-20 px-6"
      style={{ overflow: 'hidden', isolation: 'isolate', contain: 'paint layout' }}
    >
      {/* Layer 0 — 3D canvas, behind everything, clipped to section */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }} aria-hidden>
        <HeroCanvas />
      </div>

      {/* Layer 1 — very soft colour orbs */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1, overflow: 'hidden' }} aria-hidden>
        <div className="absolute rounded-full animate-float"
          style={{ width: 460, height: 460, top: -80, right: -80,
            background: 'radial-gradient(circle, var(--accent) 0%, transparent 68%)',
            filter: 'blur(110px)', opacity: 0.12 }} />
        <div className="absolute rounded-full animate-float-r"
          style={{ width: 300, height: 300, bottom: 60, left: 60,
            background: 'radial-gradient(circle, #6b9fd4 0%, transparent 68%)',
            filter: 'blur(110px)', opacity: 0.08 }} />
      </div>

      {/* Layer 2 — bottom fade: hard stop, nothing bleeds into Features */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none dark:hidden"
        style={{ zIndex: 2, height: 160,
          background: 'linear-gradient(to bottom, transparent 0%, #f8f7f4 100%)' }}
        aria-hidden />
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none hidden dark:block"
        style={{ zIndex: 2, height: 160,
          background: 'linear-gradient(to bottom, transparent 0%, #0e0d0b 100%)' }}
        aria-hidden />

      {/* Layer 3 — subtle grain, hero only */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 3, opacity: 0.09,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")` }}
        aria-hidden />

      {/* Layer 10 — all page content */}
      <div className="relative max-w-[1160px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center"
        style={{ zIndex: 10 }}>

        {/* Left: headline + CTAs */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-medium mb-6 border"
            style={{ background: 'var(--accent-bg)', borderColor: 'var(--accent-border)', color: 'var(--accent)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ background: 'var(--accent)' }} />
            Chrome Extension · Free to Install
            <Sparkles size={11} />
          </div>

          <h1 className="font-serif leading-[1.03] tracking-tight mb-5 text-stone-900 dark:text-stone-50"
            style={{ fontSize: 'clamp(2.8rem, 5.5vw, 5rem)' }}>
            Capture.<br />
            <em className="not-italic" style={{ color: 'var(--accent)' }}>Organize.</em><br />
            Learn.
          </h1>

          <p className="text-[17px] leading-relaxed font-light mb-9 max-w-[420px] text-stone-600 dark:text-stone-300">
            Turn everything you find online into structured knowledge.
            Articles, videos, products — one elegant workspace.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a href="https://chrome.google.com/webstore" target="_blank" rel="noopener noreferrer"
              className="btn-primary text-[15px] px-6 py-3.5">
              <Download size={16} /> Install Extension
            </a>
            <a href="#preview" className="btn-ghost text-[15px] px-6 py-3.5">
              <Play size={15} /> View Demo
            </a>
          </div>

          <div className="flex gap-8">
            {[
              { num: `${(stats.installs / 1000).toFixed(1)}k+`, label: 'Installs' },
              { num: `${stats.stars}★`,                          label: 'Rating'   },
              { num: 'Free',                                      label: 'Always'   },
            ].map(s => (
              <div key={s.label}>
                <div className="font-serif text-[1.65rem] leading-none tracking-tight text-stone-900 dark:text-stone-100">{s.num}</div>
                <div className="text-[11px] uppercase tracking-widest text-stone-400 dark:text-stone-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: mock browser */}
        <div className="hidden lg:block">
          <div className="card overflow-hidden shadow-2xl"
            style={{ transform: 'perspective(1200px) rotateY(-6deg) rotateX(2deg)', transition: 'transform 0.4s ease' }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'perspective(1200px) rotateY(-2deg) rotateX(1deg)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'perspective(1200px) rotateY(-6deg) rotateX(2deg)')}>

            <div className="bg-stone-100 dark:bg-stone-800/80 px-3.5 py-2.5 flex items-center gap-3 border-b border-stone-200 dark:border-stone-700/60">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex-1 bg-stone-50 dark:bg-stone-900 rounded-md px-2.5 py-1 text-[10.5px] font-mono text-stone-400">
                knowledge-app.io/workspace
              </div>
            </div>

            <div className="flex min-h-[300px]">
              <div className="w-[150px] flex-shrink-0 border-r border-stone-200 dark:border-stone-700/60 p-3">
                <div className="text-[9px] font-semibold uppercase tracking-widest text-stone-400 px-1.5 mb-2">Collections</div>
                {['All Items','Articles','Videos','Products','Notes'].map((item, i) => (
                  <div key={item}
                    className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[10.5px] mb-0.5
                      ${i === 0 ? 'font-medium' : 'text-stone-500 dark:text-stone-400'}`}
                    style={i === 0 ? { background: 'var(--accent-bg)', color: 'var(--accent)' } : {}}>
                    <div className="w-1.5 h-1.5 rounded-full opacity-60 flex-shrink-0"
                      style={{ background: i === 0 ? 'var(--accent)' : 'currentColor' }} />
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex-1 p-3">
                <div className="text-[12px] font-semibold text-stone-800 dark:text-stone-200 mb-3">Recent Saves</div>
                <div className="grid grid-cols-2 gap-2">
                  {MOCK_CARDS.map(card => (
                    <div key={card.title}
                      className="bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/50 rounded-xl p-2.5 cursor-default hover:border-[var(--accent-border)] transition-colors duration-200">
                      <div className={`text-[8.5px] font-semibold uppercase tracking-widest mb-1.5 ${TYPE_COLORS[card.type]}`}>{card.type}</div>
                      <div className="text-[10.5px] font-medium text-stone-800 dark:text-stone-200 leading-snug mb-2">{card.title}</div>
                      <div className="flex flex-wrap gap-1">
                        {card.tags.map(t => (
                          <span key={t} className="text-[8px] text-stone-400 bg-stone-100 dark:bg-stone-700/60 px-1.5 py-0.5 rounded border border-stone-200 dark:border-stone-600/50">{t}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
