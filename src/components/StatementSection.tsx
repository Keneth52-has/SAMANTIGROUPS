import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { HandCoins, Sprout, Users } from 'lucide-react'

const statement =
  'We generate employment, build entrepreneurs and strengthen communities, for a self-reliant and empowered society.'

const pillars = [
  {
    icon: HandCoins,
    title: 'Financial inclusion',
    text: 'Accessible financial support, saving habits and literacy for self-help groups.',
  },
  {
    icon: Users,
    title: 'Women empowerment',
    text: 'Loans and training that help women start ventures and gain independence.',
  },
  {
    icon: Sprout,
    title: 'Youth enterprise',
    text: 'Employment and entrepreneurship opportunities for the next generation.',
  },
]

function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  )
}

export default function StatementSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.5'],
  })
  const words = statement.split(' ')

  return (
    <section className="relative overflow-hidden bg-slate-950 px-6 py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-600/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-400">
          Our purpose
        </span>

        <div ref={ref}>
          <p className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {words.map((w, i) => (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[i / words.length, (i + 1) / words.length]}
              >
                {w}
              </Word>
            ))}
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="group bg-slate-950 p-8 transition-colors duration-500 hover:bg-slate-900"
            >
              <Icon className="h-8 w-8 text-brand-500 transition-transform duration-500 group-hover:scale-110" />
              <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}