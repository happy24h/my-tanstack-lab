import { useState } from 'react'
import { SITE } from '../../constants'

const getActivePath = () => window.location.pathname

function StoreIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a3 3 0 0 1-1 2.236V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8.764A3 3 0 0 1 2 8V7zm2 3.414V19h16v-8.586A3.006 3.006 0 0 1 19 10a3 3 0 0 1-3-1.354A3 3 0 0 1 13.5 10a3 3 0 0 1-2.5-1.323A3 3 0 0 1 8.5 10a3 3 0 0 1-3-1.354A3.006 3.006 0 0 1 4 10.414zM9 14a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v5h-6v-5z" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

function BellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}

export function Header() {
  const [search, setSearch] = useState('')
  const activePath = getActivePath()

  const isActive = (href: string) =>
    href === '/' ? activePath === '/' : activePath.startsWith(href)

  return (
    <header className="sticky top-0 z-50 bg-header">
      <div className="flex items-center gap-4 h-[60px] px-5">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 shrink-0 no-underline group">
          <span className="w-9 h-9 rounded-xl bg-white/95 flex items-center justify-center text-header">
            <StoreIcon />
          </span>
          <span className="font-bold text-base text-white group-hover:opacity-90 transition-opacity">
            {SITE.NAME}
          </span>
        </a>

        {/* Nav */}
        <nav className="hidden sm:flex items-center gap-0.5 flex-1" aria-label="Điều hướng chính">
          {SITE.NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                isActive(link.href)
                  ? 'px-3.5 py-1.5 rounded-full text-sm font-semibold no-underline bg-white text-header'
                  : 'px-3.5 py-1.5 rounded-full text-sm font-medium no-underline text-white/85 hover:text-white hover:bg-white/15 transition-colors'
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 ml-auto shrink-0">

          {/* Search */}
          <div className="relative hidden md:flex items-center">
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-[200px] focus:w-[240px] py-1.5 pl-3.5 pr-9 rounded-full bg-white/95 text-sm text-gray-700 placeholder:text-gray-400 outline-none transition-all duration-200"
            />
            <span className="absolute right-3 text-gray-400 pointer-events-none flex">
              <SearchIcon />
            </span>
          </div>

          {/* Bell */}
          <button
            className="relative w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition-colors border-none bg-transparent cursor-pointer"
            aria-label="Thông báo"
          >
            <BellIcon />
            <span className="absolute top-0.5 right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full px-1 min-w-[15px] text-center leading-snug border-[1.5px] border-header">
              5
            </span>
          </button>

          {/* Avatar */}
          <div
            className="w-9 h-9 rounded-full bg-white/25 border-2 border-white/50 text-white text-sm font-bold flex items-center justify-center cursor-pointer hover:border-white transition-colors select-none"
            aria-label="Tài khoản"
          >
            U
          </div>

        </div>
      </div>
    </header>
  )
}
