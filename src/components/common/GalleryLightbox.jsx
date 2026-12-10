import React, { useEffect } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GalleryLightbox({ images = [], activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, images.length, onNavigate]);

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {isOpen && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-md"
              />
            </DialogPrimitive.Overlay>

            <DialogPrimitive.Content
              asChild
              forceMount
              aria-describedby={undefined}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 sm:p-6 focus:outline-none"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                onClick={onClose}
              >
                <DialogPrimitive.Title className="sr-only">
                  {images[activeIndex].alt}
                </DialogPrimitive.Title>

                {/* Top Controls */}
                <div
                  className="flex w-full max-w-6xl items-center justify-between pb-4 text-white"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-gold-400">
                    {activeIndex + 1} / {images.length}
                  </span>
                  <DialogPrimitive.Close
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition hover:border-gold-400 hover:bg-white/20 hover:text-gold-400 cursor-pointer"
                    aria-label="Close lightbox"
                  >
                    <X className="h-4 w-4" />
                    Close
                  </DialogPrimitive.Close>
                </div>

                {/* Image Stage */}
                <div
                  className="relative flex w-full max-w-6xl flex-1 items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  {images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
                      className="absolute left-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-navy-900/85 text-white shadow-lg transition hover:scale-105 hover:border-gold-400 hover:bg-gold-500 hover:text-navy-950 sm:left-2 cursor-pointer"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                  )}

                  <motion.img
                    key={images[activeIndex].src}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.22 }}
                    src={images[activeIndex].src}
                    alt={images[activeIndex].alt}
                    className="max-h-[76vh] max-w-full rounded-2xl object-contain shadow-2xl"
                  />

                  {images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onNavigate((activeIndex + 1) % images.length)}
                      className="absolute right-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-navy-900/85 text-white shadow-lg transition hover:scale-105 hover:border-gold-400 hover:bg-gold-500 hover:text-navy-950 sm:right-2 cursor-pointer"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  )}
                </div>

                <p
                  className="mt-4 max-w-3xl rounded-full bg-white/8 px-5 py-2 text-center text-xs font-medium text-slate-200 sm:text-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  {images[activeIndex].alt}
                </p>
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
