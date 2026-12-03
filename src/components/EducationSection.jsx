import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { EntityLogo, EditorialLink, SectionEyebrow } from './Shared'

export function EducationSection({
  education = [],
  training = [],
  organizations = [],
}) {
  const columns = useMemo(
    () => [
      {
        id: 'education',
        num: '01',
        label: 'Education',
        items: education.map((edu, idx) => {
          const gpaMatch = edu.degree?.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/)
          const cleanDegree = gpaMatch
            ? edu.degree.replace(/,?\s*\d+(?:\.\d+)?\s*\/\s*\d+(?:\.\d+)?/, '').trim()
            : edu.degree
          return {
            key: `edu-${idx}`,
            category: 'Education',
            logo: edu.logo,
            title: edu.institution,
            url: edu.url,
            subtitle: cleanDegree,
            period: edu.period,
            location: edu.location,
            highlights: edu.highlights || [],
            gpaMatch,
          }
        }),
      },
      {
        id: 'training',
        num: '02',
        label: 'Training & Certification',
        items: training.map((item, idx) => ({
          key: `trn-${idx}`,
          category: 'Training & Certification',
          logo: item.logo,
          title: item.provider,
          url: item.url,
          subtitle: item.program,
          period: item.period,
          location: item.location,
          highlights: item.highlights || [],
        })),
      },
      {
        id: 'organizations',
        num: '03',
        label: 'Organizations',
        items: organizations.map((org, idx) => ({
          key: `org-${idx}`,
          category: 'Organizations',
          logo: org.logo,
          title: org.organization,
          url: org.url,
          subtitle: org.role,
          period: org.period,
          location: org.location,
          summary: org.summary,
          highlights: org.highlights || [],
        })),
      },
    ],
    [education, training, organizations]
  )

  const firstItem =
    columns.find((c) => c.items.length > 0)?.items[0]?.key ?? 'edu-0'
  const [selectedKey, setSelectedKey] = useState(firstItem)

  const allItems = useMemo(
    () => columns.flatMap((c) => c.items),
    [columns]
  )

  if (!allItems.length) return null

  const activeItem =
    allItems.find((item) => item.key === selectedKey) || allItems[0]

  return (
    <section
      id="education"
      aria-label="Education, Training, and Organizations"
      className="w-full border-t border-[#E5E7EB] px-6 py-16 sm:px-12 sm:py-24 lg:px-20"
    >
      {/* 3-Column Side-by-Side Directory — entries stack downward inside fixed-max-height scrollable lists */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-[#E5E7EB]">
        {columns.map((col, colIdx) => (
          <div
            key={col.id}
            className={
              colIdx === 0
                ? 'lg:pr-8'
                : colIdx === 1
                ? 'lg:px-8'
                : 'lg:pl-8'
            }
          >
            {/* Column Header */}
            <div className="mb-4 flex items-baseline justify-between border-b border-[#E5E7EB] pb-3">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#94A3B8] tabular-nums">
                  {col.num}
                </span>
                <SectionEyebrow>{col.label}</SectionEyebrow>
              </div>
              <span className="text-[11px] font-semibold text-[#94A3B8] tabular-nums">
                {String(col.items.length).padStart(2, '0')}
              </span>
            </div>

            {/* Downward-stacking compact rows (scrolls cleanly when entries grow) */}
            <div className="max-h-[250px] overflow-y-auto divide-y divide-[#E5E7EB]/70 pr-1 [scrollbar-width:thin] [scrollbar-color:#CBD5E1_transparent]">
              {col.items.map((item) => {
                const isSelected = activeItem?.key === item.key
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSelectedKey(item.key)}
                    className={`group flex w-full items-center gap-3.5 py-3.5 text-left transition-opacity focus:outline-none ${
                      isSelected ? 'opacity-100' : 'opacity-55 hover:opacity-95'
                    }`}
                  >
                    <EntityLogo logo={item.logo} name={item.title} size="md" />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#52525B]">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-[#94A3B8]">
                        {item.subtitle} · {item.period}
                      </p>
                    </div>

                    {isSelected && (
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#52525B]"
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Shared 12-Col Detail Inspector Below — matches Experience & Projects */}
      <AnimatePresence mode="wait">
        {activeItem && (
          <motion.article
            key={activeItem.key}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E5E7EB] pt-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="space-y-4 lg:col-span-4">
              <div className="flex items-start gap-3.5">
                <EntityLogo
                  logo={activeItem.logo}
                  name={activeItem.title}
                  size="lg"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                    {activeItem.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-normal tracking-tight text-[#52525B]">
                    <EditorialLink
                      title={activeItem.title}
                      url={activeItem.url}
                    />
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#71717A]">
                    {activeItem.subtitle}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#94A3B8]">
                    {activeItem.period}
                    {activeItem.location ? ` · ${activeItem.location}` : ''}
                  </p>
                </div>
              </div>

              {activeItem.gpaMatch && (
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8] tabular-nums">
                  Score ·{' '}
                  <span className="font-display text-base font-normal text-[#52525B] normal-case">
                    {activeItem.gpaMatch[1]} / {activeItem.gpaMatch[2]}
                  </span>
                </p>
              )}
            </div>

            <div className="space-y-3 lg:col-span-8">
              {activeItem.summary && (
                <p className="text-[15px] leading-relaxed text-[#64748B]">
                  {activeItem.summary}
                </p>
              )}

              {activeItem.highlights?.length > 0 && (
                <ul className="space-y-2 text-[15px] leading-relaxed text-[#52525B]">
                  {activeItem.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-baseline gap-2.5">
                      <span aria-hidden="true" className="text-xs text-[#94A3B8]">
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  )
}
