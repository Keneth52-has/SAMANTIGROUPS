import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { ClipboardCheck, IndianRupee, Users, UsersRound } from 'lucide-react'

const stats = [
  { icon: UsersRound, value: 504, decimals: 0, label: 'Active SHGs' },
  { icon: Users, value: 5450, decimals: 0, label: 'Total Members' },
  { icon: IndianRupee, value: 13.5, decimals: 1, label: 'Loan Outstanding (₹ Cr)' },
  { icon: ClipboardCheck, value: 2353, decimals: 0, label: 'SHG CRT/GRT' },
]

function CountUp({ to, decimals }: { to: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()

  const format = (n: number) =>
    n.toLocaleString('en-IN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })

  useEffect(() => {
    const node = ref.current
    if (!inView || !node) return
    if (reduce) {
      node.textContent = format(to)
      return
    }
    const controls = animate(0, to, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => {
        node.textContent = format(v)
      },
    })
    return () => {
      controls.stop()
    }
  }, [inView, to, reduce])

  return <span ref={ref}>{format(0)}</span>
}

export default function StatsBand() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, decimals, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-300 hover:shadow-lg sm:p-6"
          >
            <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-600 transition-transform duration-500 group-hover:scale-x-100" />
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon className="h-5 w-5" />
            </div>
            <div className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              <CountUp to={value} decimals={decimals} />
            </div>
            <div className="mt-1 text-sm text-slate-500">{label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}