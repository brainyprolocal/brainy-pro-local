'use client';

import { useState } from 'react';
import Modal from './Modal';

/**
 * Paste your GoHighLevel form URL here (e.g.
 * 'https://api.leadconnectorhq.com/widget/form/YOUR_FORM_ID') to activate
 * the live iframe inside the pricing modal with automatic `?tier=...`
 * pre-fill (matching a GHL field whose Query Key is `tier`).
 *
 * Alternatively, leave this empty and paste a raw GHL embed snippet into
 * the slot inside `#b2b-master-form-embed` below.
 */
const GHL_FORM_BASE_URL: string = '';

const TIER_OPTIONS = [
  {
    value: '$97/mo Review Engine',
    label: 'Review Engine',
    price: '$97/mo',
    queryValue: 'review-engine',
  },
  {
    value: '$127/mo Review Pro + AI',
    label: 'Review Pro + AI',
    price: '$127/mo',
    queryValue: 'review-pro-ai',
  },
  {
    value: 'Custom Package',
    label: 'Custom Package',
    price: 'Custom Quote',
    queryValue: 'custom-package',
  },
] as const;

interface MasterLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTier?: string;
  onSelectTier?: (tier: string) => void;
}

export default function MasterLeadModal({
  isOpen,
  onClose,
  selectedTier,
  onSelectTier,
}: MasterLeadModalProps) {
  const [internalTier, setInternalTier] = useState<string>(TIER_OPTIONS[0].value);
  const activeTier = selectedTier || internalTier;

  const handleSelectTier = (value: string) => {
    if (onSelectTier) {
      onSelectTier(value);
    } else {
      setInternalTier(value);
    }
  };

  const selectedOption =
    TIER_OPTIONS.find((t) => t.value === activeTier) ?? TIER_OPTIONS[0];

  const iframeSrc = GHL_FORM_BASE_URL
    ? `${GHL_FORM_BASE_URL}${GHL_FORM_BASE_URL.includes('?') ? '&' : '?'}tier=${encodeURIComponent(
        selectedOption.queryValue
      )}`
    : '';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Join the brainy pro Network">
      {/* Interactive Tier Selector */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider font-inter mb-2">
          Selected Plan
        </p>
        <div
          role="radiogroup"
          aria-label="Select a plan"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2"
        >
          {TIER_OPTIONS.map((option) => {
            const isSelected = option.value === selectedOption.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelectTier(option.value)}
                className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-action-accent ${
                  isSelected
                    ? 'border-action-accent bg-blue-50 text-trust-navy shadow-sm'
                    : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-action-accent/30 hover:bg-white'
                }`}
              >
                <span className="block text-sm font-bold font-outfit leading-tight">
                  {option.label}
                </span>
                <span
                  className={`block text-xs font-inter mt-0.5 ${
                    isSelected ? 'text-connection-blue font-semibold' : 'text-gray-500'
                  }`}
                >
                  {option.price}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Consent Line */}
      <p className="text-sm text-gray-500 font-inter mb-4">
        We use your details only to respond to this request. We never sell your information to lead brokers.
      </p>

      {/* Honeypot */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px' }}
      />

      {/* GHL Embed Container */}
      <div
        id="b2b-master-form-embed"
        style={{ minHeight: '520px' }}
        data-selected-tier={selectedOption.queryValue}
      >
        {iframeSrc ? (
          <iframe
            key={iframeSrc}
            src={iframeSrc}
            title={`Contact form — ${selectedOption.label}`}
            style={{ width: '100%', minHeight: '520px', border: 0 }}
            loading="lazy"
          />
        ) : (
          <div
            style={{ minHeight: '520px' }}
            dangerouslySetInnerHTML={{
              __html:
                '\n<!-- GHL_EMBED_SLOT: pricing-modal -->\n<!-- PASTE_GHL_EMBED_HERE — or set GHL_FORM_BASE_URL in MasterLeadModal.tsx to auto-pass ?tier= -->\n',
            }}
          />
        )}
      </div>

      <noscript>
        <p className="text-sm text-gray-600 font-inter mt-4">
          Our form needs JavaScript. Email{' '}
          <a
            href="mailto:hello@brainyprolocal.com"
            className="text-action-accent underline hover:text-connection-blue"
          >
            hello@brainyprolocal.com
          </a>{' '}
          or call{' '}
          <a
            href="tel:+14106396300"
            className="text-action-accent underline hover:text-connection-blue"
          >
            (410) 639-6300
          </a>
          .
        </p>
      </noscript>
    </Modal>
  );
}
