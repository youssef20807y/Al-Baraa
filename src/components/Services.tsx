import { siteData } from '@/data/siteData'
import Card from './Card'
import { LucideIcon, Pencil, Hammer, Globe, Home, Layers, Package, Wrench, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const iconMap: Record<string, LucideIcon> = {
  design: Pencil,
  build: Hammer,
  german: Globe,
  interior: Home,
  materials: Layers,
  storage: Package,
  finish: Sparkles,
  install: Wrench,
}

const Services = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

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
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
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
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">خدماتنا</h2>
          <p className="section-subtitle">
            نقدم مجموعة متكاملة من خدمات تصميم وتنفيذ المطابخ
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {siteData.services.map((service: { id: number; title: string; description: string; icon: string }) => {
            const Icon = iconMap[service.icon] || Pencil
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
              >
                <Card className="p-6 text-center group h-full">
                  <motion.div
                    className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-gold-100 to-gold-200 rounded-2xl flex items-center justify-center text-gold-600 group-hover:from-gold-500 group-hover:to-gold-600 group-hover:text-white transition-all duration-300"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    aria-hidden="true"
                  >
                    <Icon size={32} aria-hidden="true" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-primary-900 mb-3 group-hover:text-gold-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-primary-600 text-sm">
                    {service.description}
                  </p>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
