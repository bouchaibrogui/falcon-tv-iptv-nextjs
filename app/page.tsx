import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair from '@/components/CtaPair';
import { StartGuide } from '@/components/Sections';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Falcon TV IPTV | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://falcon-tv-iptv.com/', languages: { en: 'https://falcon-tv-iptv.com/' } },
};

const returnPolicy7 = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'US',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 7,
  returnFees: 'https://schema.org/FreeReturn',
  returnMethod: 'https://schema.org/ReturnByMail',
};
const returnPolicy30 = { ...returnPolicy7, merchantReturnDays: 30 };
const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Falcon TV IPTV Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://falcon-tv-iptv.com/hero-falcon.jpg',
  brand: { '@type': 'Brand', name: 'Falcon TV IPTV' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Falcon TV IPTV',
  url: 'https://falcon-tv-iptv.com/',
  logo: 'https://falcon-tv-iptv.com/logo-falcon.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@falcon-tv-iptv.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@falcon-tv-iptv.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
        <circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18M5.5 6.5l13 11M18.5 6.5l-13 11" />
      </svg>
    ),
    t: 'Premium sports & PPV',
    d: 'NFL Sunday games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="2" /><path d="M9 20h6M12 16v4" />
      </svg>
    ),
    t: 'True 4K & 8K',
    d: 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
        <path d="M12 3l7 3v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" />
      </svg>
    ),
    t: 'Try before you pay',
    d: 'Test everything free for 24 hours, no card details needed. Pay only when you are 100% convinced — see it with your own eyes first.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
        <path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
      </svg>
    ),
    t: 'Help on WhatsApp',
    d: 'Message us in English and we help with setup — including free remote installation on your device.',
  },
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — full background image + overlay text card */}
      <section className="relative overflow-hidden">
        <Image
          src="/hero-falcon.jpg"
          alt="Falcon TV IPTV — 4K sports and movies at home"
          fill
          className="kenburns object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-slate-900/25" aria-hidden="true" />
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div className="rounded-2xl border border-white/15 bg-slate-900/75 p-6 shadow-2xl backdrop-blur sm:p-8">
            <p className="text-xs font-bold tracking-[0.2em] text-sky-300 sm:text-sm sm:tracking-[0.3em]">MORE THAN 185,000+ STREAMS</p>
            <h1 className="mt-3 font-display text-[2.5rem] font-bold leading-[1.08] tracking-wide text-white sm:text-5xl lg:text-6xl">
              <span className="block">Catch every game,</span>
              <span className="grad-text block whitespace-nowrap pb-1">every show, live</span>
              <span className="mt-1 block text-[0.58em] leading-[1.3] tracking-wide text-white/90">— Falcon TV IPTV in 4K &amp; 8K</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-300">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed.
            </p>
            <CtaPair size="lg" className="mt-6 max-w-md" buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
            <p className="mt-4 text-sm">
              <Link href="/plans" className="font-bold text-sky-300 underline underline-offset-2 hover:text-white">See plans &amp; prices →</Link>
            </p>
            <p className="mt-4 text-sm text-gray-400">✓ No card details needed &nbsp;•&nbsp; ✓ Refund policy on every plan &nbsp;•&nbsp; ✓ Help on WhatsApp &nbsp;•&nbsp; ✓ Cancel anytime</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-300">Worried it might be a scam, or that the quality will not hold up? You pay nothing first. Test the real service for 24 hours, see the channels and the picture with your own eyes, then decide. No pressure, no card, walk away anytime.</p>
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-4">
              {[
                ['57,000+', 'Live channels'],
                ['185,000+', 'Movies & series'],
                ['49,000+', 'Series in the library'],
                ['24h', 'Free trial — full access'],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="font-display text-2xl font-bold text-white">{v}</p>
                  <p className="mt-0.5 text-xs text-gray-400">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="card border-sky-500/40 p-6" aria-label="Tonight on TV">
            <p className="text-xs font-bold tracking-[0.25em] text-[#0369a1]">TONIGHT ON TV</p>
            <h2 className="mt-2 text-2xl text-slate-900">What to watch tonight</h2>
            <ul className="mt-4 space-y-3">
              {TONIGHT.map((t) => (
                <li key={t.ch + t.time} className="flex gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <span className="w-16 shrink-0 font-display text-lg font-bold text-[#0369a1]">{t.time}</span>
                  <span>
                    <span className="block text-sm font-bold text-slate-900">{t.ch}</span>
                    <span className="block text-sm text-slate-500">{t.show}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-500">FOX, CBS, NBC, HBO and 57,000+ more channels — all in the same subscription.</p>
            <CtaPair size="sm" className="mt-5" buyLabel="BUY NOW" trialLabel="WATCH IT FREE TONIGHT →" />
          </aside>
        </div>
      </section>

      {/* CHANNEL STRIP */}
      <section className="overflow-hidden border-y border-slate-200 py-4" aria-label="Channels">
        <div className="marquee-track gap-8">
          {[...CHANNELS, ...CHANNELS].map((c, i) => (
            <span key={i} className="whitespace-nowrap rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">{c}</span>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#0369a1]">OUR IPTV PLANS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold text-slate-900">Simple pricing, <span className="grad-text">no surprises</span></h2>
        <p className="mt-2 text-center text-slate-500">Pick a plan — every card has Buy Now on top and a free trial right underneath.</p>
        <div className="mt-8"><PricingSection /></div>
        <p className="mt-6 text-center text-sm text-slate-500">✓ No card details needed &nbsp;•&nbsp; ✓ Refund policy on every plan &nbsp;•&nbsp; ✓ Help on WhatsApp &nbsp;•&nbsp; ✓ Cancel anytime</p>
      </section>

      {/* FEATURES — 4-column icon grid */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#0369a1]">WHY FALCON TV IPTV</p>
        <h2 className="mt-2 text-center text-3xl font-bold text-slate-900">Why Falcon TV IPTV</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.t} className="card p-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-sky-700">{f.icon}</span>
              <h3 className="mt-3 text-lg text-slate-900">{f.t}</h3>
              <p className="mt-1 text-sm text-slate-500">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INSTALL STEPS — horizontal */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#0369a1]">GET STARTED</p>
        <h2 className="mt-2 text-center text-3xl font-bold text-slate-900">Up and running in 3 steps</h2>
        <StartGuide />
        <div className="mx-auto max-w-md">
          <CtaPair size="lg" buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" />
        </div>
      </section>

      {/* LATEST GUIDES */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#0369a1]">PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 text-center text-3xl font-bold text-slate-900">Latest premium guides</h2>
        <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-8 text-center"><Link href="/blog" className="font-bold text-sky-700">See all guides →</Link></p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-10">
        <h2 className="text-center text-3xl font-bold text-slate-900">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <CtaPair size="lg" className="mx-auto mt-8 max-w-md" />
      </section>
    </>
  );
}
