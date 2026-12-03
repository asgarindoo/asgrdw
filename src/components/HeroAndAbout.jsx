import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Mouse, Mail } from 'lucide-react'
import { InteractivePortrait } from './InteractivePortrait'
import { DataFlower } from './DataFlower'
import { SOCIAL_ICONS } from './Shared'

const NAME_LINES = [
  {
    text: 'Asgarindo',
    style:
      'font-display font-normal text-[#52525B] self-start sm:absolute sm:left-0 sm:top-[2%] lg:left-0 lg:top-[2%]',
  },
  {
    text: 'Dwiki',
    style:
      'font-display italic font-medium text-[#71717A] self-start ml-[10%] sm:ml-0 sm:absolute sm:left-[6%] sm:bottom-[14%] lg:left-[7%] lg:bottom-[15%]',
  },
  {
    text: 'Ibrahim',
    style:
      'font-display font-normal text-[#52525B] self-end mr-[6%] sm:mr-0 sm:absolute sm:right-[6%] sm:top-[22%] lg:right-[7%] lg:top-[24%]',
  },
  {
    text: 'Adji',
    style:
      'font-display font-medium text-[#52525B] self-end sm:absolute sm:right-[5%] sm:bottom-[5%] lg:right-[7%] lg:bottom-[5%]',
  },
]

