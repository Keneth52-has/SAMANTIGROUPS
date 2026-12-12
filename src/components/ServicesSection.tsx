import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, GraduationCap, HeartPulse, Users, Wallet } from 'lucide-react'

const services = [
  {
    icon: GraduationCap,
    title: 'Education Support',
    text: 'Helping learners access quality education and resources.',
    path: '/services/education-support',
    image: '/images/blanket-donation-blind-school.jpg',
  },
  {
    icon: HeartPulse,
    title: 'Health Program',
    text: 'Community health initiatives and awareness drives.',
    path: '/services/health-program',
    image: '/images/blood-donation-camp.jpg',
  },
  {
    icon: Users,
    title: 'Women Empowerment',
    text: 'Building skills, confidence and independence for women.',
    path: '/services/women-empowerment',
    image: '/images/women-empowerment.jpg',
  },
  {
    icon: Wallet,
    title: 'Loan and Trainings',
    text: 'Financial support and skill training to grow livelihoods.',
    path: '/services/loan-and-trainings',
    image: '/images/uddema-uttejana.jpg',
  },
]

export default function ServicesSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
          What we do
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Programs that change lives
        </h2>
        <p className="mt-4 text-slate-600">
          From classrooms to clinics to livelihoods, our work reaches people where support matters most.
        </p>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ icon: Icon, title, text, path, image }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
          >
            <Link
              to={path}
              className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-slate-900 shadow-lg transition-shadow duration-500 hover:shadow-2xl hover:shadow-brand-600/20 lg:aspect-[3/4]"
            >
              <img
                src={image}
                alt={title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-brand-600/0 transition-colors duration-500 group-hover:bg-brand-600/15" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold tracking-widest text-white backdrop-blur-md">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-brand-500 group-hover:bg-brand-600">
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl">{title}</h3>
                <div className="grid grid-rows-[1fr] transition-all duration-500 lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{text}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-white">
                  <span className="relative">
                    Learn more
                    <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-brand-500 transition-all duration-500 group-hover:w-full" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}