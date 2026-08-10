import { siteData } from '@/data/siteData'
import Card from './Card'
import { Award, Clock, ShieldCheck, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  }

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Image */}
          <motion.div className="relative" variants={itemVariants}>
            <motion.img
              src={siteData.images[0] || '/images/placeholder.jpg'}
              alt="البراء للمطابخ الألمانية"
              className="rounded-2xl shadow-2xl w-full"
              loading="lazy"
              decoding="async"
              width={800}
              height={600}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 bg-gold-600 text-white p-6 rounded-xl shadow-xl hidden md:block"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="text-3xl font-bold">خبرة 20 سنة</p>
              <p className="text-sm">ضمان 10 سنوات</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div variants={itemVariants}>
            <h2 className="section-title">{siteData.about.title}</h2>
            <p className="text-lg text-primary-700 mb-8">
              {siteData.about.description}
            </p>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-primary-900 mb-3">رؤيتنا</h3>
              <p className="text-primary-600">
                {siteData.about.vision}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {siteData.about.values.map((value, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  custom={index}
                >
                  <Card className="p-6 hover:border-gold-400">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-gold-100 rounded-lg text-gold-600" aria-hidden="true">
                        {index === 0 && <Award size={24} aria-hidden="true" />}
                        {index === 1 && <Clock size={24} aria-hidden="true" />}
                        {index === 2 && <ShieldCheck size={24} aria-hidden="true" />}
                        {index === 3 && <Heart size={24} aria-hidden="true" />}
                      </div>
                      <div>
                        <h4 className="font-bold text-primary-900 mb-2">{value.title}</h4>
                        <p className="text-sm text-primary-600">{value.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
