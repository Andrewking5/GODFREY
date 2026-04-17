import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Package, Settings, Wrench } from 'lucide-react'
import { BRANDS, STATS, SERVICES } from '../data/products'
import { useCounter } from '../hooks/useCounter'

/* ── Reveal wrapper ── */
function Reveal({ children, delay = 0, direction = 'up' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: direction === 'up' ? 40 : 0,
        x: direction === 'left' ? -40 : direction === 'right' ? 40 : 0,
      }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  )
}

/* ── Stat Card ── */
function StatCard({ value, suffix, label, labelZh, delay }) {
  const { count, ref } = useCounter(value)
  const cardRef = useRef(null)
  const inView  = useInView(cardRef, { once: true })
  return (
    <motion.div
      ref={cardRef}
      className="px-8 py-12 border-r last:border-r-0 text-center group relative overflow-hidden"
      style={{ borderColor: 'var(--border)' }}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
           style={{ background: 'rgba(212,168,83,0.04)' }} />
      <div ref={ref} className="font-inter text-5xl md:text-6xl font-black text-gold mb-3 leading-none">
        {count}{suffix}
      </div>
      <div className="text-xs text-slate-500 tracking-widest uppercase">{label}</div>
      <div className="text-sm text-slate-300 mt-1">{labelZh}</div>
    </motion.div>
  )
}

