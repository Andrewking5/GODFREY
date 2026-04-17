import { motion } from 'framer-motion'

export default function PageHero({ tag, title, subtitle, img }) {
  return (
    <section className="relative mt-20 h-72 md:h-96 overflow-hidden">
      {/* Background image */}
      {img && (
        <img
          src={img}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'brightness(0.25)' }}
        />
      )}
      {/* Grid overlay */}
      {!img && <div className="absolute inset-0 bg-dark-1 grid-bg" />}
      {/* Gold gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.4) 60%, transparent 100%)',
        }}
      />

      <div className="relative z-10 h-full flex items-end pb-12 px-10 md:px-16 max-w-7xl mx-auto w-full">
        <div>
          <motion.div
            className="section-tag mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {tag}
          </motion.div>
          <motion.h1
            className="text-4xl md:text-6xl font-black text-white tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              className="text-sm text-slate-400 mt-3 tracking-widest uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  )
}
