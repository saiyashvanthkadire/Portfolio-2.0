import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BrainCircuit,
  Clock,
  Globe,
  Layers,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react';
import {
  projectFilters,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { ProjectCard } from './ProjectCard';
import { ProjectStackModal } from './ProjectStackModal';
import { SectionHeading } from './SectionHeading';

const filterIconMap: Record<ProjectCategory, LucideIcon> = {
  All: LayoutGrid,
  'Full Stack': Layers,
  'Web Development': Globe,
  'AI / Machine Learning': BrainCircuit,
  'In Progress': Clock,
};

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [activeStackProject, setActiveStackProject] = useState<ProjectItem | null>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: projects.length,
      'Full Stack': 0,
      'Web Development': 0,
      'AI / Machine Learning': 0,
      'In Progress': 0,
    };
    for (const project of projects) {
      for (const category of project.categories) {
        counts[category] += 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  const gridColsClass =
    filteredProjects.length === 1
      ? 'grid grid-cols-1 gap-6 max-w-xl'
      : filteredProjects.length === 2
        ? 'grid grid-cols-1 gap-6 md:grid-cols-2'
        : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="projects"
      className="atelier-section overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Selected Work &amp; Active Builds"
          description="Hands-on applications spanning full-stack web development, computer vision, and upcoming AI &amp; marketplace platforms."
        />

        {/* Filter Bar: horizontal scroll-snap on mobile, wrapped on sm+ */}
        <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:inline-flex sm:flex-wrap sm:gap-2 sm:overflow-visible sm:rounded-3xl sm:border sm:border-[var(--border-hairline)]/80 sm:bg-[var(--bg-canvas)]/45 sm:p-1.5 sm:backdrop-blur-md"
          >
            {projectFilters.map((filter) => {
              const isSelected = activeFilter === filter;
              const Icon = filterIconMap[filter];
              const count = categoryCounts[filter];

              return (
                <motion.button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                  className={`group relative z-0 inline-flex shrink-0 cursor-pointer snap-start items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                    isSelected
                      ? 'text-[var(--accent-contrast)]'
                      : 'border border-[var(--border-hairline)]/80 bg-[var(--bg-canvas)]/40 text-[var(--text-secondary)] backdrop-blur-sm hover:border-[var(--accent)]/50 hover:bg-[var(--accent-subtle)] hover:text-[var(--accent)] sm:border-transparent sm:bg-transparent'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--accent)] shadow-[0_6px_20px_var(--accent-subtle)]"
                    />
                  )}
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isSelected ? 'text-[var(--accent-contrast)]' : 'text-[var(--accent)]'
                    }`}
                  />
                  <span>{filter}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none transition-colors ${
                      isSelected
                        ? 'bg-white/20 text-[var(--accent-contrast)]'
                        : 'bg-[var(--bg-surface)]/80 text-[var(--text-secondary)] group-hover:text-[var(--accent)]'
                    }`}
                  >
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <p className="shrink-0 font-mono text-xs text-[var(--text-secondary)]">
            Showing {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        {/* Adaptive Projects Grid */}
        <motion.div layout className={gridColsClass}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onViewStack={setActiveStackProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeStackProject && (
          <ProjectStackModal
            project={activeStackProject}
            onClose={() => setActiveStackProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
