'use client'

import { useState } from 'react'
import { Download, CheckCircle, Loader2 } from 'lucide-react'
import FadeIn from './ui/FadeIn'

function GithubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  )
}

export default function CtaSection() {
  const [email, setEmail]     = useState('')
  const [status, setStatus]   = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleWaitlist(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const res  = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setMessage(data.message)
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section className="py-24 px-6 bg-white dark:bg-stone-900/80 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center" aria-hidden>
        <div className="w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </div>

      <div className="relative z-10 max-w-[520px] mx-auto text-center">
        <FadeIn>
          <div className="section-eyebrow justify-center">Get Started</div>
          <h2 className="section-title">
            Start building your<br />
            <em className="font-serif not-italic" style={{ color: 'var(--accent)' }}>knowledge system</em>
          </h2>
          <p className="section-sub mx-auto text-center mb-8">
            Free forever. No account required. Install in 10 seconds.
          </p>

          <div className="flex flex-wrap gap-3 justify-center mb-10">
            <a href="https://chrome.google.com/webstore" target="_blank" rel="noopener noreferrer"
              className="btn-primary text-[15px] px-6 py-3.5">
              <Download size={16} /> Install Extension
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
              className="btn-ghost text-[15px] px-6 py-3.5">
              <GithubIcon /> View on GitHub
            </a>
          </div>

          {/* Waitlist */}
          <div className="card p-5">
            <p className="text-[13px] font-medium text-stone-700 dark:text-stone-300 mb-3">
              Join the waitlist for AI features
            </p>
            <form onSubmit={handleWaitlist} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="flex-1 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                  rounded-xl px-3.5 py-2.5 text-sm text-stone-800 dark:text-stone-200
                  placeholder-stone-400 focus:outline-none focus:border-[var(--accent)]
                  transition-colors duration-200"
              />
              <button type="submit" disabled={status === 'loading'} className="btn-primary px-4 py-2.5 disabled:opacity-60">
                {status === 'loading' ? <Loader2 size={14} className="animate-spin" /> : 'Join'}
              </button>
            </form>

            {status !== 'idle' && status !== 'loading' && (
              <div className={`mt-3 flex items-center gap-2 text-[12.5px] ${status === 'success' ? 'text-emerald-500' : 'text-red-400'}`}>
                {status === 'success' && <CheckCircle size={13} />}
                {message}
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
