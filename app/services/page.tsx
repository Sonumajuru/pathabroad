import Link from 'next/link';

const studySteps = [
  {
    title: 'Goal Assessment',
    desc: 'We understand your academic background, target countries, and budget to identify the best-fit programs.',
  },
  {
    title: 'Program Search',
    desc: 'We find the right universities and courses that align with your goals and qualifications.',
  },
  {
    title: 'Application Prep',
    desc: 'We guide you through writing statements of purpose, gathering transcripts, and letters of recommendation.',
  },
  {
    title: 'Visa Application',
    desc: 'We prepare and review your student visa application and supporting documents.',
  },
  {
    title: 'Pre-Departure Support',
    desc: 'Accommodation guidance, insurance, and arrival checklist to make your transition smooth.',
  },
];

const travelSteps = [
  {
    title: 'Destination Planning',
    desc: 'We help you choose destinations based on purpose, timeline, and visa requirements.',
  },
  {
    title: 'Visa Type Identification',
    desc: 'We identify the correct visa category — tourist, work, digital nomad — for your situation.',
  },
  {
    title: 'Document Checklist',
    desc: 'We provide a complete document checklist tailored to your target country.',
  },
  {
    title: 'Application Filing',
    desc: 'We guide you step-by-step through the application process and submission.',
  },
  {
    title: 'Follow-Up & Appeals',
    desc: 'If complications arise, we help you respond to requests and navigate appeals.',
  },
];

const faqs = [
  {
    q: 'How long does the process take?',
    a: 'It varies by destination and visa type. Student visas typically take 4–12 weeks. Travel visas can be as quick as 5 business days.',
  },
  {
    q: 'What documents do I need to submit?',
    a: "It depends on your case. Common documents include passport, bank statements, photos, and admission letters. After you apply, I'll send you a personalized checklist.",
  },
  {
    q: 'What countries do you cover?',
    a: "I assist with applications to the US, UK, Canada, Germany, France, Australia, UAE, and more. Reach out if your destination isn't listed.",
  },
  {
    q: 'Is my personal information safe?',
    a: 'Absolutely. All documents and personal data are handled with strict confidentiality and used only for your application.',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 max-w-6xl mx-auto px-6 text-center">
        <span className="section-label block mb-4">Services</span>
        <h1 className="font-display text-5xl font-bold text-sage-900 mb-6">
          How I Help You Get There
        </h1>
        <p className="text-sage-500 text-lg max-w-2xl mx-auto">
          Whether you're applying to study at a university abroad or planning an
          international move, I provide hands-on guidance tailored to your
          specific situation.
        </p>
      </section>

      {/* Study Abroad */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <span className="section-label block mb-3">Track 01</span>
            <h2 className="font-display text-4xl font-bold text-sage-900 mb-4">
              Study Abroad
            </h2>
            <p className="text-sage-500 leading-relaxed mb-8">
              From selecting the right university to arriving on campus — I
              handle the complexity so you can focus on what matters: your
              education.
            </p>
            <Link href="/apply" className="btn-primary">
              Apply for Study Abroad →
            </Link>
          </div>
          <div className="space-y-0">
            {studySteps.map((step, i) => (
              <div key={step.title} className="flex gap-5 pb-6 relative">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-8 h-8 bg-sage-600 rounded-full text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  {i < studySteps.length - 1 && (
                    <div className="w-px flex-1 bg-sage-200 mt-2" />
                  )}
                </div>
                <div className="pb-6">
                  <h3 className="font-semibold text-sage-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sage-500 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="border-t border-sage-100" />
      </div>

      {/* Travel & Relocation */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="md:order-2">
            <span className="section-label block mb-3">Track 02</span>
            <h2 className="font-display text-4xl font-bold text-sage-900 mb-4">
              Travel & Relocation
            </h2>
            <p className="text-sage-500 leading-relaxed mb-8">
              Planning to move, work remotely, or travel long-term? I'll make
              sure your visa application is complete, correct, and submitted on
              time.
            </p>
            <Link href="/apply" className="btn-primary">
              Apply for Travel Support →
            </Link>
          </div>
          <div className="space-y-0 md:order-1">
            {travelSteps.map((step, i) => (
              <div key={step.title} className="flex gap-5 pb-6 relative">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-8 h-8 bg-sand-500 rounded-full text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  {i < travelSteps.length - 1 && (
                    <div className="w-px flex-1 bg-sand-200 mt-2" />
                  )}
                </div>
                <div className="pb-6">
                  <h3 className="font-semibold text-sage-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sage-500 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-sage-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="section-label block mb-3">FAQ</span>
            <h2 className="font-display text-4xl font-bold text-sage-900">
              Common Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="card">
                <h3 className="font-semibold text-sage-900 mb-2">{faq.q}</h3>
                <p className="text-sage-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 text-center max-w-2xl mx-auto px-6">
        <h2 className="font-display text-3xl font-bold text-sage-900 mb-4">
          Ready to Get Started?
        </h2>
        <p className="text-sage-500 mb-8">
          Submit your application in under 10 minutes. I'll review it personally
          and follow up within 48 hours.
        </p>
        <Link href="/apply" className="btn-primary text-base">
          Start Your Application →
        </Link>
      </section>
    </>
  );
}
