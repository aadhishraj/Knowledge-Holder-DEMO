import FadeIn from './ui/FadeIn'

const STEPS = [
  {
    num: '1',
    title: 'Click the Extension',
    desc: 'Hit the Knowledge App icon in your toolbar whenever you find something worth saving. One click, zero interruption to your flow.',
  },
  {
    num: '2',
    title: 'Save Your Content',
    desc: 'Add tags, pick a collection, write a quick note. The page title and URL are auto-captured. Done in under 5 seconds.',
  },
  {
    num: '3',
    title: 'Organise & Access',
    desc: 'Your workspace is always in sync. Browse, filter, and revisit your saved knowledge from anywhere, any time.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-[1160px] mx-auto">

        <FadeIn className="text-center mb-16">
          <div className="section-eyebrow justify-center">How it works</div>
          <h2 className="section-title">Three steps to<br />structured knowledge</h2>
        </FadeIn>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">

          {/* Connector line (desktop only) */}
          <div className="hidden md:block absolute top-8 left-[calc(16.66%+16px)] right-[calc(16.66%+16px)] h-px
            border-t border-dashed border-stone-300 dark:border-stone-700" aria-hidden />

          {STEPS.map((step, i) => (
            <FadeIn key={step.num} delay={i * 100} className="flex flex-col items-center text-center px-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 relative z-10
                border-2 font-serif text-2xl transition-all duration-300 cursor-default
                border-[var(--accent-border)] bg-white dark:bg-stone-900 text-[var(--accent)]
                hover:bg-[var(--accent)] hover:text-white hover:border-[var(--accent)] hover:scale-110"
                style={{ transition: 'all 0.3s' }}>
                {step.num}
              </div>
              <h3 className="text-[17px] font-semibold text-stone-900 dark:text-stone-100 mb-3 tracking-tight">{step.title}</h3>
              <p className="text-[14px] text-stone-500 dark:text-stone-400 leading-relaxed font-light">{step.desc}</p>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  )
}
