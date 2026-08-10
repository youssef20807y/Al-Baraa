import { siteData } from '@/data/siteData'
import Card from './Card'
import { CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const WhyChooseUs = () => {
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
    <section className="section-padding bg-primary-900 text-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title text-white">لماذا البراء؟</h2>
          <p className="section-subtitle text-primary-300">
            عوامل التميز التي تجعلنا الخيار الأفضل لمطبخك
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {siteData.whyChooseUs.map((item: { id: number; title: string; description: string }) => (
            <motion.div key={item.id} variants={itemVariants}>
              <Card className="p-8 bg-primary-800 border-primary-700 hover:border-gold-400">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold-600 rounded-lg text-white flex-shrink-0" aria-hidden="true">
                    <CheckCircle size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                    <p className="text-primary-300">{item.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default WhyChooseUs
