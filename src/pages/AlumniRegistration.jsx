import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, UserCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SITE_INFO } from '../data/websiteContent';
import { submitFormEndpoint, validateEmail, validateMobile } from '../utils/formSubmit';
import PageHero from '../components/common/PageHero';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

const INITIAL = {
  name: '',
  regno: '',
  degree: 'BSc. Nursing',
  batch: '2024 - 2026',
  stuexp: '',
  stuhosp: '',
  studesig: '',
  studoj: '',
  remarks: '',
  stugender: '',
  stucontact: '',
  wappno: '',
  email: '',
  studob: '',
  fname: '',
  fcontact: '',
  mname: '',
  mcontact: '',
  presentaddress: '',
  permanentaddress: '',
};

export default function AlumniRegistration() {
  useDocumentMeta({
    title: 'Alumni Registration',
    description: 'Register with the SKS College of Nursing Alumni Association, Salem.',
  });

  const [form, setForm] = useState(INITIAL);
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Student name is required.';
    if (form.regno.trim().length < 2) next.regno = 'University registration number is required.';
    if (!validateMobile(form.stucontact)) next.stucontact = 'Valid 10-digit contact number is required.';
    if (!validateEmail(form.email)) next.email = 'Valid email address is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) {
      toast.error('Please fill in the required alumni registration fields.');
      return;
    }

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (photo) fd.append('stuphoto', photo);

    setSubmitting(true);
    const res = await submitFormEndpoint('VITE_ALUMNI_API_URL', fd, true);
    setSubmitting(false);
    setStatus(res);
    if (res.ok) {
      toast.success('Alumni registration submitted successfully.');
      setForm(INITIAL);
      setPhoto(null);
    } else if (res.unconfigured) {
      toast.info('Registration validated. Please email details to info@sksnursing.org until backend is connected.');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="SKS CON Alumni Network"
        title="Alumni Registration"
        description="Enroll with the SKS College of Nursing Alumni Association to stay connected with classmates, mentors, and career opportunities."
        breadcrumbs={[
          { label: 'Alumni', to: '/alumni' },
          { label: 'Registration' },
        ]}
        backgroundImage="/assets/gallery/Farewell-and-Thanksgiving.jpg"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card variant="editorial" className="p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-10">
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
                      <p className="mt-1.5 text-xs font-semibold text-navy-900">
                        You may also email your alumni details directly to{' '}
                        <a href={`mailto:${SITE_INFO.emails.general}`} className="underline">
                          {SITE_INFO.emails.general}
                        </a>
                        .
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div>
                <h2 className="font-editorial border-b border-slate-200/80 pb-3 text-2xl font-semibold text-navy-900">
                  Educational &amp; Career Details
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="al-name" required>Student Name</Label>
                    <Input
                      id="al-name"
                      required
                      error={Boolean(errors.name)}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter student name"
                    />
                    {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
                  </div>

                  <div>
                    <Label htmlFor="al-regno" required>University Reg No.</Label>
                    <Input
                      id="al-regno"
                      required
                      error={Boolean(errors.regno)}
                      value={form.regno}
                      onChange={(e) => setForm({ ...form, regno: e.target.value })}
                      placeholder="Enter registration number"
                    />
                    {errors.regno && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.regno}</p>}
                  </div>

                  <div>
                    <Label htmlFor="al-degree">Degree</Label>
                    <Select
                      value={form.degree}
                      onValueChange={(value) => setForm({ ...form, degree: value })}
                    >
                      <SelectTrigger id="al-degree">
                        <SelectValue placeholder="Select Degree" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BSc. Nursing">B.Sc. Nursing</SelectItem>
                        <SelectItem value="MSc. Nursing">M.Sc. Nursing</SelectItem>
                        <SelectItem value="Diploma in Nursing">Diploma in Nursing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="al-batch">Batch</Label>
                    <Input
                      id="al-batch"
                      value={form.batch}
                      onChange={(e) => setForm({ ...form, batch: e.target.value })}
                      placeholder="e.g. 2022 - 2026"
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-exp">Work Experience</Label>
                    <Input
                      id="al-exp"
                      value={form.stuexp}
                      onChange={(e) => setForm({ ...form, stuexp: e.target.value })}
                      placeholder="Years of experience"
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-hosp">Hospital / Organization Name</Label>
                    <Input
                      id="al-hosp"
                      value={form.stuhosp}
                      onChange={(e) => setForm({ ...form, stuhosp: e.target.value })}
                      placeholder="Current hospital or workplace"
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-desig">Designation</Label>
                    <Input
                      id="al-desig"
                      value={form.studesig}
                      onChange={(e) => setForm({ ...form, studesig: e.target.value })}
                      placeholder="Current role / designation"
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-doj">Date of Joining</Label>
                    <Input
                      id="al-doj"
                      type="date"
                      value={form.studoj}
                      onChange={(e) => setForm({ ...form, studoj: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-editorial border-b border-slate-200/80 pb-3 text-2xl font-semibold text-navy-900">
                  Personal &amp; Contact Details
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="al-gender">Gender</Label>
                    <Select
                      value={form.stugender}
                      onValueChange={(value) => setForm({ ...form, stugender: value })}
                    >
                      <SelectTrigger id="al-gender">
                        <SelectValue placeholder="Select Gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="al-dob">Date of Birth</Label>
                    <Input
                      id="al-dob"
                      type="date"
                      value={form.studob}
                      onChange={(e) => setForm({ ...form, studob: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-contact" required>Contact No.</Label>
                    <Input
                      id="al-contact"
                      type="tel"
                      required
                      error={Boolean(errors.stucontact)}
                      value={form.stucontact}
                      onChange={(e) => setForm({ ...form, stucontact: e.target.value })}
                      placeholder="Mobile number"
                    />
                    {errors.stucontact && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.stucontact}</p>}
                  </div>

                  <div>
                    <Label htmlFor="al-wapp">WhatsApp No.</Label>
                    <Input
                      id="al-wapp"
                      type="tel"
                      value={form.wappno}
                      onChange={(e) => setForm({ ...form, wappno: e.target.value })}
                      placeholder="WhatsApp number"
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-email" required>Email ID</Label>
                    <Input
                      id="al-email"
                      type="email"
                      required
                      error={Boolean(errors.email)}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="al-photo">Passport Size Photo</Label>
                    <Input
                      id="al-photo"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setPhoto(e.target.files?.[0] || null)}
                      className="py-2 text-xs"
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-fname">Father&apos;s Name</Label>
                    <Input
                      id="al-fname"
                      value={form.fname}
                      onChange={(e) => setForm({ ...form, fname: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-fcontact">Father&apos;s Mobile No.</Label>
                    <Input
                      id="al-fcontact"
                      type="tel"
                      value={form.fcontact}
                      onChange={(e) => setForm({ ...form, fcontact: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-mname">Mother&apos;s Name</Label>
                    <Input
                      id="al-mname"
                      value={form.mname}
                      onChange={(e) => setForm({ ...form, mname: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-mcontact">Mother&apos;s Mobile No.</Label>
                    <Input
                      id="al-mcontact"
                      type="tel"
                      value={form.mcontact}
                      onChange={(e) => setForm({ ...form, mcontact: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-paddr">Present Address</Label>
                    <Textarea
                      id="al-paddr"
                      rows={3}
                      value={form.presentaddress}
                      onChange={(e) => setForm({ ...form, presentaddress: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="al-permaddr">Permanent Address</Label>
                    <Textarea
                      id="al-permaddr"
                      rows={3}
                      value={form.permanentaddress}
                      onChange={(e) => setForm({ ...form, permanentaddress: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200/80 pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setForm(INITIAL);
                    setErrors({});
                    setStatus(null);
                    toast('Form cleared.');
                  }}
                >
                  Clear Form
                </Button>
                <Button type="submit" variant="primary" size="lg" loading={submitting}>
                  <UserCheck className="h-4 w-4" />
                  Submit Registration
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </section>
    </>
  );
}
