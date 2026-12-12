import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import clsx from 'clsx'
import { photos } from '../data/photos'

// const photos = [
//   { src: '/images/foundation-day.jpg', title: 'Foundation Day 2025', cat: 'Events' },
//   { src: '/images/blood-donation-camp.jpg', title: 'Blood Donation Camp 2025', cat: 'Health' },
//   { src: '/images/blood-donation.jpg', title: 'Blood Donation', cat: 'Health' },
//   { src: '/images/yoga-day.jpg', title: 'Yoga Day', cat: 'Health' },
//   { src: '/images/blanket-donation-blind-school.jpg', title: 'Blanket Donation for Blind School 2025', cat: 'Community' },
//   { src: '/images/jersey-donation.jpg', title: 'Jersey Donation', cat: 'Community' },
//   { src: '/images/women-empowerment.jpg', title: 'Women Empowerment', cat: 'Empowerment' },
//   { src: '/images/uddema-uttejana.jpg', title: 'Uddema Uttejana', cat: 'Empowerment' },
//   { src: '/images/customer-visit-1.jpg', title: 'Customer Place Visit', cat: 'Field visits' },
//   { src: '/images/customer-visit-2.jpg', title: "Visit to Customer's Place", cat: 'Field visits' },
// ]

const categories = ['All', 'Events', 'Health', 'Community', 'Empowerment', 'Field visits']

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState<number | null>(null)

  const shown = filter === 'All' ? photos : photos.filter((p) => p.cat === filter)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-center text-3xl font-extrabold text-slate-900 sm:text-5xl">Gallery</h1>
      <p className="mt-3 text-center text-slate-500">Moments from our programs and events.</p>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={clsx(
              'rounded-full px-4 py-1.5 text-sm font-medium transition',
              filter === c
                ? 'bg-brand-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-600'
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
        <AnimatePresence>
          {shown.map((p, i) => (
            <motion.button
              layout
              key={p.src}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group relative overflow-hidden rounded-2xl text-left"
            >
              <img
                src={p.src}
                alt={p.title}
                loading="lazy"
                className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
                {p.title}
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {active !== null && shown[active] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 p-4"
          >
            <button
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={shown[active].src}
              alt={shown[active].title}
              className="max-h-[80vh] max-w-full rounded-xl object-contain"
            />
            <p className="mt-4 text-center font-medium text-white">{shown[active].title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}