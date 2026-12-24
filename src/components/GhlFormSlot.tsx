interface GhlFormSlotProps {
  className?: string;
}

export default function GhlFormSlot({
  className = 'relative bg-white p-8 rounded-2xl border border-gray-200 shadow-md',
}: GhlFormSlotProps) {
  return (
    <section id="ghl-form" aria-label="Contact form" className={className}>
      <p className="text-sm text-gray-500 font-inter mb-4">
        We use your details only to respond to this request. We never sell your information to lead brokers.
      </p>
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px' }}
      />
      <div
        style={{ minHeight: '520px' }}
        dangerouslySetInnerHTML={{
          __html:
            '\n<!-- GHL_EMBED_SLOT: engine-lead -->\n<!-- PASTE_GHL_EMBED_HERE — see slot spec below -->\n',
        }}
      />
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
    </section>
  );
}
