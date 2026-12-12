import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import clsx from 'clsx'

const PHONE_DISPLAY = '+91 88671 99967'
const PHONE_TEL = '+918867199967'
const WHATSAPP = 'https://wa.me/918867199967'
const EMAIL = 'samanticorporates@gmail.com'

const address =
  'No 75, Sanmana Colony, Mukunda Nagara, Near Mansali Hospital, Opposite Nivedyam Wellness, Hubballi - 580 030'
const q = encodeURIComponent(address)
const mapLink = `https://www.google.com/maps?q=${q}`
const mapEmbed = `https://www.google.com/maps?q=${q}&output=embed`

const subjects = ['General enquiry', 'Loan & trainings', 'Education support', 'Health program', 'Careers / internship', 'Partnership']

const info = [
  { icon: Phone, label: 'Phone', value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}` },
  { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MapPin, label: 'Location', value: 'Karnataka, India', href: mapLink },
]

const hours = [
  { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
  { day: 'Saturday', time: 'By appointment' },
  { day: 'Sunday', time: 'Closed' },
]

const inputClass =
  'w-full rounded-xl border bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100'

type Form = {
  first: string
  last: string
  email: string
  phone: string
  subject: string
  message: string
}

const empty: Form = { first: '', last: '', email: '', phone: '', subject: subjects[0], message: '' }

export default function Contact() {
  const [form, setForm] = useState<Form>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const er: Partial<Record<keyof Form, string>> = {}
    if (!form.first.trim()) er.first = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a valid email address'
    if (form.message.trim().length < 10) er.message = 'Please write a few words (10+ characters)'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const lines = [`Name: ${form.first} ${form.last}`.trim(), `Email: ${form.email}`]
    if (form.phone.trim()) lines.push(`Phone: ${form.phone}`)
    lines.push('', form.message)
    const body = lines.join('\n')

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `${form.subject} - ${form.first}`
    )}&body=${encodeURIComponent(body)}`

    setSent(true)
  }

  return (
    <main>
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white px-6 py-20 text-center sm:py-24">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-300/30 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-2xl"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            Contact us
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            Get in touch
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Questions about our programs, loans or careers? Send us a message and we will get back to you.
          </p>
        </motion.div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-5">
        {/* Info */}
        <div className="space-y-4 lg:col-span-2">
          {info.map(({ icon: Icon, label, value, href }, i) => (
            <motion.a
              key={label}
              href={href}
              target={label === 'Location' ? '_blank' : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-300 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</div>
                <div className="truncate font-semibold text-slate-900">{value}</div>
              </div>
            </motion.a>
          ))}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Clock className="h-5 w-5" />
              </div>
              <div className="font-semibold text-slate-900">Office hours</div>
            </div>
            <ul className="mt-4 divide-y divide-slate-100 text-sm">
              {hours.map((h) => (
                <li key={h.day} className="flex justify-between py-2.5">
                  <span className="text-slate-600">{h.day}</span>
                  <span
                    className={clsx(
                      'font-medium',
                      h.time === 'Closed' ? 'text-red-500' : 'text-slate-900'
                    )}
                  >
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-4 font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-600"
          >
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
          </a>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10 lg:col-span-3"
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <CheckCircle2 className="h-16 w-16 text-emerald-500" />
                <h2 className="mt-5 text-2xl font-bold text-slate-900">Thank you, {form.first}!</h2>
                <p className="mt-2 max-w-sm text-slate-600">
                  Your email app should have opened with your message ready to send. Press send there to
                  complete your request.
                </p>
                <button
                  onClick={() => {
                    setForm(empty)
                    setSent(false)
                  }}
                  className="mt-6 font-semibold text-brand-600 hover:text-brand-700"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0 }}>
                <h2 className="text-2xl font-bold text-slate-900">Send us a message</h2>
                <p className="mt-1 text-sm text-slate-500">Fields marked * are required.</p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Name *</label>
                    <input
                      value={form.first}
                      onChange={set('first')}
                      placeholder="First name"
                      className={clsx(inputClass, errors.first ? 'border-red-400' : 'border-slate-300')}
                    />
                    {errors.first && <p className="mt-1 text-xs text-red-500">{errors.first}</p>}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Last name</label>
                    <input
                      value={form.last}
                      onChange={set('last')}
                      placeholder="Last name"
                      className={clsx(inputClass, 'border-slate-300')}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Your email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={set('email')}
                      placeholder="you@example.com"
                      className={clsx(inputClass, errors.email ? 'border-red-400' : 'border-slate-300')}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={set('phone')}
                      placeholder="+91"
                      className={clsx(inputClass, 'border-slate-300')}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Topic</label>
                    <select
                      value={form.subject}
                      onChange={set('subject')}
                      className={clsx(inputClass, 'border-slate-300')}
                    >
                      {subjects.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Message *</label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={set('message')}
                      placeholder="How can we help you?"
                      className={clsx(inputClass, 'resize-none', errors.message ? 'border-red-400' : 'border-slate-300')}
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
                  </div>
                </div>

                <button
                  type="submit"
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-500 active:scale-[0.98] sm:w-auto"
                >
                  Submit request
                  <Send className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Map */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
          <iframe
            title="SERD office location"
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full sm:h-96"
          />
          <a
            href={mapLink}
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-4 left-4 flex max-w-[85%] items-start gap-2 rounded-2xl bg-white p-4 text-sm shadow-xl transition hover:bg-brand-50"
          >
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <span className="text-slate-700">{address}</span>
          </a>
        </div>
      </section>
    </main>
  )
}