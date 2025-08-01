import { motion } from 'framer-motion'

interface PulseEffectProps {
  children: React.ReactNode
  className?: string
}

export default function PulseEffect({ children, className = "" }: PulseEffectProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.02 }}
    >
      {/* 펄스 효과 백그라운드 */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-lg"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      {/* 콘텐츠 */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}