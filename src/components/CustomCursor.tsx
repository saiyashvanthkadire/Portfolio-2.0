import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

type CursorMode = 'default' | 'interactive' | 'text';

export function CustomCursor() {
  const { prefersReducedMotion, isFinePointer } = useDeviceCapabilities();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [isPressed, setIsPressed] = useState(false);
  const visibleRef = useRef(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Fast core dot
  const coreX = useSpring(cursorX, { damping: 38, stiffness: 950, mass: 0.2 });
  const coreY = useSpring(cursorY, { damping: 38, stiffness: 950, mass: 0.2 });

  // Smooth rotating reticle
  const reticleX = useSpring(cursorX, { damping: 26, stiffness: 320, mass: 0.5 });
  const reticleY = useSpring(cursorY, { damping: 26, stiffness: 320, mass: 0.5 });

  // Soft trailing echo
  const trailX = useSpring(cursorX, { damping: 24, stiffness: 170, mass: 0.85 });
  const trailY = useSpring(cursorY, { damping: 24, stiffness: 170, mass: 0.85 });

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return;

    const onMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, [contenteditable="true"]')) {
        setMode((prev) => (prev === 'text' ? prev : 'text'));
      } else if (
        target?.closest('a, button, select, [role="button"], label[for]')
      ) {
        setMode((prev) => (prev === 'interactive' ? prev : 'interactive'));
      } else {
        setMode((prev) => (prev === 'default' ? prev : 'default'));
      }
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setIsPressed(false);
    };
    const onMouseEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isFinePointer, prefersReducedMotion, cursorX, cursorY]);

  if (!isFinePointer || prefersReducedMotion || !visible) {
    return null;
  }

  const reticleSize =
    mode === 'interactive' ? 42 : mode === 'text' ? 24 : 30;
  const reticleScale = isPressed ? 0.82 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {/* Delayed soft trailing halo */}
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/15 blur-[2px]"
        style={{
          x: trailX,
          y: trailY,
          width: mode === 'interactive' ? 20 : 12,
          height: mode === 'interactive' ? 20 : 12,
        }}
      />

      {/* Morphing precision reticle */}
      <motion.div
        className="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        style={{
          x: reticleX,
          y: reticleY,
        }}
        animate={{
          width: reticleSize,
          height: reticleSize,
          scale: reticleScale,
          rotate: mode === 'interactive' ? 45 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 360,
          damping: 26,
        }}
      >
        {mode === 'text' ? (
          <div className="h-5 w-0.5 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]" />
        ) : (
          <motion.svg
            viewBox="0 0 40 40"
            className="h-full w-full text-[var(--accent)]"
            fill="none"
            animate={mode === 'default' ? { rotate: 360 } : { rotate: 0 }}
            transition={
              mode === 'default'
                ? { repeat: Infinity, duration: 10, ease: 'linear' }
                : { duration: 0.25 }
            }
          >
            {mode === 'interactive' ? (
              <>
                {/* Target-lock corner brackets */}
                <path
                  d="M11 4H5a1 1 0 0 0-1 1v6M29 4h6a1 1 0 0 1 1 1v6M36 29v6a1 1 0 0 1-1 1h-6M4 29v6a1 1 0 0 0 1 1h6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="11"
                  fill="var(--accent-subtle)"
                  stroke="currentColor"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
              </>
            ) : (
              <>
                {/* Segmented orbital ring */}
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  stroke="currentColor"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeDasharray="16 9"
                  strokeLinecap="round"
                />
                <circle
                  cx="20"
                  cy="4"
                  r="1.75"
                  fill="currentColor"
                />
                <circle
                  cx="20"
                  cy="36"
                  r="1.75"
                  fill="currentColor"
                  fillOpacity="0.5"
                />
              </>
            )}
          </motion.svg>
        )}
      </motion.div>

      {/* Snappy inner precision core */}
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]"
        style={{
          x: coreX,
          y: coreY,
        }}
        animate={{
          width: mode === 'text' ? 0 : isPressed ? 10 : mode === 'interactive' ? 4 : 6,
          height: mode === 'text' ? 0 : isPressed ? 10 : mode === 'interactive' ? 4 : 6,
          opacity: mode === 'text' ? 0 : 1,
        }}
        transition={{ duration: 0.14 }}
      />
    </div>
  );
}
