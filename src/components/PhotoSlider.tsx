import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import clsx from 'clsx'
import { photos } from '../data/photos'

const DURATION = 5000

export default function PhotoSlider() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => setIndex((i) => (i + 1) % photos.length), [])
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + photos.length) % photos.length),
    []
  )

  useEffect(() => {
    if (paused) return
    const id = setTimeout(next, DURATION)
    return () => clearTimeout(id)
  }, [index, paused, next])

  const current = photos[index]
  const words = current.title.split(' ')

  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <div className="mb-10 text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
          Our work in moments
        </span>
        <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
          Making a difference, every day
        </h2>
      </div>

      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative overflow-hidden rounded-3xl bg-slate-900 shadow-2xl"
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) next()
            else if (info.offset.x > 60) prev()
          }}
          className="relative aspect-[4/3] w-full cursor-grab active:cursor-grabbing sm:aspect-[16/9]"
        >
          {/* Photos */}
          <AnimatePresence>
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.title}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ opacity: 0, scale: reduce ? 1 : 1.12 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1 },
                scale: { duration: 6, ease: 'easeOut' },
              }}
            />
          </AnimatePresence>

          {/* Gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

          {/* Caption */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.src}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
                variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } } }}
              >
                <motion.span
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0 },
                  }}
                  className="inline-block rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  {current.cat}
                </motion.span>
                <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-4xl">
                  {words.map((w, i) => (
                    <motion.span
                      key={i}
                      variants={{
                        hidden: { opacity: 0, y: 24 },
                        show: { opacity: 1, y: 0 },
                      }}
                      className="mr-2 inline-block"
                    >
                      {w}
                    </motion.span>
                  ))}
                </h3>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Counter */}
          <div className="absolute right-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </div>

          {/* Arrows */}
          <button
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/40 sm:block"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={next}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/40 sm:block"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </motion.div>

        {/* Progress bar */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
          {!paused && (
            <motion.div
              key={index}
              className="h-full bg-brand-500"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: DURATION / 1000, ease: 'linear' }}
            />
          )}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {photos.map((p, i) => (
          <button
            key={p.src}
            onClick={() => setIndex(i)}
            aria-label={p.title}
            className={clsx(
              'relative h-16 w-24 shrink-0 overflow-hidden rounded-xl transition sm:h-20 sm:w-32',
              i === index
                ? 'ring-2 ring-brand-600 ring-offset-2'
                : 'opacity-60 hover:opacity-100'
            )}
          >
            <img src={p.src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </section>
  )
}