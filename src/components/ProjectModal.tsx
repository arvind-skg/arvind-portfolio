import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onSelectProject: (id: string) => void;
  onClose: () => void;
}

export function ProjectModal({
  project,
  allProjects,
  onSelectProject,
  onClose,
}: ProjectModalProps) {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  const currentIndex = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : allProjects[0];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/55 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#D6D2C9] bg-[#FAF8F5] p-6 sm:p-10"
          >
            <div className="flex items-start justify-between gap-6 border-b border-[#E2DFD7] pb-6">
              <div>
                <p className="font-mono text-[11px] tracking-widest text-[#6D2832] uppercase">
                  {project.role} · {project.categories.join(' / ')}
                </p>
                <h2
                  id="modal-project-title"
                  className="mt-2 font-serif text-3xl font-normal text-[#141413] sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-[#5C5A55]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="border border-[#E2DFD7] bg-[#FAF8F5] p-2 text-[#5C5A55] transition-colors hover:border-[#141413] hover:text-[#141413]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Large Screenshot Gallery */}
            {project.images.length > 0 && (
              <div className="mt-8">
                <div className="relative border border-[#E2DFD7] bg-[#F1EFEA]">
                  <img
                    src={project.images[imgIdx]}
                    alt={`${project.title} screenshot ${imgIdx + 1}`}
                    className="aspect-[16/9] w-full object-contain"
                  />

                  {project.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setImgIdx((i) => (i - 1 + project.images.length) % project.images.length)
                        }
                        aria-label="Previous screenshot"
                        className="absolute top-1/2 left-3 -translate-y-1/2 border border-[#D6D2C9] bg-[#FAF8F5]/90 p-2 text-[#141413] hover:bg-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setImgIdx((i) => (i + 1) % project.images.length)}
                        aria-label="Next screenshot"
                        className="absolute top-1/2 right-3 -translate-y-1/2 border border-[#D6D2C9] bg-[#FAF8F5]/90 p-2 text-[#141413] hover:bg-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {project.images.length > 1 && (
                  <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                    {project.images.map((src, idx) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setImgIdx(idx)}
                        className={`h-14 w-24 shrink-0 overflow-hidden border transition-opacity ${
                          idx === imgIdx
                            ? 'border-[#6D2832] opacity-100'
                            : 'border-[#E2DFD7] opacity-55 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={src}
                          alt={`${project.title} thumbnail ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {project.award && (
              <div className="mt-6 border-l-2 border-[#6D2832] bg-[#F1EFEA] px-4 py-3 text-sm text-[#141413]">
                {project.award}
              </div>
            )}

            {project.integrityNote && (
              <div className="mt-4 border-l-2 border-[#78756E] bg-[#F1EFEA] px-4 py-3 text-xs leading-relaxed text-[#5C5A55]">
                {project.integrityNote}
              </div>
            )}

            {/* Editorial Case Study Body */}
            <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#3B3935]">
              <div>
                <h3 className="font-mono text-xs tracking-widest text-[#78756E] uppercase">
                  Overview
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#141413]">{project.summary}</p>
              </div>

              <div className="grid gap-8 border-t border-[#E2DFD7] pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs tracking-widest text-[#78756E] uppercase">
                    Problem
                  </h4>
                  <p className="mt-2 text-[#5C5A55]">{project.problem}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs tracking-widest text-[#78756E] uppercase">
                    Solution
                  </h4>
                  <p className="mt-2 text-[#5C5A55]">{project.solution}</p>
                </div>
              </div>

              <div className="border-t border-[#E2DFD7] pt-6">
                <h3 className="font-mono text-xs tracking-widest text-[#78756E] uppercase">
                  My Contribution
                </h3>
                <p className="mt-2 text-[#3B3935]">{project.contribution}</p>
              </div>

              <div className="border-t border-[#E2DFD7] pt-6">
                <h3 className="font-mono text-xs tracking-widest text-[#78756E] uppercase">
                  Key Features
                </h3>
                <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[#3B3935]">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#6D2832]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#E2DFD7] pt-6">
                <h3 className="font-mono text-xs tracking-widest text-[#78756E] uppercase">
                  Architecture &amp; Workflow
                </h3>
                <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {project.architecture.map((step, i) => (
                    <div key={step.label} className="border-t border-[#D6D2C9] pt-3">
                      <div className="font-mono text-[11px] text-[#6D2832]">0{i + 1}</div>
                      <div className="mt-1 font-medium text-[#141413]">{step.label}</div>
                      <div className="mt-1 text-xs text-[#5C5A55]">{step.detail}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E2DFD7] pt-6">
                <h3 className="font-mono text-xs tracking-widest text-[#78756E] uppercase">
                  Challenges &amp; Learnings
                </h3>
                <p className="mt-2 text-[#5C5A55]">{project.learnings}</p>
              </div>

              <div className="border-t border-[#E2DFD7] pt-6">
                <h3 className="font-mono text-xs tracking-widest text-[#78756E] uppercase">
                  Technologies
                </h3>
                <p className="mt-2 font-mono text-xs text-[#3B3935]">{project.tech.join(' · ')}</p>
              </div>

              {(project.githubUrl || project.liveUrl) && (
                <div className="flex flex-wrap gap-6 border-t border-[#E2DFD7] pt-6">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-[#141413] underline decoration-[#6D2832] underline-offset-4 hover:text-[#6D2832]"
                    >
                      Source Code ↗
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-[#141413] underline decoration-[#6D2832] underline-offset-4 hover:text-[#6D2832]"
                    >
                      Live Deployment ↗
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Project Navigation */}
            <div className="mt-10 flex items-center justify-between border-t border-[#E2DFD7] pt-6 text-sm">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject.id)}
                className="inline-flex items-center gap-2 text-[#5C5A55] transition-colors hover:text-[#141413]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>
                  <span className="block font-mono text-[10px] text-[#78756E] uppercase">
                    Previous
                  </span>
                  <span className="font-medium text-[#141413]">{prevProject.title}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject.id)}
                className="inline-flex items-center gap-2 text-right text-[#5C5A55] transition-colors hover:text-[#141413]"
              >
                <span>
                  <span className="block font-mono text-[10px] text-[#78756E] uppercase">Next</span>
                  <span className="font-medium text-[#141413]">{nextProject.title}</span>
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