export function HeroAndAbout({ profile }) {
  const {
    name,
    subtitle,
    photo,
    revealPhoto,
    about,
    contact,
    cv,
    socials,
  } = profile

  const [isBaim, setIsBaim] = useState(false)

  const ibrahimLetters = isBaim
    ? [
      { id: 'B', char: 'B' },
      { id: 'a', char: 'a' },
      { id: 'i2', char: 'i' },
      { id: 'm', char: 'm' },
    ]
    : [
      { id: 'I', char: 'I' },
      { id: 'b', char: 'b' },
      { id: 'r', char: 'r' },
      { id: 'a', char: 'a' },
      { id: 'h', char: 'h' },
      { id: 'i2', char: 'i' },
      { id: 'm', char: 'm' },
    ]

  return (
    <>
      {/* HERO: Full-Viewport Height so About sits cleanly below the fold */}
      <header className="relative isolate flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-6 pb-6 pt-12 sm:px-12 sm:pb-8 sm:pt-16 lg:px-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-20 left-6 z-0 hidden select-none font-mono text-[10px] font-medium tracking-[0.22em] text-[#94A3B8]/75 sm:left-12 lg:left-20 lg:block"
        >
          07°15&apos;S · 112°45&apos;E · UTC+07
        </div>

        {contact?.location && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-20 right-6 z-0 hidden select-none font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#94A3B8]/75 sm:right-12 lg:right-20 lg:block"
          >
            {contact.location}
          </div>
        )}

        <DataFlower />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold tracking-[0.16em] text-[#64748B]">
          <span className="uppercase">{subtitle}</span>

          <div className="flex items-center gap-5">
            {socials?.map((item) => {
              const Icon = SOCIAL_ICONS[item.label.toLowerCase()]
              if (!Icon) return null

              if (!item.url) {
                return (
                  <span
                    key={item.label}
                    title={`${item.label} (isi URL di src/data/profile.js)`}
                    aria-label={item.label}
                    className="text-[#CBD5E1]"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                )
              }

              return (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="text-[#64748B] transition-colors hover:text-[#52525B]"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                </a>
              )
            })}

            {contact?.email && (
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email"
                title={contact.email}
                className="text-[#64748B] transition-colors hover:text-[#52525B]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.8} />
              </a>
            )}

            {cv?.pdfUrl && (
              <a
                href={cv.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CV/Resume PDF"
                title="CV/Resume"
                className="text-[#64748B] transition-colors hover:text-[#52525B]"
              >
                <FileText className="h-4 w-4" strokeWidth={1.8} />
              </a>
            )}
          </div>
        </div>

        <div className="relative z-10 flex flex-1 items-center py-6">
          {/* Asymmetric 4-quadrant Typographic Sculpture framing centered DataFlower */}
          <h1
            aria-label={name}
            className="relative z-10 flex w-full flex-col justify-center gap-2 sm:block sm:min-h-[56vh] lg:min-h-[64vh]"
          >
            {NAME_LINES.map((line, idx) => {
              if (line.text === 'Ibrahim') {
                return (
                  <div
                    key="Ibrahim"
                    className={`relative w-fit ${line.style}`}
                  >
                    <motion.button
                      type="button"
                      onClick={() => setIsBaim((prev) => !prev)}
                      title="Click to switch Ibrahim / Baim"
                      initial={{ opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.7,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ x: 8 }}
                      className="relative inline-flex w-fit cursor-pointer select-none items-baseline text-left font-display text-[clamp(3.15rem,7.5vw,6.75rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#52525B]"
                    >
                      <AnimatePresence mode="popLayout" initial={false}>
                        {ibrahimLetters.map((item) => {
                          const isUpperB = item.id === 'B'
                          return (
                            <motion.span
                              key={item.id}
                              layout
                              initial={{
                                opacity: 0,
                                y: isUpperB ? -22 : 28,
                                scale: 0.8,
                              }}
                              animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                              }}
                              exit={{
                                opacity: 0,
                                y: isUpperB ? -22 : 28,
                                scale: 0.8,
                              }}
                              transition={{
                                duration: 0.32,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="inline-block"
                            >
                              {item.char}
                            </motion.span>
                          )
                        })}
                      </AnimatePresence>
                    </motion.button>

                    {/* Playful editorial annotation at top-right of Ibrahim */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-14 top-1 hidden items-center gap-1.5 sm:-right-20 sm:top-2 sm:inline-flex"
                    >
                      <svg
                        viewBox="0 0 32 20"
                        fill="none"
                        className="h-4 w-7 translate-y-1 text-[#52525B]/70"
                      >
                        <path
                          d="M30 4C20 4 12 9 6 17M6 17L12 16M6 17L7 11"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="font-display text-xs italic font-normal tracking-normal text-[#52525B]/80">
                        {isBaim ? 'back to Ibrahim' : 'click me'}
                      </span>
                    </span>
                  </div>
                )
              }

              return (
                <motion.span
                  key={line.text}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ x: 8 }}
                  className={`block cursor-default select-none text-[clamp(3.15rem,7.5vw,6.75rem)] leading-[1.03] tracking-[-0.025em] transition-colors duration-300 ${line.style}`}
                >
                  {line.text}
                </motion.span>
              )
            })}
          </h1>
        </div>

        {/* Bottom Hero Bar */}
        <div className="relative z-10">
          <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-3.5 text-xs font-semibold text-[#64748B]">
            <span className="inline-flex items-center gap-2">
              <Mouse className="h-3.5 w-3.5 text-[#64748B]" strokeWidth={1.8} />
              <span>Scroll to explore</span>
            </span>
          </div>
        </div>
      </header>

      {/* ABOUT: Editorial Split — Title & Hover Portrait on Left (4 cols), Content on Right (8 cols) */}
      <section
        id="about"
        aria-label="About"
        className="w-full px-6 pb-16 pt-4 sm:px-12 sm:pb-20 sm:pt-6 lg:px-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="flex flex-col items-center gap-5 text-center lg:col-span-4">
            <div>
              <h2 className="font-display text-5xl font-light leading-none tracking-[-0.03em] text-[#52525B] sm:text-6xl lg:text-7xl">
                About
              </h2>
              <span className="mt-3 block text-xs font-semibold uppercase tracking-[0.22em] text-[#64748B]">
                Background &amp; Focus
              </span>
            </div>

            <InteractivePortrait
              photo={photo}
              revealPhoto={revealPhoto}
              name={name}
            />
          </div>

          <div className="lg:col-span-8">
            <p className="w-full text-justify font-display text-xl font-light leading-[1.45] tracking-[-0.015em] text-[#52525B] sm:text-2xl lg:text-[1.75rem]">
              {about}
            </p>
          </div>
        </motion.div>
      </section>
    </>
  )
}
