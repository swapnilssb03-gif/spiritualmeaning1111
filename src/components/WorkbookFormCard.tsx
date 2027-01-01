import { useState, useEffect, useRef } from 'react';
import { Check, Download, ArrowRight } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { SITE_CONFIG } from '../config/site';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { trackEvent } from '../lib/analytics';

const STORAGE_KEY = 'spiritual_meaning_workbook_signup_v1';

interface SavedSignup {
  firstName: string;
  email: string;
}

interface TrackingPayload {
  event: 'workbook_signup' | 'pdf_download';
  name: string;
  firstName: string;
  email: string;
  time: string;
  day: string;
  date: string;
  timezone: string;
  isoTimestamp: string;
  sourcePage: string;
  pdfUrl: string;
  website: string;
}

function buildTrackingPayload(
  event: 'workbook_signup' | 'pdf_download',
  name: string,
  email: string,
  website = ''
): TrackingPayload {
  const now = new Date();
  const timezone = (Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC').slice(0, 80);
  const time = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: timezone,
  })
    .format(now)
    .slice(0, 40);
  const day = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: timezone,
  })
    .format(now)
    .slice(0, 20);
  const dateParts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: timezone,
  })
    .format(now)
    .slice(0, 20);
  const origin = typeof window !== 'undefined' ? window.location.origin : SITE_CONFIG.siteUrl;
  const sourcePage = (
    typeof window !== 'undefined' ? window.location.pathname : '/free-2027-workbook/'
  ).slice(0, 200);
  const pdfUrl = SITE_CONFIG.workbook.directPdfUrl.startsWith('http')
    ? SITE_CONFIG.workbook.directPdfUrl
    : `${origin}${SITE_CONFIG.workbook.directPdfUrl}`;

  return {
    event,
    name: name.slice(0, 100),
    firstName: name.slice(0, 100),
    email: email.toLowerCase().slice(0, 254),
    time,
    day,
    date: dateParts,
    timezone,
    isoTimestamp: now.toISOString(),
    sourcePage,
    pdfUrl,
    website,
  };
}

