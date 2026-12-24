import { Metadata } from 'next';
import Link from 'next/link';
import GhlFormSlot from '@/components/GhlFormSlot';

export const metadata: Metadata = {
  title: 'How It Works',
  description:
    'See how brainy pro puts Google reviews on autopilot for Maryland home service pros in 3 steps: capture new reviews, reactivate past customers, and reply automatically with AI.',
  alternates: {
    canonical: 'https://brainyprolocal.com/how-it-works',
  },
};

const steps = [
  {
    step: 'Step 01',
    title: 'Capture',
    description:
      'After every completed job, happy customers automatically get a friendly SMS and email review request linking straight to your Google profile — no awkward asks required.',
    points: [
      'Sent via SMS and email where clients actually respond',
      'Direct link makes leaving a 5-star review effortless',
      'Zero manual follow-up after a long day on the job',
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
        />
      </svg>
    ),
  },
  {
    step: 'Step 02',
    title: 'Reactivate',
    description:
      'Sitting on years of completed jobs without enough reviews to show for it? We automatically re-engage your past customer list to unlock a fresh wave of 5-star proof.',
    points: [
      'Reaches happy former clients who already trust your work',
      'Paced outreach builds steady review momentum on Google',
      'Monitor every new Google and Facebook review in one place',
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        />
      </svg>
    ),
  },
  {
    step: 'Step 03',
    title: 'Reply Automatically',
    description:
      'Never leave a review unanswered. Our 24/7 AI replies thoughtfully to every Google and Facebook review in your brand voice — and alerts you right away if a low rating comes in.',
    points: [
      'On-brand replies that sound like you, not a generic bot',
      'Instant notifications so concerns get handled quickly',
      'Consistent response activity that supports local Google Maps visibility',
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
        />
      </svg>
    ),
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-clean-white text-trust-navy">
      {/* ═══════════════════════════════════════════
       *  1. COMPACT HERO
       * ═══════════════════════════════════════════ */}
      <section className="relative bg-gradient-to-br from-trust-navy via-connection-blue to-action-accent overflow-hidden px-4 pt-36 pb-20 text-center text-clean-white">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-action-accent/20 rounded-full blur-3xl pointer-events-none animate-float"></div>
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-sm font-inter">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            3-Step Automated Review System
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-outfit font-bold mb-5 drop-shadow-lg leading-[1.1] tracking-tight">
            How Your Review Engine Works
          </h1>

          <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto font-inter font-light leading-relaxed">
            Capture new 5-star reviews after every job, reactivate past customers, and reply automatically 24/7 — installed and managed for Maryland home service pros.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  2. 3-STEP PROCESS
       * ═══════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 bg-trust-navy/5 text-trust-navy rounded-full border border-trust-navy/10 text-sm font-inter font-semibold uppercase tracking-wider">
              Capture &rarr; Reactivate &rarr; Reply
            </div>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-trust-navy mb-4">
              Your Reputation, Running on Autopilot
            </h2>
            <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
              Homeowners pick the contractor they trust most on Google. We install the exact three-step system that earns, unlocks, and protects your 5-star reputation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((item) => (
              <div
                key={item.title}
                className="group bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-action-accent/30 transition-all duration-300 hover:shadow-lg flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-action-accent group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="px-3 py-1 bg-trust-navy/5 text-trust-navy rounded-full text-xs font-inter font-semibold uppercase tracking-wider">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-outfit text-2xl font-bold text-trust-navy mb-3">
                  {item.title}
                </h3>
                <p className="font-inter text-gray-600 leading-relaxed mb-6">
                  {item.description}
                </p>

                <ul className="space-y-3 mt-auto">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-action-accent shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-gray-700 font-inter leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/pricing#pricing"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-trust-navy rounded-full shadow-lg hover:bg-connection-blue hover:scale-105 transition-all duration-300 gap-2 font-montserrat"
            >
              Compare Plans &amp; Pricing
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-trust-navy bg-white border border-gray-200 rounded-full shadow-sm hover:border-action-accent/30 hover:text-action-accent transition-all duration-300 font-montserrat"
            >
              Questions? Talk to Us
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  3. FORM SLOT
       * ═══════════════════════════════════════════ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-trust-navy mb-4">
              See What Your Review Engine Would Look Like
            </h2>
            <p className="text-lg text-gray-600 font-inter">
              Tell us about your business and we&apos;ll walk you through a setup tailored to your trade.
            </p>
          </div>
          <GhlFormSlot />
        </div>
      </section>
    </div>
  );
}
