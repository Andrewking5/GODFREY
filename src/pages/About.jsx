import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { TIMELINE, SERVICES } from '../data/products'
import PageHero from '../components/PageHero'

function Reveal({ children, delay = 0, direction = 'up' }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: direction === 'up' ? 30 : 0, x: direction === 'left' ? -30 : direction === 'right' ? 30 : 0 }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  )
}

function TimelineItem({ item, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      className={`relative flex gap-8 md:gap-16 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      {/* Content */}
      <div className={`flex-1 pb-16 ${isEven ? 'text-right' : 'text-left'}`}>
        <div className="font-inter text-3xl font-black text-gold mb-2">{item.year}</div>
        <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
        <p className="text-sm text-slate-400 leading-loose">{item.desc}</p>
      </div>

      {/* Center dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className="w-4 h-4 rounded-full border-2 z-10"
          style={{ background: '#0a0a0a', borderColor: 'var(--gold)' }}
        />
        <div className="flex-1 w-px" style={{ background: 'var(--border)' }} />
      </div>

      {/* Spacer (other side) */}
      <div className="flex-1" />
    </motion.div>
  )
}

export default function About({ lang }) {
  const t = (zh, en) => lang === 'zh' ? zh : en

  return (
    <>
      <PageHero
        tag="About"
        title={t('關於我們', 'About Us')}
        subtitle="Godfrey Trading Co., Ltd. — Since 1989"
        img="https://images.unsplash.com/photo-1565791380713-1756b9a05343?w=1400&q=80"
      />

      {/* ── Mission ── */}
      <section className="py-32 px-10 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <Reveal direction="left">
            <div className="section-tag">{t('公司使命', 'Our Mission')}</div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8">
              {t('以精密為本，', 'Precision as Foundation,')} <br />
              <span className="text-shimmer">{t('以信賴為基', 'Trust as Cornerstone')}</span>
            </h2>
            <p className="text-slate-400 leading-loose mb-6">
              {t(
                '鳳儀斯坦德貿易有限公司成立於1989年，專注於工業機械設備的代理與進口。三十五年來，我們持續引進歐洲頂尖品牌，以專業知識與完善服務，成為台灣製造業最可信賴的設備夥伴。',
                'Founded in 1989, Godfrey Trading specializes in importing industrial machinery. For 35 years, we have brought in Europe\'s finest brands, becoming the most trusted equipment partner for Taiwan\'s manufacturing industry.'
              )}
            </p>
            <p className="text-slate-400 leading-loose">
              {t(
                '我們相信，卓越的設備是製造業成功的基石。透過嚴格的品質把關與深厚的技術積累，我們為客戶提供不只是設備，更是全程的技術支援與售後保障。',
                'We believe excellent equipment is the foundation of manufacturing success. Through rigorous quality control and deep technical expertise, we provide not just equipment, but comprehensive support and after-sales assurance.'
              )}
            </p>
          </Reveal>

          {/* Stats panel */}
          <Reveal direction="right" delay={0.15}>
            <div
              className="rounded-2xl p-10 border relative overflow-hidden"
              style={{ background: '#111827', borderColor: 'var(--border)' }}
            >
              <div className="absolute inset-0 grid-bg-sm opacity-40" />
              <div className="relative">
                <div className="font-inter text-8xl font-black text-center mb-4 leading-none" style={{ color: 'rgba(212,168,83,0.12)' }}>35</div>
                <div className="text-center mb-10">
                  <div className="text-gold tracking-[4px] uppercase text-sm font-medium">Years of Excellence</div>
                  <div className="text-slate-500 text-sm mt-1">1989 — 2024</div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    ['4', t('國際品牌', 'Int\'l Brands')],
                    ['10+', t('產品類別', 'Categories')],
                    ['B2B', t('企業服務', 'B2B Service')],
                    ['TWN', t('台灣在地', 'Taiwan Based')],
                  ].map(([v, l]) => (
                    <div key={l} className="p-4 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                      <div className="font-inter text-2xl font-black text-gold">{v}</div>
                      <div className="text-xs text-slate-500 mt-1">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-24 px-10 md:px-16" style={{ background: '#111827' }}>
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="section-tag justify-center">{t('發展歷程', 'History')}</div>
            <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-20">
              {t('品牌', '')}<span className="text-shimmer">{t('發展歷程', 'Our Journey')}</span>
            </h2>
          </Reveal>
          <div>
            {TIMELINE.map((item, i) => (
              <TimelineItem key={item.year} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="py-32 px-10 md:px-16">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="section-tag">{t('服務項目', 'Services')}</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-16">
              {t('我們的', '')}<span className="text-shimmer">{t('專業服務', 'Professional Services')}</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { no:'01', title:'產品代理進口', titleEn:'Import & Distribution', desc:'直接與原廠合作，確保正品品質。提供完整設備規格書、技術文件及進口通關協助，一站式解決採購需求。' },
              { no:'02', title:'技術諮詢選型', titleEn:'Technical Consulting', desc:'資深工程師評估客戶生產需求，提供最適合的設備選型建議，確保投資效益最大化。' },
              { no:'03', title:'安裝調試服務', titleEn:'Installation & Setup', desc:'專業技術團隊到廠安裝、調試設備，確保設備達到最佳運作狀態，並提供操作人員培訓。' },
              { no:'04', title:'售後維修保養', titleEn:'After-Sales Support', desc:'建立完善售後服務體系，提供定期保養計畫與緊急故障維修，最小化設備停機損失。' },
              { no:'05', title:'零件快速供應', titleEn:'Parts Supply', desc:'備有常用零件庫存，提供快速零件供應服務，縮短等待時間，保持生產線持續運作。' },
              { no:'06', title:'客製化解決方案', titleEn:'Custom Solutions', desc:'針對特殊生產需求提供客製化設備配置，協助規劃整廠設備，打造最優化的生產環境。' },
            ].map((s, i) => {
              const ref    = useRef(null)
              const inView = useInView(ref, { once: true, margin: '-40px' })
              return (
                <motion.div
                  key={s.no}
                  ref={ref}
                  className="p-10 rounded-xl border group relative overflow-hidden"
                  style={{ borderColor: 'var(--border)', background: '#111827' }}
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                  whileHover={{ y: -4, borderColor: 'rgba(212,168,83,0.4)' }}
                >
                  <div className="absolute bottom-0 left-0 h-0.5 bg-gold w-0 group-hover:w-full transition-all duration-500" />
                  <div className="text-xs font-inter text-gold tracking-[4px] mb-5">{s.no}</div>
                  <h3 className="text-lg font-bold text-white mb-3">{t(s.title, s.titleEn)}</h3>
                  <p className="text-sm text-slate-400 leading-loose">{s.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Offices ── */}
      <section className="py-24 px-10 md:px-16" style={{ background: '#111827' }}>
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="section-tag">{t('辦公地點', 'Offices')}</div>
            <h2 className="text-4xl font-black text-white mb-12">{t('辦公地點', 'Our Offices')}</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Taiwan */}
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--border)' }}>
              <div className="relative h-48">
                <img
                  src="https://images.unsplash.com/photo-1470004914212-05527e49370b?w=800&q=80"
                  alt="Taipei"
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.35)' }}
                />
                <div className="absolute inset-0 flex items-end p-6">
                  <div>
                    <div className="text-xs tracking-[3px] text-gold uppercase mb-1">TAIWAN HQ</div>
                    <div className="text-xl font-black text-white">台灣總部</div>
                  </div>
                </div>
              </div>
              <div className="p-8 space-y-3" style={{ background: '#1f2937' }}>
                {[
                  ['📍', '台北市松山區塔悠路15號13樓'],
                  ['📞', '02-2822-2880'],
                  ['📠', '02-2822-2886'],
                  ['✉️', 'feoffee.a01@msa.hinet.net'],
                  ['⏰', '週一～週五 09:00 ~ 18:00'],
                ].map(([icon, text]) => (
                  <div key={text} className="flex items-start gap-3 text-sm text-slate-400">
                    <span className="flex-shrink-0">{icon}</span>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* China */}
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--border)' }}>
              <div className="relative h-48">
                <img
                  src="https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80"
                  alt="Hangzhou"
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.3)' }}
                />
                <div className="absolute inset-0 flex items-end p-6">
                  <div>
                    <div className="text-xs tracking-[3px] text-gold uppercase mb-1">CHINA OFFICE</div>
                    <div className="text-xl font-black text-white">中國辦事處</div>
                  </div>
                </div>
              </div>
              <div className="p-8 space-y-3" style={{ background: '#1f2937' }}>
                {[
                  ['📍', '中國浙江省杭州市'],
                  ['📞', '86-571-8825-4465'],
                ].map(([icon, text]) => (
                  <div key={text} className="flex items-start gap-3 text-sm text-slate-400">
                    <span className="flex-shrink-0">{icon}</span>
                    <span>{text}</span>
                  </div>
                ))}
                <div className="mt-6 p-4 rounded-lg text-sm text-slate-400 leading-loose" style={{ background: 'rgba(212,168,83,0.05)', border: '1px solid var(--border)' }}>
                  提供中國大陸客戶在地服務，協助兩岸工業設備採購與技術諮詢。
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
