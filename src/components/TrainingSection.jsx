import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { EntityLogo, EditorialLink, SectionEyebrow } from './Shared'

export function TrainingSection({ training = [] }) {
  const [openIndex, setOpenIndex] = useState(0)

  if (!training.length) return null

  return (
    <section
      id="training"
      aria-label="Training and Certification"
      className="w-full border-t border-[#E5E7EB] px-6 py-16 sm:px-12 sm:py-24 lg:px-20"
    >
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <SectionEyebrow>Training &amp; Certification</SectionEyebrow>
        <span className="text-xs font-medium text-[#94A3B8] tabular-nums">
          {training.length} {training.length === 1 ? 'program' : 'programs'} · Click row to expand
        </span>
      </div>

      <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
        {training.map((item, idx) => {
          const isOpen = openIndex === idx
          const num = String(idx + 1).padStart(2, '0')

          return (
            <article key={`${item.provider}-${idx}`} className="py-7">
              <div
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="grid cursor-pointer grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10"
              >
                {/* Left 4 cols: Index + Logo + Period & Location */}
                <div className="flex items-start gap-4 lg:col-span-4">
                  <span className="pt-1 text-xs font-bold tracking-[0.16em] text-[#94A3B8] tabular-nums">
                    {num}
                  </span>
                  <EntityLogo logo={item.logo} name={item.provider} size="lg" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                      {item.period}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#94A3B8]">
                      {item.location}
                    </p>
                  </div>
                </div>

                {/* Middle 6 cols: Provider Title + Program */}
                <div className="lg:col-span-6" onClick={(e) => e.stopPropagation()}>
                  <h3 className="font-display text-2xl font-normal tracking-tight text-[#52525B]">
                    <EditorialLink title={item.provider} url={item.url} />
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#71717A]">
                    {item.program}
                  </p>
                </div>

                {/* Right 2 cols: Minimalist +/- toggle */}
                <div className="flex items-center justify-start lg:col-span-2 lg:justify-end">
                  {item.highlights?.length > 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setOpenIndex(isOpen ? -1 : idx)
                      }}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-2 pt-1 text-xs font-semibold tracking-wide text-[#71717A] transition-colors hover:text-[#52525B]"
                    >
                      <span>{isOpen ? 'Collapse' : 'Curriculum'}</span>
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </button>
                  )}
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && item.highlights?.length > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
                      <div className="hidden lg:block lg:col-span-4" />
                      <ul className="space-y-2.5 border-l border-[#CBD5E1] pl-5 text-[15px] leading-relaxed text-[#52525B] lg:col-span-8">
                        {item.highlights.map((point, pIdx) => (
                          <li key={pIdx}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          )
        })}
      </div>
    </section>
  )
}
