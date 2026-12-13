'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { href: '#projects', label: 'Work' },
  { href: '#about', label: 'Approach' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#contact', label: 'Contact' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="site-header">
      <div className="shell header-layout">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">JL</span> Jignesh Lad
        </a>
        <button
          ref={menuButton}
          className="menu-button"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={16} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={16} strokeWidth={1.5} aria-hidden="true" />}
        </button>
        <nav className={open ? 'primary-nav is-open' : 'primary-nav'} id="primary-nav" aria-label="Primary">
          {links.map(({ href, label }) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>
              {label}{href === '#contact' && <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
