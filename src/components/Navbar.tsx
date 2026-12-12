import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import clsx from 'clsx'
import { menu } from '../data/menu'

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const [expanded, setExpanded] = useState<string | null>(null)
    const { pathname } = useLocation()

    useEffect(() => {
        setOpen(false)
        setExpanded(null)
    }, [pathname])

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
    }, [open])

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        clsx(
            'rounded-lg px-3 py-2 text-sm font-medium transition',
            isActive
                ? 'bg-brand-50 text-brand-600'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        )

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-24">
                <Link
                    to="/"
                    aria-label="SERD home"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="flex shrink-0 cursor-pointer items-center transition hover:scale-105"
                >
                    <img
                        src="/images/samanti-logo.jpeg"
                        alt="Samanti Group logo"
                        className="h-14 w-auto max-w-[220px] object-contain object-left sm:h-16 sm:max-w-[300px] lg:h-20 lg:max-w-[380px]"
                    />
                </Link>

                {/* Desktop */}
                <ul className="hidden items-center gap-1 lg:flex">
                    {menu.map((item) => (
                        <li key={item.label} className="group relative">
                            {item.children ? (
                                <>
                                    <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
                                        {item.label}
                                        <ChevronDown className="h-4 w-4 transition group-hover:rotate-180 group-focus-within:rotate-180" />
                                    </button>
                                    <div className="invisible absolute left-0 top-full w-56 translate-y-2 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                                        <ul className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                                            {item.children.map((c) => (
                                                <li key={c.path}>
                                                    <NavLink
                                                        to={c.path}
                                                        className={({ isActive }) =>
                                                            clsx(
                                                                'block rounded-lg px-3 py-2 text-sm transition',
                                                                isActive
                                                                    ? 'bg-brand-600 text-white'
                                                                    : 'text-slate-600 hover:bg-brand-50 hover:text-brand-600'
                                                            )
                                                        }
                                                    >
                                                        {c.label}
                                                    </NavLink>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </>
                            ) : (
                                <NavLink to={item.path} end className={linkClass}>
                                    {item.label}
                                </NavLink>
                            )}
                        </li>
                    ))}
                </ul>

                {/* Mobile toggle */}
                <button
                    onClick={() => setOpen((o) => !o)}
                    aria-label="Toggle menu"
                    className="rounded-lg p-2 text-slate-900 hover:bg-slate-100 lg:hidden"
                >
                    {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'calc(100vh - 5rem)' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-y-auto bg-white lg:hidden"
                    >
                        <ul className="space-y-1 p-4">
                            {menu.map((item) => (
                                <li key={item.label}>
                                    {item.children ? (
                                        <>
                                            <button
                                                onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                                                className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left font-medium text-slate-800 hover:bg-slate-100"
                                            >
                                                {item.label}
                                                <ChevronDown
                                                    className={clsx('h-5 w-5 transition', expanded === item.label && 'rotate-180')}
                                                />
                                            </button>
                                            <AnimatePresence>
                                                {expanded === item.label && (
                                                    <motion.ul
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        className="overflow-hidden pl-4"
                                                    >
                                                        {item.children.map((c) => (
                                                            <li key={c.path}>
                                                                <NavLink
                                                                    to={c.path}
                                                                    className="block rounded-lg px-3 py-2.5 text-slate-600 hover:bg-brand-50 hover:text-brand-600"
                                                                >
                                                                    {c.label}
                                                                </NavLink>
                                                            </li>
                                                        ))}
                                                    </motion.ul>
                                                )}
                                            </AnimatePresence>
                                        </>
                                    ) : (
                                        <NavLink
                                            to={item.path}
                                            end
                                            className="block rounded-lg px-3 py-3 font-medium text-slate-800 hover:bg-slate-100"
                                        >
                                            {item.label}
                                        </NavLink>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}