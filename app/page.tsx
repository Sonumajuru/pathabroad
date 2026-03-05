import Link from 'next/link';

const stats = [
  { value: '200+', label: 'Clients Helped' },
  { value: '30+', label: 'Countries Reached' },
  { value: '95%', label: 'Visa Success Rate' },
  { value: '5★', label: 'Average Rating' },
];

const services = [
  {
    icon: '🎓',
    title: 'Study Abroad',
    desc: 'University applications, enrollment guidance, scholarship searches, and student visa processing.',
  },
  {
    icon: '✈️',
    title: 'Travel & Relocation',
    desc: 'Tourist and work visas, travel documentation, and relocation planning for individuals and families.',
  },
  {
    icon: '📋',
    title: 'Document Review',
    desc: 'We review and verify all your documents before submission to maximize your approval chances.',
  },
  {
    icon: '💬',
    title: 'Personal Coaching',
    desc: 'One-on-one consultations to guide you through every step of the process from start to finish.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Submit Your Details',
    desc: 'Fill out our application form with your goals, background, and upload your documents.',
  },
  {
    num: '02',
    title: 'Document Review',
    desc: 'We carefully review everything you send and identify any gaps or issues.',
  },
  {
    num: '03',
    title: 'Personalized Plan',
    desc: 'You receive a clear roadmap tailored to your specific destination and goals.',
  },
  {
    num: '04',
    title: 'Full Support',
    desc: 'We guide you through every step until you arrive at your destination.',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-sage-100 rounded-full opacity-40 translate-x-1/3 -translate-y-1/4" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sand-100 rounded-full opacity-30 -translate-x-1/3 translate-y-1/4" />
        </div>

        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="section-label block mb-6">
              Your Journey Starts Here
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-sage-900 leading-tight mb-6">
              Your Path to{' '}
              <span className="italic text-sage-500">Studying &</span> Living
              Abroad
            </h1>
            <p className="text-sage-600 text-lg leading-relaxed mb-10 max-w-lg">
              Navigating visa applications, university admissions, and
              international travel can be overwhelming. I guide you through
              every step — clearly, personally, and successfully.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/apply" className="btn-primary">
                Start Your Application →
              </Link>
              <Link href="/services" className="btn-outline">
                See How It Works
              </Link>
            </div>
          </div>

          {/* Visual card */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-sage-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center text-xl">
                  🌍
                </div>
                <div>
                  <p className="font-semibold text-sage-900 text-sm">
                    Application Tracker
                  </p>
                  <p className="text-sage-400 text-xs">
                    Your journey at a glance
                  </p>
                </div>
              </div>
              {[
                { label: 'Documents Submitted', status: 'done' },
                { label: 'Visa Application Filed', status: 'done' },
                { label: 'University Confirmation', status: 'active' },
                { label: 'Travel Arrangements', status: 'pending' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 py-3 border-b border-sage-50 last:border-0"
                >
                  <div
                    className={`w-5 h-5 rounded-full flex-shrink-0 ${
                      item.status === 'done'
                        ? 'bg-sage-500 flex items-center justify-center'
                        : item.status === 'active'
                          ? 'bg-sand-400 flex items-center justify-center'
                          : 'border-2 border-sage-200'
                    }`}
                  >
                    {item.status === 'done' && (
                      <span className="text-white text-xs">✓</span>
                    )}
                    {item.status === 'active' && (
                      <span className="text-white text-xs">•</span>
                    )}
                  </div>
                  <span
                    className={`text-sm ${
                      item.status === 'done'
                        ? 'text-sage-500 line-through'
                        : 'text-sage-800 font-medium'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-sage-600 text-white rounded-2xl px-4 py-3 shadow-lg">
              <p className="text-xs opacity-75">Success rate</p>
              <p className="font-bold text-xl">95%</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-sage-800 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-4xl font-bold text-white mb-1">
                  {stat.value}
                </p>
                <p className="text-sage-300 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-label block mb-3">What I Offer</span>
          <h2 className="font-display text-4xl font-bold text-sage-900">
            Comprehensive Support at Every Step
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="card hover:shadow-md transition-shadow group"
            >
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="font-semibold text-sage-900 mb-2">{s.title}</h3>
              <p className="text-sage-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-sage-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="section-label block mb-3">The Process</span>
            <h2 className="font-display text-4xl font-bold text-sage-900">
              Simple Steps to Get Started
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-[60%] w-full h-px bg-sage-200 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-10 h-10 bg-sage-600 text-white rounded-full flex items-center justify-center text-sm font-bold mb-4">
                    {step.num}
                  </div>
                  <h3 className="font-semibold text-sage-900 mb-2">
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

      {/* CTA */}
      <section className="py-24 max-w-6xl mx-auto px-6 text-center">
        <div className="bg-gradient-to-br from-sage-700 to-sage-900 rounded-3xl p-16 text-white">
          <span className="text-sage-300 text-sm font-semibold uppercase tracking-widest block mb-4">
            Ready to Begin?
          </span>
          <h2 className="font-display text-4xl font-bold mb-6">
            Take the First Step Today
          </h2>
          <p className="text-sage-300 text-lg max-w-xl mx-auto mb-10">
            Fill out your application, submit your documents, and I'll
            personally review everything and get back to you within 48 hours.
          </p>
          <Link
            href="/apply"
            className="inline-flex items-center gap-2 bg-white text-sage-800 px-8 py-4 rounded-full font-semibold hover:bg-sage-50 transition-colors shadow-xl"
          >
            Apply Now — It's Free →
          </Link>
        </div>
      </section>
    </>
  );
}
