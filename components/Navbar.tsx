'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from './ThemeProvider'
import { Sun, Moon, Download, BookOpen, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Features',     href: '/#features' },
  { label: 'How it Works', href: '/#how-it-works' },
  { label: 'Docs',         href: '/docs' },
  { label: 'GitHub',       href: 'https://github.com', external: true },
]

export default function Navbar() {
  const { dark, toggle } = useTheme()
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Close mobile menu on route change / resize
  useEffect(() => {
    const close = () => setMobileOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-6
          transition-all duration-300
          ${scrolled
            ? 'bg-white/90 dark:bg-stone-900/90 backdrop-blur-md shadow-sm border-b border-stone-200/60 dark:border-stone-700/60'
            : 'bg-stone-50 dark:bg-[#0e0d0b] border-b border-stone-200/40 dark:border-stone-800/40'
          }`}
      >
        <div className="max-w-[1160px] mx-auto w-full flex items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 text-stone-900 dark:text-stone-100 no-underline group">
            <span className="w-[30px] h-[30px] rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105"
              style={{ background: 'var(--accent)' }}>
              <BookOpen size={15} className="text-white" />
            </span>
            <span className="font-medium text-[15px] tracking-tight">Knowledge App</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              link.external ? (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg text-sm text-stone-500 dark:text-stone-400
                    hover:text-stone-900 dark:hover:text-stone-100
                    hover:bg-stone-100 dark:hover:bg-stone-800 transition-all duration-200">
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} href={link.href}
                  className="px-3 py-1.5 rounded-lg text-sm text-stone-500 dark:text-stone-400
                    hover:text-stone-900 dark:hover:text-stone-100
                    hover:bg-stone-100 dark:hover:bg-stone-800 transition-all duration-200">
                  {link.label}
                </Link>
              )
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2.5">
            <button onClick={toggle} className="btn-icon" aria-label="Toggle theme">
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a href="https://chrome.google.com/webstore" target="_blank" rel="noopener noreferrer"
              className="btn-primary hidden sm:inline-flex text-[13.5px] px-4 py-2">
              <Download size={13} />
              Install Extension
            </a>

            {/* Hamburger */}
            <button onClick={() => setMobileOpen(o => !o)}
              className="md:hidden btn-icon" aria-label="Menu">
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 top-16 z-40 bg-white dark:bg-stone-900 flex-col gap-1 p-5
        border-t border-stone-200 dark:border-stone-700
        transition-all duration-300 md:hidden
        ${mobileOpen ? 'flex' : 'hidden'}`}>
        {NAV_LINKS.map(link => (
          link.external ? (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="block text-base text-stone-600 dark:text-stone-300 py-3
                border-b border-stone-100 dark:border-stone-800 hover:text-stone-900 dark:hover:text-white transition-colors">
              {link.label}
            </a>
          ) : (
            <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
              className="block text-base text-stone-600 dark:text-stone-300 py-3
                border-b border-stone-100 dark:border-stone-800 hover:text-stone-900 dark:hover:text-white transition-colors">
              {link.label}
            </Link>
          )
        ))}
        <a href="https://chrome.google.com/webstore" target="_blank" rel="noopener noreferrer"
          className="btn-primary mt-4 justify-center">
          <Download size={14} />
          Install Extension
        </a>
      </div>
    </>
  )
}
