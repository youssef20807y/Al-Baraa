import { useState } from 'react'
import { siteData } from '@/data/siteData'
import Button from './Button'
import { Phone, MessageCircle, Navigation, Share2, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState<{
    name: string
    phone: string
    kitchenType: string
    area: string
    budget: string
    message: string
  }>({
    name: '',
    phone: '',
    kitchenType: '',
    area: '',
    budget: '',
    message: '',
  })

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Construct WhatsApp message with all form data
    const message = `
🏠 *طلب تصميم مطبخ جديد*

👤 *الاسم:* ${formData.name}
📱 *رقم الهاتف:* ${formData.phone}
🍳 *نوع المطبخ:* ${formData.kitchenType || 'لم يحدد'}
📐 *المساحة:* ${formData.area || 'لم يحدد'} متر مربع
💰 *الميزانية:* ${formData.budget || 'لم يحدد'}
📝 *الرسالة:* ${formData.message || 'لا توجد رسالة إضافية'}

---
*تم الإرسال من موقع البراء للمطابخ الألمانية*
    `.trim()

    // Open WhatsApp with the message
    const whatsappUrl = `https://wa.me/${siteData.company.phoneFull.replace('+', '')}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      kitchenType: '',
      area: '',
      budget: '',
      message: '',
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  }

  return (
    <section className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">تواصل معنا</h2>
          <p className="section-subtitle">
            نحن هنا لمساعدتك في تصميم مطبخك المثالي
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-primary-900 mb-6">
                معلومات التواصل
              </h3>
              
              <motion.a
                href={`tel:${siteData.company.phone}`}
                className="flex items-center gap-4 p-6 bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-white/20 mb-4 group"
                variants={itemVariants}
                whileHover={{ x: 10, scale: 1.02 }}
              >
                <motion.div
                  className="p-3 bg-gradient-to-br from-gold-100 to-gold-200 rounded-xl text-gold-600 group-hover:from-gold-500 group-hover:to-gold-600 group-hover:text-white transition-all"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  aria-hidden="true"
                >
                  <Phone size={24} aria-hidden="true" />
                </motion.div>
                <div>
                  <h4 className="font-bold text-primary-900 group-hover:text-gold-600 transition-colors">اتصل الآن</h4>
                  <p className="text-lg text-primary-600">{siteData.company.phone}</p>
                </div>
              </motion.a>

              <motion.a
                href={siteData.company.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-gradient-to-r from-green-50 to-green-100/80 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-green-200 mb-4 group"
                variants={itemVariants}
                whileHover={{ x: 10, scale: 1.02 }}
              >
                <motion.div
                  className="p-3 bg-gradient-to-br from-green-400 to-green-500 rounded-xl text-white"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  aria-hidden="true"
                >
                  <MessageCircle size={24} aria-hidden="true" />
                </motion.div>
                <div>
                  <h4 className="font-bold text-primary-900 group-hover:text-green-600 transition-colors">واتساب</h4>
                  <p className="text-lg text-primary-600">{siteData.company.phone}</p>
                </div>
              </motion.a>

              <motion.a
                href={siteData.company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-white/20 mb-4 group"
                variants={itemVariants}
                whileHover={{ x: 10, scale: 1.02 }}
              >
                <motion.div
                  className="p-3 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl text-primary-900 group-hover:from-primary-500 group-hover:to-primary-600 group-hover:text-white transition-all"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  aria-hidden="true"
                >
                  <Navigation size={24} aria-hidden="true" />
                </motion.div>
                <div>
                  <h4 className="font-bold text-primary-900 group-hover:text-primary-600 transition-colors">احصل على الاتجاهات</h4>
                  <p className="text-sm text-primary-600">موقعنا على الخريطة</p>
                </div>
              </motion.a>

              <motion.button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: siteData.company.name,
                      url: window.location.href,
                    })
                  }
                }}
                className="flex items-center gap-4 p-6 bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-white/20 w-full group"
                variants={itemVariants}
                whileHover={{ x: 10, scale: 1.02 }}
              >
                <motion.div
                  className="p-3 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl text-primary-900 group-hover:from-primary-500 group-hover:to-primary-600 group-hover:text-white transition-all"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  aria-hidden="true"
                >
                  <Share2 size={24} aria-hidden="true" />
                </motion.div>
                <div>
                  <h4 className="font-bold text-primary-900 group-hover:text-primary-600 transition-colors">شارك الموقع</h4>
                  <p className="text-sm text-primary-600">شارك مع أصدقائك</p>
                </div>
              </motion.button>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-primary-900 mb-6">
                اطلب تصميم مطبخك
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  <label htmlFor="name" className="block text-sm font-medium text-primary-700 mb-2">
                    الاسم *
                  </label>
                  <motion.input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-primary-300 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    placeholder="أدخل اسمك"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  <label htmlFor="phone" className="block text-sm font-medium text-primary-700 mb-2">
                    رقم الهاتف *
                  </label>
                  <motion.input
                    id="phone"
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-primary-300 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    placeholder="05xxxxxxxx"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 }}
                >
                  <label htmlFor="kitchenType" className="block text-sm font-medium text-primary-700 mb-2">
                    نوع المطبخ
                  </label>
                  <motion.select
                    id="kitchenType"
                    name="kitchenType"
                    value={formData.kitchenType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-primary-300 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <option value="">اختر نوع المطبخ</option>
                    <option value="modern">عصري</option>
                    <option value="german">ألماني</option>
                    <option value="classic">كلاسيكي</option>
                    <option value="custom">مخصص</option>
                  </motion.select>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.7 }}
                >
                  <label htmlFor="area" className="block text-sm font-medium text-primary-700 mb-2">
                    المساحة التقريبية (متر مربع)
                  </label>
                  <motion.input
                    id="area"
                    type="text"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-primary-300 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    placeholder="مثال: 20"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.8 }}
                >
                  <label htmlFor="budget" className="block text-sm font-medium text-primary-700 mb-2">
                    الميزانية (اختياري)
                  </label>
                  <motion.input
                    id="budget"
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-primary-300 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    placeholder="مثال: 50,000 ريال"
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.9 }}
                >
                  <label htmlFor="message" className="block text-sm font-medium text-primary-700 mb-2">
                    الرسالة
                  </label>
                  <motion.textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-primary-300 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all resize-none bg-white/50 backdrop-blur-sm"
                    placeholder="أخبرنا عن متطلباتك..."
                    whileFocus={{ scale: 1.02 }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1.0 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button type="submit" variant="gold" fullWidth className="gap-2">
                      <Send size={20} aria-hidden="true" />
                      إرسال الطلب
                    </Button>
                  </motion.div>
                </motion.div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