/* ── Brand Card ── */
function BrandCard({ brand, lang }) {
  return (
    <motion.div
      className="relative flex-shrink-0 w-72 md:w-80 rounded-xl overflow-hidden group border"
      style={{ borderColor: 'var(--border)', background: '#111827' }}
      whileHover={{ y: -8, borderColor: 'rgba(212,168,83,0.5)' }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative h-52 overflow-hidden bg-dark-2">
        <img
          src={brand.img}
          alt={brand.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          onError={e => { e.target.style.display = 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 to-transparent" />
        <div className="absolute top-4 right-4 text-xs font-bold tracking-widest px-3 py-1 rounded-full"
             style={{ background: 'var(--gold)', color: '#0a0a0a' }}>
          {brand.origin}
        </div>
      </div>
      <div className="p-6">
        <div className="font-inter text-xl font-black tracking-widest text-white mb-1">{brand.name}</div>
        <div className="text-xs text-gold tracking-widest uppercase mb-3">{brand.categoryZh}</div>
        <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
          {lang === 'zh' ? brand.desc : brand.descEn}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs text-gold font-medium tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          查看產品 <ArrowRight size={12} />
        </div>
      </div>
    </motion.div>
  )
}

/* ── Showcase Card ── */
function ShowcaseCard({ item, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <motion.div
      key={item.brand}
      ref={ref}
      className="relative rounded-2xl overflow-hidden group border"
      style={{ borderColor: 'var(--border)' }}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -6, borderColor: 'rgba(212,168,83,0.5)' }}
    >
      <div className="h-64 overflow-hidden">
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 p-6">
        <div className="text-xs text-gold tracking-[3px] uppercase mb-1">{item.brand}</div>
        <div className="text-lg font-black text-white mb-2">{item.title}</div>
        <div className="text-sm text-slate-300 leading-relaxed">{item.desc}</div>
      </div>
    </motion.div>
  )
}

/* ── Service Card ── */
const ICONS = { Package, Settings, Wrench }
function ServiceCard({ service, delay, lang }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon   = ICONS[service.icon]
  return (
    <motion.div
      ref={ref}
      className="p-10 border rounded-xl relative overflow-hidden group"
      style={{ borderColor: 'var(--border)', background: '#111827' }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ borderColor: 'rgba(212,168,83,0.5)', y: -4 }}
    >
      <div className="absolute bottom-0 left-0 h-0.5 bg-gold w-0 group-hover:w-full transition-all duration-500" />
      <div className="text-xs font-inter text-gold tracking-[4px] mb-6">{service.no}</div>
      <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
           style={{ background: 'var(--gold-dim)', border: '1px solid var(--border)' }}>
        <Icon size={20} className="text-gold" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3">
        {lang === 'zh' ? service.title : service.titleEn}
      </h3>
      <p className="text-sm text-slate-400 leading-loose">{service.desc}</p>
    </motion.div>
  )
}

/* ══ HOME PAGE ══════════════════════════════════ */
export default function Home({ lang }) {
  const trackRef = useRef(null)
  const t = (zh, en) => lang === 'zh' ? zh : en

  /* Drag scroll on brand track */
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    let down = false, startX, scrollLeft
    const md = e => { down = true; el.style.cursor = 'grabbing'; startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft }
    const mu = () => { down = false; el.style.cursor = 'grab' }
    const mm = e => { if (!down) return; e.preventDefault(); el.scrollLeft = scrollLeft - (e.pageX - el.offsetLeft - startX) * 1.5 }
    el.addEventListener('mousedown', md)
    el.addEventListener('mouseup', mu)
    el.addEventListener('mouseleave', mu)
    el.addEventListener('mousemove', mm)
    return () => { el.removeEventListener('mousedown', md); el.removeEventListener('mouseup', mu); el.removeEventListener('mouseleave', mu); el.removeEventListener('mousemove', mm) }
  }, [])

  return (
    <>
      {/* ═══ HERO ══════════════════════════════════════ */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* 官網真實照片：ROLLMAC 機械 */}
        <img
          src="/images/hero.jpg"
          alt="ROLLMAC 機械設備"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.22)' }}
        />
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-0"
             style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(212,168,83,0.07) 0%, transparent 65%)' }} />

        <div className="relative z-10 text-center max-w-5xl px-8">
          <motion.div
            className="inline-block text-xs tracking-[6px] uppercase border rounded-full px-5 py-2 mb-12 text-gold"
            style={{ borderColor: 'var(--border)' }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t('台灣合成皮革設備 · 原料專業代理商', 'Taiwan Synthetic Leather Equipment Specialist')}
          </motion.div>

          <motion.h1
            className="font-inter font-black text-white leading-none mb-6"
            style={{ fontSize: 'clamp(4rem, 12vw, 9rem)', letterSpacing: '-3px' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="text-shimmer">GOD</span>FREY
          </motion.h1>

          <motion.p
            className="text-slate-400 tracking-[5px] uppercase mb-14"
            style={{ fontSize: 'clamp(0.75rem, 2vw, 1rem)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            {t('鳳儀斯坦德貿易有限公司 · Since 1989', 'Godfrey Trading Co., Ltd. · Since 1989')}
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-3 px-8 py-4 font-bold text-sm tracking-widest uppercase rounded-lg transition-all duration-300"
              style={{ background: 'var(--gold)', color: '#0a0a0a' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--gold-light)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--gold)'}
            >
              {t('探索產品', 'Explore Products')} <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-widest uppercase rounded-lg border text-slate-200 transition-all duration-300 hover:border-gold hover:text-gold"
              style={{ borderColor: 'var(--border)' }}
            >
              {t('聯絡我們', 'Contact Us')}
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-[10px] tracking-[4px] text-slate-600 uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent scroll-line" />
        </motion.div>
      </section>

      {/* ═══ STATS ═════════════════════════════════════ */}
      <section className="border-y" style={{ background: '#111827', borderColor: 'var(--border)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[rgba(212,168,83,0.2)]">
            {STATS.map((s, i) => (
              <StatCard key={s.label} {...s} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STORY ══════════════════════════════════════ */}
      <section className="py-36 px-10 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <Reveal direction="left">
            <div className="section-tag">{t('品牌故事', 'Our Story')}</div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              {t('三十五年深耕', 'Three Decades of')} <br />
              <span className="text-shimmer">{t('合成皮革產業', 'Leather Industry')}</span>
            </h2>
            <p className="text-slate-400 leading-loose mb-10 max-w-lg">
              {t(
                '鳳儀斯坦德自1989年創立，專注於合成皮革機械設備與原料的代理與進口。代理 ROLLMAC 機械、UNGRICHT 壓花輪等歐洲頂尖品牌，提供台灣合成皮革產業最完整的設備與原料解決方案。',
                'Founded in 1989, Godfrey Trading specializes in synthetic leather machinery and raw materials. Representing ROLLMAC and UNGRICHT, we deliver complete equipment and material solutions for Taiwan\'s synthetic leather industry.'
              )}
            </p>
            <div className="flex gap-8 flex-wrap">
              {[['1989', 'FOUNDED'], ['TWN', 'TAIWAN'], ['B2B', 'INDUSTRY']].map(([v, l]) => (
                <div key={l}>
                  <div className="font-inter text-3xl font-black text-gold">{v}</div>
                  <div className="text-xs tracking-[3px] text-slate-500 uppercase mt-1">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <div className="relative h-[440px] rounded-2xl overflow-hidden">
              {/* 官網真實照片：UNGRICHT 壓花輪 */}
              <img
                src="/images/profile2.jpg"
                alt="UNGRICHT 壓花輪"
                className="w-full h-full object-cover"
                style={{ filter: 'brightness(0.65)' }}
                loading="lazy"
              />
              <div className="absolute inset-0"
                   style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.75) 0%, transparent 60%)' }} />
              <div className="absolute bottom-8 left-8 text-white">
                <div className="text-xs tracking-[3px] text-gold uppercase mb-1">UNGRICHT</div>
                <div className="text-xl font-black">壓花輪 / 壓花板</div>
                <div className="text-sm text-slate-300 mt-1">德國精密製造</div>
              </div>
              <div className="absolute top-8 right-8 float-anim px-5 py-4 rounded-xl text-center"
                   style={{ background: 'var(--gold)', color: '#0a0a0a' }}>
                <div className="text-xs font-bold tracking-widest mb-1">SINCE</div>
                <div className="font-inter text-2xl font-black leading-none">35</div>
                <div className="text-xs font-bold mt-1">YEARS</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ PRODUCTS (官網真實圖片 showcase) ════════════ */}
      <section className="py-24 px-10 md:px-16" style={{ background: '#111827' }}>
        <div className="max-w-7xl mx-auto mb-12">
          <Reveal>
            <div className="section-tag">{t('主力產品', 'Key Products')}</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              {t('代理', '')}<span className="text-shimmer">{t('歐洲頂尖', 'European')}</span>{t('品牌', ' Brands')}
            </h2>
            <p className="text-slate-400 max-w-xl">
              {t('ROLLMAC 機械 · UNGRICHT 壓花輪 · 合成皮革原料配件', 'ROLLMAC Machinery · UNGRICHT Embossing · Synthetic Leather Materials')}
            </p>
          </Reveal>
        </div>

        {/* 3 大產品展示區（官網真實照片） */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { img: '/images/hero.jpg',     brand: 'ROLLMAC',     title: '輥壓機械設備',    desc: '代理進口 ROLLMAC 機械，適用合成皮革壓延加工。' },
            { img: '/images/profile2.jpg', brand: 'UNGRICHT',    title: '壓花輪 / 壓花板', desc: '德國精密製造，各式紋路壓印，適用合成皮革表面加工。' },
            { img: '/images/profile3.jpg', brand: '合成皮革成品', title: '原料 · 配件 · 成品', desc: '提供化工原料、離形紙、轉寫膜等完整合成皮革配件。' },
          ].map((item, i) => (
            <ShowcaseCard key={item.brand} item={item} index={i} />
          ))}
        </div>

        {/* Horizontal scroll for all brands */}
        <div className="max-w-7xl mx-auto mb-6">
          <div className="text-xs text-slate-500 tracking-widest uppercase mb-4">
            {t('← 拖曳查看更多品牌 →', '← Drag to explore brands →')}
          </div>
        </div>
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto pb-4 px-10 md:px-16 select-none -mx-10 md:-mx-16"
          style={{ scrollbarWidth: 'none', cursor: 'grab' }}
        >
          {BRANDS.map((brand) => (
            <Link key={brand.id} to={`/products?brand=${brand.id}`}>
              <BrandCard brand={brand} lang={lang} />
            </Link>
          ))}
          <div className="flex-shrink-0 w-4" />
        </div>

        <div className="text-center mt-10">
          <Link
            to="/products"
            className="inline-flex items-center gap-3 px-8 py-3 border text-sm tracking-widest uppercase rounded-lg text-slate-300 transition-all hover:border-gold hover:text-gold"
            style={{ borderColor: 'var(--border)' }}
          >
            {t('查看所有產品', 'View All Products')} <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ═══ SERVICES ═══════════════════════════════════ */}
      <section className="py-36 px-10 md:px-16">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="section-tag">{t('服務', 'Services')}</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-16">
              {t('我們提供的', '')}<span className="text-shimmer">{t('專業服務', 'Professional Services')}</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.no} service={s} delay={i * 0.1} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ════════════════════════════════════════ */}
      <section
        className="py-36 px-10 md:px-16 text-center border-t"
        style={{ background: '#111827', borderColor: 'var(--border)' }}
      >
        <Reveal>
          <div className="w-16 h-px mx-auto mb-10" style={{ background: 'var(--gold)' }} />
          <div className="section-tag justify-center mb-4">{t('立即諮詢', 'Get In Touch')}</div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5">
            {t('需要設備或原料諮詢？', 'Need Equipment or Material Consultation?')}
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-12 leading-loose">
            {t(
              '我們的專業團隊隨時為您提供合成皮革設備、原料選型建議與報價服務。',
              'Our expert team is ready to advise on synthetic leather equipment, materials, and quotations.'
            )}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-10 py-5 font-bold text-sm tracking-widest uppercase rounded-lg transition-all duration-300"
              style={{ background: 'var(--gold)', color: '#0a0a0a' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--gold-light)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--gold)'}
            >
              {t('立即詢價', 'Get a Quote')} <ArrowRight size={16} />
            </Link>
            <a
              href="tel:0228222880"
              className="inline-flex items-center gap-3 px-10 py-5 border text-sm tracking-widest uppercase rounded-lg text-slate-200 hover:border-gold hover:text-gold transition-all duration-300"
              style={{ borderColor: 'var(--border)' }}
            >
              📞 02-2822-2880
            </a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
