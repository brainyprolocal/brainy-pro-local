'use client';

import { useState } from 'react';
import MasterLeadModal from './MasterLeadModal';

/* ─────────────────────────────────────────
 * Tier data — all features belong to the
 * brainy pro platform (white-label strict)
 * ───────────────────────────────────────── */

interface Tier {
  name: string;
  price: string;
  priceSuffix?: string;
  setupNote?: string;
  description: string;
  features: string[];
  cta: string;
  tierValue: string;   // value passed to the modal dropdown
  highlighted?: boolean;
  badge?: string;
}

const tiers: Tier[] = [
  {
    name: 'Review Engine',
    price: '$97',
    priceSuffix: '/ month',
    description: 'Turn every completed job—and your past client list—into 5-star Google reviews.',
    features: [
      'Automated Review Capture — Send review requests automatically after every job.',
      'Past-Customer Review Reactivation — Re-engage past clients to generate a wave of fresh reviews.',
      'Multi-Channel Requests — Reach customers via SMS and email where they actually respond.',
      'Google & Facebook Review Monitoring — Track every new review from one dashboard.',
      'Done-For-You Setup — Installed and configured for your business.',
    ],
    cta: 'Get Started',
    tierValue: '$97/mo Review Engine',
  },
  {
    name: 'Review Pro + AI',
    price: '$127',
    priceSuffix: '/ month',
    description: 'Hands-free review growth plus 24/7 AI-powered replies that protect and grow your reputation.',
    features: [
      'Everything in Review Engine, plus:',
      'AI-Powered Review Replies — Automatically craft thoughtful, on-brand replies to every review 24/7.',
      'Custom Brand Voice — Replies sound like you, not a generic robot.',
      'Instant Low-Rating Alerts — Get notified immediately if a customer leaves a concern.',
      'Local SEO Boost — Consistent review activity and responses that help you rank higher on Google Maps.',
    ],
    cta: 'Start Review Pro',
    tierValue: '$127/mo Review Pro + AI',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Custom Package',
    price: 'Custom Quote',
    description: 'Need more than reviews? We build a complete, custom-tailored digital backend for your business.',
    features: [
      'Everything in Review Pro + AI, plus:',
      'Custom Website & High-Converting Landing Pages',
      'Full Desktop & Mobile CRM App',
      'Missed-Call Text-Back Automation',
      'Automated SMS & Email Follow-Up Campaigns',
      'Past-Customer Database Reactivation Campaigns',
      'Unified Multi-Channel Inbox (SMS, Email, FB, IG, Google)',
      'Drag-and-Drop Sales Pipeline & Lead Tracking',
      'Unified Calendar & Automated Appointment Booking',
      'Invoicing, Estimates & Tap-to-Pay Integration',
      'Call Tracking & Recording',
      'Automated Multi-App Social Media Posting',
      'Custom Intake Forms & Post-Job Surveys',
      'Job Bidding & Proposal Software',
    ],
    cta: 'Request Custom Quote',
    tierValue: 'Custom Package',
  },
];

export default function PricingGrid() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string>('');
  const [highlightedTier, setHighlightedTier] = useState<string>('Review Pro + AI');

  const openModal = (tierValue: string) => {
    setSelectedTier(tierValue);
    setModalOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-0 max-w-6xl mx-auto items-stretch">
        {tiers.map((tier, index) => {
          const isHighlighted = tier.name === highlightedTier;
          const isFirst = index === 0;
          const isLast = index === tiers.length - 1;

          return (
            <div
              key={tier.name}
              onClick={() => setHighlightedTier(tier.name)}
              className={`
                relative flex flex-col cursor-pointer
                ${isHighlighted
                  ? 'bg-white border-2 border-action-accent shadow-2xl rounded-2xl lg:rounded-2xl z-10 lg:scale-[1.05]'
                  : `bg-white border border-gray-200 shadow-md
                     ${isFirst ? 'rounded-2xl lg:rounded-l-2xl lg:rounded-r-none' : ''}
                     ${isLast ? 'rounded-2xl lg:rounded-r-2xl lg:rounded-l-none' : ''}
                    `
                }
                transition-all duration-300 hover:shadow-xl
              `}
            >
              {/* Badge */}
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-action-accent text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg font-outfit">
                  {tier.badge}
                </div>
              )}

              {/* Card Body */}
              <div className={`flex flex-col flex-1 p-8 ${isHighlighted ? 'pt-10' : ''}`}>
                {/* Tier Name */}
                <h3 className="text-lg font-bold font-outfit text-trust-navy tracking-wide uppercase">
                  {tier.name}
                </h3>

                {/* Price */}
                <div className="mt-4 mb-2">
                  {tier.priceSuffix ? (
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-extrabold font-outfit text-trust-navy">{tier.price}</span>
                      <span className="text-lg text-gray-500 font-inter">{tier.priceSuffix}</span>
                    </div>
                  ) : (
                    <span className={`text-4xl font-extrabold font-outfit ${tier.price === 'Free' ? 'text-green-600' : 'text-trust-navy'}`}>
                      {tier.price}
                    </span>
                  )}
                </div>

                {/* Setup Note */}
                {tier.setupNote && (
                  <p className="text-xs text-gray-400 font-inter mb-4 italic">
                    {tier.setupNote}
                  </p>
                )}

                {/* Description */}
                <p className="text-sm text-gray-600 font-inter mb-6 leading-relaxed">
                  {tier.description}
                </p>

                {/* Divider */}
                <div className="w-full h-px bg-gray-100 mb-6"></div>

                {/* Features */}
                <ul className="space-y-3 flex-1 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-action-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-gray-700 font-inter leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal(tier.tierValue);
                  }}
                  className={`
                    w-full py-3.5 rounded-xl font-semibold font-montserrat text-sm tracking-wide
                    transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg
                    ${isHighlighted
                      ? 'bg-action-accent text-white hover:bg-connection-blue'
                      : 'bg-trust-navy text-white hover:bg-connection-blue'
                    }
                  `}
                >
                  {tier.cta}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Master Lead-Capture Modal */}
      <MasterLeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedTier={selectedTier}
        onSelectTier={setSelectedTier}
      />
    </>
  );
}
