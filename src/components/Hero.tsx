import { siteData } from '@/data/siteData'
import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import MobileHeader from './MobileHeader'

const Hero = () => {
  // Use the last image as hero background (or fallback to first if no images)
  const heroImage = siteData.images.length > 0 
    ? siteData.images[siteData.images.length - 1] 
    : '/images/placeholder.jpg'
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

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
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  }

  const handleNavigation = (link: string) => {
    // Handle different types of links
    if (link.startsWith('http')) {
      window.open(link, '_blank')
    } else {
      window.location.href = link
    }
  }

  const getButtonIcon = (index: number) => {
    if (index === 2) return <Phone size={20} className="ml-2" />
    if (index === 3) return <MapPin size={20} className="ml-2" />
    return <ArrowRight size={20} className="ml-2" />
  }

  return (
    <>
      <MobileHeader />
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden pt-20 lg:pt-24">
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
        animate={{
          x: mousePosition.x * 0.5,
          y: mousePosition.y * 0.5,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 100 }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/85" />
      </motion.div>

      {/* Animated gradient overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary-900/30 via-transparent to-gold-600/20"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gold-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: Math.random() * 2,
            }}
            animate={{
              y: [null, -150 - Math.random() * 200],
              opacity: [0.4, 0],
              scale: [1, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 container-custom text-center text-white px-4 pt-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          variants={itemVariants}
        >
          <span className="bg-gradient-to-r from-white via-gold-200 to-gold-400 bg-clip-text text-transparent drop-shadow-2xl">
            {siteData.hero.title}
          </span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl lg:text-3xl mb-12 text-gray-200 max-w-3xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          {siteData.hero.subtitle}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap"
          variants={itemVariants}
        >
          {siteData.hero.cta.map((cta, index) => {
            const isPrimary = index === 0
            const isSecondary = index === 1
            
            return (
              <motion.button
                key={index}
                onClick={() => handleNavigation(cta.link)}
                className={`
                  relative overflow-hidden group px-8 py-4 rounded-xl font-semibold text-lg
                  transition-all duration-300 transform hover:scale-105 active:scale-95
                  ${isPrimary 
                    ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50' 
                    : isSecondary
                    ? 'bg-white/10 backdrop-blur-md text-white border-2 border-white/30 hover:bg-white/20 hover:border-white/50'
                    : 'bg-primary-900/80 backdrop-blur-md text-white border-2 border-primary-700/50 hover:bg-primary-800'
                  }
                `}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center">
                  {cta.text}
                  {getButtonIcon(index)}
                </span>
                
                {/* Shimmer effect for primary button */}
                {isPrimary && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  />
                )}
              </motion.button>
            )
          })}
        </motion.div>

        {/* Quick contact info */}
        <motion.div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-300"
          variants={itemVariants}
        >
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-gold-400" />
            <span>{siteData.company.phone}</span>
          </div>
          <div className="hidden sm:block w-1 h-1 bg-gray-500 rounded-full" />
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-gold-400" />
            <span>السعودية</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
    </>
  )
}

export default Hero
