import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const news = [
  {
    title: 'Foundation Health Awareness Initiative',
    text: 'Conducted blood donation and free medical check-up to support wellness and save lives.',
    image: '/images/blood-donation-camp.jpg',
    tag: 'Health',
  },
  {
    title: 'Empowering Youth Through Sports',
    text: 'Empowering young talent. Our foundation offers jersey giveaway to encourage active participation in sports.',
    image: '/images/jersey-donation.jpg',
    tag: 'Youth',
  },
  {
    title: 'Empowering with Kindness',
    text: 'Our founder donated blankets to blind school kids, bringing smiles and comfort during the season.',
    image: '/images/blanket-donation-blind-school.jpg',
    tag: 'Community',
  },
  {
    title: 'Foundation Yoga Awareness Program',
    text: 'Organised Yoga Day event to spread the importance of mindfulness, balance and inner well-being.',
    image: '/images/yoga-day.jpg',
    tag: 'Wellness',
  },
  {
    title: 'Women Empowerment Through Employment',
    text: 'Providing employment opportunities to women to support independence and inspire confidence.',
    image: '/images/women-empowerment.jpg',
    tag: 'Women',
  },
  {
    title: 'Reaching Customers Personally',
    text: "Our team members visited customers' places to offer support, collect feedback and build trust.",
    image: '/images/customer-visit-1.jpg',
    tag: 'Outreach',
  },
]

export default function LatestNews() {
  return (
    <section className="bg-slate-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            What's happening
          </span>
          <h2 className="mt-3 text-3xl font-bold uppercase tracking-tight text-slate-900 sm:text-4xl">
            Latest News
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-brand-600" />
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((n, i) => (
            <motion.article
              key={n.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl"
            >
              <Link to="/news-events/gallery" className="flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={n.image}
                    alt={n.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-600 backdrop-blur">
                    {n.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-brand-600">
                    {n.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{n.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                    Read more
                    <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/news-events/gallery"
            className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 font-semibold uppercase tracking-wide text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-500"
          >
            See all our news
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}