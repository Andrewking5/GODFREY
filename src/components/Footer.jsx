import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Printer, Globe, Clock } from 'lucide-react'

const links = [
  { to: '/', label: '首頁' },
  { to: '/products', label: '產品目錄' },
  { to: '/about', label: '關於我們' },
  { to: '/contact', label: '聯絡我們' },
]

const contact = [
  { icon: MapPin,   text: '台北市松山區塔悠路15號13樓' },
  { icon: Phone,    text: '02-2822-2880' },
  { icon: Printer,  text: '02-2822-2886' },
  { icon: Mail,     text: 'feoffee.a01@msa.hinet.net' },
  { icon: Globe,    text: '86-571-8825-4465（中國）' },
  { icon: Clock,    text: '週一～週五 09:00 ~ 18:00' },
]

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-7xl mx-auto px-10 md:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="font-inter text-2xl font-black tracking-[4px] text-gold mb-5">
              GODFREY<span className="text-slate-400 font-light"> TRADING</span>
            </div>
            <p className="text-sm text-slate-500 leading-loose max-w-xs">
              鳳儀斯坦德貿易有限公司，自1989年深耕台灣工業設備代理。
              代理 ANCAPLAST、ROLLMAC、UNGRICHT、ORSA 等頂尖品牌。
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs tracking-[4px] uppercase text-gold mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {links.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="text-sm text-slate-500 hover:text-slate-200 transition-colors duration-200"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[4px] uppercase text-gold mb-6">Contact</h4>
            <div className="flex flex-col gap-3">
              {contact.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3 text-sm text-slate-500">
                  <Icon size={14} className="mt-0.5 flex-shrink-0 text-gold opacity-70" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600 border-t"
          style={{ borderColor: 'var(--border)' }}
        >
          <span>© 2025 鳳儀斯坦德貿易有限公司 版權所有</span>
          <span className="font-inter tracking-widest" style={{ color: 'var(--border)' }}>
            GODFREY TRADING CO., LTD.
          </span>
        </div>
      </div>
    </footer>
  )
}
