import React, { useState } from 'react';
import { Phone, Mail, MapPin, Briefcase, Calendar, AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { toast } from 'sonner';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { CAREERS_DATA } from '../data/websiteContent';
import { submitFormEndpoint, validateEmail, validateMobile } from '../utils/formSubmit';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Dialog,
  AnimatedDialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../components/ui/dialog';

export default function Careers() {
  useDocumentMeta({
    title: 'Careers',
    description:
      'Career opportunities and recruitment contact at SKS College of Nursing, Salem.',
  });

  const [selectedJob, setSelectedJob] = useState(null);
  const [form, setForm] = useState({ name: '', mobile: '', email: '' });
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!validateMobile(form.mobile)) next.mobile = 'Please enter a valid mobile number.';
    if (!validateEmail(form.email)) next.email = 'Please enter a valid email.';
    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error('Please fill in all required application fields.');
      return;
    }

    const fd = new FormData();
    fd.append('job', selectedJob?.title || 'General');
    fd.append('name', form.name);
    fd.append('mobile', form.mobile);
    fd.append('email', form.email);
    if (resume) fd.append('resume', resume);

    setSubmitting(true);
    const res = await submitFormEndpoint('VITE_CAREERS_API_URL', fd, true);
    setSubmitting(false);
    setStatus(res);
    if (res.ok) {
      toast.success('Application submitted successfully.');
    } else if (res.unconfigured) {
      toast.info('Application validated. Please email your resume directly to nursing@sksh.ac.in.');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Join Our Institution"
        title="Careers at SKS College of Nursing"
        description="Build a rewarding career in nursing education, clinical mentorship, and institutional administration in Salem."
        breadcrumbs={[{ label: 'Careers' }]}
        backgroundImage="/assets/hero/carousel-2.png"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionHeader
                eyebrow="Work With Us"
                title="Join Our Team"
                description={CAREERS_DATA.intro}
              />

              <div className="mt-10 space-y-8">
                {CAREERS_DATA.openings.map((job) => (
                  <Card key={job.id} variant="elevated" className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
                      <div>
                        <Badge variant="gold">{job.positions}</Badge>
                        <h3 className="font-editorial mt-2 text-3xl font-semibold text-navy-900">
                          {job.title}
                        </h3>
                        <div className="mt-2 flex flex-wrap gap-4 text-xs font-medium text-ink-500">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-royal-600" /> {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Briefcase className="h-3.5 w-3.5 text-royal-600" /> {job.experience}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-royal-600" /> Posted: {job.postedOn}
                          </span>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="primary"
                        size="pill"
                        onClick={() => {
                          setSelectedJob(job);
                          setStatus(null);
                          setErrors({});
                        }}
                      >
                        Apply Now
                      </Button>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-ink-600">{job.summary}</p>
                    <p className="mt-2 text-sm font-semibold text-navy-900">
                      Salary: {job.salary}
                    </p>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-bold tracking-widest uppercase text-navy-900">
                          Primary Responsibilities
                        </h4>
                        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-ink-600">
                          {job.responsibilities.map((r) => (
                            <li key={r}>• {r}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold tracking-widest uppercase text-navy-900">
                          Required Skills
                        </h4>
                        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-ink-600">
                          {job.skills.map((s) => (
                            <li key={s}>• {s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-4">
              <Card variant="navy" className="sticky top-24 p-7">
                <Badge variant="goldDark">HR &amp; Administration</Badge>
                <h3 className="font-editorial mt-3 text-2xl font-semibold text-white">
                  {CAREERS_DATA.administrator.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Send your resume and covering letter directly to our Administration Office to be
                  considered for current or upcoming vacancies.
                </p>
                <div className="mt-6 space-y-3 text-sm font-semibold">
                  <a
                    href={`tel:${CAREERS_DATA.administrator.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2.5 text-slate-100 transition hover:text-gold-400"
                  >
                    <Phone className="h-4 w-4 text-gold-400" /> {CAREERS_DATA.administrator.phone}
                  </a>
                  <a
                    href={`mailto:${CAREERS_DATA.administrator.email}`}
                    className="flex items-center gap-2.5 text-slate-100 transition hover:text-gold-400"
                  >
                    <Mail className="h-4 w-4 text-gold-400" /> {CAREERS_DATA.administrator.email}
                  </a>
                </div>
              </Card>
            </aside>
          </div>
        </div>
      </section>

      {/* Radix + Framer Motion Animated Career Application Dialog */}
      <Dialog open={Boolean(selectedJob)} onOpenChange={(open) => !open && setSelectedJob(null)}>
        <AnimatedDialogContent
          open={Boolean(selectedJob)}
          onClose={() => setSelectedJob(null)}
          maxWidth="max-w-lg"
        >
          <DialogHeader>
            <Badge variant="goldDark" className="mb-2">Job Application</Badge>
            <DialogTitle>{selectedJob?.title}</DialogTitle>
            <DialogDescription>
              Apply for {selectedJob?.title} ({selectedJob?.location}) at SKS College of Nursing.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleApplySubmit} noValidate className="space-y-4 p-6 sm:p-7">
            {status && (
              <div
                role="alert"
                className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs ${
                  status.ok
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-amber-200 bg-amber-50 text-amber-950'
                }`}
              >
                {status.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-700" />
                )}
                <div>
                  <p>{status.message}</p>
                  {!status.ok && (
                    <p className="mt-1 font-semibold">
                      Email resume directly to{' '}
                      <a href={`mailto:${CAREERS_DATA.administrator.email}`} className="underline">
                        {CAREERS_DATA.administrator.email}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            )}

            <div>
              <Label htmlFor="car-name" required>Full Name</Label>
              <Input
                id="car-name"
                error={Boolean(errors.name)}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your full name"
              />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>

            <div>
              <Label htmlFor="car-mobile" required>Mobile No.</Label>
              <Input
                id="car-mobile"
                type="tel"
                error={Boolean(errors.mobile)}
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="+91 98765 43210"
              />
              {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
            </div>

            <div>
              <Label htmlFor="car-email" required>Email ID</Label>
              <Input
                id="car-email"
                type="email"
                error={Boolean(errors.email)}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <Label htmlFor="car-resume">Upload Resume (PDF / DOC)</Label>
              <Input
                id="car-resume"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setResume(e.target.files?.[0] || null)}
                className="py-2 text-xs"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setSelectedJob(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" loading={submitting}>
                <Send className="h-4 w-4" />
                Submit Application
              </Button>
            </div>
          </form>
        </AnimatedDialogContent>
      </Dialog>
    </>
  );
}
