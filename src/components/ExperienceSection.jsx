import { useState, useMemo } from 'react'
import { EntityLogo, EditorialLink, SectionEyebrow } from './Shared'

const MONTHS = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
}

function parseDateToken(token = '', fallbackYear = 2026) {
  const lower = token.trim().toLowerCase()
  if (!lower) return fallbackYear
  if (lower.includes('present') || lower.includes('now')) {
    return 2026 + 11 / 12
  }
  const yearMatch = lower.match(/\b(19|20)\d{2}\b/)
  const year = yearMatch ? Number(yearMatch[0]) : fallbackYear
  let month = 0
  for (const [abbr, idx] of Object.entries(MONTHS)) {
    if (lower.includes(abbr)) {
      month = idx
      break
    }
  }
  return year + month / 12
}

function parsePeriodRange(period = '') {
  const parts = period.split(/—|–|-/).map((s) => s.trim())
  const start = parseDateToken(parts[0], 2023)
  const end = parts[1]
    ? parseDateToken(parts[1], Math.floor(start) + 1)
    : start + 0.5
  return {
    start,
    end: Math.max(end, start + 0.25),
  }
}

export function ExperienceSection({ experience = [] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const timeline = useMemo(() => {
    if (!experience.length) return { items: [], minYear: 2023, maxYear: 2027 }

    const parsed = experience.map((item, idx) => ({
      item,
      idx,
      ...parsePeriodRange(item.period),
    }))

    // Sort left-to-right chronologically for the horizontal Notion timeline
    const chronological = [...parsed].sort((a, b) => a.start - b.start)
    const minYear = Math.floor(Math.min(...parsed.map((p) => p.start)))
    const maxYear = Math.ceil(Math.max(...parsed.map((p) => p.end)))

    return {
      items: chronological,
      minYear,
      maxYear: Math.max(maxYear, minYear + 1),
    }
  }, [experience])

  if (!experience.length) return null

  const activeItem = experience[activeIndex] || experience[0]
  const totalSpan = timeline.maxYear - timeline.minYear
  const years = Array.from(
    { length: totalSpan + 1 },
    (_, i) => timeline.minYear + i
  )

  return (
    <section
      id="experience"
      aria-label="Experience"
      className="w-full border-t border-[#E5E7EB] px-6 py-16 sm:px-12 sm:py-24 lg:px-20"
    >
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <SectionEyebrow>Experience</SectionEyebrow>
        <span className="text-xs font-medium text-[#94A3B8]">
          {timeline.minYear} — {timeline.maxYear} · Click a timeline bar to inspect
        </span>
      </div>

      {/* Notion-style Left-to-Right Horizontal Timeline */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[640px]">
          {/* Horizontal Year Axis */}
          <div className="relative mb-3 flex justify-between border-b border-[#E5E7EB] pb-2 text-xs font-semibold text-[#94A3B8]">
            {years.map((yr) => (
              <span key={yr}>{yr}</span>
            ))}
          </div>

          {/* Timeline Tracks with subtle vertical year gridlines */}
          <div className="relative divide-y divide-[#E5E7EB]/70">
            {/* Vertical year guide lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex justify-between"
            >
              {years.map((yr) => (
                <span key={yr} className="h-full w-px bg-[#E5E7EB]/50" />
              ))}
            </div>

            {timeline.items.map(({ item, idx, start, end }) => {
              const isActive = idx === activeIndex
              const leftPct = Math.max(
                0,
                Math.min(82, ((start - timeline.minYear) / totalSpan) * 100)
              )
              const widthPct = Math.max(
                16,
                Math.min(100 - leftPct, ((end - start) / totalSpan) * 100)
              )

              return (
                <div key={`${item.company}-${idx}`} className="relative py-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      marginLeft: `${leftPct}%`,
                      width: `${widthPct}%`,
                    }}
                    className="group relative flex cursor-pointer flex-col text-left transition-opacity"
                  >
                    {/* Label & logo above the horizontal timeline span bar */}
                    <div className="mb-1.5 flex items-center gap-2.5 pr-2">
                      <EntityLogo logo={item.logo} name={item.company} />
                      <div className="min-w-0">
                        <p
                          className={`truncate text-sm transition-colors ${
                            isActive
                              ? 'font-bold text-[#52525B]'
                              : 'font-semibold text-[#71717A] group-hover:text-[#52525B]'
                          }`}
                        >
                          {item.company}
                        </p>
                        <p className="truncate text-xs text-[#94A3B8]">
                          {item.role} · {item.period}
                        </p>
                      </div>
                    </div>

                    {/* Clean minimal horizontal duration bar (no card/badge box) */}
                    <div className="relative flex items-center">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                          isActive
                            ? 'bg-[#52525B]'
                            : 'bg-[#CBD5E1] group-hover:bg-[#71717A]'
                        }`}
                      />
                      <span
                        className={`h-[2px] flex-1 transition-colors ${
                          isActive
                            ? 'bg-[#52525B]'
                            : 'bg-[#CBD5E1] group-hover:bg-[#71717A]'
                        }`}
                      />
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                          isActive
                            ? 'bg-[#52525B]'
                            : 'bg-[#CBD5E1] group-hover:bg-[#71717A]'
                        }`}
                      />
                    </div>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Selected Role Details — flat clean sans-serif below the timeline, zero cards/boxes */}
      <article className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E5E7EB] pt-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="flex items-start gap-3">
            <EntityLogo logo={activeItem.logo} name={activeItem.company} />
            <div>
              <h3 className="font-display text-2xl font-normal tracking-tight text-[#52525B]">
                <EditorialLink title={activeItem.company} url={activeItem.url} />
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-[#71717A]">
                {activeItem.role}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#94A3B8]">
                {activeItem.period} · {activeItem.location}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {activeItem.summary && (
            <p className="text-sm leading-relaxed text-[#64748B]">
              {activeItem.summary}
            </p>
          )}

          {activeItem.highlights?.length > 0 && (
            <ul className="space-y-1.5 text-sm leading-relaxed text-[#52525B]">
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
      </article>
    </section>
  )
}
