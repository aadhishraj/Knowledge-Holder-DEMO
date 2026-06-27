import { Check, X } from 'lucide-react'
import FadeIn from './ui/FadeIn'

const BOOKMARKS = [
  'No organisation beyond folders',
  'No tags, notes, or context',
  'Impossible to search meaningfully',
  'No product or status tracking',
  'Gets cluttered and forgotten',
]

const KNOWLEDGE = [
  'Rich collections with custom structure',
  'Tags, notes, and full context on every save',
  'Instant full-text search across all items',
  'Product wishlist with status labels',
  'A living system you\'ll actually use',
]

export default function Comparison() {
  return (
    <section id="comparison" className="py-24 px-6">
      <div className="max-w-[1160px] mx-auto">

        <FadeIn className="text-center mb-14">
          <div className="section-eyebrow justify-center">Why switch</div>
          <h2 className="section-title">Beyond bookmarks</h2>
          <p className="section-sub mx-auto text-center">
            Bookmarks are a graveyard. Knowledge App is a living workspace.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[760px] mx-auto">

          {/* Bookmarks */}
          <FadeIn>
            <div className="card h-full">
              <div className="p-5 border-b border-stone-200 dark:border-stone-700/60">
                <div className="text-[15px] font-semibold text-stone-800 dark:text-stone-200 mb-0.5">🔖 Browser Bookmarks</div>
                <div className="text-[12px] text-stone-400">The old way</div>
              </div>
              <ul className="p-5 flex flex-col gap-3.5">
                {BOOKMARKS.map(item => (
                  <li key={item} className="flex items-start gap-3 text-[13.5px] text-stone-500 dark:text-stone-400">
                    <X size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Knowledge App */}
          <FadeIn delay={80}>
            <div className="card h-full border-[var(--accent-border)]" style={{ borderColor: 'var(--accent-border)' }}>
              <div className="p-5 border-b border-[var(--accent-border)]" style={{ background: 'var(--accent-bg)', borderColor: 'var(--accent-border)' }}>
                <div className="text-[15px] font-semibold mb-0.5" style={{ color: 'var(--accent)' }}>✦ Knowledge App</div>
                <div className="text-[12px] text-stone-400">The smart way</div>
              </div>
              <ul className="p-5 flex flex-col gap-3.5">
                {KNOWLEDGE.map(item => (
                  <li key={item} className="flex items-start gap-3 text-[13.5px] text-stone-600 dark:text-stone-300">
                    <Check size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  )
}
