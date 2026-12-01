import Link from 'next/link';
import CtaPair from '@/components/CtaPair';

export function FreeTrialCta({ title = 'Start your free 24-hour trial' }: { title?: string }) {
  return (
    <div className="card my-8 bg-gradient-to-r from-sky-50 to-transparent p-6 text-center">
      <h2 className="text-2xl text-slate-900">{title}</h2>
      <p className="mt-2 text-slate-600">No card details needed. Test every channel, every sport and every movie on your own TV first.</p>
      <CtaPair className="mx-auto mt-4 max-w-md" />
      <p className="mt-3 text-sm text-slate-500">
        Or see <Link href="/plans" className="font-bold text-sky-700">all plans &amp; prices</Link> first.
      </p>
    </div>
  );
}

export function PricingTableMini() {
  return (
    <div className="my-8 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-[#f0f9ff] text-left text-sky-700">
            <th className="border border-slate-200 p-3">Plan</th>
            <th className="border border-slate-200 p-3">Channels</th>
            <th className="border border-slate-200 p-3">VOD</th>
            <th className="border border-slate-200 p-3">Quality</th>
            <th className="border border-slate-200 p-3">Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-slate-200 p-3 font-bold text-slate-900">Basic — 12 months</td>
            <td className="border border-slate-200 p-3">10,000+</td>
            <td className="border border-slate-200 p-3">80,000</td>
            <td className="border border-slate-200 p-3">HD / FHD</td>
            <td className="border border-slate-200 p-3">$59.99</td>
          </tr>
          <tr>
            <td className="border border-slate-200 p-3 font-bold text-slate-900">Premium — 12 months</td>
            <td className="border border-slate-200 p-3">57,000+</td>
            <td className="border border-slate-200 p-3">185,000</td>
            <td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td>
            <td className="border border-slate-200 p-3">$99.99</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-2 text-sm text-slate-500">
        Basic from $14.99/month, Premium from $19.99/month. Premium multi-device: 2 devices $159.99, 3 devices $224.99, 4 devices $269.99 per year.
      </p>
    </div>
  );
}

export function StartGuide() {
  const steps = [
    { n: '1', t: 'Start your free trial', d: 'Message us on WhatsApp — activation takes a few minutes, no card details needed.' },
    { n: '2', t: 'Install your player app', d: 'Firestick: IBO Pro Player via Downloader (ask on WhatsApp for the current code). Smart TV, Android, iOS and more — see the install page.' },
    { n: '3', t: 'Watch everything', d: 'Log in with the details we send you and enjoy 57,000+ channels and 185,000+ movies and series.' },
  ];
  return (
    <section aria-label="How to start" className="my-8">
      <h2 className="text-2xl text-slate-900">Get started in 3 steps</h2>
      <div className="relative mt-6 grid gap-4 sm:grid-cols-3">
        <div className="absolute left-0 right-0 top-6 hidden border-t-2 border-dashed border-sky-300 sm:block" aria-hidden="true" />
        {steps.map((s) => (
          <div key={s.n} className="card relative p-5 pt-4">
            <p className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-600 font-display text-2xl font-bold text-white shadow-md">{s.n}</p>
            <h3 className="mt-3 text-base text-slate-900">{s.t}</h3>
            <p className="mt-1 text-sm text-slate-500">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
