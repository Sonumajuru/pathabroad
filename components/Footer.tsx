import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-sage-900 text-sage-200 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-sage-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">P</span>
              </div>
              <span className="font-display font-semibold text-white text-xl">
                PathAbroad
              </span>
            </div>
            <p className="text-sage-400 text-sm leading-relaxed">
              Helping individuals navigate the journey of studying and traveling
              abroad with confidence and clarity.
            </p>
          </div>

          <div>
            <ul className="space-y-2"></ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Get in Touch
            </h4>
            <p className="text-sage-400 text-sm mb-2">hello@pathabroad.com</p>
            <p className="text-sage-400 text-sm">Mon–Fri, 9am–6pm</p>
            <div className="mt-6">
              <Link
                href="/apply"
                className="inline-block bg-sage-600 text-white text-sm px-5 py-2.5 rounded-full hover:bg-sage-500 transition-colors"
              >
                Start Your Application →
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-sage-800 mt-12 pt-8 text-center text-sage-500 text-xs">
          © {new Date().getFullYear()} PathAbroad. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
