import { Link, useLocation } from 'react-router-dom'
import { ExternalLink, Menu, Moon, Search, Sun } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import { useI18n } from '@/i18n/LanguageContext'

interface HeaderProps {
  onOpenSearch: () => void
  onToggleMobileMenu: () => void
}

export function Header({ onOpenSearch, onToggleMobileMenu }: HeaderProps) {
  const { theme, toggleTheme } = useTheme()
  const { locale, toggleLocale, ui } = useI18n()
  const location = useLocation()

  const navLinks = [
    { to: '/docs/introduction', label: ui.nav.docs, match: ['/docs/introduction', '/docs/quick-start', '/docs/architecture'] },
    { to: '/docs/components-overview', label: ui.nav.components, match: ['/docs/components-overview', '/components'] },
    { to: '/docs/business-logic', label: ui.nav.logic, match: ['/docs/business-logic', '/docs/core-engines-sdk', '/docs/security-rbac'] },
    { to: '/docs/backend-setup', label: ui.nav.backend, match: ['/docs/backend-'] },
    { to: '/docs/mcp-gateway', label: ui.nav.ai, match: ['/docs/mcp-', '/docs/blueprint-'] },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0b1120]/90">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 lg:px-6">
        {/* Left: Brand & Mobile Toggle */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link to="/" className="flex items-center gap-2.5 font-bold tracking-tight text-slate-900 dark:text-white shrink-0">
            <img
              src="/uiforge-logo.png"
              alt="UIForge Logo"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg object-contain shadow-xs"
            />
            <span className="text-[15px] font-bold">UIForge</span>
            <span className="hidden rounded-md border border-blue-200 bg-blue-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300 sm:inline-block">
              v2.2.1
            </span>
          </Link>

          <nav className="ml-5 hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active = link.match.some((prefix) => location.pathname.startsWith(prefix))
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Right: Live Demo + Search + VI/EN + Theme */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://uiforgedemo.online/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1e40af] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1d4ed8]"
            title="Mở ứng dụng Live Demo (uiforgedemo.online)"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 transition-colors hover:border-blue-400/70 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{ui.searchPlaceholder.slice(0, 24)}…</span>
            <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-blue-300 cursor-pointer"
            title="Switch Language (VI / EN)"
          >
            {locale.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300 cursor-pointer"
            aria-label="Toggle Theme"
            title={theme === 'dark' ? 'Chuyển sang Light Mode' : 'Chuyển sang Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  )
}
