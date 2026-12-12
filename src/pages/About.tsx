import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Building2, HandCoins, HeartHandshake, Sprout, Users } from 'lucide-react'
import clsx from 'clsx'
import StatsBand from '../components/StatsBand'

const story = [
  'SERD, the Samanti Education & Rural Development Foundation, is part of the Samanti Group of Companies. The group was founded with a commitment to strengthening communities and expanding financial opportunities.',
  'Our mission is to improve the economic conditions of society, with a special focus on the empowerment of women. We provide accessible financial support and development avenues, and our loans have enabled many women to start small ventures, grow their businesses and achieve financial independence.',
  'Beyond financial services, the group is engaged in service-based sectors, creating employment and promoting entrepreneurship among youth and self-help communities. We encourage saving habits within groups, financial literacy and growth-oriented practices, so that progress is lasting.',
  'Driven by compassion and responsibility, we remain actively involved in social activities and community welfare programs.',
]

const tabs = [
  {
    id: 'finance',
    icon: HandCoins,
    label: 'Financial inclusion',
    title: 'Accessible finance for every group',
    text: 'We encourage saving habits within groups, promote financial literacy and support growth-oriented practices, so communities build long-term sustainability.',
    image: '/images/uddema-uttejana.jpg',
  },
  {
    id: 'women',
    icon: Users,
    label: 'Women empowerment',
    title: 'Loans that build independence',
    text: 'Our financial support enables women to start small ventures, grow their businesses and achieve financial independence.',
    image: '/images/women-empowerment.jpg',
  },
  {
    id: 'youth',
    icon: Sprout,
    label: 'Youth & enterprise',
    title: 'Creating jobs and entrepreneurs',
    text: 'Through service-based sectors, the group creates employment and promotes entrepreneurship among youth and self-help communities.',
    image: '/images/customer-visit-1.jpg',
  },
  {
    id: 'community',
    icon: HeartHandshake,
    label: 'Community welfare',
    title: 'Present where support is needed',
    text: 'From blood donation camps to donation drives and Yoga Day, we stay actively involved in social activities and community welfare programs.',
    image: '/images/blood-donation-camp.jpg',
  },
]

const institutions = [
  'Samanti Urban Credit Souharda Co-op Society, Hubli',
  'SERD Foundation, Hubli',
  'Samanti Education & Rural Development Foundation',
  'Samanti Elevates & Constructions',
  'Samanti Softech Pvt Ltd, Hubli',
  'Tanmay Service Solutions',
]

export default function About() {
  const [active, setActive] = useState(tabs[0].id)
  const tab = tabs.find((t) => t.id === active)!

  return (
    <main>
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white px-6 py-20 text-center sm:py-28">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-300/30 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-3xl"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            About us
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            Building entrepreneurs,{' '}
            <span className="bg-gradient-to-r from-brand-600 to-amber-500 bg-clip-text text-transparent">
              empowering communities
            </span>
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Generating employment and creating a self-reliant, empowered society.
          </p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-brand-100" />
          <img
            src="/images/foundation-day.jpg"
            alt="SERD Foundation Day 2025"
            loading="lazy"
            className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            Our story
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Social and financial upliftment
          </h2>
          <div className="mt-5 space-y-4 leading-relaxed text-slate-600">
            {story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Founder card */}
      <section className="mx-auto max-w-6xl px-6 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:p-8"
        >
          <img
            src="/images/founder-chairman.jpg"
            alt="Shri Kalmesh S Mudekkanavar"
            className="h-32 w-32 shrink-0 rounded-2xl object-cover object-top shadow-md"
          />
          <div className="text-center sm:text-left">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Founder-Chairman
            </span>
            <h3 className="mt-1 text-xl font-bold text-slate-900">Shri Kalmesh S Mudekkanavar</h3>
            <p className="mt-2 text-sm text-slate-600">
              Over 20 years of experience in the co-operative sector, formerly an SDO with the
              Karnataka State Souharda Federal Co-operative Ltd., Bangalore.
            </p>
          </div>
          <Link
            to="/governance/chairman"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-500 sm:ml-auto"
          >
            Read profile
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </section>

      <StatsBand />

      {/* Interactive tabs */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            Our approach
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            How we create impact
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={clsx(
                'relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition',
                active === t.id ? 'text-white' : 'bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-600'
              )}
            >
              {active === t.id && (
                <motion.span
                  layoutId="about-tab"
                  className="absolute inset-0 rounded-full bg-brand-600"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <t.icon className="relative h-4 w-4" />
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="grid items-center lg:grid-cols-2"
            >
              <img
                src={tab.image}
                alt={tab.title}
                className="aspect-[4/3] h-full w-full object-cover"
              />
              <div className="p-8 sm:p-12">
                <div className="inline-flex rounded-xl bg-brand-50 p-3 text-brand-600">
                  <tab.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">{tab.title}</h3>
                <p className="mt-4 leading-relaxed text-slate-600">{tab.text}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Institutions */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
              The Samanti family
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Institutions under one vision
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {institutions.map((name, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-300 hover:shadow-lg"
              >
                <span className="absolute right-4 top-3 text-5xl font-black text-slate-100 transition group-hover:text-brand-100">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="relative mt-4 font-semibold text-slate-900">{name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-slate-950 p-10 text-center sm:p-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-600/30 blur-3xl" />
          <h2 className="relative text-3xl font-bold text-white sm:text-4xl">
            Join us in building a self-reliant society
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-slate-400">
            Partner with us, volunteer, or explore career and internship opportunities.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-500"
            >
              Contact us
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              to="/careers/job-openings"
              className="rounded-xl border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              View careers
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}