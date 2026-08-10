import { useState, useEffect } from 'react'
import { siteData } from '@/data/siteData'
import Button from './Button'
import { motion } from 'framer-motion'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  // ================================
  // Scroll state
  // ================================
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

  return (
    <>
      {/* =====================================================
          DESKTOP HEADER ONLY
      ====================================================== */}

      <header
        className={`
          hidden
          lg:flex
          fixed
          top-0
          left-0
          right-0
          z-50
          w-full
          h-[88px]
          transition-all duration-300
          ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-md shadow-md shadow-primary-900/10 opacity-100'
              : 'bg-transparent opacity-0 -translate-y-full'
          }
        `}
      >
        <div
          className="
            container-custom
            relative
            w-full
            h-full
            flex
            items-center
            px-8
          "
        >
          {/* =================================================
              COMPANY NAME
          ================================================= */}

          <motion.a
            href="#hero"
            className={`
              text-2xl
              font-bold
              transition-colors duration-300
              ${isScrolled
                ? 'text-primary-900 bg-gradient-to-r from-primary-900 to-primary-700 bg-clip-text text-transparent'
                : 'text-white'
              }
            `}
            whileHover={{
              scale: 1.02,
            }}
            transition={{
              duration: 0.2,
            }}
          >
            {siteData.company.name}
          </motion.a>

          {/* =================================================
              DESKTOP NAVIGATION
          ================================================= */}

          <nav
            className="
              flex
              items-center
              gap-8
              mx-auto
            "
            aria-label="القائمة الرئيسية"
          >
            {siteData.navLinks.map(
              (
                link: {
                  title: string
                  link: string
                }
              ) => (
                <motion.a
                  key={link.link}
                  href={link.link}
                  aria-label={link.title}
                  className={`
                    relative
                    py-2
                    text-base
                    font-medium
                    transition-colors duration-300
                    ${isScrolled
                      ? 'text-primary-900 hover:text-gold-600'
                      : 'text-white hover:text-gold-400'
                    }
                  `}
                  whileHover={{
                    scale: 1.03,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                >
                  {link.title}

                  <motion.span
                    className="
                      absolute
                      bottom-0
                      right-0
                      h-0.5
                      bg-gold-600
                    "
                    initial={{
                      width: 0,
                    }}
                    whileHover={{
                      width: '100%',
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                  />
                </motion.a>
              )
            )}
          </nav>

          {/* =================================================
              DESKTOP CONTACT
          ================================================= */}

          <div
            className="
              flex
              items-center
            "
          >
            <motion.div
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
            >
              <Button
                variant="gold"
                size="sm"
                onClick={() => {
                  document.querySelector('#contact')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                  })
                }}
              >
                تواصل معنا
              </Button>
            </motion.div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header