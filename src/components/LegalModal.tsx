import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { LegalModalType } from './Footer';

interface LegalModalProps {
  type: LegalModalType | null;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<LegalModalType, { title: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'Spiritual Meaning is designed so you can explore every free calculator, dictionary entry, and lookup tool without creating an account or submitting sensitive personal data.',
      'Your Angel Number Sign Logger entries, last-used calculator inputs, and starter guide email preference are stored solely inside your own browser using localStorage. We do not sell, rent, or transmit your logged reflections to third-party advertisers.',
      'When you click external links—such as our YouTube channel or an optional email form endpoint configured by the site owner—those platforms operate under their own respective privacy policies.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    paragraphs: [
      'All editorial articles, numerology guides, dream dictionary entries, and visual illustrations displayed on Spiritual Meaning are provided for personal, non-commercial self-reflection.',
      'Our free printable 2027 Personal Year Numerology Workbook is licensed for individual personal use and may not be resold or republished without written consent.',
      'We reserve the right to update educational content, tool descriptions, and product offerings thoughtfully over time.',
    ],
  },
  disclaimer: {
    title: 'Reflection & Educational Disclaimer',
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
        className="w-full max-w-xl bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DFD5C3]">
          <h2 id="legal-modal-title" className="font-editorial text-3xl font-medium text-[#161B2E]">
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-[#5E6C7A] hover:text-[#161B2E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#2A2F3D]">
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-7 flex justify-end">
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
