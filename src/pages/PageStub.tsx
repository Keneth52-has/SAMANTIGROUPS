import { motion } from 'framer-motion'

export default function PageStub({ title }: { title: string }) {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-extrabold text-slate-900 sm:text-5xl"
      >
        {title}
      </motion.h1>
      <p className="mt-4 text-slate-500">Content coming soon.</p>
    </main>
  )
}