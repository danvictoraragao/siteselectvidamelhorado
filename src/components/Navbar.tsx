import { useEffect, useState } from 'react'
import { Activity, X } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { NAV_LINKS, waLink } from '../lib/constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // trava o scroll do body quando o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const ctaLink = waLink('Olá! Gostaria de agendar uma consulta com a Select Vida.')

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-brand',
          scrolled
            ? 'bg-white/80 backdrop-blur-md border-b border-line shadow-brand-header'
            : 'bg-transparent border-b border-transparent',
        ].join(' ')}
      >
        <div className="max-w-container mx-auto flex h-20 items-center justify-between gap-6 px-6 sm:px-10 lg:px-16">
          {/* Logo */}
          <a
            href="#inicio"
            className={[
              'flex items-center gap-3 font-display text-xl sm:text-2xl font-extrabold tracking-wide transition-colors duration-300',
              scrolled ? 'text-purple-deep' : 'text-white',
            ].join(' ')}
          >
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-gradient">
              <Activity className="h-5 w-5 text-white" />
            </span>
            Select Vida
          </a>

          {/* Nav desktop */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={[
                  'group relative py-1 font-display text-sm font-semibold tracking-wide transition-colors duration-300',
                  scrolled ? 'text-ink-soft hover:text-purple-deep' : 'text-white/80 hover:text-white',
                ].join(' ')}
              >
                {link.label}
                <span
                  className={[
                    'absolute -bottom-0.5 left-0 right-full h-[2px] rounded-full transition-all duration-300 ease-brand group-hover:right-0',
                    scrolled ? 'bg-purple-deep' : 'bg-white',
                  ].join(' ')}
                />
              </a>
            ))}
          </nav>

          {/* CTA desktop */}
          <a
            href={ctaLink}
            target="_blank"
            rel="noopener"
            className="hidden flex-shrink-0 items-center gap-2 rounded-full bg-purple-deep px-6 py-3 font-display text-sm font-bold text-white shadow-brand-md transition-all duration-300 ease-brand hover:-translate-y-0.5 hover:bg-[#4a2459] hover:shadow-brand-lg lg:inline-flex"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            Agendar Consulta
          </a>

          {/* Hambúrguer mobile */}
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 flex-shrink-0 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className={['h-0.5 w-6 rounded-full transition-colors duration-300', scrolled ? 'bg-purple-deep' : 'bg-white'].join(' ')} />
            <span className={['h-0.5 w-6 rounded-full transition-colors duration-300', scrolled ? 'bg-purple-deep' : 'bg-white'].join(' ')} />
            <span className={['h-0.5 w-4 rounded-full transition-colors duration-300', scrolled ? 'bg-purple-deep' : 'bg-white'].join(' ')} />
          </button>
        </div>
      </header>

      {/* Menu mobile — overlay fullscreen, gradiente de marca */}
      <div
        id="mobile-menu"
        className={[
          'fixed inset-0 z-[60] bg-brand-gradient backdrop-blur-sm transition-all duration-500 ease-brand',
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0',
        ].join(' ')}
      >
        <div className="flex h-20 items-center justify-between px-6 sm:px-10">
          <span className="flex items-center gap-3 font-display text-xl font-extrabold tracking-wide text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <Activity className="h-5 w-5 text-white" />
            </span>
            Select Vida
          </span>
          <button onClick={() => setMenuOpen(false)} aria-label="Fechar menu" className="text-white">
            <X className="h-7 w-7" />
          </button>
        </div>

        <nav className="flex h-[calc(100%-5rem)] flex-col items-center justify-center gap-1 px-6">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-center font-display text-3xl font-bold uppercase leading-tight text-white transition-all duration-500 ease-brand sm:text-4xl"
              style={{
                transitionDelay: `${i * 80 + 100}ms`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              {link.label}
            </a>
          ))}

          <a
            href={ctaLink}
            target="_blank"
            rel="noopener"
            onClick={() => setMenuOpen(false)}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 font-display text-xs font-bold uppercase tracking-widest text-white transition-all duration-500 ease-brand hover:bg-white/10"
            style={{
              transitionDelay: `${NAV_LINKS.length * 80 + 100}ms`,
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
            }}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Agendar Consulta
          </a>
        </nav>
      </div>
    </>
  )
}
