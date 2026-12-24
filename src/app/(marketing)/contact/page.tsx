import { Metadata } from 'next';
import Link from 'next/link';
import GhlFormSlot from '@/components/GhlFormSlot';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact brainy pro to see what an automated Google review engine and CRM system would look like for your Maryland home service business.',
  alternates: {
    canonical: 'https://brainyprolocal.com/contact',
  },
};

const faqItems = [
  {
    question: 'What does setup involve?',
    answer:
      'We handle the heavy lifting for you. After a quick kickoff call, we connect your Google Business Profile, organize your customer list if you have one, and set up your automated SMS and email review flows — plus any CRM or AI reply options you choose. Most businesses are live within 1 to 2 weeks with zero tech headaches.',
  },
  {
    question: 'Do I need to change my phone number?',
    answer:
      'No. You keep your existing business phone number. Automated review requests and alerts integrate around the way you already run your jobs without forcing you to change the number customers know.',
  },
  {
    question: 'Can I cancel anytime?',
    answer:
      'Yes. Our plans are month-to-month with no long-term contracts. You can upgrade, adjust your package, or cancel anytime.',
  },
  {
    question: 'Do you work outside Central Maryland?',
    answer:
      'Central Maryland — including Howard County and the surrounding communities — is home base, and we also work remotely with home service pros across Maryland and nearby markets whenever it is a good fit.',
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-clean-white text-trust-navy">
      {/* ═══════════════════════════════════════════
       *  1. COMPACT CONTACT HERO
       * ═══════════════════════════════════════════ */}
      <section className="relative bg-gradient-to-br from-trust-navy via-connection-blue to-action-accent overflow-hidden px-4 pt-36 pb-20 text-center text-clean-white">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-action-accent/20 rounded-full blur-3xl pointer-events-none animate-float"></div>
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-sm font-inter">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Central Maryland Home Service Pros
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-outfit font-bold mb-5 drop-shadow-lg leading-[1.1] tracking-tight">
            Let&apos;s Talk About Your Reputation
          </h1>

          <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto font-inter font-light leading-relaxed">
            Tell us about your business and we&apos;ll show you exactly what your review engine would look like. No pitch deck, no pressure.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  2. FORM & TRUST RAIL
       * ═══════════════════════════════════════════ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT — Form Slot */}
          <div className="lg:col-span-7">
            <GhlFormSlot />
          </div>

          {/* RIGHT — Trust Rail */}
          <aside className="lg:col-span-5 bg-white p-8 rounded-2xl border border-gray-200 shadow-md space-y-6">
            <div>
              <h2 className="font-outfit text-2xl font-bold text-trust-navy mb-2">
                What You Can Expect
              </h2>
              <p className="font-inter text-sm text-gray-600 leading-relaxed">
                Whether you want to start with our Review Engine or talk through a full CRM and automation setup, you&apos;ll hear straight from us.
              </p>
            </div>

            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center text-action-accent shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-outfit font-bold text-trust-navy text-base">
                    Reply within 1 business day
                  </h3>
                  <p className="font-inter text-sm text-gray-600">
                    Real answers from our team — not an endless automated drip sequence.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center text-action-accent shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-outfit font-bold text-trust-navy text-base">
                    No long-term contracts
                  </h3>
                  <p className="font-inter text-sm text-gray-600">
                    Simple month-to-month plans you can adjust or cancel anytime.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center text-action-accent shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-outfit font-bold text-trust-navy text-base">
                    Built by a contractor with 20+ years in the field
                  </h3>
                  <p className="font-inter text-sm text-gray-600">
                    Systems designed around real trades work, not Silicon Valley guesswork.
                  </p>
                </div>
              </li>
            </ul>

            <div className="w-full h-px bg-gray-100"></div>

            <div className="space-y-4">
              <h3 className="font-montserrat font-semibold text-sm uppercase tracking-wider text-gray-500">
                Reach Us Directly
              </h3>
              <ul className="space-y-3 text-sm font-inter">
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-action-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a
                    href="mailto:hello@brainyprolocal.com"
                    className="font-medium text-trust-navy hover:text-action-accent transition-colors"
                  >
                    hello@brainyprolocal.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-action-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a
                    href="tel:+14106396300"
                    className="font-medium text-trust-navy hover:text-action-accent transition-colors"
                  >
                    (410) 639-6300
                  </a>
                </li>
              </ul>
            </div>

            <div className="w-full h-px bg-gray-100"></div>

            <p className="font-inter text-sm text-gray-600 leading-relaxed">
              Comparing the Review Engine ($97/mo), Review Pro + AI ($127/mo), or a full CRM Custom Package?{' '}
              <Link
                href="/pricing#pricing"
                className="font-semibold text-action-accent hover:text-connection-blue transition-colors"
              >
                View Pricing &amp; Plans
              </Link>
            </p>
          </aside>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  3. FAQ SECTION (<details>/<summary>, no JS)
       * ═══════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-trust-navy mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 font-inter">
              Quick answers before we talk.
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden"
              >
                <summary className="flex justify-between items-center p-5 cursor-pointer list-none font-montserrat font-semibold text-trust-navy text-lg hover:bg-gray-50 transition-colors">
                  <span>{item.question}</span>
                  <svg
                    className="w-5 h-5 text-action-accent shrink-0 transition-transform group-open:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="p-5 pt-0 text-gray-600 font-inter leading-relaxed">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
