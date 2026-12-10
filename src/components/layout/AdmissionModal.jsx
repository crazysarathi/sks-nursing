import React from 'react';
import {
  Dialog,
  AnimatedDialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/dialog';
import { Badge } from '../ui/badge';
import AdmissionForm from '../admissions/AdmissionForm';

export default function AdmissionModal({ isOpen, onClose }) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AnimatedDialogContent open={isOpen} onClose={onClose} maxWidth="max-w-xl">
        <DialogHeader>
          <Badge variant="goldDark" className="mb-2.5">
            B.Sc. Nursing · 4-Year Degree
          </Badge>
          <DialogTitle>Admission Enquiry</DialogTitle>
          <DialogDescription>
            Submit your details for the B.Sc. Nursing degree programme at SKS College of Nursing, Salem.
          </DialogDescription>
        </DialogHeader>
        <div className="p-6 sm:p-7">
          <AdmissionForm compact onClose={onClose} />
        </div>
      </AnimatedDialogContent>
    </Dialog>
  );
}
