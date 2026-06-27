'use client'

import {
  createContext, useContext, useState, useEffect, useCallback,
  useRef, ReactNode
} from 'react'
import { X, ExternalLink, Mail, Code2 } from 'lucide-react'

/* ─────────────────────────────────────────
   Context — lives at the top of the tree
   so ANY component (Footer, Navbar, etc.)
   can call useModal() without being a
   direct child of DevModal.
───────────────────────────────────────── */
interface ModalCtx { open: () => void; close: () => void }
const Ctx = createContext<ModalCtx>({ open: () => {}, close: () => {} })
export const useModal = () => useContext(Ctx)

/* ─────────────────────────────────────────
   ModalProvider — wrap this around your
   whole page in layout.tsx so Footer can
   reach the context from anywhere.
───────────────────────────────────────── */
export function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const open  = useCallback(() => { setIsOpen(true);  document.body.style.overflow = 'hidden' }, [])
  const close = useCallback(() => { setIsOpen(false); document.body.style.overflow = '' }, [])
  return (
    <Ctx.Provider value={{ open, close }}>
      {children}
      <DevModalUI isOpen={isOpen} onClose={close} />
    </Ctx.Provider>
  )
}

/* ─────────────────────────────────────────
   Inline SVG icons — avoids lucide naming
   inconsistencies across versions
───────────────────────────────────────── */
const GithubIcon   = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
const LinkedinIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
const XIcon        = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l16 16M4 20L20 4"/></svg>

const ROLES = ['Frontend Developer', 'Full Stack Developer', 'MERN Developer', 'Future AI Engineer']

const SOCIALS = [
  { Icon: Mail,         href: 'mailto:aadhishraj@gmail.com',        label: 'Gmail',    hoverCls: 'hover:bg-[#ea4335] hover:border-[#ea4335] hover:text-white' },
  { Icon: LinkedinIcon, href: 'https://linkedin.com/in/aadhishraj',  label: 'LinkedIn', hoverCls: 'hover:bg-[#0a66c2] hover:border-[#0a66c2] hover:text-white' },
  { Icon: GithubIcon,   href: 'https://github.com/aadhishraj',       label: 'GitHub',   hoverCls: 'hover:bg-stone-900 hover:border-stone-900 hover:text-white dark:hover:bg-white dark:hover:text-stone-900' },
  { Icon: Code2,        href: 'https://leetcode.com/aadhishraj',     label: 'LeetCode', hoverCls: 'hover:bg-[#ffa116] hover:border-[#ffa116] hover:text-white' },
  { Icon: XIcon,        href: 'https://twitter.com/aadhishraj',      label: 'Twitter',  hoverCls: 'hover:bg-black hover:border-black hover:text-white' },
]

