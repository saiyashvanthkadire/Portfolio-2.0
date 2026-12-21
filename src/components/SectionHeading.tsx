import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="mb-7 max-w-2xl sm:mb-10"
    >
      <div className="mb-2.5 flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)] sm:mb-3">
        <span>{index}</span>
        <span className="h-px w-6 bg-[var(--accent)] opacity-40" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:mt-3 sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
