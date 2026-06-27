import { Bookmark, LayoutGrid, Tag, Clock, Sparkles, Zap } from 'lucide-react'
import FadeIn from './ui/FadeIn'

const FEATURES = [
  {
    icon: Bookmark,
    title: 'Save Anything',
    desc: 'One click to save any webpage — articles, YouTube videos, products, tweets. No friction, just instant capture.',
    badge: null,
  },
  {
    icon: LayoutGrid,
    title: 'Smart Collections',
    desc: 'Create custom collections to organise content by topic, project, or purpose. Drag and drop to rearrange.',
    badge: null,
  },
  {
    icon: Tag,
    title: 'Tags & Filters',
    desc: 'Tag every item and filter your knowledge base instantly. Find anything in seconds with powerful search.',
    badge: null,
  },
  {
    icon: Clock,
    title: 'Product Tracking',
    desc: 'Track items you\'ve saved, want to buy, or are comparing. Build wishlists with status labels and notes.',
    badge: null,
  },
  {
    icon: Sparkles,
    title: 'AI Summaries',
    desc: 'Let AI read for you. Auto-summarise long articles and videos so you absorb more in less time.',
    badge: 'Coming Soon',
  },
  {
    icon: Zap,
    title: 'Lightning Fast UI',
    desc: 'Opens in under 80ms. Designed to stay out of your way — available when you need it, invisible when you don\'t.',
    badge: null,
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-stone-100/60 dark:bg-stone-900/60">
      <div className="max-w-[1160px] mx-auto">

        <FadeIn className="mb-14">
          <div className="section-eyebrow">Features</div>
          <h2 className="section-title">Everything you need,<br />nothing you don't</h2>
          <p className="section-sub">
            A focused set of tools to capture and organise your digital knowledge,
            built for how your brain actually works.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <FadeIn key={f.title} delay={i * 70}>
              <FeatureCard {...f} Icon={f.icon} />
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  )
}

function FeatureCard({
  Icon, title, desc, badge,
}: {
  Icon: React.ElementType
  title: string
  desc: string
  badge: string | null
}) {
  return (
    <div className="card p-7 group hover:-translate-y-1 hover:shadow-lg cursor-default relative overflow-hidden
      hover:border-[var(--accent-border)]"
      style={{ transition: 'all 0.3s' }}>

      {/* Top accent line on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-h))' }} />

      <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300"
        style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}>
        <Icon size={19} />
      </div>

      <h3 className="text-[15.5px] font-semibold text-stone-900 dark:text-stone-100 mb-2 tracking-tight">{title}</h3>
      <p className="text-[13.5px] text-stone-500 dark:text-stone-400 leading-relaxed font-light">{desc}</p>

      {badge && (
        <span className="inline-block mt-4 text-[10px] font-medium uppercase tracking-widest px-2.5 py-1 rounded-full
          bg-stone-100 dark:bg-stone-700/60 border border-stone-200 dark:border-stone-600/60
          text-stone-400 dark:text-stone-500">
          {badge}
        </span>
      )}
    </div>
  )
}
