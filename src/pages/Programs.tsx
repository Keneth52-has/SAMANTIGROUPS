import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, HandCoins, HeartPulse, Users } from 'lucide-react'

const programs = [
  {
    icon: GraduationCap,
    title: 'Education Support',
    text: 'Supporting learners and young talent so that opportunity is not limited by circumstances.',
    image: '/images/foundation-day.jpg',
    path: '/services/education-support',
  },
  {
    icon: HeartPulse,
    title: 'Health Program',
    text: 'Blood donation camps, free medical check-ups and Yoga Day events that promote wellness and save lives.',
    image: '/images/blood-donation-camp.jpg',
    path: '/services/health-program',
  },
  {
    icon: Users,
    title: 'Women Empowerment',
    text: 'Employment opportunities and financial support that help women gain independence and confidence.',
    image: '/images/women-empowerment.jpg',
    path: '/services/women-empowerment',
  },
  {
    icon: HandCoins,
    title: 'Loan and Trainings',
    text: 'Accessible loans, financial literacy and saving habits that help small ventures grow sustainably.',
    image: '/images/uddema-uttejana.jpg',
    path: '/services/loan-and-trainings',
  },
]

export default function Programs() {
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
            Our programs
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Focused initiatives that generate employment, build entrepreneurs and strengthen communities.
          </p>
        </motion.div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-20 md:grid-cols-2">
        {programs.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 2) * 0.1 }}
          >
            <Link
              to={p.path}
              className="group relative block overflow-hidden rounded-3xl shadow-lg"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="mb-3 inline-flex rounded-xl bg-brand-600 p-2.5 text-white">
                  <p.icon className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-white">{p.title}</h2>
                <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-slate-200 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100 max-md:max-h-32 max-md:opacity-100">
                  {p.text}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-300">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </section>
    </main>
  )
}