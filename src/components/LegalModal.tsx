import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { LegalModalType } from './Footer';

interface LegalModalProps {
  type: LegalModalType | null;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<LegalModalType, { title: string; subtitle: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Data collection, GA4 analytics, and promotional use—never sold.',
    paragraphs: [
      'Spiritual Meaning is built so you can use every free calculator, dream guide, and angel number reference without creating an account. Your personal data is never sold, rented, or brokered to third parties or data advertisers.',
      'Browser Storage (Essential): Your Angel Number Sign Logger entries, last-used calculator inputs, consent choice, and workbook confirmation state are stored locally in your browser via localStorage so the site remembers your preferences.',
      'Analytics & Measurement (Consent-Gated): If you accept analytics in our consent banner, we use Google Analytics 4 (GA4) and privacy-respecting site measurement tools (such as Google Search Console and aggregate campaign attribution) to understand which guides and calculators readers find most helpful, improve site performance, and measure our own promotional activities. IP anonymization is enabled, and ad personalization and cross-site Google Signals are disabled. Choosing “Essential Only” keeps analytics storage turned off.',
      'Workbook & Promotional Updates: When you voluntarily submit your first name and email address to download the Free 2027 Personal Year Workbook and check the consent box, we record that request solely to deliver the workbook, respond to your inquiry, and share occasional Spiritual Meaning updates—such as new guides, free downloads, YouTube essays, or partner offers. You may withdraw consent or unsubscribe at any time by replying or emailing us.',
      `Privacy Requests & Opt-Out: To access, update, or delete any email details you have shared with us, contact ${SITE_CONFIG.contactEmail}. You can also update your cookie and analytics choice anytime via “Privacy Choices” in the footer.`,
    ],
  },
  affiliate: {
    title: 'Affiliate & Promotional Disclosure',
    subtitle: 'Transparent recommendations—zero hidden influence.',
    paragraphs: [
      'All guides, numerology calculators, and the 35-page 2027 Personal Year Numerology Workbook on Spiritual Meaning are provided free of charge.',
      'To help support hosting, research, and ongoing editorial work, some articles, resource links, or occasional promotional emails may contain affiliate links to books, journals, courses, or wellness tools we genuinely believe align with mindful reflection. If you click an affiliate link and make a purchase, Spiritual Meaning may earn a small commission at no extra cost to you.',
      'Editorial Independence: Affiliate partnerships never determine our interpretations, calculator formulas, or research notes. We do not accept payment to fabricate positive reviews or promote fear-based predictions. Any sponsored mention, promotional collaboration, or affiliate link is disclosed clearly.',
      'Not for Data Sale: We never sell reader lists, email addresses, or analytics profiles to affiliate networks or sponsors. Affiliate partners only receive standard aggregate referral tracking when you voluntarily click through to their site, where their own privacy policy applies.',
      `Questions about a recommendation or partnership? Reach us at ${SITE_CONFIG.contactEmail}.`,
    ],
  },
  terms: {
    title: 'Terms of Use',
    subtitle: 'Guidelines for personal reading and free resources.',
    paragraphs: [
      'All editorial articles, numerology guides, dream dictionary entries, and visual illustrations displayed on Spiritual Meaning are provided for personal, non-commercial self-reflection.',
      'Our free printable 2027 Personal Year Numerology Workbook is licensed for individual personal use and may not be resold or republished without written consent.',
      'Links to external websites, YouTube channels, social profiles, or affiliate partners are provided for convenience. Those third-party services operate under their own terms and privacy policies.',
      'We reserve the right to update educational content, tool descriptions, disclosures, and free resources thoughtfully over time.',
    ],
  },
  disclaimer: {
    title: 'Reflection & Educational Disclaimer',
    subtitle: 'Grounded perspective—not professional advice.',
    paragraphs: [
      'All numerology calculations, angel number meanings, compatibility reflections, and dream dictionary entries are offered purely for self-reflection, creative inspiration, and educational or entertainment purposes.',
      'Nothing published on Spiritual Meaning constitutes medical, psychological, psychiatric, legal, relationship counseling, or financial advice. If you are experiencing distress or navigating a major health or financial decision, please consult a qualified licensed professional.',
      'Interpret symbolism gently, trust your grounded discernment, and take only what genuinely resonates with clarity and calm.',
    ],
  },
};

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;
  const content = LEGAL_CONTENT[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111625]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[85vh] overflow-y-auto bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DFD5C3]">
          <div>
            <h2 id="legal-modal-title" className="font-editorial text-3xl font-medium text-[#161B2E]">
              {content.title}
            </h2>
            <p className="mt-1 text-xs text-[#5E6C7A]">{content.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-[#5E6C7A] hover:text-[#161B2E] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#2A2F3D]">
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-7 flex items-center justify-between gap-3">
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-xs font-medium text-[#8A651E] hover:text-[#161B2E] underline underline-offset-4"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium bg-[#161B2E] text-[#FAF7F2] rounded-sm hover:bg-[#232B45] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
