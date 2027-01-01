import { useEffect, useState } from 'react';
import {
  applyAnalyticsConsent,
  getSavedConsent,
  saveConsent,
  type ConsentChoice,
} from '../lib/analytics';

interface ConsentBannerProps {
  forceOpen?: boolean;
  onCloseForceOpen?: () => void;
  onOpenPrivacy: () => void;
  onOpenAffiliate: () => void;
}

export function ConsentBanner({
  forceOpen = false,
  onCloseForceOpen,
  onOpenPrivacy,
  onOpenAffiliate,
}: ConsentBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = getSavedConsent();
    applyAnalyticsConsent(saved);
    if (!saved) {
      setVisible(true);
    }
  }, []);

  const isOpen = visible || forceOpen;

  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    setVisible(false);
    onCloseForceOpen?.();
  };

  if (!isOpen) return null;

  return (
    <div
      role="region"
      aria-label="Privacy, analytics, and storage consent"
      className="fixed bottom-0 inset-x-0 z-40 bg-[#111625]/97 backdrop-blur-md text-[#FAF7F2] border-t border-[#D4B26A]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-6">
        <p className="text-xs leading-relaxed text-[#D6DAE2] max-w-3xl">
          We use essential browser storage plus optional GA4 analytics to improve guides and
          measure our own promotional activities—never to sell your data.{' '}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-[#D4B26A] hover:text-[#E5C989] underline underline-offset-4 cursor-pointer"
          >
            Privacy Policy
          </button>
          {' · '}
          <button
            type="button"
            onClick={onOpenAffiliate}
            className="text-[#D4B26A] hover:text-[#E5C989] underline underline-offset-4 cursor-pointer"
          >
            Affiliate Disclosure
          </button>
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => choose('essential')}
            className="px-3 py-1.5 text-xs font-medium text-[#FAF7F2] border border-[#FAF7F2]/25 hover:border-[#D4B26A] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="px-3.5 py-1.5 text-xs font-semibold bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
