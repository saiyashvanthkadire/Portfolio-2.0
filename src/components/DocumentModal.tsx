import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileText, X } from 'lucide-react';
import type { DocumentAsset } from '../data/achievements';

interface DocumentModalProps {
  title: string;
  categoryLabel: string;
  documents: DocumentAsset[];
  onClose: () => void;
}

export function DocumentModal({
  title,
  categoryLabel,
  documents,
  onClose,
}: DocumentModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDoc = documents[activeIndex];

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
      aria-labelledby="document-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-[var(--accent)] sm:text-xs">
              {categoryLabel}
            </p>
            <h3
              id="document-modal-title"
              className="mt-0.5 truncate font-display text-base font-bold tracking-tight text-[var(--text-primary)] sm:text-xl"
            >
              {title}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {activeDoc && (
              <a
                href={activeDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-btn-secondary h-9 px-2.5 text-xs sm:px-3"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="sm:hidden">Open</span>
                <span className="hidden sm:inline">Open in New Tab</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close document viewer"
              className="atelier-btn-secondary h-9 w-9 p-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Multi-document selector & active metadata */}
        {documents.length > 0 && (
          <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 sm:px-6 sm:py-3">
            {documents.length > 1 && (
              <div className="-mx-4 mb-2 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mb-2.5 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
                {documents.map((doc, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={doc.url}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`shrink-0 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                        isSelected
                          ? 'border-[var(--accent)] bg-[var(--accent-subtle)] text-[var(--accent)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {doc.title}
                    </button>
                  );
                })}
              </div>
            )}

            {activeDoc && (
              <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                <span className="font-medium text-[var(--text-primary)]">
                  {activeDoc.title}
                </span>
                {activeDoc.issued && (
                  <span className="font-mono text-[11px] text-[var(--text-secondary)] sm:text-xs">
                    Issued: {activeDoc.issued}
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* Document Preview Area */}
        <div className="flex-1 overflow-auto bg-[var(--bg-canvas)]/60 p-3 sm:p-6">
          {activeDoc ? (
            activeDoc.type === 'image' ? (
              <div className="flex items-center justify-center">
                <img
                  src={activeDoc.url}
                  alt={activeDoc.title}
                  className="max-h-[60dvh] w-auto max-w-full rounded-lg border border-[var(--border-hairline)] bg-white object-contain shadow-sm sm:max-h-[68vh]"
                />
              </div>
            ) : (
              <div className="space-y-3">
                <iframe
                  src={`${activeDoc.url}#view=FitH`}
                  title={activeDoc.title}
                  className="h-[52dvh] w-full rounded-lg border border-[var(--border-hairline)] bg-white sm:h-[68vh]"
                />
                <p className="text-center font-mono text-xs text-[var(--text-secondary)]">
                  If the PDF preview does not load on your browser,{' '}
                  <a
                    href={activeDoc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--accent)] underline underline-offset-4"
                  >
                    open the certificate directly
                  </a>
                  .
                </p>
              </div>
            )
          ) : (
            <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent)]">
                <FileText className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="font-display text-base font-bold text-[var(--text-primary)]">
                  Document Coming Soon
                </p>
                <p className="max-w-sm text-sm text-[var(--text-secondary)]">
                  The {categoryLabel.toLowerCase()} for {title} will be uploaded here soon.
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
