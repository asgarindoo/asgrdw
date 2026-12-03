import { FileText } from 'lucide-react'
import { SectionEyebrow, SOCIAL_ICONS } from './Shared'
import { Atmosphere } from './Atmosphere'

export function ContactFooter({ profile }) {
  const { name, contact, socials, cv, lastUpdated } = profile

  return (
    <footer
      id="contact"
      aria-label="Contact"
      className="relative isolate w-full overflow-hidden border-t border-[#E5E7EB] px-6 pb-14 pt-20 sm:px-12 sm:pt-28 lg:px-20"
    >
      <Atmosphere variant="hero" />

      <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <SectionEyebrow>Contact</SectionEyebrow>
          <p className="mt-5 max-w-2xl font-display text-3xl font-light leading-[1.2] tracking-tight text-[#52525B] sm:text-5xl">
            Always open to thoughtful conversations around{' '}
            <span className="italic text-[#71717A]">IT Stuff</span>{' '}
          </p>
        </div>

        <div className="space-y-6 lg:col-span-5 lg:justify-self-end">
          <div className="space-y-2 text-base font-semibold text-[#52525B]">
            {contact?.email && (
              <div>
                <a
                  href={`mailto:${contact.email}`}
                  className="underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#52525B] hover:decoration-[#52525B]"
                >
                  {contact.email}
                </a>
              </div>
            )}
            {contact?.phone && (
              <div>
                <a
                  href={`tel:${contact.phone}`}
                  className="text-sm font-medium text-[#64748B] transition-colors hover:text-[#52525B]"
                >
                  {contact.phone}
                </a>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-[#475569]">
            {socials?.map((item) => {
              const Icon = SOCIAL_ICONS[item.label.toLowerCase()]
              return (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#52525B]"
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{item.label}</span>
                </a>
              )
            })}

            {cv?.pdfUrl && (
              <a
                href={cv.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#52525B]"
              >
                <FileText className="h-4 w-4" strokeWidth={1.8} />
                <span>Resume</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-6 text-xs font-medium text-[#94A3B8]">
        <span>
          © {new Date().getFullYear()} {name}
        </span>
        {lastUpdated && <span>Last updated {lastUpdated}</span>}
      </div>
    </footer>
  )
}
