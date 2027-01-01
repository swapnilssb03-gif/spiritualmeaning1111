import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X, FileText } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { OFFICIAL_LOGO_SRC } from './BrandMark';
import { WorkbookFormCard } from './WorkbookFormCard';

const SIGNUP_KEY = 'spiritual_meaning_workbook_signup_v1';
const DISMISS_KEY = 'spiritual_meaning_exit_popup_dismissed_at';
const SESSION_SHOWN_KEY = 'spiritual_meaning_exit_popup_shown';
const COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const MIN_DWELL_MS = 10_000; // Wait at least 10 seconds before arming exit intent

interface ExitIntentModalProps {
  onOpenPrivacy: () => void;
}

export function ExitIntentModal({ onOpenPrivacy }: ExitIntentModalProps) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const isExcludedRoute =
    pathname.startsWith('/free-2027-workbook') || pathname.startsWith('/workbook-leads');

  useEffect(() => {
    if (isExcludedRoute || open) return;

    const alreadySignedUp = () => {
      try {
        return Boolean(localStorage.getItem(SIGNUP_KEY));
      } catch {
        return false;
      }
    };

    const isCoolingDown = () => {
      try {
        if (sessionStorage.getItem(SESSION_SHOWN_KEY)) return true;
        const last = Number(localStorage.getItem(DISMISS_KEY) || '0');
        return last > 0 && Date.now() - last < COOLDOWN_MS;
      } catch {
        return false;
      }
    };

    if (alreadySignedUp() || isCoolingDown()) return;

    let armed = false;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, MIN_DWELL_MS);

    const triggerPopup = () => {
      if (!armed || alreadySignedUp() || isCoolingDown()) return;
      try {
        sessionStorage.setItem(SESSION_SHOWN_KEY, '1');
      } catch {
        // ignore storage errors
      }
      setOpen(true);
    };

    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 12 && e.relatedTarget === null) {
        triggerPopup();
      }
    };

    document.addEventListener('mouseout', onMouseLeave);
    return () => {
      window.clearTimeout(armTimer);
      document.removeEventListener('mouseout', onMouseLeave);
    };
  }, [isExcludedRoute, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleDismiss = () => {
    setOpen(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // ignore storage errors
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111625]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-modal-title"
      onClick={handleDismiss}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close workbook invitation"
          className="absolute top-3 right-3 z-10 p-2 text-[#5E6C7A] hover:text-[#161B2E] bg-[#FAF7F2]/90 rounded-sm transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Cover Column */}
        <div className="hidden md:flex md:col-span-5 bg-[#111625] text-[#FAF7F2] p-7 flex-col items-center justify-between text-center celestial-grid-bg border-r border-[#D4B26A]/25">
          <div className="w-full h-full border border-[#D4B26A]/40 p-5 flex flex-col items-center justify-between">
            <img
              src={OFFICIAL_LOGO_SRC}
              alt="Spiritual Meaning official logo"
              referrerPolicy="no-referrer"
              className="w-16 h-16 object-contain"
            />
            <div>
              <p className="font-editorial text-5xl text-[#E5C989] leading-none tabular-nums">2027</p>
              <p className="mt-2 text-[11px] tracking-[0.22em] uppercase font-semibold text-[#FAF7F2]">
                Personal Year
              </p>
              <p className="mt-0.5 text-[10px] tracking-[0.2em] uppercase text-[#C9CDD6]">
                Numerology Workbook
              </p>
              <div className="w-12 h-px bg-[#D4B26A]/70 mx-auto my-3.5" />
              <p className="font-editorial text-base italic text-[#E5C989]">
                2027 adds up to 11. What is it asking of you?
              </p>
            </div>
            <p className="inline-flex items-center gap-1.5 text-[11px] text-[#C9CDD6]">
              <FileText className="w-3.5 h-3.5 text-[#D4B26A]" />
              <span>35-page fillable PDF</span>
            </p>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8A651E] mb-2">
              Before You Go · Free Download
            </p>
            <h2
              id="exit-modal-title"
              className="font-editorial text-3xl sm:text-4xl font-normal text-[#161B2E] leading-[1.1]"
            >
              Take the Free 2027 Workbook With You
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5E6C7A]">
              {SITE_CONFIG.workbook.subtitle}
            </p>
          </div>

          <WorkbookFormCard tone="light" idPrefix="exit" onOpenPrivacy={onOpenPrivacy} />

          <button
            type="button"
            onClick={handleDismiss}
            className="text-xs text-[#5E6C7A] hover:text-[#161B2E] underline underline-offset-4 self-start cursor-pointer"
          >
            No thanks, continue reading
          </button>
        </div>
      </div>
    </div>
  );
}
