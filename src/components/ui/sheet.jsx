import React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;
const SheetTitle = DialogPrimitive.Title;
const SheetDescription = DialogPrimitive.Description;

const AnimatedSheetContent = React.forwardRef(
  ({ className, children, open, side = 'right', ...props }, ref) => {
    const initialX = side === 'right' ? '100%' : '-100%';
    return (
      <AnimatePresence>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="fixed inset-0 z-50 bg-navy-950/65 backdrop-blur-xs"
              />
            </DialogPrimitive.Overlay>

            <DialogPrimitive.Content ref={ref} asChild forceMount {...props}>
              <motion.aside
                initial={{ x: initialX }}
                animate={{ x: 0 }}
                exit={{ x: initialX }}
                transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                className={cn(
                  'fixed top-0 bottom-0 z-50 flex w-full max-w-sm flex-col bg-white shadow-[var(--shadow-dialog)] focus:outline-none',
                  side === 'right' ? 'right-0 rounded-l-[24px]' : 'left-0 rounded-r-[24px]',
                  className
                )}
              >
                {children}
              </motion.aside>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    );
  }
);
AnimatedSheetContent.displayName = 'AnimatedSheetContent';

export { Sheet, SheetTrigger, SheetClose, SheetTitle, SheetDescription, AnimatedSheetContent };

