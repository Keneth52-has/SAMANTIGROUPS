import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Quote } from 'lucide-react'
import { leaders } from '../data/leaders'

export default function LeadershipSection() {
  return (
    <section className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            Our leadership
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Guided by vision and service
          </h2>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2">
          {leaders.map((l, i) => (
            <motion.div
              key={l.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-shadow duration-500 hover:shadow-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-brand-50">
                <img
                  src={l.image}
                  alt={l.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-brand-600 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                  {l.role}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{l.name}</h3>
                <div className="mt-4 flex gap-3 text-slate-600">
                  <Quote className="mt-1 h-5 w-5 shrink-0 text-brand-500" />
                  <p className="italic">{l.quote}</p>
                </div>
                <Link
                  to={l.path}
                  className="group/link mt-6 inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700"
                >
                  View profile
                  <ArrowRight className="h-4 w-4 transition group-hover/link:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}