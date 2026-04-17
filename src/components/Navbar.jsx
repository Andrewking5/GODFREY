import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/',         label: '首頁',   labelEn: 'Home' },
  { to: '/products', label: '產品',   labelEn: 'Products' },
  { to: '/about',    label: '關於我們', labelEn: 'About' },
  { to: '/contact',  label: '聯絡我們', labelEn: 'Contact' },
]

export default function Navbar({ lang, setLang }) {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  const t = (zh, en) => lang === 'zh' ? zh : en

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-20 flex items-center justify-between px-10 md:px-16 transition-all duration-500 ${
          scrolled ? 'glass' : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <Link to="/" className="font-inter text-xl font-black tracking-[4px] text-gold">
          GODFREY<span className="text-slate-300 font-light"> TRADING</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map(({ to, label, labelEn }) => {
            const active = location.pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={`relative text-xs tracking-[3px] uppercase transition-colors duration-300 group
                  ${active ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                {t(label, labelEn)}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300
                    ${active ? 'w-full' : 'w-0 group-hover:w-full'}`}
                />
              </Link>
            )
          })}

          {/* Lang toggle */}
          <div className="flex gap-1 ml-4">
            {['zh', 'en'].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 text-xs rounded-full border transition-all duration-300 ${
                  lang === l
                    ? 'border-gold text-gold'
                    : 'border-slate-700 text-slate-500 hover:border-slate-400'
                }`}
              >
                {l === 'zh' ? '中' : 'EN'}
              </button>
            ))}
          </div>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden text-slate-300 hover:text-gold transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10"
            style={{ background: '#0a0a0a' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {links.map(({ to, label, labelEn }, i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to={to}
                  className="text-3xl font-bold tracking-widest text-slate-200 hover:text-gold transition-colors"
                >
                  {t(label, labelEn)}
                </Link>
              </motion.div>
            ))}
            <div className="flex gap-3 mt-4">
              {['zh', 'en'].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-4 py-2 text-sm rounded-full border transition-all ${
                    lang === l ? 'border-gold text-gold' : 'border-slate-700 text-slate-500'
                  }`}
                >
                  {l === 'zh' ? '中文' : 'English'}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
