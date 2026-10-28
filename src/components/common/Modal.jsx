import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export const Modal = ({ isOpen, onClose, title, subtitle, children, maxWidth = 'max-w-2xl' }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Box */}
      <div
        className={`relative w-full ${maxWidth} bg-[#111111] border border-[#292929] rounded shadow-2xl z-10 overflow-hidden my-8`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header specular line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#E50924] to-transparent"></div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              {title && (
                <h3 className="text-2xl font-barlow font-bold uppercase text-white tracking-wide">
                  {title}
                </h3>
              )}
              {subtitle && <p className="text-sm text-[#A6A6A6] mt-1">{subtitle}</p>}
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded bg-[#171717] text-[#A6A6A6] hover:text-white hover:bg-[#292929] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="max-h-[75vh] overflow-y-auto pr-1">{children}</div>
        </div>
      </div>
    </div>
  );
};
