import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

export const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-2xl'
}) => {
  const titleId = useId();
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCloseRef.current?.();
    };

    document.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={`relative w-full ${maxWidth} bg-[#0D0D0D] border border-white/[0.1] rounded-xl shadow-2xl z-10 overflow-hidden my-8 outline-none animate-fadeIn`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#E50924] to-transparent" />

        <div className="p-5 sm:p-7 max-h-[85vh] overflow-y-auto">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              {title && (
                <h2
                  id={titleId}
                  className="text-2xl sm:text-3xl font-barlow font-bold uppercase text-white tracking-wide leading-tight"
                >
                  {title}
                </h2>
              )}
              {subtitle && <p className="text-sm text-[#A6A6A6] mt-1.5 leading-relaxed">{subtitle}</p>}
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-md bg-[#171717] text-[#A6A6A6] hover:text-white hover:bg-[#292929] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924]"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
