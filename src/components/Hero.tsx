import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Mail, MapPin } from 'lucide-react';
import profilePlaceholder from '../assets/profile-placeholder.svg';
import { personalInfo } from '../data/personal';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

function useTypingEffect(words: string[], disabled: boolean) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const pauseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (disabled || words.length === 0) return;

    const currentWord = words[wordIndex];
    const speed = isDeleting ? 40 : 75;

    const timeout = window.setTimeout(() => {
      if (!isDeleting && charIndex < currentWord.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!isDeleting && charIndex === currentWord.length) {
        pauseTimerRef.current = window.setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => {
      window.clearTimeout(timeout);
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
      }
    };
  }, [words, wordIndex, charIndex, isDeleting, disabled]);

  if (disabled) return words[0] ?? '';
  return words[wordIndex].slice(0, charIndex);
}

const HERO_GLASS_BASE =
  'inline-flex items-center justify-center gap-2 rounded-full border backdrop-blur-md font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]';

const SOCIAL_PILL_CLASS = `${HERO_GLASS_BASE} border-[var(--border-hairline)] bg-[var(--bg-canvas)]/35 px-3 py-2.5 text-xs text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent)] sm:px-4 sm:py-2`;

export function Hero() {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const typedText = useTypingEffect(personalInfo.typingRoles, prefersReducedMotion);
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleResumeClick = () => {
    if (personalInfo.resumeUrl) {
      window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer');
    } else {
      setResumeNotice(true);
      window.setTimeout(() => setResumeNotice(false), 3500);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] py-8 sm:py-16 lg:py-22"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="mb-4 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] sm:mb-5 sm:px-3.5 sm:text-xs">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            <span>Open to internships &amp; projects</span>
            <span className="text-[var(--border-strong)]">•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
              {personalInfo.location}
            </span>
          </div>

          <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {personalInfo.name}
          </h1>

          <p className="mt-2.5 text-sm font-medium text-[var(--text-secondary)] sm:mt-3 sm:text-lg">
            {personalInfo.title}
          </p>

          {/* Animated Typing Line */}
          <div
            aria-live="polite"
            className="mt-4 flex min-h-7 items-center font-mono text-sm font-medium text-[var(--accent)] sm:text-base"
          >
            <span className="mr-2 text-[var(--text-secondary)]">&gt;</span>
            <span className="truncate">{typedText}</span>
            {!prefersReducedMotion && (
              <span className="ml-0.5 inline-block h-5 w-0.5 shrink-0 animate-pulse bg-[var(--accent)]" />
            )}
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
            {personalInfo.heroIntro}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href="#projects"
              className={`${HERO_GLASS_BASE} group w-full border-[var(--accent)]/60 bg-[var(--accent)]/12 px-5 py-3 text-sm text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] hover:shadow-[0_8px_24px_var(--accent-subtle)] sm:w-auto`}
            >
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className={`${HERO_GLASS_BASE} w-full border-[var(--border-hairline)] bg-[var(--bg-canvas)]/35 px-5 py-3 text-sm text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent)] sm:w-auto`}
            >
              Contact Me
            </a>

            <button
              type="button"
              onClick={handleResumeClick}
              className={`${HERO_GLASS_BASE} w-full cursor-pointer border-[var(--accent)]/40 bg-[var(--bg-canvas)]/35 px-5 py-3 text-sm text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[var(--accent-subtle)] sm:w-auto`}
            >
              <FileText className="h-4 w-4" />
              {personalInfo.resumeUrl ? 'Download Resume' : 'Resume (Coming Soon)'}
            </button>
          </div>

          {resumeNotice && (
            <p
              role="status"
              className="mt-3 font-mono text-xs text-amber-700 dark:text-amber-400"
            >
              Resume PDF will be linked here once uploaded.
            </p>
          )}

          {/* Social Links */}
          <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className={SOCIAL_PILL_CLASS}
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className={SOCIAL_PILL_CLASS}
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send email to Sai Yashvanth Kadire"
              className={SOCIAL_PILL_CLASS}
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        {/* Right SYK Studio Monogram Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="w-full max-w-[270px] sm:max-w-[330px]">
            <div className="atelier-card overflow-hidden p-2">
              <img
                src={profilePlaceholder}
                alt="SYK • Photo coming soon placeholder"
                width={400}
                height={420}
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>

            <div className="atelier-card mt-3 flex items-center justify-between gap-3 px-4 py-3 text-xs">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  {personalInfo.education.currentYear} • {personalInfo.education.duration}
                </p>
                <p className="mt-0.5 truncate font-semibold text-[var(--text-primary)]">
                  Malla Reddy University
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  CGPA
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold text-[var(--accent)]">
                  {personalInfo.education.cgpa}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
