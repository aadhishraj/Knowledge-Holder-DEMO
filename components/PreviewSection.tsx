'use client'

import { useEffect, useState } from 'react'
import { LayoutGrid, FileText, Play, ShoppingCart, StickyNote, Search, Plus } from 'lucide-react'
import FadeIn from './ui/FadeIn'
import type { IItem } from '@/lib/types'

const TYPE_COLORS: Record<string, string> = {
  article: 'text-blue-400',
  youtube: 'text-red-400',
  product: 'text-emerald-400',
  note:    'text-[var(--accent)]',
}

const TYPE_LABELS: Record<string, string> = {
  article: 'Article',
  youtube: 'Video',
  product: 'Product',
  note:    'Note',
}

const STATUS_DOTS: Record<string, string> = {
  saved:       'bg-emerald-400',
  want_to_buy: 'bg-amber-400',
  comparing:   'bg-blue-400',
  purchased:   'bg-purple-400',
}

const SIDEBAR_ITEMS = [
  { label: 'All Items',  Icon: LayoutGrid },
  { label: 'Articles',   Icon: FileText },
  { label: 'Videos',     Icon: Play },
  { label: 'Products',   Icon: ShoppingCart },
  { label: 'Notes',      Icon: StickyNote },
]

export default function PreviewSection() {
  const [items, setItems]         = useState<IItem[]>([])
  const [loading, setLoading]     = useState(true)
  const [activeTab, setActiveTab] = useState('All Items')

  useEffect(() => {
    fetch('/api/items')
      .then(r => r.json())
      .then(j => { if (j.success) setItems(j.data) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = activeTab === 'All Items'
    ? items
    : items.filter(i => TYPE_LABELS[i.type] + 's' === activeTab || (activeTab === 'Videos' && i.type === 'youtube'))

  return (
    <section id="preview" className="py-24 px-6 bg-stone-100/60 dark:bg-stone-900/60">
      <div className="max-w-[1160px] mx-auto">

        <FadeIn className="text-center mb-14">
          <div className="section-eyebrow justify-center">UI Preview</div>
          <h2 className="section-title">Your knowledge,<br />beautifully organised</h2>
          <p className="section-sub mx-auto text-center">
            Browse by collection, filter by type, and find anything instantly.
            Data below is live from MongoDB.
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="card overflow-hidden shadow-2xl max-w-[860px] mx-auto">

            {/* Toolbar */}
            <div className="flex items-center gap-3 px-4 py-3 bg-stone-100 dark:bg-stone-800/80
              border-b border-stone-200 dark:border-stone-700/60">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex gap-1 ml-2">
                {SIDEBAR_ITEMS.map(({ label }) => (
                  <button key={label} onClick={() => setActiveTab(label)}
                    className={`px-3 py-1 rounded-md text-[11.5px] transition-all duration-200
                      ${activeTab === label
                        ? 'font-medium'
                        : 'text-stone-400 dark:text-stone-500 hover:text-stone-700 dark:hover:text-stone-300'
                      }`}
                    style={activeTab === label ? { background: 'var(--accent-bg)', color: 'var(--accent)' } : {}}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex" style={{ minHeight: 360 }}>
              {/* Sidebar */}
              <div className="w-[190px] flex-shrink-0 border-r border-stone-200 dark:border-stone-700/60 p-3 hidden sm:block">
                <div className="mb-5">
                  <div className="text-[9.5px] font-semibold uppercase tracking-widest text-stone-400 px-2 mb-2">Library</div>
                  {SIDEBAR_ITEMS.map(({ label, Icon }) => (
                    <button key={label} onClick={() => setActiveTab(label)}
                      className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12px] mb-0.5 text-left transition-all duration-200
                        ${activeTab === label ? 'font-medium' : 'text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-700/50'}`}
                      style={activeTab === label ? { background: 'var(--accent-bg)', color: 'var(--accent)' } : {}}>
                      <Icon size={12} />
                      {label}
                    </button>
                  ))}
                </div>
                <div>
                  <div className="text-[9.5px] font-semibold uppercase tracking-widest text-stone-400 px-2 mb-2">Collections</div>
                  {['📚 Learning', '💻 Dev Tools', '🛒 Wishlist', '💡 Ideas'].map(c => (
                    <div key={c} className="px-2.5 py-1.5 text-[11.5px] text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer transition-colors rounded-lg hover:bg-stone-100 dark:hover:bg-stone-700/50">{c}</div>
                  ))}
                </div>
              </div>

              {/* Main content */}
              <div className="flex-1 p-4 overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[13.5px] font-semibold text-stone-800 dark:text-stone-200">
                    {activeTab} · {loading ? '...' : `${filtered.length} saved`}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700/60 rounded-lg px-3 py-1.5">
                      <Search size={11} className="text-stone-400" />
                      <span className="text-[11px] text-stone-400">Search...</span>
                    </div>
                    <button className="btn-primary text-[11px] px-3 py-1.5">
                      <Plus size={11} /> Add
                    </button>
                  </div>
                </div>

                {loading ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="h-24 rounded-xl bg-stone-100 dark:bg-stone-800/60 animate-pulse" />
                    ))}
                  </div>
                ) : filtered.length === 0 ? (
                  <div className="text-center py-12 text-stone-400 text-sm">No items found</div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                    {filtered.slice(0, 6).map(item => (
                      <ItemCard key={item._id} item={item} />
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  )
}

function ItemCard({ item }: { item: IItem }) {
  return (
    <div className="bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/50
      rounded-xl p-3 hover:border-[var(--accent-border)] hover:shadow-sm transition-all duration-200 cursor-default group">
      <div className={`text-[8.5px] font-semibold uppercase tracking-widest mb-1.5 ${TYPE_COLORS[item.type]}`}>
        {TYPE_LABELS[item.type]}
      </div>
      <div className="text-[11px] font-medium text-stone-800 dark:text-stone-200 leading-snug mb-2.5 line-clamp-2">
        {item.title}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1">
          {item.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-[8px] text-stone-400 bg-stone-100 dark:bg-stone-700/60 px-1.5 py-0.5 rounded border border-stone-200 dark:border-stone-600/50">
              {tag}
            </span>
          ))}
        </div>
        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${STATUS_DOTS[item.status] ?? 'bg-stone-300'}`} title={item.status} />
      </div>
    </div>
  )
}
