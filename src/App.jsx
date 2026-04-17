import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

import Loader  from './components/Loader'
import Navbar  from './components/Navbar'
import Footer  from './components/Footer'

import Home     from './pages/Home'
import Products from './pages/Products'
import About    from './pages/About'
import Contact  from './pages/Contact'

function AppInner() {
  const [lang, setLang] = useState(() => localStorage.getItem('godfrey-lang') || 'zh')
  const location = useLocation()

  useEffect(() => {
    localStorage.setItem('godfrey-lang', lang)
    document.documentElement.lang = lang === 'zh' ? 'zh-TW' : 'en'
  }, [lang])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Loader />
      <Navbar lang={lang} setLang={setLang} />

      <main style={{ flex: 1 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <Routes location={location}>
              <Route path="/"         element={<Home     lang={lang} />} />
              <Route path="/products" element={<Products lang={lang} />} />
              <Route path="/about"    element={<About    lang={lang} />} />
              <Route path="/contact"  element={<Contact  lang={lang} />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
