import React, { useState } from 'react';
import { Phone, Mail, AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { SITE_INFO } from '../../data/websiteContent';
import { submitFormEndpoint, validateEmail, validateMobile } from '../../utils/formSubmit';

export default function AdmissionForm({ compact = false, onClose }) {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    programme: 'B.Sc. Nursing (4 Years)',
    address: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter a valid student name.';
    if (!validateMobile(form.mobile)) next.mobile = 'Please enter a valid 10-digit mobile number.';
    if (!validateEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (form.address.trim().length < 5) next.address = 'Please enter your address (minimum 5 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) {
      toast.error('Please review the highlighted fields before submitting.');
      return;
    }

    setSubmitting(true);
    const result = await submitFormEndpoint('VITE_ADMISSION_API_URL', form);
    setSubmitting(false);
    setStatus(result);

    if (result.ok) {
      toast.success('Admission enquiry submitted successfully.');
      setForm({ name: '', mobile: '', email: '', programme: 'B.Sc. Nursing (4 Years)', address: '' });
    } else if (result.unconfigured) {
      toast.info('Details validated. Please reach our Admissions Office directly via phone or email.');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
          <div className="space-y-2">
            <p className="font-medium leading-relaxed">{status.message}</p>
            {!status.ok && (
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-navy-900">
                <a href={`tel:${SITE_INFO.phones.adminRaw}`} className="inline-flex items-center gap-1 hover:text-royal-600">
                  <Phone className="h-3.5 w-3.5" /> {SITE_INFO.phones.admin}
                </a>
                <a href={`tel:${SITE_INFO.phones.principalRaw}`} className="inline-flex items-center gap-1 hover:text-royal-600">
                  <Phone className="h-3.5 w-3.5" /> {SITE_INFO.phones.principal}
                </a>
                <a href={`mailto:${SITE_INFO.emails.admissions}`} className="inline-flex items-center gap-1 hover:text-royal-600">
                  <Mail className="h-3.5 w-3.5" /> {SITE_INFO.emails.admissions}
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <Label htmlFor="adm-name" required>Student Name</Label>
          <Input
            id="adm-name"
            required
            error={Boolean(errors.name)}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Enter full name"
          />
          {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
        </div>

        <div>
          <Label htmlFor="adm-mobile" required>Mobile Number</Label>
          <Input
            id="adm-mobile"
            type="tel"
            required
            error={Boolean(errors.mobile)}
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            placeholder="+91 98765 43210"
          />
          {errors.mobile && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.mobile}</p>}
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <Label htmlFor="adm-email" required>Email ID</Label>
          <Input
            id="adm-email"
            type="email"
            required
            error={Boolean(errors.email)}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="student@example.com"
          />
          {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
        </div>

        <div>
          <Label htmlFor="adm-programme">Programme</Label>
          <Select
            value={form.programme}
            onValueChange={(value) => setForm({ ...form, programme: value })}
          >
            <SelectTrigger id="adm-programme">
              <SelectValue placeholder="Select programme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="B.Sc. Nursing (4 Years)">B.Sc. Nursing (4-Year Degree)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="adm-address" required>Residential Address</Label>
        <Textarea
          id="adm-address"
          rows={compact ? 3 : 4}
          required
          error={Boolean(errors.address)}
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          placeholder="Enter your city, district, and full address"
        />
        {errors.address && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.address}</p>}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        {onClose && (
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" loading={submitting}>
          <Send className="h-4 w-4" />
          Submit Admission Enquiry
        </Button>
      </div>
    </form>
  );
}
