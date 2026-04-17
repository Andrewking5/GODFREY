import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Printer, Mail, Globe, Clock, CheckCircle, Send } from 'lucide-react'
import PageHero from '../components/PageHero'

const PRODUCTS = [
  { value: 'ancaplast', label: 'ANCAPLAST — 塑膠機械' },
  { value: 'rollmac',   label: 'ROLLMAC — 輥壓設備' },
  { value: 'ungricht',  label: 'UNGRICHT — 液壓設備' },
  { value: 'orsa',      label: 'ORSA — 工業設備' },
  { value: 'accessories', label: '工業配件 / 零組件' },
  { value: 'other',    label: '其他（請於留言說明）' },
]

const CONTACT_INFO = [
  { Icon: MapPin,  label: '地址', value: '台北市松山區塔悠路15號13樓' },
  { Icon: Phone,   label: '電話', value: '02-2822-2880',  href: 'tel:0228222880' },
  { Icon: Printer, label: '傳真', value: '02-2822-2886' },
  { Icon: Mail,    label: 'Email', value: 'feoffee.a01@msa.hinet.net', href: 'mailto:feoffee.a01@msa.hinet.net' },
  { Icon: Globe,   label: '中國辦事處', value: '86-571-8825-4465' },
  { Icon: Clock,   label: '營業時間', value: '週一～週五 09:00 ~ 18:00' },
]

function Field({ label, children, error }) {
  return (
    <div>
      <label className="block text-xs tracking-[3px] uppercase text-slate-500 mb-2">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            className="text-red-400 text-xs mt-1.5"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = `w-full px-4 py-3.5 rounded-lg text-sm text-white outline-none transition-all duration-200
  bg-[#1f2937] border focus:border-gold`
const inputStyle = { borderColor: 'var(--border)' }

export default function Contact({ lang }) {
  const [form, setForm]     = useState({ name:'', company:'', email:'', phone:'', product:'', message:'' })
  const [errors, setErrors] = useState({})
  const [sent, setSent]     = useState(false)
  const [sending, setSending] = useState(false)

  const t = (zh, en) => lang === 'zh' ? zh : en

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.name.trim() || form.name.trim().length < 2) e.name = '姓名至少需要 2 個字元'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = '請輸入有效的 Email'
    if (!form.message.trim() || form.message.trim().length < 10) e.message = '需求說明至少需要 10 個字元'
    return e
  }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setSending(true)
    await new Promise(r => setTimeout(r, 1600))
    setSending(false)
    setSent(true)
  }

  return (
    <>
      <PageHero
        tag="Contact"
        title={t('聯絡我們', 'Contact Us')}
        subtitle={t('專業諮詢 · 快速報價 · 完善服務', 'Expert Consultation · Fast Quotation · Full Support')}
        img="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80"
      />

      <div className="py-28 px-10 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* Left — Info */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-black text-white mb-4">{t('讓我們為您服務', 'Let Us Serve You')}</h2>
            <p className="text-slate-400 leading-loose mb-10">
              {t(
                '無論是產品諮詢、設備選型或是報價需求，我們的專業團隊都將在最短時間內回覆您。',
                'Whether product consultation, equipment selection, or quotation — our team will respond promptly.'
              )}
            </p>

            <div className="space-y-5 mb-10">
              {CONTACT_INFO.map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(212,168,83,0.1)', border: '1px solid var(--border)' }}
                  >
                    <Icon size={15} className="text-gold" />
                  </div>
                  <div>
                    <div className="text-xs tracking-[2px] text-gold uppercase mb-0.5">{label}</div>
                    {href
                      ? <a href={href} className="text-sm text-slate-400 hover:text-slate-200 transition-colors">{value}</a>
                      : <span className="text-sm text-slate-400">{value}</span>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Product tags */}
            <div
              className="p-6 rounded-xl border"
              style={{ background: 'rgba(212,168,83,0.04)', borderColor: 'var(--border)' }}
            >
              <div className="text-xs tracking-[3px] text-gold uppercase mb-4">{t('代理品牌', 'Our Brands')}</div>
              <div className="flex flex-wrap gap-2">
                {['ANCAPLAST','ROLLMAC','UNGRICHT','ORSA','射出成型機','液壓設備','塑膠機械','金屬加工'].map(tag => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full border text-slate-400"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div
              className="p-10 rounded-2xl border"
              style={{ background: '#111827', borderColor: 'var(--border)' }}
            >
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    className="text-center py-12"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <CheckCircle size={64} className="text-gold mx-auto mb-6" />
                    <h3 className="text-2xl font-black text-white mb-3">{t('詢價成功！', 'Inquiry Sent!')}</h3>
                    <p className="text-slate-400">
                      {t('感謝您的來信。我們的專業團隊將在 1~2 個工作天內與您聯繫。', 'Thank you. Our team will contact you within 1–2 business days.')}
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={submit}
                    className="space-y-5"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 className="text-xl font-bold text-white mb-6">{t('填寫詢價表單', 'Inquiry Form')}</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label={t('姓名 *', 'Name *')} error={errors.name}>
                        <input
                          className={inputCls}
                          style={inputStyle}
                          placeholder={t('您的姓名', 'Your name')}
                          value={form.name}
                          onChange={e => update('name', e.target.value)}
                        />
                      </Field>
                      <Field label={t('公司名稱', 'Company')}>
                        <input
                          className={inputCls}
                          style={inputStyle}
                          placeholder={t('貴公司名稱', 'Company name')}
                          value={form.company}
                          onChange={e => update('company', e.target.value)}
                        />
                      </Field>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Email *" error={errors.email}>
                        <input
                          type="email"
                          className={inputCls}
                          style={inputStyle}
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={e => update('email', e.target.value)}
                        />
                      </Field>
                      <Field label={t('聯絡電話', 'Phone')}>
                        <input
                          className={inputCls}
                          style={inputStyle}
                          placeholder="02-xxxx-xxxx"
                          value={form.phone}
                          onChange={e => update('phone', e.target.value)}
                        />
                      </Field>
                    </div>

                    <Field label={t('需求產品', 'Product Interest')}>
                      <select
                        className={inputCls}
                        style={{ ...inputStyle, cursor: 'pointer' }}
                        value={form.product}
                        onChange={e => update('product', e.target.value)}
                      >
                        <option value="">{t('請選擇產品類別', 'Select product category')}</option>
                        {PRODUCTS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                      </select>
                    </Field>

                    <Field label={t('需求說明 *', 'Message *')} error={errors.message}>
                      <textarea
                        className={inputCls}
                        style={{ ...inputStyle, resize: 'vertical', minHeight: '130px' }}
                        placeholder={t('請描述您的設備需求、數量、用途等詳細資訊...', 'Describe your equipment needs, quantity, application...')}
                        value={form.message}
                        onChange={e => update('message', e.target.value)}
                      />
                    </Field>

                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full flex items-center justify-center gap-3 py-4 font-bold text-sm tracking-[3px] uppercase rounded-lg transition-all duration-300 disabled:opacity-60"
                      style={{ background: sending ? '#a07830' : 'var(--gold)', color: '#0a0a0a' }}
                    >
                      {sending ? (
                        <>
                          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                          {t('傳送中...', 'Sending...')}
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          {t('送出詢價表單', 'Send Inquiry')}
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}
