import { useState, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { BRANDS } from '../data/products'
import PageHero from '../components/PageHero'

const FILTERS = [
  { id: 'all', label: '全部', labelEn: 'All' },
  ...BRANDS.map(b => ({ id: b.id, label: b.name, labelEn: b.name })),
]

function ProductCard({ product, brand, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className="group rounded-xl overflow-hidden border"
      style={{ borderColor: 'var(--border)', background: '#111827' }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6, borderColor: 'rgba(212,168,83,0.5)' }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <span
          className="absolute top-4 right-4 text-xs font-bold tracking-widest px-3 py-1 rounded-full"
          style={{ background: 'var(--gold)', color: '#0a0a0a' }}
        >
          {brand.name}
        </span>
      </div>

      {/* Body */}
      <div className="p-7">
        <div className="text-xs text-gold tracking-[3px] uppercase mb-2">{brand.category}</div>
        <h3 className="text-lg font-bold text-white mb-3">{product.name}</h3>
        <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">{product.desc}</p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 mt-5 text-xs text-gold tracking-widest uppercase font-medium hover:gap-4 transition-all duration-200"
        >
          詢價 <ArrowRight size={12} />
        </Link>
      </div>
    </motion.div>
  )
}

export default function Products({ lang }) {
  const [params] = useSearchParams()
  const initial  = params.get('brand') || 'all'
  const [filter, setFilter] = useState(initial)

  const t = (zh, en) => lang === 'zh' ? zh : en

  const filtered = filter === 'all'
    ? BRANDS.flatMap(b => b.products.map(p => ({ product: p, brand: b })))
    : BRANDS.filter(b => b.id === filter).flatMap(b => b.products.map(p => ({ product: p, brand: b })))

  return (
    <>
      <PageHero
        tag="Products"
        title={t('產品目錄', 'Product Catalog')}
        subtitle="ANCAPLAST · ROLLMAC · UNGRICHT · ORSA"
        img="/images/hero.jpg"
      />

      <div className="py-24 px-10 md:px-16">
        <div className="max-w-7xl mx-auto">

          {/* Brand overview cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16">
            {BRANDS.map((b) => (
              <motion.button
                key={b.id}
                onClick={() => setFilter(b.id)}
                className="relative rounded-xl overflow-hidden h-36 text-left group border-2 transition-all duration-300"
                style={{ borderColor: filter === b.id ? 'var(--gold)' : 'transparent' }}
                whileHover={{ scale: 1.02 }}
              >
                <img src={b.img} alt={b.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" style={{ filter: 'brightness(0.35)' }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <div className="font-inter font-black tracking-widest text-white text-lg">{b.name}</div>
                  <div className="text-xs text-gold tracking-wider mt-0.5">{b.categoryZh}</div>
                </div>
                {filter === b.id && (
                  <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-gold" />
                )}
              </motion.button>
            ))}
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-3 mb-12">
            {FILTERS.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-5 py-2.5 rounded-full text-xs tracking-[2px] uppercase border transition-all duration-200 ${
                  filter === f.id
                    ? 'text-gold border-gold bg-[rgba(212,168,83,0.08)]'
                    : 'text-slate-500 border-slate-700 hover:border-slate-400 hover:text-slate-300'
                }`}
              >
                {t(f.label, f.labelEn)}
              </button>
            ))}
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.map(({ product, brand }, i) => (
                <ProductCard key={product.id} product={product} brand={brand} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* CTA */}
          <div
            className="mt-24 rounded-2xl p-16 text-center border"
            style={{ background: '#111827', borderColor: 'var(--border)' }}
          >
            <div className="section-tag justify-center mb-4">{t('詢價', 'Inquiry')}</div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              {t('找不到需要的設備？', 'Can\'t find the right equipment?')}
            </h2>
            <p className="text-slate-400 mb-10 max-w-lg mx-auto">
              {t('告訴我們您的需求，我們的專業團隊將為您規劃最適合的解決方案。', 'Tell us your requirements — our team will design the optimal solution for you.')}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-10 py-4 font-bold text-sm tracking-widest uppercase rounded-lg"
              style={{ background: 'var(--gold)', color: '#0a0a0a' }}
            >
              {t('立即詢價', 'Get a Quote')} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
