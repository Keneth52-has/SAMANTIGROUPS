import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, GraduationCap, HeartPulse, Users, Wallet } from 'lucide-react'

const rotating = ['education', 'health', 'empowerment', 'livelihoods']

const floaters = [
  { icon: GraduationCap, pos: 'left-[6%] top-[22%]', delay: 0 },
  { icon: HeartPulse, pos: 'right-[7%] top-[18%]', delay: 0.8 },
  { icon: Users, pos: 'left-[10%] bottom-[22%]', delay: 1.6 },
  { icon: Wallet, pos: 'right-[9%] bottom-[24%]', delay: 2.4 },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export default function Hero() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % rotating.length)
    }, 2400)
    return () => clearInterval(id)
  }, [])

  const headline = ['Empowering', 'communities,', 'enabling', 'growth']

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white px-6 py-24 sm:py-32 lg:py-40">
      {/* Dotted grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(#fdba74 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      {/* Drifting blobs */}
      {!reduce && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-brand-300/40 blur-3xl"
            animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="pointer-events-none absolute -right-20 top-40 h-96 w-96 rounded-full bg-amber-300/40 blur-3xl"
            animate={{ x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      {/* Floating icon cards (large screens) */}
      {floaters.map(({ icon: Icon, pos, delay }, i) => (
        <motion.div
          key={i}
          className={`absolute hidden rounded-2xl border border-brand-100 bg-white/80 p-4 shadow-lg backdrop-blur lg:block ${pos}`}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={
            reduce
              ? { opacity: 1, scale: 1 }
              : { opacity: 1, scale: 1, y: [0, -14, 0], rotate: [0, 4, -4, 0] }
          }
          transition={{
            opacity: { delay: 0.6 + delay * 0.2, duration: 0.5 },
            scale: { delay: 0.6 + delay * 0.2, duration: 0.5 },
            y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay },
            rotate: { duration: 7, repeat: Infinity, ease: 'easeInOut', delay },
          }}
        >
          <Icon className="h-8 w-8 text-brand-600" />
        </motion.div>
      ))}

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-3xl text-center"
      >
        <motion.span
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1 text-sm text-brand-600"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
          </span>
          Welcome to Samanti Groups
        </motion.span>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          {headline.map((word, i) => (
            <motion.span
              key={word}
              variants={item}
              className={
                i >= 2
                  ? 'mr-3 inline-block bg-gradient-to-r from-brand-600 to-amber-500 bg-clip-text text-transparent'
                  : 'mr-3 inline-block'
              }
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p variants={item} className="mt-6 text-base text-slate-600 sm:text-lg">
          Supporting{' '}
          <span className="inline-block min-w-[9ch] text-left align-bottom font-semibold text-brand-600">
            <AnimatePresence mode="wait">
              <motion.span
                key={rotating[index]}
                className="inline-block"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                {rotating[index]}
              </motion.span>
            </AnimatePresence>
          </span>{' '}
          for a better tomorrow.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            to="/services/education-support"
            className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:-translate-y-0.5 hover:bg-brand-500 active:scale-95"
          >
            Our services
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            to="/about"
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:bg-slate-100 active:scale-95"
          >
            About us
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-brand-600 sm:block"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  )
}