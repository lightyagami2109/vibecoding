'use client'

import { useState, useEffect } from 'react'

type AuthModalProps = {
  open: boolean
  onClose: () => void
}

export default function AuthModal({ open, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              {mode === 'signin' ? 'Sign in to Vibe' : 'Create your account'}
            </h3>
            <button aria-label="Close" onClick={onClose} className="rounded-md p-2 hover:bg-gray-50">
              ✕
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-gray-100 p-1 text-sm">
            <button
              onClick={() => setMode('signin')}
              className={`rounded-md py-2 font-medium ${mode === 'signin' ? 'bg-white shadow' : ''}`}
            >
              Sign in
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`rounded-md py-2 font-medium ${mode === 'signup' ? 'bg-white shadow' : ''}`}
            >
              Sign up
            </button>
          </div>

          <form className="mt-6 space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-gray-700">Full name</label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="Alex Doe"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                className="mt-1 w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                className="mt-1 w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
                placeholder="••••••••"
              />
            </div>
            {mode === 'signup' && (
              <div className="text-xs text-gray-500">
                By creating an account you agree to our <a className="underline" href="#">Terms</a> and <a className="underline" href="#">Privacy</a>.
              </div>
            )}
            <button type="button" className="btn-primary w-full">
              {mode === 'signin' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-gray-600">
            {mode === 'signin' ? (
              <span>
                Don&apos;t have an account?{' '}
                <button className="font-semibold text-brand-700 underline" onClick={() => setMode('signup')}>Sign up</button>
              </span>
            ) : (
              <span>
                Already have an account?{' '}
                <button className="font-semibold text-brand-700 underline" onClick={() => setMode('signin')}>Sign in</button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

