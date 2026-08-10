import { siteData } from '@/data/siteData'
import { MapPin, Navigation, Share2, Copy } from 'lucide-react'
import { motion } from 'framer-motion'

const Location = () => {
  const copyAddress = () => {
    navigator.clipboard.writeText(siteData.company.mapsUrl)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  }

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">موقعنا</h2>
          <p className="section-subtitle">
            زورنا في مقرنا الرئيسي
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Map */}
          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <div className="rounded-2xl overflow-hidden shadow-xl h-[400px] lg:h-[500px]">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=39.92%2C21.468%2C39.942%2C21.473&layer=mapnik&marker=21.47075%2C39.93133"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="خريطة موقع البراء للمطابخ الألمانية"
              />
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <motion.a
              href={siteData.company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-primary-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="p-3 bg-primary-100 rounded-lg text-primary-900" aria-hidden="true">
                <MapPin size={24} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-primary-900">فتح في Google Maps</h3>
                <p className="text-sm text-primary-600">عرض الموقع على الخريطة</p>
              </div>
            </motion.a>

            <motion.a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteData.company.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-primary-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="p-3 bg-gold-100 rounded-lg text-gold-600" aria-hidden="true">
                <Navigation size={24} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-primary-900">الحصول على الاتجاهات</h3>
                <p className="text-sm text-primary-600">مسار الوصول إلينا</p>
              </div>
            </motion.a>

            <motion.button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: siteData.company.name,
                    url: siteData.company.mapsUrl,
                  })
                }
              }}
              aria-label="مشاركة الموقع"
              className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-primary-200 w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="p-3 bg-primary-100 rounded-lg text-primary-900" aria-hidden="true">
                <Share2 size={24} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-primary-900">مشاركة الموقع</h3>
                <p className="text-sm text-primary-600">شارك الموقع مع الآخرين</p>
              </div>
            </motion.button>

            <motion.button
              onClick={copyAddress}
              aria-label="نسخ عنوان الموقع"
              className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-primary-200 w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="p-3 bg-gold-100 rounded-lg text-gold-600" aria-hidden="true">
                <Copy size={24} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-primary-900">نسخ العنوان</h3>
                <p className="text-sm text-primary-600">نسخ رابط الموقع</p>
              </div>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Location
