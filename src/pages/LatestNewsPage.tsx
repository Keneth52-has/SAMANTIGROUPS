import { motion } from 'framer-motion'
import LatestNews from '../components/LatestNews'

export default function LatestNewsPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white px-6 py-20 text-center sm:py-24">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-300/30 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mx-auto max-w-2xl"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            News & Events
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            Stories from the field
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Our recent activities, drives and community programs.
          </p>
        </motion.div>
      </section>
      <LatestNews />
    </main>
  )
}