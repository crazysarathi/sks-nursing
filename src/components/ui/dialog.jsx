import React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

/**
 * Animated Radix Dialog Content coordinated with Framer Motion AnimatePresence.
 * Pass `open` to enable smooth exit animations (scale 1 -> 0.95, y 0 -> 12, opacity 1 -> 0).
 */
const AnimatedDialogContent = React.forwardRef(
  ({ className, children, open, onClose, hideClose = false, maxWidth = 'max-w-xl', ...props }, ref) => (
    <AnimatePresence>
      {open && (
        <DialogPortal forceMount>
          <DialogPrimitive.Overlay asChild forceMount>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm"
            />
          </DialogPrimitive.Overlay>

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            <DialogPrimitive.Content
              ref={ref}
              asChild
              forceMount
              {...props}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.85 }}
                className={cn(
                  'pointer-events-auto relative max-h-[90vh] w-full overflow-y-auto rounded-[28px] border border-white/15 bg-white shadow-[var(--shadow-dialog)] focus:outline-none',
                  maxWidth,
                  className
                )}
              >
                {children}
                {!hideClose && (
                  <DialogPrimitive.Close
                    onClick={onClose}
                    aria-label="Close dialog"
                    className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white/85 transition hover:bg-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-gold-400 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </DialogPrimitive.Close>
                )}
              </motion.div>
            </DialogPrimitive.Content>
          </div>
        </DialogPortal>
      )}
    </AnimatePresence>
  )
);
AnimatedDialogContent.displayName = 'AnimatedDialogContent';

const DialogHeader = ({ className, ...props }) => (
  <div
    className={cn('bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 px-6 py-5 text-white sm:px-7 sm:py-6', className)}
    {...props}
  />
);

const DialogTitle = React.forwardRef(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('font-editorial text-2xl font-semibold leading-tight text-white sm:text-3xl', className)}
    {...props}
  />
));
DialogTitle.displayName = 'DialogTitle';

const DialogDescription = React.forwardRef(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm', className)}
    {...props}
  />
));
DialogDescription.displayName = 'DialogDescription';

export {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogClose,
  AnimatedDialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
};

