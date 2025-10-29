'use client'

import Image from 'next/image'
import { useState } from 'react'
import AuthModal from '@/components/AuthModal'

export default function Navbar() {
  const [authOpen, setAuthOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="container-responsive flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo.svg" alt="Vibe" width={28} height={28} />
            <span className="text-lg font-bold tracking-tight">Vibe Shoes</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a href="#men" className="hover:text-gray-900">Men</a>
            <a href="#women" className="hover:text-gray-900">Women</a>
            <a href="#bestsellers" className="hover:text-gray-900">Best Sellers</a>
            <a href="#about" className="hover:text-gray-900">About</a>
          </nav>
          <div className="flex items-center gap-2">
            <button className="btn-secondary" onClick={() => setAuthOpen(true)}>Sign in</button>
            <a href="#bestsellers" className="btn-primary hidden sm:inline-flex">Shop now</a>
            <button className="md:hidden rounded-md p-2 text-gray-600 hover:bg-gray-100" onClick={() => setAuthOpen(true)} aria-label="Account">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </button>
          </div>
        </div>
      </header>
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}

