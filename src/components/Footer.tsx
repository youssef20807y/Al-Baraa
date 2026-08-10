import { Phone, MapPin } from 'lucide-react'
import { siteData } from '@/data/siteData'

const Footer = () => {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">{siteData.company.name}</h3>
            <p className="text-primary-300">
              متخصصون في تصميم وتنفيذ المطابخ الألمانية بجودة عالية ودقة في التنفيذ
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              {siteData.navLinks.map((link: { title: string; link: string }) => (
                <li key={link.link}>
                  <a
                    href={link.link}
                    className="text-primary-300 hover:text-gold-400 transition-colors"
                    aria-label={link.title}
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">تواصل معنا</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="text-gold-400 mt-1" size={20} aria-hidden="true" />
                <div>
                  <a
                    href={`tel:${siteData.company.phone}`}
                    className="text-primary-300 hover:text-gold-400 transition-colors"
                  >
                    {siteData.company.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-gold-400 mt-1" size={20} aria-hidden="true" />
                <span className="text-primary-300">
                  المملكة العربية السعودية
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-400 text-sm">
              © {new Date().getFullYear()} {siteData.company.name}. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="/privacy" className="text-primary-400 hover:text-gold-400 transition-colors">
                سياسة الخصوصية
              </a>
              <a href="/terms" className="text-primary-400 hover:text-gold-400 transition-colors">
                الشروط والأحكام
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
