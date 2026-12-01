'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY } from '@/lib/site';
import CtaPair from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/plans', label: 'Plans' },
  { href: '/install', label: 'Install' },
  { href: '/reseller', label: 'Reseller' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/installation-help', label: 'Setup Help' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 shadow-md">
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      {/* Top contact strip */}
      <div className="bg-slate-900 text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-1.5 text-xs font-semibold">
          <a href={`mailto:${EMAIL}`} className="hover:text-white">✉ {EMAIL}</a>
          <a href="tel:+212604034330" className="hover:text-white">☎ {WHATSAPP_DISPLAY}</a>
          <a href={TRIAL_LINK} className="ml-auto rounded-full bg-sky-600 px-3 py-1 text-white hover:bg-sky-700">
            WhatsApp — free 24h trial
          </a>
        </div>
      </div>
      {/* Main nav */}
      <div className="border-b-2 border-sky-600 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Falcon TV IPTV home">
            <Image src="/logo-falcon.svg" alt="Falcon TV IPTV logo" width={190} height={43} className="h-10 w-auto" priority />
          </Link>
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`border-b-2 pb-0.5 text-sm font-bold tracking-wide ${pathname === n.href ? 'border-sky-600 text-sky-700' : 'border-transparent text-slate-700 hover:border-sky-300 hover:text-sky-700'}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden w-44 shrink-0 sm:block">
            <CtaPair size="sm" buyLabel="BUY NOW" trialLabel="FREE TRIAL" />
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-b border-slate-200 bg-white px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-slate-100 py-2 font-semibold text-slate-800">
              {n.label}
            </Link>
          ))}
          <CtaPair size="sm" className="mt-3 max-w-xs" buyLabel="BUY NOW" trialLabel="FREE TRIAL" />
        </nav>
      )}
    </header>
  );
}
