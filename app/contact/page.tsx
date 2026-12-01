import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support',
  description:
    'Contact Falcon TV IPTV on WhatsApp: +212 604 034 330 or info@falcon-tv-iptv.com. Free fast installation help, trials and support in English.',
  alternates: { canonical: 'https://falcon-tv-iptv.com/contact', languages: { en: 'https://falcon-tv-iptv.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
