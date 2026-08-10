import { siteData } from '@/data/siteData'
import { Star, Quote, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'

const Reviews = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">آراء عملائنا</h2>
          <p className="section-subtitle">
            ماذا يقول عملاؤنا عن خدماتنا
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {siteData.reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-1 mb-4" role="img" aria-label={`تقييم ${review.rating} من 5 نجوم`}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < review.rating ? 'text-gold-500 fill-gold-500' : 'text-gray-300'}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="text-primary-700 mb-6 leading-relaxed">
                {review.text}
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center text-primary-900 font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-primary-900">{review.name}</h3>
                  <p className="text-sm text-primary-600">{review.location}</p>
                </div>
              </div>

              <Quote className="absolute top-4 right-4 text-primary-200 opacity-50" size={40} aria-hidden="true" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.a
            href={siteData.company.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-900 text-white rounded-lg hover:bg-primary-800 transition-colors font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ExternalLink size={20} aria-hidden="true" />
            عرض باقي التقييمات على Google Maps
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Reviews
