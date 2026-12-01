import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * Stacked CTA pair — the site-wide call-to-action pattern.
 * BUY on top, FREE TRIAL directly underneath, same width, always together.
 * Buy = solid sky blue, Trial = orange gradient.
 */
export default function CtaPair({
  buyHref = BUY_LINK,
  buyLabel = 'BUY NOW',
  trialLabel = 'START MY FREE 24-HOUR TRIAL',
  size = 'md',
  className = '',
}: {
  buyHref?: string;
  buyLabel?: string;
  trialLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const pad =
    size === 'lg'
      ? 'px-7 py-3.5 text-base'
      : size === 'sm'
        ? 'px-4 py-2 text-xs sm:text-sm'
        : 'px-6 py-3 text-sm';
  return (
    <div className={`flex w-full flex-col gap-2 ${className}`}>
      <a
        href={buyHref}
        className={`rounded-full bg-sky-600 text-center font-bold text-white shadow-sm transition hover:bg-sky-700 ${pad}`}
      >
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`grad-btn rounded-full text-center font-bold ${pad}`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
