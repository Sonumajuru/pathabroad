'use client';

import { useState, useRef } from 'react';

type FormState = {
  // Personal Details
  fullName: string;
  email: string;
  phone: string;
  nationality: string;
  dateOfBirth: string;
  currentCountry: string;
  // Service Selection
  serviceType: 'study' | 'travel' | 'relocation' | '';
  targetCountry: string;
  timeline: string;
  // Study-specific
  educationLevel: string;
  fieldOfStudy: string;
  targetUniversity: string;
  // Travel-specific
  travelPurpose: string;
  travelDuration: string;
  // Background questions
  hasVisaRejection: 'yes' | 'no' | '';
  visaRejectionDetails: string;
  hasCriminalRecord: 'yes' | 'no' | '';
  financialSupportType: 'self' | 'sponsor' | 'scholarship' | '';
  additionalInfo: string;
  // Files
  files: File[];
};

const initialState: FormState = {
  fullName: '',
  email: '',
  phone: '',
  nationality: '',
  dateOfBirth: '',
  currentCountry: '',
  serviceType: '',
  targetCountry: '',
  timeline: '',
  educationLevel: '',
  fieldOfStudy: '',
  targetUniversity: '',
  travelPurpose: '',
  travelDuration: '',
  hasVisaRejection: '',
  visaRejectionDetails: '',
  hasCriminalRecord: '',
  financialSupportType: '',
  additionalInfo: '',
  files: [],
};

const steps = [
  'Personal Info',
  'Your Goal',
  'Background',
  'Documents',
  'Review',
];