async function saveLeadToFirestore(payload: TrackingPayload): Promise<void> {
  const path = 'workbookLeads';
  try {
    await addDoc(collection(db, path), {
      firstName: payload.firstName,
      email: payload.email,
      time: payload.time,
      day: payload.day,
      date: payload.date,
      timezone: payload.timezone,
      sourcePage: payload.sourcePage,
      pdfDownloaded: false,
      syncedToSheet: false,
      emailSent: false,
      emailSentAt: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

async function postToEndpoint(payload: TrackingPayload, keepalive = false) {
  const endpoint = SITE_CONFIG.workbook.formEndpoint;
  if (!endpoint) return;

  // Use text/plain to keep Google Apps Script Web App requests CORS-simple (no preflight OPTIONS).
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    keepalive,
  });

  if (res.type === 'opaque') return;

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  if (text) {
    try {
      const parsed = JSON.parse(text) as { ok?: boolean; error?: string };
      if (parsed && parsed.ok === false) {
        throw new Error(parsed.error || 'Submission rejected');
      }
    } catch (err) {
      if (err instanceof Error && err.message !== 'Unexpected end of JSON input' && !err.message.includes('JSON')) {
        throw err;
      }
    }
  }
}

function downloadStarterChecklist(firstName: string) {
  const greeting = firstName ? `Prepared for ${firstName}` : 'Personal Reflection Copy';
  const lines = [
    'SPIRITUAL MEANING — 2027 PERSONAL YEAR NUMEROLOGY WORKBOOK (STARTER EDITION)',
    greeting,
    SITE_CONFIG.youtubeUrl,
    '==============================================================================',
    '',
    '1. CALCULATE YOUR 2027 PERSONAL YEAR',
    '   Formula: (Birth Month reduced) + (Birth Day reduced) + (2 + 0 + 2 + 7 = 11 -> 2)',
    '   Reduce the sum to a single digit from 1 to 9.',
    '',
    '   2027 Personal Year Themes:',
    '   Year 1 — Seed & Initiation: Plant fresh commitments cleanly.',
    '   Year 2 — Patience & Partnership: Tend timing, diplomacy, and rest.',
    '   Year 3 — Expression & Vitality: Share honest voice and creative craft.',
    '   Year 4 — Foundation & Order: Strengthen daily routines and stewardship.',
    '   Year 5 — Change & Movement: Adapt with grounded curiosity.',
    '   Year 6 — Sanctuary & Care: Rebalance home, health, and mutual devotion.',
    '   Year 7 — Inquiry & Stillness: Prioritize reading, study, and discernment.',
    '   Year 8 — Harvest & Stewardship: Manage work and resources with fairness.',
    '   Year 9 — Closure & Renewal: Complete lingering chapters gracefully.',
    '',
    '2. QUARTERLY REFLECTION MAP FOR 2027',
    '   Q1 (Jan–Mar): What foundation or single intention anchors the year?',
    '   Q2 (Apr–Jun): What relationship or habit needs steadier pacing?',
    '   Q3 (Jul–Sep): Which recurring distraction can I clear to protect clarity?',
    '   Q4 (Oct–Dec): What lesson deserves gratitude before turning to 2028?',
    '',
    '3. RECURRING SYNCHRONICITY & SIGN TRACKER',
    '   Date  |  Number / Dream  |  Mood Before  |  Honest Next Step',
    '   ----- | ---------------- | ------------- | ------------------',
    '   ____  |  ______________  |  ___________  |  _________________',
    '   ____  |  ______________  |  ___________  |  _________________',
    '   ____  |  ______________  |  ___________  |  _________________',
    '',
    '4. THE 3-STEP 11:11 PAUSE',
    '   Step 1: Pause and exhale slowly.',
    '   Step 2: Notice your exact thought or mood in that moment.',
    '   Step 3: Choose one grounded step aligned with your core values.',
    '',
    'Note: Offered for self-reflection, inspiration, and educational insight.',
  ].join('\n');

  const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Spiritual-Meaning-2027-Personal-Year-Workbook.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

interface WorkbookFormCardProps {
  tone?: 'dark' | 'light';
  idPrefix?: string;
  onOpenPrivacy?: () => void;
}

export function WorkbookFormCard({ tone = 'dark', idPrefix, onOpenPrivacy }: WorkbookFormCardProps) {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState<SavedSignup | null>(null);
  const downloadLoggedRef = useRef(false);
  const fieldKey = idPrefix || tone;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSaved(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = firstName.trim().slice(0, 100);
    const cleanEmail = email.trim().toLowerCase().slice(0, 254);

    if (honeypot.trim()) {
      return;
    }
    if (!cleanName) {
      setError('Please enter your first name.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setError('Please check the consent box to download the free workbook.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const payload = buildTrackingPayload('workbook_signup', cleanName, cleanEmail, honeypot);
      const tasks: Promise<void>[] = [saveLeadToFirestore(payload)];
      if (SITE_CONFIG.workbook.formEndpoint) {
        tasks.unshift(postToEndpoint(payload));
      }
      const results = await Promise.allSettled(tasks);
      const sheetSucceeded = SITE_CONFIG.workbook.formEndpoint
        ? results[0].status === 'fulfilled'
        : false;
      const anySucceeded = results.some((r) => r.status === 'fulfilled');
      if (!anySucceeded) {
        throw new Error('All submission targets failed');
      }
      if (!sheetSucceeded && SITE_CONFIG.workbook.formEndpoint) {
        console.warn('Workbook Google Sheet endpoint did not respond cleanly; backup saved.');
      }
      trackEvent('workbook_signup', { source_page: payload.sourcePage });
      const record = { firstName: cleanName, email: cleanEmail };
      downloadLoggedRef.current = false;
      setSaved(record);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      } catch {
        // ignore storage errors
      }
    } catch {
      setError('Unable to save right now—please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePdfDownloadClick = () => {
    trackEvent('pdf_download', { resource: '2027_personal_year_workbook' });
    if (!saved || !SITE_CONFIG.workbook.formEndpoint || downloadLoggedRef.current) {
      return;
    }
    downloadLoggedRef.current = true;
    const payload = buildTrackingPayload('pdf_download', saved.firstName, saved.email);
    void postToEndpoint(payload, true).catch(() => {
      // Non-blocking: never interrupt the reader's PDF download
    });
  };

  const isDark = tone === 'dark';

  if (saved) {
    return (
      <div
        className={`rounded-sm p-6 sm:p-7 border text-left space-y-4 ${
          isDark
            ? 'bg-[#1B2236] border-[#D4B26A]/45 text-[#FAF7F2]'
            : 'bg-[#FAF7F2] border-[#C9BCA6] text-[#161B2E]'
        }`}
      >
        <div className={`inline-flex items-center gap-2 text-sm font-semibold ${isDark ? 'text-[#D4B26A]' : 'text-[#8A651E]'}`}>
          <Check className="w-4 h-4" />
          <span>Ready for {saved.firstName}</span>
        </div>
        <p className={`text-sm leading-relaxed ${isDark ? 'text-[#D6DAE2]' : 'text-[#2A2F3D]'}`}>
          Thank you, {saved.firstName}. We recorded <strong>{saved.email}</strong>
          {SITE_CONFIG.workbook.formEndpoint
            ? ' and emailed your copy.'
            : ' and saved your workbook request.'}
          {' '}Your 35-page fillable &amp; printable <strong>2027 Personal Year Numerology Workbook</strong> is ready right below.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {SITE_CONFIG.workbook.directPdfUrl ? (
            <>
              <a
                href={SITE_CONFIG.workbook.directPdfUrl}
                download="2027-Personal-Year-Numerology-Workbook.pdf"
                onClick={handlePdfDownloadClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625] rounded-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download 35-Page PDF</span>
              </a>
              <a
                href={SITE_CONFIG.workbook.directPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handlePdfDownloadClick}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-sm border transition-colors ${
                  isDark
                    ? 'border-[#FAF7F2]/30 text-[#FAF7F2] hover:border-[#D4B26A]'
                    : 'border-[#C9BCA6] text-[#161B2E] hover:bg-[#F2ECE1]'
                }`}
              >
                <span>Open PDF Preview</span>
              </a>
            </>
          ) : (
            <button
              type="button"
              onClick={() => downloadStarterChecklist(saved.firstName)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625] rounded-sm transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Starter Checklist</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setSaved(null);
              downloadLoggedRef.current = false;
              try {
                localStorage.removeItem(STORAGE_KEY);
              } catch {
                // ignore
              }
            }}
            className={`text-xs font-medium underline-offset-4 hover:underline cursor-pointer ${
              isDark ? 'text-[#C9CDD6]' : 'text-[#5E6C7A]'
            }`}
          >
            Update details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3 text-left">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`wb-website-${fieldKey}`}>Website</label>
        <input
          id={`wb-website-${fieldKey}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={`wb-name-${fieldKey}`}
            className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-[#D6DAE2]' : 'text-[#2A2F3D]'}`}
          >
            First Name
          </label>
          <input
            id={`wb-name-${fieldKey}`}
            type="text"
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              if (error) setError('');
            }}
            placeholder="Your first name"
            autoComplete="given-name"
            className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] text-[#161B2E] placeholder:text-[#5E6C7A] border border-[#C9BCA6] rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#D4B26A]"
          />
        </div>
        <div>
          <label
            htmlFor={`wb-email-${fieldKey}`}
            className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-[#D6DAE2]' : 'text-[#2A2F3D]'}`}
          >
            Email Address
          </label>
          <input
            id={`wb-email-${fieldKey}`}
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="you@example.com"
            autoComplete="email"
            className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] text-[#161B2E] placeholder:text-[#5E6C7A] border border-[#C9BCA6] rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#D4B26A]"
          />
        </div>
      </div>

      <label
        htmlFor={`wb-consent-${fieldKey}`}
        className={`flex items-start gap-2.5 pt-0.5 text-xs leading-relaxed cursor-pointer ${
          isDark ? 'text-[#C9CDD6]' : 'text-[#2A2F3D]'
        }`}
      >
        <input
          id={`wb-consent-${fieldKey}`}
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (error) setError('');
          }}
          className="mt-0.5 w-4 h-4 rounded-sm border-[#C9BCA6] accent-[#B88E3A] shrink-0 cursor-pointer"
        />
        <span>
          I agree to receive the free 2027 Workbook and occasional Spiritual Meaning updates or
          promotional notes (never sold, unsubscribe anytime), and I accept the{' '}
          {onOpenPrivacy ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onOpenPrivacy();
              }}
              className={`underline underline-offset-2 font-medium cursor-pointer ${
                isDark ? 'text-[#D4B26A] hover:text-[#E5C989]' : 'text-[#8A651E] hover:text-[#161B2E]'
              }`}
            >
              Privacy Policy
            </button>
          ) : (
            <span className="font-medium">Privacy Policy</span>
          )}
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 text-sm font-semibold rounded-sm transition-colors cursor-pointer disabled:opacity-60 ${
          isDark
            ? 'bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625]'
            : 'bg-[#161B2E] hover:bg-[#232B45] text-[#FAF7F2]'
        }`}
      >
        <span>{submitting ? 'Preparing Workbook...' : 'Get the Free 2027 Workbook'}</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      {error && (
        <p className={`text-xs ${isDark ? 'text-[#F2B8B5]' : 'text-[#9A3412]'}`} role="alert">
          {error}
        </p>
      )}

      <p className={`text-[11px] ${isDark ? 'text-[#A8B0BF]' : 'text-[#5E6C7A]'}`}>
        {SITE_CONFIG.workbook.formEndpoint
          ? 'Free printable resource · Zero spam · Instant PDF download & email copy.'
          : 'Free printable resource · Zero spam · Instant 35-page PDF download.'}
      </p>
    </form>
  );
}
