import { motion } from 'framer-motion'
import { Building2 } from 'lucide-react'
import { leaders } from '../data/leaders'

const highlights = [
  '20+ years in the co-operative sector',
  'Founder, Samanti Group of Companies',
  'Champion of women empowerment',
]

const institutions = [
  'Samanti Urban Credit Souharda Co-op Society, Hubli',
  'SERD Foundation, Hubli',
  'Samanti Education & Rural Development Foundation',
  'Samanti Elevates & Constructions',
  'Samanti Softech Pvt Ltd, Hubli',
  'Tanmay Service Solutions',
]

const profile = [
  'Mr. Kalmesh S. M. worked with the Karnataka State Souharda Federal Co-operative Ltd., Bangalore, as an SDO. There he gained deep knowledge and more than 20 years of experience in the co-operative sector.',
  'He is the Founder and Director of Samanti Corporates, under which several successful institutions operate. As a visionary leader with a passion for social and financial upliftment, he founded the Samanti Group of Companies with a commitment to strengthening communities and expanding financial opportunities.',
  'His mission is to improve the economic conditions of society, with a special focus on the empowerment of women through the Samanti Education and Rural Development Foundation. Under his guidance, the organisation has extended loans that enable many women to start small ventures, grow their businesses and achieve financial independence.',
  'Beyond financial services, the group works in service-based sectors, creating employment and promoting entrepreneurship among youth and self-help communities. His initiatives encourage saving habits, financial literacy and growth-oriented practices, for long-term sustainability.',
  'Driven by compassion and responsibility, he remains actively involved in social activities and community welfare programs. His motto is to generate employment, build entrepreneurs, and contribute to a self-reliant and empowered society.',
]

export default function Chairman() {
  const c = leaders[0]

  return (
    <main className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <div className="lg:sticky lg:top-24">
            <div className="relative">
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-brand-100" />
              <img
                src={c.image}
                alt={c.name}
                className="relative aspect-[4/5] w-full rounded-3xl object-cover object-top shadow-xl"
              />
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-3"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            {c.role}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            {c.name}
          </h1>
          <div className="mt-4 h-1 w-16 rounded bg-brand-600" />

          <blockquote className="mt-8 border-l-4 border-brand-500 bg-brand-50/60 py-3 pl-5 pr-4 text-lg italic text-slate-700">
            {c.quote}
          </blockquote>

          <div className="mt-8 space-y-5 leading-relaxed text-slate-600">
            {profile.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <h2 className="mt-12 text-xl font-semibold text-slate-900">Institutions under his leadership</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {institutions.map((name, i) => (
              <motion.li
                key={name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <span className="text-sm font-medium text-slate-800">{name}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </main>
  )
}