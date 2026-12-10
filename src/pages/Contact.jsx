import React, { useState } from 'react';
import { MapPin, Phone, Mail, AlertCircle, CheckCircle2, Facebook, Instagram, Send } from 'lucide-react';
import { toast } from 'sonner';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SITE_INFO } from '../data/websiteContent';
import { submitFormEndpoint, validateEmail, validateMobile } from '../utils/formSubmit';
import PageHero from '../components/common/PageHero';
import SectionHeader from '../components/common/SectionHeader';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';

export default function Contact() {
  useDocumentMeta({
    title: 'Contact Us',
    description:
      'Contact SKS College of Nursing, Salem — Admin Office, Principal Office, address, phone numbers, email, contact form, and campus map.',
  });

  const [form, setForm] = useState({ name: '', mobile: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter a valid name.';
    if (!validateMobile(form.mobile)) next.mobile = 'Please enter a valid 10-digit mobile number.';
    if (!validateEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 5) next.message = 'Please enter a message (minimum 5 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) {
      toast.error('Please fix the highlighted fields.');
      return;
    }
    setSubmitting(true);
    const res = await submitFormEndpoint('VITE_CONTACT_API_URL', form);
    setSubmitting(false);
    setStatus(res);
    if (res.ok) {
      toast.success('Your message has been sent.');
      setForm({ name: '', mobile: '', email: '', message: '' });
    } else if (res.unconfigured) {
      toast.info('Message validated. Please contact our Admin Office directly via phone or email.');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact SKS College of Nursing"
        description="Reach our Admin Office, Principal Office, or Admissions Desk in Salem, Tamil Nadu."
        breadcrumbs={[{ label: 'Contact Us' }]}
        backgroundImage="/assets/hero/carousel-1.png"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <SectionHeader eyebrow="Campus Offices" title="Official Contact Details" />

              <Card variant="editorial" className="p-6">
                <Badge variant="gold">Administrative Desk</Badge>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-navy-900">
                  Admin Office
                </h3>
                <div className="mt-4 space-y-2.5 text-sm text-ink-700">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                    <span>{SITE_INFO.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5 font-semibold text-navy-900">
                    <Phone className="h-4 w-4 shrink-0 text-royal-600" />
                    <a href={`tel:${SITE_INFO.phones.adminRaw}`} className="hover:text-royal-600">
                      {SITE_INFO.phones.admin}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5 font-semibold text-navy-900">
                    <Mail className="h-4 w-4 shrink-0 text-royal-600" />
                    <a href={`mailto:${SITE_INFO.emails.general}`} className="hover:text-royal-600">
                      {SITE_INFO.emails.general}
                    </a>
                  </p>
                </div>
              </Card>

              <Card variant="editorial" className="p-6">
                <Badge variant="gold">Academic Office</Badge>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-navy-900">
                  Principal Office
                </h3>
                <div className="mt-4 space-y-2.5 text-sm text-ink-700">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                    <span>{SITE_INFO.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5 font-semibold text-navy-900">
                    <Phone className="h-4 w-4 shrink-0 text-royal-600" />
                    <a href={`tel:${SITE_INFO.phones.principalRaw}`} className="hover:text-royal-600">
                      {SITE_INFO.phones.principal}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5 font-semibold text-navy-900">
                    <Mail className="h-4 w-4 shrink-0 text-royal-600" />
                    <a href={`mailto:${SITE_INFO.emails.admissions}`} className="hover:text-royal-600">
                      {SITE_INFO.emails.admissions} (Admissions)
                    </a>
                  </p>
                </div>
              </Card>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={SITE_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-navy-900 shadow-2xs transition hover:border-royal-500 hover:bg-royal-50 hover:text-royal-700"
                >
                  <Facebook className="h-4 w-4" /> Facebook
                </a>
                <a
                  href={SITE_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-navy-900 shadow-2xs transition hover:border-royal-500 hover:bg-royal-50 hover:text-royal-700"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Card variant="elevated" className="p-7 sm:p-9">
                <Badge variant="royal">Send a Message</Badge>
                <h2 className="font-editorial mt-2 text-3xl font-semibold text-navy-900">
                  Get In Touch
                </h2>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {status && (
                    <div
                      role="alert"
                      className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                        status.ok
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                          : 'border-amber-200 bg-amber-50 text-amber-950'
                      }`}
                    >
                      {status.ok ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                      )}
                      <div>
                        <p className="font-medium">{status.message}</p>
                        {!status.ok && (
                          <p className="mt-2 text-xs font-semibold text-navy-900">
                            Direct email:{' '}
                            <a href={`mailto:${SITE_INFO.emails.general}`} className="underline">
                              {SITE_INFO.emails.general}
                            </a>{' '}
                            | Phone:{' '}
                            <a href={`tel:${SITE_INFO.phones.adminRaw}`} className="underline">
                              {SITE_INFO.phones.admin}
                            </a>
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="c-name" required>Name</Label>
                      <Input
                        id="c-name"
                        required
                        error={Boolean(errors.name)}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your name"
                      />
                      {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                      <Label htmlFor="c-mobile" required>Mobile No.</Label>
                      <Input
                        id="c-mobile"
                        type="tel"
                        required
                        error={Boolean(errors.mobile)}
                        value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        placeholder="Enter your mobile number"
                      />
                      {errors.mobile && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.mobile}</p>}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="c-email" required>E-mail ID</Label>
                    <Input
                      id="c-email"
                      type="email"
                      required
                      error={Boolean(errors.email)}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Enter your email address"
                    />
                    {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="c-message" required>Message</Label>
                    <Textarea
                      id="c-message"
                      rows={5}
                      required
                      error={Boolean(errors.message)}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we assist you?"
                    />
                    {errors.message && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>}
                  </div>

                  <Button type="submit" variant="primary" size="lg" loading={submitting}>
                    <Send className="h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
          </div>

          <Card variant="elevated" className="mt-16 overflow-hidden p-2">
            <iframe
              title="SKS College of Nursing Salem Location Map"
              src={SITE_INFO.mapEmbedUrl}
              width="100%"
              height="420"
              className="rounded-[18px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Card>
        </div>
      </section>
    </>
  );
}
