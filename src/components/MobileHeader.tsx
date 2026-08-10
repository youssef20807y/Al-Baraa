import { useState, useEffect } from 'react'
import { siteData } from '@/data/siteData'
import { Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const MobileHeader = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const menuVariants = {
    closed: {
      height: 0,
      opacity: 0,
    },
    open: {
      height: 'auto',
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: 'easeInOut',
      },
    },
  }

  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.2,
      },
    }),
  }

  const handleMenuClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    e.preventDefault()
    setIsOpen(false)
    
    // Smooth scroll to section
    setTimeout(() => {
      const element = document.querySelector(link)
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    }, 300)
  }

  return (
    <>
      {/* Mobile Header Bar */}
      <div className={`lg:hidden fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md opacity-100' : 'bg-transparent opacity-0 -translate-y-full'
      }`}>
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <motion.a
            href="#hero"
            className={`font-bold text-lg ${
              isScrolled ? 'text-primary-900' : 'text-white'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            {siteData.company.name}
          </motion.a>

          {/* Menu Toggle */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className={`p-2 rounded-lg ${
              isScrolled ? 'text-primary-900 bg-primary-100' : 'text-white bg-white/10'
            }`}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} aria-hidden="true" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} aria-hidden="true" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="bg-white overflow-hidden"
            >
              <nav className="px-4 py-2" aria-label="القائمة الرئيسية">
                {siteData.navLinks.map((link, index) => (
                  <motion.a
                    key={link.link}
                    href={link.link}
                    onClick={(e) => handleMenuClick(e, link.link)}
                    custom={index}
                    variants={itemVariants}
                    className="flex items-center justify-between py-3 px-4 text-primary-900 font-medium border-b border-gray-100 last:border-0 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <span>{link.title}</span>
                    <ChevronDown size={16} className="text-gold-600" aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

export default MobileHeader
