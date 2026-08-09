import { cn } from '@/utils/cn'
import { HTMLAttributes } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'

interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onDrag'> {
  hover?: boolean
}

const Card = ({ className, hover = true, children, ...props }: CardProps) => {
  return (
    <motion.div
      className={cn(
        'bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden border border-white/20',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={
        hover
          ? {
              y: -8,
              scale: 1.02,
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }
          : {}
      }
      transition={{ duration: 0.3, ease: 'easeOut' }}
      {...(props as HTMLMotionProps<'div'>)}
    >
      {children}
    </motion.div>
  )
}

export default Card
