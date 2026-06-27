'use client'

import { useState, useEffect, useRef } from 'react'
import { Info, Download, Play, Zap, List, Clock, ExternalLink } from 'lucide-react'

const SECTIONS = [
  { id: 'introduction',    label: 'Introduction',       Icon: Info },
  { id: 'installation',    label: 'Installation',        Icon: Download },
  { id: 'usage',           label: 'How to Use',          Icon: Play },
  { id: 'features',        label: 'Features Overview',   Icon: Zap },
  { id: 'tips',            label: 'Tips & Tricks',       Icon: List },
  { id: 'future',          label: 'Future Features',     Icon: Clock },
]

export default function DocsClient() {
  const [active, setActive] = useState('introduction')
  const contentRef          = useRef<HTMLDivElement>(null)

  /* Scroll spy */
  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    const onScroll = () => {
      for (const { id } of SECTIONS) {
        const section = document.getElementById(`doc-${id}`)
        if (!section) continue
        const top = section.getBoundingClientRect().top
        if (top < 160) setActive(id)
      }
    }
    el.addEventListener('scroll', onScroll)
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  function scrollTo(id: string) {
    const el = document.getElementById(`doc-${id}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActive(id)
    }
  }

  return (
    <div className="flex min-h-screen pt-16">

      {/* ── Sidebar ── */}
      <aside className="hidden md:flex flex-col w-[240px] flex-shrink-0 border-r border-stone-200 dark:border-stone-800/60
        sticky top-16 h-[calc(100vh-64px)] overflow-y-auto py-8">

        <div className="px-4 mb-6">
          <div className="text-[9.5px] font-semibold uppercase tracking-widest text-stone-400 px-2 mb-2">Getting Started</div>
          {SECTIONS.slice(0, 3).map(({ id, label, Icon }) => (
            <button key={id} onClick={() => scrollTo(id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[12.5px] mb-0.5 text-left transition-all duration-200
                ${active === id ? 'font-medium' : 'text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800/60 hover:text-stone-800 dark:hover:text-stone-200'}`}
              style={active === id ? { background: 'var(--accent-bg)', color: 'var(--accent)' } : {}}>
              <Icon size={12} />
              {label}
            </button>
          ))}
        </div>

        <div className="px-4">
          <div className="text-[9.5px] font-semibold uppercase tracking-widest text-stone-400 px-2 mb-2">Reference</div>
          {SECTIONS.slice(3).map(({ id, label, Icon }) => (
            <button key={id} onClick={() => scrollTo(id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[12.5px] mb-0.5 text-left transition-all duration-200
                ${active === id ? 'font-medium' : 'text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800/60 hover:text-stone-800 dark:hover:text-stone-200'}`}
              style={active === id ? { background: 'var(--accent-bg)', color: 'var(--accent)' } : {}}>
              <Icon size={12} />
              {label}
            </button>
          ))}
        </div>
      </aside>

      {/* ── Content ── */}
      <div ref={contentRef} className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] px-6 md:px-12 py-12">

          {/* Introduction */}
          <DocSection id="introduction" title="Introduction">
            <p>Knowledge App is a Chrome extension designed to turn the web into your personal knowledge base. Instead of saving bookmarks you never revisit, Knowledge App lets you capture pages with context, organise them into collections, and find them instantly.</p>
            <p>Whether you&apos;re a developer collecting resources, a student researching topics, or a shopper comparing products — Knowledge App gives you one consistent place for everything you find online.</p>
            <Tip icon={<Info size={13} />}>
              Knowledge App is completely free and requires no account to get started. Your data is stored locally and optionally synced via your account.
            </Tip>
          </DocSection>

          {/* Installation */}
          <DocSection id="installation" title="Installation Guide">
            <H3>From Chrome Web Store</H3>
            <p>The easiest way to install Knowledge App is directly from the Chrome Web Store.</p>
            <ul>
              <li>Visit the Chrome Web Store and search for &quot;Knowledge App&quot;</li>
              <li>Click &quot;Add to Chrome&quot; on the extension listing</li>
              <li>Confirm the permissions when prompted</li>
              <li>The Knowledge App icon will appear in your toolbar</li>
            </ul>
            <H3>Manual Installation (Dev Mode)</H3>
            <CodeBlock>{`git clone https://github.com/aadhishraj/knowledge-app
cd knowledge-app && npm install && npm run build`}</CodeBlock>
            <ul>
              <li>Open Chrome and navigate to <strong>chrome://extensions</strong></li>
              <li>Enable &quot;Developer mode&quot; in the top-right corner</li>
              <li>Click &quot;Load unpacked&quot; and select the <code className="font-mono text-[var(--accent)] bg-stone-100 dark:bg-stone-800 px-1 py-0.5 rounded text-[12px]">/dist</code> folder</li>
              <li>Pin the extension to your toolbar for quick access</li>
            </ul>
          </DocSection>

          {/* Usage */}
          <DocSection id="usage" title="How to Use">
            <H3>Saving a Page</H3>
            <p>When you&apos;re on any webpage you want to save, click the Knowledge App icon in your Chrome toolbar. A popup will appear with the page title pre-filled. You can:</p>
            <ul>
              <li>Edit the title before saving</li>
              <li>Select or create a collection to add it to</li>
              <li>Add one or more comma-separated tags</li>
              <li>Write a quick note about why you&apos;re saving it</li>
              <li>Hit Save — done in under 5 seconds</li>
            </ul>
            <H3>Browsing Your Library</H3>
            <p>Open the extension popup and click &quot;Open Workspace&quot; to see your full library. Use the sidebar to filter by collection or content type. The search bar at the top searches across titles, notes, and tags in real time.</p>
            <Tip icon={<Zap size={13} />}>
              Use keyboard shortcut <strong>Alt+K</strong> (or <strong>Option+K</strong> on Mac) to open Knowledge App from any tab without clicking the icon.
            </Tip>
          </DocSection>

          {/* Features */}
          <DocSection id="features" title="Features Overview">
            <H3>Content Types</H3>
            <p>Knowledge App auto-detects and labels content types based on the page URL:</p>
            <div className="flex flex-wrap gap-2 my-4">
              {['📄 Article','▶️ YouTube Video','🛒 Product Page','📝 Note','🔗 Link'].map(badge => (
                <span key={badge} className="inline-flex items-center gap-1.5 text-[11px] font-medium
                  bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                  px-2.5 py-1 rounded-full text-stone-600 dark:text-stone-300">
                  {badge}
                </span>
              ))}
            </div>
            <H3>Collections</H3>
            <p>Collections are top-level folders for your saves. Create as many as you need — one per project, topic, or context. Collections can have custom emoji icons and descriptions.</p>
            <H3>Product Tracking</H3>
            <ul>
              <li><strong>Saved</strong> — just bookmarked for reference</li>
              <li><strong>Want to Buy</strong> — on your wishlist</li>
              <li><strong>Comparing</strong> — evaluating against alternatives</li>
              <li><strong>Purchased</strong> — already bought</li>
            </ul>
          </DocSection>

          {/* Tips */}
          <DocSection id="tips" title="Tips & Tricks">
            <ul>
              <li>Use the tag <strong>#read-later</strong> as a quick capture inbox, then triage weekly</li>
              <li>Create a &quot;Comparing&quot; collection for products you&apos;re evaluating side-by-side</li>
              <li>Write a one-line note about <em>why</em> you&apos;re saving something — future you will thank you</li>
              <li>Use short, consistent tags like <strong>#ai</strong>, <strong>#ux</strong>, <strong>#buy</strong> rather than full phrases</li>
              <li>The search bar matches against notes and tags, not just titles — so write descriptive notes</li>
              <li>Pin Knowledge App to your toolbar so it&apos;s always one click away</li>
            </ul>
            <Tip icon={<Clock size={13} />}>
              Set a weekly 10-minute ritual to review and organise your recent saves. Consistent use compounds over time.
            </Tip>
          </DocSection>

          {/* Future */}
          <DocSection id="future" title="Future Features">
            <H3>AI Integration</H3>
            <ul>
              <li>Auto-summarise articles and YouTube videos on save</li>
              <li>AI-powered tag suggestions based on content</li>
              <li>Natural language search across your library</li>
              <li>Weekly digest of your saved knowledge</li>
            </ul>
            <H3>Sync & Export</H3>
            <ul>
              <li>Cross-device sync via cloud account</li>
              <li>Export to Markdown, Notion, or Obsidian</li>
              <li>Import from existing bookmark files</li>
            </ul>
            <H3>Collaboration</H3>
            <ul>
              <li>Share collections with teammates</li>
              <li>Public knowledge boards</li>
              <li>Team workspaces</li>
            </ul>
            <Tip icon={<ExternalLink size={13} />}>
              Have a feature request? Open an issue on{' '}
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                className="font-medium underline underline-offset-2" style={{ color: 'var(--accent)' }}>
                GitHub
              </a>{' '}
              — all feedback is welcome.
            </Tip>
          </DocSection>

        </div>
      </div>
    </div>
  )
}

/* ── Sub-components ── */
function DocSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={`doc-${id}`} className="mb-14 scroll-mt-24">
      <h2 className="font-serif text-[1.8rem] tracking-tight text-stone-900 dark:text-stone-50 mb-3 pb-3
        border-b border-stone-200 dark:border-stone-800/60">
        {title}
      </h2>
      <div className="prose-custom">{children}</div>
    </section>
  )
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="text-[15px] font-semibold text-stone-800 dark:text-stone-200 mt-6 mb-2">{children}</h3>
}

function CodeBlock({ children }: { children: ReactNode }) {
  return (
    <pre className="bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700/60
      rounded-xl p-4 font-mono text-[12.5px] text-[var(--accent)] my-3 overflow-x-auto leading-relaxed">
      {children}
    </pre>
  )
}

function Tip({ children, icon }: { children: ReactNode; icon: ReactNode }) {
  return (
    <div className="flex gap-3 p-4 rounded-xl my-4 text-[13.5px] text-stone-600 dark:text-stone-300 leading-relaxed"
      style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent-border)' }}>
      <span className="flex-shrink-0 mt-0.5" style={{ color: 'var(--accent)' }}>{icon}</span>
      <div>{children}</div>
    </div>
  )
}

// ts import
import type { ReactNode } from 'react'
