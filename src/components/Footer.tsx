import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

const address =
    'No 75, Sanmana Colony, Mukunda Nagara, Near Mansali Hospital, Opposite Nivedyam Wellness, Hubballi - 580 030'
const q = encodeURIComponent(address)
const mapLink = `https://www.google.com/maps?q=${q}`
const mapEmbed = `https://www.google.com/maps?q=${q}&output=embed`

const PHONE_DISPLAY = '+91 88671 99967'
const PHONE_TEL = '+918867199967'
const WHATSAPP = 'https://wa.me/918867199967'
const EMAIL = 'samanticorporates@gmail.com'

const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Chairman', path: '/governance/chairman' },
    { label: 'Education Support', path: '/services/education-support' },
    { label: 'Job Openings', path: '/careers/job-openings' },
    { label: 'Gallery', path: '/news-events/gallery' },
    { label: 'Contact', path: '/contact' },
]

const locations = [
    { label: 'Head Office – Dharwad', href: 'https://www.google.com/maps?q=Dharwad' },
    { label: 'Branch Office – Hubballi', href: 'https://www.google.com/maps?q=Hubballi' },
    { label: 'Branch Office – Belagavi', href: 'https://www.google.com/maps?q=Belagavi' },
]

const hours = [
    'Monday – Friday: 9:00 AM – 6:00 PM',
    'Saturday: By appointment',
    'Sunday: Closed',
]

const heading = 'text-sm font-semibold uppercase tracking-widest text-white'
const link = 'text-slate-400 transition hover:text-brand-400'

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-400">
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-16">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Link to="/" className="inline-flex items-center gap-3">
                            <span className="rounded-xl bg-white p-1.5 shadow-md">
                                <img
                                    src="/images/samanti-logo.jpeg"
                                    alt="Samanti Group logo"
                                    className="h-11 w-auto object-contain"
                                />
                            </span>
                            {/* <span className="text-2xl font-extrabold tracking-tight text-white">
                                SERD<span className="text-brand-500">.</span>
                            </span> */}
                        </Link>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed">
                            Samanti Education & Rural Development Foundation. Building entrepreneurs, creating
                            employment and empowering communities.
                        </p>
                        <a
                            href={mapLink}
                            target="_blank"
                            rel="noreferrer"
                            className="group mt-6 flex max-w-sm items-start gap-3 text-sm hover:text-white"
                        >
                            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                            <span>{address}</span>
                        </a>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className={heading}>Quick links</h3>
                        <ul className="mt-5 space-y-3 text-sm">
                            {quickLinks.map((l) => (
                                <li key={l.path}>
                                    <Link to={l.path} className={link}>
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h3 className={heading}>Locations</h3>
                        <ul className="mt-5 space-y-3 text-sm">
                            {locations.map((l) => (
                                <li key={l.label}>
                                    <a href={l.href} target="_blank" rel="noreferrer" className={link}>
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <h3 className={`${heading} mt-8 flex items-center gap-2`}>
                            <Clock className="h-4 w-4 text-brand-500" /> Working hours
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            {hours.map((h) => (
                                <li key={h}>{h}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h3 className={heading}>Contact</h3>
                        <ul className="mt-5 space-y-4 text-sm">
                            <li>
                                <a href={`tel:${PHONE_TEL}`} className={`${link} flex items-center gap-3`}>
                                    <Phone className="h-4 w-4 shrink-0 text-brand-500" /> {PHONE_DISPLAY}
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${EMAIL}`} className={`${link} flex items-center gap-3 break-all`}>
                                    <Mail className="h-4 w-4 shrink-0 text-brand-500" /> {EMAIL}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={WHATSAPP}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-500"
                                >
                                    <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Map */}
                <div className="relative mt-14 overflow-hidden rounded-2xl border border-white/10">
                    <iframe
                        title="SERD office location"
                        src={mapEmbed}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-64 w-full sm:h-80"
                    />
                    <a
                        href={mapLink}
                        target="_blank"
                        rel="noreferrer"
                        className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-brand-50"
                    >
                        <MapPin className="h-4 w-4 text-brand-600" /> Open in Google Maps
                    </a>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row">
                    <p>© {new Date().getFullYear()} SERD. All rights reserved.</p>
                    <p>Samanti Education & Rural Development Foundation</p>
                </div>
            </div>
        </footer>
    )
}