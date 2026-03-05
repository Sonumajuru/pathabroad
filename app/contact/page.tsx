'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setSent(true);
    } catch {
      alert('Something went wrong. Please email us directly.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section className="pt-32 pb-16 max-w-6xl mx-auto px-6 text-center">
        <span className="section-label block mb-4">Contact</span>
        <h1 className="font-display text-5xl font-bold text-sage-900 mb-4">
          Let's Talk
        </h1>
        <p className="text-sage-500 text-lg max-w-xl mx-auto">
          Have a question before applying? Want to understand the process
          better? Send me a message and I'll get back to you shortly.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Left - Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="card">
              <div className="text-2xl mb-3">📧</div>
              <h3 className="font-semibold text-sage-900 mb-1">Email</h3>
              <a
                href="mailto:hello@pathabroad.com"
                className="text-sage-500 text-sm hover:text-sage-700 transition-colors"
              >
                hello@pathabroad.com
              </a>
            </div>
            <div className="card">
              <div className="text-2xl mb-3">🕐</div>
              <h3 className="font-semibold text-sage-900 mb-1">
                Response Time
              </h3>
              <p className="text-sage-500 text-sm">
                Within 48 hours on business days
              </p>
            </div>
            <div className="card">
              <div className="text-2xl mb-3">🌍</div>
              <h3 className="font-semibold text-sage-900 mb-1">
                Remote Service
              </h3>
              <p className="text-sage-500 text-sm">
                I work with clients worldwide — no in-person meeting required.
              </p>
            </div>
            <div className="bg-sage-800 rounded-2xl p-6 text-white">
              <p className="font-semibold mb-2">
                Ready to start your application?
              </p>
              <p className="text-sage-300 text-sm mb-4">
                Skip the back-and-forth and go straight to the full application
                form.
              </p>
              <a
                href="/apply"
                className="inline-block bg-white text-sage-800 text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-sage-50 transition-colors"
              >
                Apply Now →
              </a>
            </div>
          </div>

          {/* Right - Form */}
          <div className="md:col-span-3">
            {sent ? (
              <div className="card h-full flex flex-col items-center justify-center py-16 text-center">
                <div className="text-4xl mb-4">✉️</div>
                <h3 className="font-display text-2xl font-bold text-sage-900 mb-2">
                  Message Sent!
                </h3>
                <p className="text-sage-500">
                  Thanks {form.name.split(' ')[0]}! I'll reply to {form.email}{' '}
                  within 48 hours.
                </p>
              </div>
            ) : (
              <div className="card shadow-md p-8 space-y-5">
                <h2 className="font-display text-2xl font-semibold text-sage-900">
                  Send a Message
                </h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-sage-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      className="input-field"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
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
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1.5">
                    Subject
                  </label>
                  <input
                    className="input-field"
                    placeholder="e.g. Question about UK student visa"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, subject: e.target.value }))
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    className="input-field resize-none"
                    rows={6}
                    placeholder="Tell me about your situation or question..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={
                    !form.name || !form.email || !form.message || sending
                  }
                  className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all ${
                    form.name && form.email && form.message && !sending
                      ? 'bg-sage-600 text-white hover:bg-sage-700'
                      : 'bg-sage-100 text-sage-300 cursor-not-allowed'
                  }`}
                >
                  {sending ? 'Sending…' : 'Send Message →'}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
