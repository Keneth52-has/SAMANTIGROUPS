import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function AboutPreview() {
    return (
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 lg:grid-cols-2">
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
                <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                    Who we are
                </span>
                <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                    Working with communities, for communities
                </h2>
                <p className="mt-4 text-slate-600">
                    Write two or three lines about SERD here: its mission, who it serves and the impact so far.
                </p>
                <Link
                    to="/about"
                    className="group mt-6 inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700"
                >
                    Read our story
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
            </motion.div>
        </section>
    )
}