import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectStackModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export function ProjectStackModal({ project, onClose }: ProjectStackModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const layers = project.techStackLayers ?? [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-2 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-stack-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-widest text-[var(--accent)] sm:text-xs">
              <Layers className="h-3.5 w-3.5 shrink-0" />
              <span>Architecture &amp; Tech Stack</span>
            </p>
            <h3
              id="project-stack-modal-title"
              className="mt-0.5 truncate font-display text-base font-bold tracking-tight text-[var(--text-primary)] sm:text-xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close tech stack details"
            className="atelier-btn-secondary h-9 w-9 shrink-0 cursor-pointer p-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto bg-[var(--bg-canvas)]/60 p-4 sm:p-6">
          <p className="mb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          <div className="space-y-3">
            {layers.map((entry) => (
              <div
                key={entry.layer}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
              >
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
                    {entry.layer}
                  </h4>
                  {entry.path && (
                    <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-xs text-[var(--accent)]">
                      {entry.path}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {entry.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
