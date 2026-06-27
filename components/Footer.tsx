'use client'

import Link from 'next/link'
import { BookOpen } from 'lucide-react'
import { useModal } from './DevModal'

export default function Footer() {
  const { open } = useModal()

  return (
    <footer className="border-t border-stone-200 dark:border-stone-800/60 py-8 px-6 transition-colors">
      <div className="max-w-[1160px] mx-auto flex flex-wrap items-center justify-between gap-4">

        <Link href="/" className="flex items-center gap-2.5 text-stone-800 dark:text-stone-200 no-underline group">
          <span className="w-[28px] h-[28px] rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'var(--accent)' }}>
            <BookOpen size={13} className="text-white" />
          </span>
          <span className="font-medium text-[14px]">Knowledge App</span>
        </Link>

        <ul className="flex gap-5 list-none">
          {[
            { label: 'GitHub',  href: 'https://github.com', external: true },
            { label: 'Contact', href: 'mailto:contact@knowledgeapp.io', external: true },
            { label: 'Privacy', href: '/privacy' },
          ].map(l => (
            <li key={l.label}>
              {l.external ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer"
                  className="text-[13px] text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors">
                  {l.label}
                </a>
              ) : (
                <Link href={l.href}
                  className="text-[13px] text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors">
                  {l.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <p className="text-[13px] text-stone-400">
          Built by{' '}
          <button onClick={open}
            className="transition-colors font-medium cursor-pointer hover:underline underline-offset-2"
            style={{ color: 'var(--accent)' }}>
            Aadhish Raj
          </button>
        </p>

      </div>
    </footer>
  )
}