/* ─────────────────────────────────────────
   The actual modal UI — rendered by
   ModalProvider, NOT exported separately
───────────────────────────────────────── */
function DevModalUI({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [text, setText]         = useState('')
  const [roleIdx, setRoleIdx]   = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [paused, setPaused]     = useState(false)
  const timerRef                = useRef<ReturnType<typeof setTimeout> | null>(null)

  /* Close on ESC */
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose])

  /* Typing animation — starts fresh every time modal opens */
  useEffect(() => {
    if (!isOpen) {
      setText('')
      setRoleIdx(0)
      setDeleting(false)
      if (timerRef.current) clearTimeout(timerRef.current)
      return
    }

    let cancelled = false

    function tick() {
      if (cancelled) return
      if (paused) { timerRef.current = setTimeout(tick, 80); return }

      const current = ROLES[roleIdx]

      if (!deleting) {
        setText(prev => {
          const next = current.slice(0, prev.length + 1)
          if (next === current) {
            timerRef.current = setTimeout(() => {
              if (!cancelled) { setDeleting(true) }
            }, 2000)
          } else {
            timerRef.current = setTimeout(tick, 75)
          }
          return next
        })
      } else {
        setText(prev => {
          const next = prev.slice(0, -1)
          if (next === '') {
            if (!cancelled) {
              setDeleting(false)
              setRoleIdx(i => (i + 1) % ROLES.length)
            }
          } else {
            timerRef.current = setTimeout(tick, 55)
          }
          return next
        })
      }
    }

    timerRef.current = setTimeout(tick, 300)
    return () => {
      cancelled = true
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, roleIdx, deleting, paused])

  return (
    /* Overlay — click outside to close.
       z-[500] ensures it's above the R3F canvas (z-0) and all section content.
       The semi-opaque black bg completely hides everything behind — no smoke visible. */
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      className={`fixed inset-0 flex items-center justify-center p-6
        transition-all duration-300
        ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      style={{
        zIndex: 500,
        /* Solid dark layer first, then blur on top — guarantees no content shows through */
        background: 'rgba(0,0,0,0.72)',
        backdropFilter: 'blur(16px) saturate(0.4)',
        WebkitBackdropFilter: 'blur(16px) saturate(0.4)',
      }}
    >
      {/* Modal card */}
      <div
        className={`relative bg-white dark:bg-stone-900
          border border-stone-200 dark:border-stone-700/60
          rounded-[28px] p-9 w-full max-w-[420px] shadow-2xl
          transition-all duration-[380ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]
          ${isOpen ? 'scale-100 translate-y-0 opacity-100' : 'scale-90 translate-y-8 opacity-0'}`}
      >
        {/* ── Close button ── */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center
            bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
            text-stone-400 hover:text-stone-700 dark:hover:text-stone-200
            transition-all duration-200 hover:scale-110 hover:rotate-90"
        >
          <X size={13} />
        </button>

        {/* ── Avatar ── */}
        <div
          className="w-[84px] h-[84px] rounded-full mx-auto mb-5 flex items-center justify-center
            text-white text-3xl font-serif italic select-none border-[3px]"
          style={{
            background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-h, #e8845a) 100%)',
            borderColor: 'var(--accent-border)',
            boxShadow: '0 0 0 6px var(--accent-bg)',
          }}
        >
          AR
        </div>

        {/* ── Name ── */}
        <h2 className="font-serif text-[1.7rem] tracking-tight text-stone-900 dark:text-stone-50 text-center mb-1 leading-none">
          Aadhish Raj
        </h2>

        {/* ── Typing role ── */}
        <div
          className="text-center text-[14px] mb-5 h-[22px] select-none"
          style={{ color: 'var(--accent)' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {text}
          <span
            className="inline-block w-[2px] h-[14px] ml-[1px] align-middle animate-[blink_0.8s_step-end_infinite]"
            style={{ background: 'var(--accent)' }}
          />
        </div>

        {/* ── Bio ── */}
        <p className="text-[13.5px] text-stone-500 dark:text-stone-400 leading-[1.75] text-center font-light mb-7 px-2">
          A passionate Computer Science student focused on building scalable web applications
          and intelligent systems. Experienced in MERN stack and currently mastering DSA
          with a goal of becoming a high-impact software engineer.
        </p>

        {/* ── Portfolio button ── */}
        <div className="flex justify-center mb-6">
          <a
            href="https://github.com/aadhishraj"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-[14px] px-6 py-2.5 rounded-xl"
          >
            <ExternalLink size={14} />
            View Portfolio
          </a>
        </div>

        {/* ── Divider ── */}
        <div className="border-t border-stone-100 dark:border-stone-800 mb-5" />

        {/* ── Social icons ── */}
        <div className="flex justify-center gap-3">
          {SOCIALS.map(({ Icon, href, label, hoverCls }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? '_self' : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className={`w-10 h-10 rounded-xl flex items-center justify-center
                bg-stone-100 dark:bg-stone-800
                border border-stone-200 dark:border-stone-700
                text-stone-500 dark:text-stone-400
                transition-all duration-200 hover:-translate-y-1.5 hover:shadow-lg
                ${hoverCls}`}
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

      </div>
    </div>
  )
}

/* Keep a default export so existing imports don't break */
export default function DevModal() {
  return null
}
