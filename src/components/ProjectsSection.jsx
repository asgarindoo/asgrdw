import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { EditorialLink, SectionEyebrow } from "./Shared";

export function ProjectsSection({ projects = [] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxProject, setLightboxProject] = useState(null);
  const stripRef = useRef(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.context).filter(Boolean)));
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.context === selectedCategory);
  }, [projects, selectedCategory]);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;
  const activeProject = filtered[safeIndex];

  const scrollStrip = (direction) => {
    if (!stripRef.current) return;
    stripRef.current.scrollBy({
      left: direction * 340,
      behavior: "smooth",
    });
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setActiveIndex(0);
    if (stripRef.current) {
      stripRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  if (!projects.length) return null;

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="w-full border-t border-[#E5E7EB] px-6 py-16 sm:px-12 sm:py-24 lg:px-20"
    >
      {/* Header Row — matches ExperienceSection rhythm */}
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-6">
          <SectionEyebrow>Projects</SectionEyebrow>

          {categories.length > 2 && (
            <div className="flex flex-wrap items-center gap-4">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`relative pb-1 text-xs font-semibold tracking-wide transition-colors ${
                      isSelected ? "text-[#52525B]" : "text-[#94A3B8] hover:text-[#71717A]"
                    }`}
                  >
                    {cat}
                    {isSelected && (
                      <motion.span
                        layoutId="projectFilterLine"
                        className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#52525B]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-[#94A3B8]">
          <span className="tabular-nums">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"} · Hover or click to read
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollStrip(-1)}
              aria-label="Scroll projects left"
              className="p-1 text-[#71717A] hover:text-[#52525B] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(1)}
              aria-label="Scroll projects right"
              className="p-1 text-[#71717A] hover:text-[#52525B] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Notion-style Left-to-Right Horizontal Strip */}
      <div
        ref={stripRef}
        className="overflow-x-auto pb-4 [scrollbar-width:thin] [scrollbar-color:#CBD5E1_transparent]"
      >
        <div className="flex items-stretch min-w-max border-t border-[#E5E7EB]">
          {filtered.map((project, idx) => {
            const isActive = idx === safeIndex;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <article
                key={`${project.title}-${idx}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group relative w-[260px] sm:w-[290px] shrink-0 cursor-pointer pt-5 pr-6 ${
                  idx > 0 ? "pl-6 border-l border-[#E5E7EB]/75" : ""
                }`}
              >
                {/* Sliding thick Notion-style bar along the top horizontal axis */}
                {isActive && (
                  <motion.span
                    layoutId="projectStripBar"
                    className={`absolute top-[-2px] ${idx > 0 ? "left-6" : "left-0"} right-6 h-[3px] rounded-full bg-[#52525B]`}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}

                {/* Node dot on the top axis */}
                <span
                  className={`absolute top-[-4px] ${idx > 0 ? "left-6" : "left-0"} h-[7px] w-[7px] rounded-full transition-colors ${
                    isActive ? "bg-[#52525B]" : "bg-[#CBD5E1] group-hover:bg-[#71717A]"
                  }`}
                />

                {/* Index + Period */}
                <div className="mb-2.5 flex items-center justify-between text-xs font-semibold tracking-[0.14em] text-[#94A3B8] uppercase tabular-nums">
                  <span className={isActive ? "text-[#52525B]" : ""}>{num}</span>
                  <span>{project.period}</span>
                </div>

                {/* Optional Image (only rendered when image URL exists) */}
                {project.image && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(idx);
                      setLightboxProject(project);
                    }}
                    className="mb-3 block w-full aspect-[16/10] overflow-hidden text-left focus:outline-none"
                    aria-label={`Preview ${project.title}`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-300"
                    />
                  </button>
                )}

                {/* Title in site's editorial Fraunces font */}
                <h3
                  className={`font-display text-lg font-normal leading-snug transition-colors ${
                    isActive ? "text-[#52525B]" : "text-[#71717A] group-hover:text-[#52525B]"
                  }`}
                >
                  {project.title}
                </h3>

                {/* Context */}
                {project.context && (
                  <p className="mt-1 text-xs font-semibold text-[#94A3B8]">
                    {project.context}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Selected Project Full Details — flat 12-col editorial band matching ExperienceSection */}
      {activeProject && (
        <article className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E5E7EB] pt-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8] tabular-nums">
              {String(safeIndex + 1).padStart(2, "0")} · {activeProject.context || "Project"} ·{" "}
              {activeProject.period}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-normal tracking-tight text-[#52525B]">
              {activeProject.url ? (
                <EditorialLink title={activeProject.title} url={activeProject.url} />
              ) : (
                activeProject.title
              )}
            </h3>
          </div>

          <div className="space-y-3 lg:col-span-8">
            <p className="text-[15px] leading-relaxed text-[#64748B]">
              {activeProject.summary}
            </p>

            {Array.isArray(activeProject.stack) && activeProject.stack.length > 0 && (
              <p className="text-sm font-medium text-[#94A3B8]">
                {activeProject.stack.join(" · ")}
              </p>
            )}
          </div>
        </article>
      )}

      {/* Minimal Image Lightbox when a project screenshot is clicked */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#F8F9FB]/92 backdrop-blur-sm p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full space-y-4"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#52525B]">
                <span>
                  {lightboxProject.title} · {lightboxProject.period}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxProject(null)}
                  className="p-1 text-[#71717A] hover:text-[#52525B]"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <img
                src={lightboxProject.image}
                alt={lightboxProject.title}
                className="w-full max-h-[70vh] object-contain"
              />
              <p className="text-sm leading-relaxed text-[#64748B]">
                {lightboxProject.summary}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
