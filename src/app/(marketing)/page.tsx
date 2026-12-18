import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'brainy pro | Automated Reviews & Digital Systems for Maryland Home Service Pros',
  description:
    "Build trust. Win more jobs. Put your Google reviews on autopilot. Automated review capture, past-customer reactivation, and AI review replies for Maryland's top home service professionals.",
};

const coreFeatures = [
  {
    title: 'Automated Review Capture',
    description:
      'After every completed job, your happy clients are automatically asked for a Google review via SMS and email. Build a 5-star reputation while you sleep — no awkward asks required.',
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
    title: 'Past-Customer Review Reactivation',
    description:
      'Sitting on years of completed jobs without enough reviews to show for it? We re-engage your past customer list with automated outreach that turns happy former clients into fresh 5-star reviews.',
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
    title: 'AI-Powered Review Replies',
    description:
      'Never leave a review unanswered. Our AI reads every Google and Facebook review and crafts a thoughtful, on-brand reply — thanking happy customers and handling concerns professionally 24/7.',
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

const customCapabilities = [
  'Custom Website & Landing Pages',
  'Full Desktop & Mobile CRM',
  'Missed-Call Text-Back Automation',
  'Automated SMS & Email Campaigns',
  'Unified Multi-Channel Inbox',
  'Drag-and-Drop Sales Pipeline',
  'Appointment Scheduling & Reminders',
  'Invoicing, Estimates & Tap-to-Pay',
  'Call Tracking & Recording',
  'Automated Social Media Posting',
  'Custom Forms & Post-Job Surveys',
  'Job Bidding & Proposal Software',
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-clean-white text-trust-navy">
      {/* ═══════════════════════════════════════════
       *  1. HERO SECTION — Reviews & Local Trust
       * ═══════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center bg-gradient-to-br from-trust-navy via-connection-blue to-action-accent overflow-hidden px-4 py-28 text-center text-clean-white">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-action-accent/20 rounded-full blur-3xl pointer-events-none animate-float"></div>
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"
          style={{ animationDelay: '1.5s' }}
        ></div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 mb-8 px-5 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-sm font-inter">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Now serving Central Maryland contractors
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-outfit font-bold mb-6 drop-shadow-lg leading-[1.1] tracking-tight">
            Build Trust. Win More Jobs.{' '}
            <span className="block mt-2 text-white/90">Put Your Reviews on Autopilot.</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-white/80 mb-12 max-w-2xl font-inter font-light leading-relaxed">
            Automated Google review capture, past-customer review reactivation, and 24/7 AI review replies — installed and managed for Maryland home service pros.
          </p>

          <Link
            href="/pricing#pricing"
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-trust-navy bg-clean-white rounded-full shadow-xl hover:bg-slate-100 hover:scale-105 transition-all duration-300 gap-3 font-montserrat group"
          >
            <img src="/brand/logo-icon-blue.svg" alt="" className="w-6 h-6" />
            View Pricing &amp; Plans
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  2. TRADES BAR (Vertical Ticker)
       * ═══════════════════════════════════════════ */}
      <section className="bg-slate-900 text-clean-white py-4 px-4 border-b border-white/5 flex justify-center items-center">
        <div className="flex items-center gap-3 font-inter text-sm md:text-base font-semibold tracking-wider uppercase opacity-80">
          <span className="text-blue-400 whitespace-nowrap">Built for:</span>
          <div className="h-6 overflow-hidden relative w-48 text-left">
            <div className="flex flex-col animate-vertical-marquee text-white absolute top-0 left-0 w-full">
              {/* Original List */}
              <span className="h-6 flex items-center">Plumbers</span>
              <span className="h-6 flex items-center">Electricians</span>
              <span className="h-6 flex items-center">HVAC</span>
              <span className="h-6 flex items-center">Roofers</span>
              <span className="h-6 flex items-center">Landscapers</span>
              <span className="h-6 flex items-center">House Cleaners</span>
              <span className="h-6 flex items-center">Window Cleaners</span>
              <span className="h-6 flex items-center">Power Washers</span>
              <span className="h-6 flex items-center">Handymen</span>
              <span className="h-6 flex items-center">Remodelers</span>
              <span className="h-6 flex items-center">Painters</span>
              <span className="h-6 flex items-center">Contractors</span>
              {/* Duplicated List for seamless infinite loop */}
              <span className="h-6 flex items-center">Plumbers</span>
              <span className="h-6 flex items-center">Electricians</span>
              <span className="h-6 flex items-center">HVAC</span>
              <span className="h-6 flex items-center">Roofers</span>
              <span className="h-6 flex items-center">Landscapers</span>
              <span className="h-6 flex items-center">House Cleaners</span>
              <span className="h-6 flex items-center">Window Cleaners</span>
              <span className="h-6 flex items-center">Power Washers</span>
              <span className="h-6 flex items-center">Handymen</span>
              <span className="h-6 flex items-center">Remodelers</span>
              <span className="h-6 flex items-center">Painters</span>
              <span className="h-6 flex items-center">Contractors</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  3. SOCIAL PROOF BAR
       * ═══════════════════════════════════════════ */}
      <section className="bg-trust-navy text-clean-white py-12 px-4 border-b border-white/5">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16 text-center">
          <div>
            <div className="text-3xl font-bold font-outfit text-action-accent mb-1">20+</div>
            <div className="text-xs font-inter text-gray-400 uppercase tracking-wider">Years in the Trades</div>
          </div>
          <div>
            <div className="text-3xl font-bold font-outfit text-action-accent mb-1">100+</div>
            <div className="text-xs font-inter text-gray-400 uppercase tracking-wider">Pros in Network</div>
          </div>
          <div>
            <div className="text-3xl font-bold font-outfit text-action-accent mb-1">MD</div>
            <div className="text-xs font-inter text-gray-400 uppercase tracking-wider">Central Maryland</div>
          </div>
          <div>
            <div className="text-3xl font-bold font-outfit text-action-accent mb-1">100%</div>
            <div className="text-xs font-inter text-gray-400 uppercase tracking-wider">Contractor-Focused</div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  4. CORE REVIEW SYSTEM SECTION
       * ═══════════════════════════════════════════ */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 bg-trust-navy/5 text-trust-navy rounded-full border border-trust-navy/10 text-sm font-inter font-semibold uppercase tracking-wider">
              How It Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-trust-navy mb-4">
              Your Reputation, Running on Autopilot
            </h2>
            <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
              Homeowners pick the contractor they trust most on Google. We install the exact system that captures new reviews, unlocks past ones, and responds to every customer automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-action-accent/30 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-action-accent mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="font-outfit text-xl font-bold text-trust-navy mb-3">
                  {feature.title}
                </h3>
                <p className="font-inter text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  5. BUILT BY A CONTRACTOR — STORY / MISSION
       * ═══════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-trust-navy/5 text-trust-navy rounded-full border border-trust-navy/10 text-sm font-inter font-semibold uppercase tracking-wider">
                Our Story
              </div>
              <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-trust-navy mb-6 leading-tight">
                Built by a contractor who spent 20+ years in the field.
              </h2>
              <p className="text-lg text-gray-600 font-inter mb-6 leading-relaxed">
                We&apos;re not some tech bros from Silicon Valley trying to disrupt an industry we don&apos;t understand. We know the frustrations: unreliable lead vendors, expensive ad retainers, and losing jobs to competitors simply because they had more Google reviews than you.
              </p>
              <p className="text-lg text-gray-600 font-inter leading-relaxed">
                We built brainy pro to give contractors a simple, reliable edge. Instead of chasing cold leads every month, you build unshakeable local trust that makes homeowners call you first — and buy back your time with systems that run themselves.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-connection-blue to-action-accent rounded-2xl transform translate-x-4 translate-y-4 opacity-20"></div>
              <div className="relative bg-white p-8 rounded-2xl border border-gray-100 shadow-xl">
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-action-accent shrink-0 mt-1">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-outfit font-bold text-trust-navy text-lg mb-1">Trust Is the Product</h3>
                      <p className="font-inter text-gray-600 text-sm">
                        Consistent 5-star reviews and fast responses make you the obvious local choice before a homeowner ever picks up the phone.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-action-accent shrink-0 mt-1">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-outfit font-bold text-trust-navy text-lg mb-1">Systems Over Hustle</h3>
                      <p className="font-inter text-gray-600 text-sm">
                        Stop remembering to text clients for reviews at 9 PM. Automated follow-ups and AI replies handle it while you rest.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-action-accent shrink-0 mt-1">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-outfit font-bold text-trust-navy text-lg mb-1">Relationships Over Transactions</h3>
                      <p className="font-inter text-gray-600 text-sm">
                        We help you turn one-time jobs into repeat clients and lifelong referrals — without paying an agency retainer.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  6. CUSTOM SUITE TEASER ("Need More Than Reviews?")
       * ═══════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 bg-trust-navy/5 text-trust-navy rounded-full border border-trust-navy/10 text-sm font-inter font-semibold uppercase tracking-wider">
              Full-Stack Custom Options
            </div>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-trust-navy mb-4">
              Need More Than Reviews?
            </h2>
            <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
              Start with reviews at $97/month — or let us build a custom package with everything your business needs to run under one roof. No piecemealing five different apps together.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {customCapabilities.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 bg-gray-50 px-5 py-4 rounded-xl border border-gray-100"
              >
                <svg
                  className="w-5 h-5 text-action-accent shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-inter text-sm font-medium text-trust-navy">{item}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/pricing#pricing"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-trust-navy rounded-full shadow-lg hover:bg-connection-blue hover:scale-105 transition-all duration-300 gap-2 font-montserrat"
            >
              Compare Plans &amp; Custom Packages
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  7. FINAL CTA BANNER
       * ═══════════════════════════════════════════ */}
      <section className="bg-gradient-to-r from-connection-blue to-action-accent py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-96 h-96 bg-trust-navy/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <img src="/brand/logo-text-white.svg" alt="brainy pro" className="h-10 sm:h-12 mx-auto mb-4" />
          <h2 className="text-3xl md:text-5xl font-outfit font-bold text-clean-white mb-6">
            Ready to Turn Every Job Into a 5-Star Review?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-inter">
            Start with our $97/mo Review Engine, upgrade to AI replies, or talk to us about a custom package built around your trade.
          </p>
          <Link
            href="/pricing#pricing"
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-connection-blue bg-clean-white rounded-full shadow-xl hover:bg-slate-100 hover:scale-105 transition-all duration-300 gap-3 font-montserrat"
          >
            <img src="/brand/logo-icon-blue.svg" alt="" className="w-6 h-6" />
            View Pricing &amp; Plans
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
