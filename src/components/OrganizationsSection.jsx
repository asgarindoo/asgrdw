import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EntityLogo, EditorialLink, SectionEyebrow } from './Shared'

export function OrganizationsSection({ organizations = [] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!organizations.length) return null

  const safeIndex = Math.min(activeIndex, organizations.length - 1)
  const activeOrg = organizations[safeIndex]

  return (
    <section
      id="organizations"
      aria-label="Organizations"
      className="w-full border-t border-[#E5E7EB] px-6 py-16 sm:px-12 sm:py-24 lg:px-20"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left 4 cols: Section Eyebrow + Interactive Organization Index */}
        <div className="space-y-6 lg:col-span-4">
          <div className="space-y-2">
            <SectionEyebrow>Organizations</SectionEyebrow>
            <p className="text-xs font-medium text-[#94A3B8]">
              Community &amp; campus involvement
            </p>
          </div>

          <div className="divide-y divide-[#E5E7EB]/80 border-t border-[#E5E7EB]">
            {organizations.map((org, idx) => {
              const isActive = idx === safeIndex
              const num = String(idx + 1).padStart(2, '0')
              return (
                <button
                  key={`${org.organization}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative flex w-full items-baseline justify-between gap-3 py-3.5 pl-4 text-left transition-colors focus:outline-none"
                >
                  {isActive && (
                    <motion.span
                      layoutId="orgActiveBar"
                      className="absolute left-0 top-2 bottom-2 w-[2.5px] rounded-full bg-[#52525B]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <div className="min-w-0">
                    <span className="mr-2 text-[11px] font-bold tracking-[0.14em] text-[#94A3B8] tabular-nums">
                      {num}
                    </span>
                    <span
                      className={`text-sm font-semibold transition-colors ${
                        isActive ? 'text-[#52525B]' : 'text-[#71717A] group-hover:text-[#52525B]'
                      }`}
                    >
                      {org.organization}
                    </span>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-[#94A3B8] tabular-nums">
                    {org.period}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right 8 cols: Active Organization Details */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {activeOrg && (
              <motion.article
                key={`${activeOrg.organization}-${safeIndex}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="space-y-6 lg:border-l lg:border-[#E5E7EB] lg:pl-12"
              >
                <div className="flex items-start gap-4">
                  <EntityLogo
                    logo={activeOrg.logo}
                    name={activeOrg.organization}
                    size="lg"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                      {activeOrg.period} · {activeOrg.location}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#52525B]">
                      <EditorialLink
                        title={activeOrg.organization}
                        url={activeOrg.url}
                      />
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#71717A]">
                      {activeOrg.role}
                    </p>
                  </div>
                </div>

                {activeOrg.summary && (
                  <p className="text-[15px] leading-relaxed text-[#64748B]">
                    {activeOrg.summary}
                  </p>
                )}

                {activeOrg.highlights?.length > 0 && (
                  <ul className="space-y-2.5 border-l border-[#CBD5E1] pl-5 text-[15px] leading-relaxed text-[#52525B]">
                    {activeOrg.highlights.map((point, pIdx) => (
                      <li key={pIdx}>{point}</li>
                    ))}
                  </ul>
                )}
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
