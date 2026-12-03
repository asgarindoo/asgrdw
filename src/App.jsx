import { MotionConfig } from 'framer-motion'
import { profile } from './data/profile'
import { HeroAndAbout } from './components/HeroAndAbout'
import { ExperienceSection } from './components/ExperienceSection'
import { ProjectsSection } from './components/ProjectsSection'
import { EducationSection } from './components/EducationSection'
import { SkillsSection } from './components/SkillsSection'
import { ContactFooter } from './components/ContactFooter'

function MobileGate({ profile }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#0A0A0A] px-6 text-center text-white lg:hidden">
      <div className="max-w-sm space-y-5">
        <h1 className="font-display text-3xl font-normal tracking-tight text-white">
          Please open on a desktop.
        </h1>

        <p className="text-sm leading-relaxed text-[#A1A1AA]">
          This website is unavailable on phones and tablets. For mobile viewing,
          please open the CV directly.
        </p>

        {profile.cv?.pdfUrl && (
          <div className="pt-2">
            <a
              href={profile.cv.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-opacity hover:opacity-85"
            >
              Open CV
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MobileGate profile={profile} />

      <div className="hidden min-h-screen w-full text-[#52525B] lg:block">
        <main>
          <HeroAndAbout profile={profile} />
          <ExperienceSection experience={profile.experience} />
          <ProjectsSection projects={profile.projects} />
          <EducationSection
            education={profile.education}
            training={profile.training}
            organizations={profile.organizations}
          />
          <SkillsSection skills={profile.skills} />
        </main>

        <ContactFooter profile={profile} />
      </div>
    </MotionConfig>
  )
}
