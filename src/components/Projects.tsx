import { useState } from 'react'
import { siteData } from '@/data/siteData'
import Card from './Card'
import Lightbox from './Lightbox'
import { Filter } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxImages, setLightboxImages] = useState<string[]>([])
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const categories = [
    { id: 'all', name: 'الكل' },
    { id: 'modern', name: 'عصري' },
    { id: 'german', name: 'ألماني' },
    { id: 'large', name: 'واسع' },
  ]

  const filteredProjects = selectedCategory === 'all'
    ? siteData.projects
    : siteData.projects.filter(p => p.category === selectedCategory)

  const openLightbox = (images: string[], index: number) => {
    setLightboxImages(images)
    setLightboxIndex(index)
    setLightboxOpen(true)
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
    <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">أعمالنا</h2>
          <p className="section-subtitle">
            استعرض مجموعة من مشاريع المطابخ التي قمنا بتنفيذها
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Filter className="text-primary-600" size={20} aria-hidden="true" />
          </motion.div>
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              aria-pressed={selectedCategory === category.id}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-primary-900 to-primary-800 text-white shadow-lg shadow-primary-900/30'
                  : 'bg-white text-primary-600 hover:bg-primary-100 border border-primary-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="overflow-hidden group h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <motion.img
                      src={project.images[0]}
                      alt={`${project.title} - البراء للمطابخ الألمانية`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                      width={600}
                      height={450}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <motion.button
                        onClick={() => openLightbox(project.images, 0)}
                        aria-label={`عرض معرض ${project.title}`}
                        className="px-6 py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-white rounded-xl font-semibold shadow-lg shadow-gold-500/30"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        عرض المعرض
                      </motion.button>
                    </motion.div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary-900 mb-2 group-hover:text-gold-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-primary-600 text-sm mb-4">
                      {project.description}
                    </p>
                    <motion.span
                      className="inline-block px-3 py-1 bg-gradient-to-r from-gold-100 to-gold-200 text-gold-700 rounded-full text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                    >
                      {categories.find(c => c.id === project.category)?.name}
                    </motion.span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.button
            onClick={() => {
              const element = document.querySelector('#gallery')
              if (element) {
                element.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                })
              }
            }}
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            عرض جميع المشاريع
          </motion.button>
        </motion.div>
      </div>

      <Lightbox
        images={lightboxImages}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  )
}

export default Projects