export default function ApplyPage() {
  const [form, setForm] = useState<FormState>(initialState);
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = (field: keyof FormState, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const arr = Array.from(incoming);
    setForm((f) => ({ ...f, files: [...f.files, ...arr] }));
  };

  const removeFile = (i: number) =>
    setForm((f) => ({ ...f, files: f.files.filter((_, idx) => idx !== i) }));

  const canProceed = () => {
    if (step === 0)
      return (
        form.fullName && form.email && form.nationality && form.currentCountry
      );
    if (step === 1)
      return form.serviceType && form.targetCountry && form.timeline;
    if (step === 2)
      return (
        form.hasVisaRejection &&
        form.hasCriminalRecord &&
        form.financialSupportType
      );
    return true;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (k !== 'files') data.append(k, v as string);
      });
      form.files.forEach((f) => data.append('documents', f));

      const res = await fetch('/api/apply', { method: 'POST', body: data });
      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again or email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <div className="w-20 h-20 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
            ✅
          </div>
          <h1 className="font-display text-3xl font-bold text-sage-900 mb-4">
            Application Received!
          </h1>
          <p className="text-sage-500 leading-relaxed mb-8">
            Thank you, <strong>{form.fullName.split(' ')[0]}</strong>! I've
            received your application and documents. Expect a personal response
            within <strong>48 hours</strong>.
          </p>
          <div className="card text-left mb-8">
            <p className="text-sm text-sage-400 mb-1">Submitted for</p>
            <p className="font-semibold text-sage-900 capitalize">
              {form.serviceType} to {form.targetCountry}
            </p>
          </div>
          <a href="/" className="btn-primary">
            ← Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="section-label block mb-3">Application Form</span>
          <h1 className="font-display text-4xl font-bold text-sage-900 mb-3">
            Start Your Journey
          </h1>
          <p className="text-sage-500">
            Complete the form below. It takes about 5–10 minutes.
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className="flex items-center gap-2 flex-shrink-0">
                <div
                  className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 transition-all ${
                    i < step
                      ? 'bg-sage-600 text-white'
                      : i === step
                        ? 'bg-sage-600 text-white ring-4 ring-sage-100'
                        : 'bg-sage-100 text-sage-400'
                  }`}
                >
                  {i < step ? '✓' : i + 1}
                </div>
                <span
                  className={`text-xs hidden sm:block ${i === step ? 'text-sage-700 font-semibold' : 'text-sage-400'}`}
                >
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`flex-1 h-px ${i < step ? 'bg-sage-500' : 'bg-sage-200'}`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="card shadow-md p-8">
          {/* Step 0: Personal Info */}
          {step === 0 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-sage-900 mb-6">
                Personal Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    className="input-field"
                    placeholder="John Doe"
                    value={form.fullName}
                    onChange={(e) => set('fullName', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    className="input-field"
                    type="email"
                    placeholder="john@email.com"
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    className="input-field"
                    placeholder="+1 234 567 890"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1.5">
                    Date of Birth
                  </label>
                  <input
                    className="input-field"
                    type="date"
                    value={form.dateOfBirth}
                    onChange={(e) => set('dateOfBirth', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1.5">
                    Nationality *
                  </label>
                  <input
                    className="input-field"
                    placeholder="e.g. Nigerian, French..."
                    value={form.nationality}
                    onChange={(e) => set('nationality', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1.5">
                    Country of Residence *
                  </label>
                  <input
                    className="input-field"
                    placeholder="Where do you live now?"
                    value={form.currentCountry}
                    onChange={(e) => set('currentCountry', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Your Goal */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-sage-900 mb-6">
                Your Goal
              </h2>

              <div>
                <label className="block text-sm font-medium text-sage-700 mb-3">
                  What are you applying for? *
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'study', label: '🎓 Study Abroad' },
                    { value: 'travel', label: '✈️ Travel / Tourism' },
                    { value: 'relocation', label: '🏡 Relocation / Work' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => set('serviceType', opt.value)}
                      className={`p-4 rounded-xl border-2 text-sm font-medium text-center transition-all ${
                        form.serviceType === opt.value
                          ? 'border-sage-500 bg-sage-50 text-sage-800'
                          : 'border-sage-100 text-sage-500 hover:border-sage-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1.5">
                    Target Country *
                  </label>
                  <input
                    className="input-field"
                    placeholder="e.g. United Kingdom, Canada..."
                    value={form.targetCountry}
                    onChange={(e) => set('targetCountry', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1.5">
                    Planned Timeline *
                  </label>
                  <select
                    className="input-field"
                    value={form.timeline}
                    onChange={(e) => set('timeline', e.target.value)}
                  >
                    <option value="">Select timeline</option>
                    <option value="asap">As soon as possible</option>
                    <option value="1-3months">1–3 months</option>
                    <option value="3-6months">3–6 months</option>
                    <option value="6-12months">6–12 months</option>
                    <option value="over1year">More than a year away</option>
                  </select>
                </div>
              </div>

              {form.serviceType === 'study' && (
                <div className="space-y-4 pt-2 border-t border-sage-100">
                  <p className="text-sm font-semibold text-sage-600 uppercase tracking-wider">
                    Study Details
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-sage-700 mb-1.5">
                        Education Level
                      </label>
                      <select
                        className="input-field"
                        value={form.educationLevel}
                        onChange={(e) => set('educationLevel', e.target.value)}
                      >
                        <option value="">Select level</option>
                        <option value="highschool">
                          High School / Secondary
                        </option>
                        <option value="foundation">
                          Foundation / Pre-university
                        </option>
                        <option value="bachelors">Bachelor's Degree</option>
                        <option value="masters">Master's Degree</option>
                        <option value="phd">PhD / Doctorate</option>
                        <option value="language">Language Course</option>
                        <option value="vocational">Vocational / Trade</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-sage-700 mb-1.5">
                        Field of Study
                      </label>
                      <input
                        className="input-field"
                        placeholder="e.g. Computer Science"
                        value={form.fieldOfStudy}
                        onChange={(e) => set('fieldOfStudy', e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-sage-700 mb-1.5">
                      Preferred University (if any)
                    </label>
                    <input
                      className="input-field"
                      placeholder="e.g. University of Edinburgh, any top-10..."
                      value={form.targetUniversity}
                      onChange={(e) => set('targetUniversity', e.target.value)}
                    />
                  </div>
                </div>
              )}

              {(form.serviceType === 'travel' ||
                form.serviceType === 'relocation') && (
                <div className="space-y-4 pt-2 border-t border-sage-100">
                  <p className="text-sm font-semibold text-sage-600 uppercase tracking-wider">
                    Travel Details
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-sage-700 mb-1.5">
                        Purpose of Travel
                      </label>
                      <input
                        className="input-field"
                        placeholder="e.g. Work, Tourism, Family visit"
                        value={form.travelPurpose}
                        onChange={(e) => set('travelPurpose', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-sage-700 mb-1.5">
                        Intended Duration
                      </label>
                      <select
                        className="input-field"
                        value={form.travelDuration}
                        onChange={(e) => set('travelDuration', e.target.value)}
                      >
                        <option value="">Select duration</option>
                        <option value="less2weeks">Less than 2 weeks</option>
                        <option value="2-4weeks">2–4 weeks</option>
                        <option value="1-3months">1–3 months</option>
                        <option value="3-6months">3–6 months</option>
                        <option value="over6months">More than 6 months</option>
                        <option value="permanent">
                          Permanent / Indefinite
                        </option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Background Questions */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-semibold text-sage-900 mb-2">
                Background Questions
              </h2>
              <p className="text-sage-400 text-sm mb-6">
                These questions help me prepare the strongest possible
                application for you. All information is confidential.
              </p>

              <div>
                <label className="block text-sm font-medium text-sage-700 mb-3">
                  Have you ever had a visa application rejected? *
                </label>
                <div className="flex gap-3">
                  {['yes', 'no'].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => set('hasVisaRejection', v)}
                      className={`flex-1 py-3 rounded-xl border-2 text-sm font-medium capitalize transition-all ${
                        form.hasVisaRejection === v
                          ? 'border-sage-500 bg-sage-50 text-sage-800'
                          : 'border-sage-100 text-sage-500 hover:border-sage-300'
                      }`}
                    >
                      {v === 'yes' ? '✗ Yes' : '✓ No'}
                    </button>
                  ))}
                </div>
                {form.hasVisaRejection === 'yes' && (
                  <div className="mt-3">
                    <textarea
                      className="input-field resize-none"
                      rows={3}
                      placeholder="Please briefly describe the rejection (country, year, reason if known)..."
                      value={form.visaRejectionDetails}
                      onChange={(e) =>
                        set('visaRejectionDetails', e.target.value)
                      }
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-sage-700 mb-3">
                  Do you have any criminal convictions or pending charges? *
                </label>
                <div className="flex gap-3">
                  {['yes', 'no'].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => set('hasCriminalRecord', v)}
                      className={`flex-1 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                        form.hasCriminalRecord === v
                          ? 'border-sage-500 bg-sage-50 text-sage-800'
                          : 'border-sage-100 text-sage-500 hover:border-sage-300'
                      }`}
                    >
                      {v === 'yes' ? '✗ Yes' : '✓ No'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-sage-700 mb-3">
                  How will your trip/studies be funded? *
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'self', label: '💰 Self-funded' },
                    { value: 'sponsor', label: '👤 Sponsored' },
                    { value: 'scholarship', label: '🎓 Scholarship' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => set('financialSupportType', opt.value)}
                      className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                        form.financialSupportType === opt.value
                          ? 'border-sage-500 bg-sage-50 text-sage-800'
                          : 'border-sage-100 text-sage-500 hover:border-sage-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-sage-700 mb-1.5">
                  Anything else I should know? (optional)
                </label>
                <textarea
                  className="input-field resize-none"
                  rows={4}
                  placeholder="Any special circumstances, health conditions, previous travel history, or questions you have..."
                  value={form.additionalInfo}
                  onChange={(e) => set('additionalInfo', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 3: Document Upload */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-semibold text-sage-900 mb-2">
                Upload Documents
              </h2>
              <p className="text-sage-400 text-sm">
                Upload whatever documents you have ready. Common documents
                include passport, bank statements, transcripts, and photos.
                Don't worry if you don't have everything — I'll follow up with a
                checklist.
              </p>

              {/* Drop zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  handleFiles(e.dataTransfer.files);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
                  dragOver
                    ? 'border-sage-500 bg-sage-50'
                    : 'border-sage-200 hover:border-sage-400 hover:bg-sage-50'
                }`}
              >
                <div className="text-4xl mb-3">📎</div>
                <p className="font-medium text-sage-700 mb-1">
                  Drag & drop files here
                </p>
                <p className="text-sage-400 text-sm">or click to browse</p>
                <p className="text-sage-300 text-xs mt-3">
                  PDF, JPG, PNG, DOCX — Max 10MB per file
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png,.docx,.doc"
                  onChange={(e) => handleFiles(e.target.files)}
                />
              </div>

              {/* File list */}
              {form.files.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-sage-700">
                    {form.files.length} file{form.files.length !== 1 ? 's' : ''}{' '}
                    selected:
                  </p>
                  {form.files.map((file, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 bg-sage-50 rounded-xl px-4 py-3"
                    >
                      <span className="text-lg">
                        {file.type.includes('pdf')
                          ? '📄'
                          : file.type.includes('image')
                            ? '🖼️'
                            : '📝'}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-sage-800 truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-sage-400">
                          {(file.size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(i)}
                        className="text-sage-300 hover:text-red-400 text-lg transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="bg-sand-50 border border-sand-200 rounded-xl p-4">
                <p className="text-sm text-sand-700 font-medium mb-2">
                  💡 Suggested Documents
                </p>
                <ul className="text-xs text-sand-600 space-y-1">
                  <li>• Valid passport (photo page)</li>
                  <li>• Recent bank statements (last 3–6 months)</li>
                  <li>• Academic transcripts / certificates</li>
                  <li>• Passport-sized photographs</li>
                  <li>• Proof of accommodation or invitation letter</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-sage-900 mb-6">
                Review & Submit
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: 'Full Name', value: form.fullName },
                  { label: 'Email', value: form.email },
                  { label: 'Nationality', value: form.nationality },
                  { label: 'Currently In', value: form.currentCountry },
                  { label: 'Service', value: form.serviceType },
                  { label: 'Target Country', value: form.targetCountry },
                  { label: 'Timeline', value: form.timeline },
                  { label: 'Funded by', value: form.financialSupportType },
                ].map((item) =>
                  item.value ? (
                    <div
                      key={item.label}
                      className="bg-sage-50 rounded-xl px-4 py-3"
                    >
                      <p className="text-xs text-sage-400 mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-sm font-medium text-sage-800 capitalize">
                        {item.value}
                      </p>
                    </div>
                  ) : null,
                )}
              </div>

              <div className="bg-sage-50 rounded-xl px-4 py-3">
                <p className="text-xs text-sage-400 mb-0.5">Documents</p>
                <p className="text-sm font-medium text-sage-800">
                  {form.files.length > 0
                    ? `${form.files.length} file${form.files.length !== 1 ? 's' : ''} ready to upload`
                    : 'No documents attached'}
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm">
                  {error}
                </div>
              )}

              <div className="bg-sage-800 rounded-xl p-5 text-white">
                <p className="font-semibold mb-2">✅ What happens next?</p>
                <p className="text-sage-300 text-sm leading-relaxed">
                  I'll review your application and documents personally. You'll
                  receive a detailed response within{' '}
                  <strong className="text-white">48 hours</strong> with your
                  next steps and a personalized plan.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-10 pt-6 border-t border-sage-100">
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 0}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                step === 0
                  ? 'text-sage-200 cursor-not-allowed'
                  : 'text-sage-600 hover:bg-sage-50'
              }`}
            >
              ← Back
            </button>

            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                disabled={!canProceed()}
                className={`px-8 py-3 rounded-full text-sm font-semibold transition-all ${
                  canProceed()
                    ? 'bg-sage-600 text-white hover:bg-sage-700'
                    : 'bg-sage-100 text-sage-300 cursor-not-allowed'
                }`}
              >
                Continue →
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="px-8 py-3 rounded-full text-sm font-semibold bg-sage-600 text-white hover:bg-sage-700 disabled:opacity-50 transition-all"
              >
                {submitting ? 'Submitting…' : 'Submit Application →'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
