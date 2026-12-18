import { Metadata } from 'next';
import PricingGrid from '@/components/PricingGrid';
import FAQAccordion from '@/components/FAQAccordion';

export const metadata: Metadata = {
  title: 'Pricing & Plans',
  description:
    'Simple, transparent pricing for Maryland home service professionals. Start with Review Engine at $97/mo, upgrade to Review Pro + AI at $127/mo, or request a Custom Package.',
};

const faqItems = [
  {
    question: 'What exactly does brainy pro do?',
    answer:
      'We help Maryland home service pros turn completed jobs and past client lists into a steady stream of 5-star Google reviews. Depending on your plan, we install automated review capture, past-customer review reactivation, and 24/7 AI-powered review replies — or build a custom full-stack digital backend with websites, CRM, missed-call text-back, and automated SMS/email follow-ups.',
  },
  {
    question: 'How is this different from a marketing agency?',
    answer:
      'Marketing agencies charge hefty monthly retainers to chase cold leads with mixed results. We install operational systems that build real local trust from the customers you already serve — capturing more Google reviews, reactivating past clients, and automating follow-up so homeowners choose you organically.',
  },
  {
    question: 'What does it cost?',
    answer:
      'Review Engine is $97/month (automated review capture + past-customer review reactivation). Review Pro + AI is $127/month (everything in Review Engine plus 24/7 AI-powered review replies and instant low-rating alerts). Need more than reviews? Our Custom Package is quoted based on the exact tools your business needs — such as a custom website, CRM, missed-call text-back, and SMS/email campaigns.',
  },
  {
    question: 'How quickly can I get set up?',
    answer:
      'Once we connect on a quick consultation and confirm your plan, we can typically have your review system installed and running within 1 to 2 weeks. We handle the setup so you can stay focused on your jobs.',
  },
  {
    question: 'Do I need to be tech-savvy?',
    answer:
      'Not at all. We built brainy pro specifically for contractors who want the benefits of modern automation without the headache of managing software. We configure everything for you, walk you through the simple dashboard, and provide ongoing support.',
  },
  {
    question: 'What area do you serve?',
    answer:
      'We currently serve home service professionals throughout Central Maryland, including Laurel, Columbia, Ellicott City, Clarksville, Highland, Fulton, Savage, Jessup, Elkridge, and the broader Howard County area.',
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-clean-white text-trust-navy">
      {/* ═══════════════════════════════════════════
       *  1. COMPACT PRICING HEADER
       * ═══════════════════════════════════════════ */}
      <section className="relative bg-gradient-to-br from-trust-navy via-connection-blue to-action-accent overflow-hidden px-4 pt-36 pb-20 text-center text-clean-white">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-action-accent/20 rounded-full blur-3xl pointer-events-none animate-float"></div>
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-sm font-inter">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            No long-term contracts — upgrade or adjust anytime
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-outfit font-bold mb-5 drop-shadow-lg leading-[1.1] tracking-tight">
            Simple, Transparent Pricing
          </h1>

          <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto font-inter font-light leading-relaxed">
            Start with automated reviews, add 24/7 AI replies, or build a custom full-stack package tailored to your business.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  2. PRICING GRID
       * ═══════════════════════════════════════════ */}
      <section
        id="pricing"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <PricingGrid />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  3. FAQ SECTION
       * ═══════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-trust-navy mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 font-inter">
              Everything you need to know about partnering with brainy pro.
            </p>
          </div>
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
       *  4. FINAL CTA BANNER
       * ═══════════════════════════════════════════ */}
      <section className="bg-gradient-to-r from-connection-blue to-action-accent py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-96 h-96 bg-trust-navy/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <img src="/brand/logo-text-white.svg" alt="brainy pro" className="h-10 sm:h-12 mx-auto mb-4" />
          <h2 className="text-3xl md:text-5xl font-outfit font-bold text-clean-white mb-6">
            Ready to Put Your Reviews on Autopilot?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-inter">
            Choose your plan above or request a custom package and we&apos;ll help you build the exact system your business needs.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-connection-blue bg-clean-white rounded-full shadow-xl hover:bg-slate-100 hover:scale-105 transition-all duration-300 gap-3 font-montserrat"
          >
            <img src="/brand/logo-icon-blue.svg" alt="" className="w-6 h-6" />
            Choose Your Plan
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
