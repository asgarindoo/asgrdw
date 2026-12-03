import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionEyebrow } from './Shared'
import { Atmosphere } from './Atmosphere'

export function SkillsSection({ skills }) {
  const [filter, setFilter] = useState('all')

  const hard = skills?.hard || []
  const soft = skills?.soft || []

  if (!hard.length && !soft.length) return null

  const items =
    filter === 'hard'
      ? hard.map((label) => ({ label, kind: 'hard' }))
      : filter === 'soft'
        ? soft.map((label) => ({ label, kind: 'soft' }))
        : [
            ...hard.map((label) => ({ label, kind: 'hard' })),
            ...soft.map((label) => ({ label, kind: 'soft' })),
          ]

  return (
    <section
      id="skills"
      aria-label="Skills and Tools"
      className="relative isolate w-full overflow-hidden border-t border-[#E5E7EB] px-6 py-20 sm:px-12 sm:py-28 lg:px-20"
    >
      <Atmosphere variant="hero" />

      <div className="relative z-10">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4">
          <SectionEyebrow>Skills &amp; Tools</SectionEyebrow>

          <div className="flex items-center gap-6 text-xs font-semibold">
            {[
              { id: 'all', label: 'All' },
              { id: 'hard', label: 'Technical' },
              { id: 'soft', label: 'Interpersonal' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer pb-1 transition-colors ${
                  filter === tab.id
                    ? 'border-b border-[#52525B] text-[#52525B]'
                    : 'text-[#94A3B8] hover:text-[#52525B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Typographic Specimen Flow — no bars, no percentages, no badge clutter */}
        <div className="group/specimen flex flex-wrap items-baseline gap-x-8 gap-y-4 sm:gap-x-12 sm:gap-y-6">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.span
                key={item.label}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className={`cursor-default transition-all duration-200 group-hover/specimen:opacity-30 hover:!opacity-100 ${
                  item.kind === 'hard'
                    ? 'font-display text-2xl font-normal tracking-tight text-[#52525B] hover:text-[#52525B] sm:text-4xl'
                    : 'font-display text-xl italic font-normal text-[#475569] hover:text-[#52525B] sm:text-3xl'
                }`}
              >
                {item.label}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
