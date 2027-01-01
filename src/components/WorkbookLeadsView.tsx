import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  ArrowUpRight,
  Check,
  Download,
  FileSpreadsheet,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  auth,
  db,
  googleSignIn,
  handleFirestoreError,
  initAuth,
  logout,
  OperationType,
  OWNER_EMAIL,
} from '../lib/firebase';
import {
  appendLeadsToSheet,
  createWorkbookSpreadsheet,
  DEFAULT_SHEET_TITLE,
  DEFAULT_SPREADSHEET_TITLE,
  sendOwnerSummaryEmail,
  sendWelcomeEmailViaGmail,
  WorkspaceAuthError,
  type WorkbookLeadRecord,
} from '../lib/googleWorkspace';
import { SITE_CONFIG } from '../config/site';
import { SeoHead } from './SeoHead';

interface WorkspaceSettings {
  ownerUid: string;
  spreadsheetId: string;
  spreadsheetUrl: string;
  spreadsheetTitle: string;
  sheetName: string;
  lastSyncedAt: string;
  autoNotifyOwner: boolean;
}

interface ConfirmDialogState {
  title: string;
  description: string;
  confirmLabel: string;
  items?: string[];
  onConfirm: () => Promise<void>;
}

const SETTINGS_DOC_ID = 'workbookTracker';

function GoogleSignInButton({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center justify-center gap-3 min-h-[46px] px-5 bg-white hover:bg-[#F7F8FA] text-[#1F1F1F] border border-[#747775] rounded-sm text-sm font-medium transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
    >
      <svg
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        className="w-5 h-5 shrink-0"
        aria-hidden="true"
      >
        <path
          fill="#EA4335"
          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
        />
        <path
          fill="#4285F4"
          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
        />
        <path
          fill="#FBBC05"
          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
        />
        <path
          fill="#34A853"
          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
        />
      </svg>
      <span>{disabled ? 'Connecting to Google...' : 'Sign in with Google'}</span>
    </button>
  );
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function WorkbookLeadsView() {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [leads, setLeads] = useState<WorkbookLeadRecord[]>([]);
  const [settings, setSettings] = useState<WorkspaceSettings | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [busyMessage, setBusyMessage] = useState<string | null>(null);
  const [bannerNotice, setBannerNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);

  const isOwner = Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === OWNER_EMAIL.toLowerCase()
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      (signedInWithoutToken) => {
        setUser(signedInWithoutToken ?? null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  const loadDashboardData = useCallback(async () => {
    if (!auth.currentUser) return;
    if (
      !auth.currentUser.emailVerified ||
      auth.currentUser.email?.toLowerCase() !== OWNER_EMAIL.toLowerCase()
    ) {
      return;
    }

    setLoadingData(true);
    setBannerNotice(null);

    try {
      const leadsPath = 'workbookLeads';
      const leadsSnap = await getDocs(
        query(collection(db, leadsPath), orderBy('createdAt', 'desc'), limit(200))
      );
      const loadedLeads: WorkbookLeadRecord[] = leadsSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          firstName: String(data.firstName ?? ''),
          email: String(data.email ?? ''),
          time: String(data.time ?? ''),
          day: String(data.day ?? ''),
          date: String(data.date ?? ''),
          timezone: String(data.timezone ?? ''),
          sourcePage: String(data.sourcePage ?? ''),
          pdfDownloaded: Boolean(data.pdfDownloaded),
          syncedToSheet: Boolean(data.syncedToSheet),
          emailSent: Boolean(data.emailSent),
          emailSentAt: String(data.emailSentAt ?? ''),
        };
      });
      setLeads(loadedLeads);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, 'workbookLeads');
      } catch {
        setBannerNotice({
          type: 'error',
          text: 'Could not load workbook downloads right now. Please refresh or sign in again.',
        });
      }
    }

    try {
      const settingsSnap = await getDoc(doc(db, 'workspaceSettings', SETTINGS_DOC_ID));
      if (settingsSnap.exists()) {
        const s = settingsSnap.data();
        setSettings({
          ownerUid: String(s.ownerUid ?? auth.currentUser.uid),
          spreadsheetId: String(s.spreadsheetId ?? ''),
          spreadsheetUrl: String(s.spreadsheetUrl ?? ''),
          spreadsheetTitle: String(s.spreadsheetTitle ?? DEFAULT_SPREADSHEET_TITLE),
          sheetName: String(s.sheetName ?? DEFAULT_SHEET_TITLE),
          lastSyncedAt: String(s.lastSyncedAt ?? ''),
          autoNotifyOwner: Boolean(s.autoNotifyOwner),
        });
      } else {
        setSettings(null);
      }
    } catch (error) {
      try {
        handleFirestoreError(
          error,
          OperationType.GET,
          `workspaceSettings/${SETTINGS_DOC_ID}`
        );
      } catch {
        // Leave settings empty if unreadable
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (!needsAuth && isOwner) {
      void loadDashboardData();
    }
  }, [needsAuth, isOwner, loadDashboardData]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    setBannerNotice(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      setToken(result.accessToken);
      setNeedsAuth(false);
    } catch {
      setAuthNotice('Sign-in was cancelled or blocked. Please allow pop-ups and try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setToken(null);
    setNeedsAuth(true);
    setLeads([]);
    setSettings(null);
    setBannerNotice(null);
  };

  const handleAuthExpired = (err: unknown) => {
    if (err instanceof WorkspaceAuthError) {
      setToken(null);
      setNeedsAuth(true);
      setAuthNotice('Your Google session expired. Please sign in again to continue.');
      return true;
    }
    return false;
  };

  const saveSettingsToFirestore = async (next: WorkspaceSettings) => {
    const path = `workspaceSettings/${SETTINGS_DOC_ID}`;
    try {
      await setDoc(doc(db, 'workspaceSettings', SETTINGS_DOC_ID), {
        ...next,
        ownerUid: auth.currentUser?.uid || next.ownerUid,
        updatedAt: serverTimestamp(),
      });
      setSettings(next);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const requestCreateSheet = () => {
    if (!token || !user) return;
    setConfirmDialog({
      title: 'Create a New Google Sheet in Drive?',
      description:
        'This will create a new formatted spreadsheet titled "Spiritual Meaning — 2027 Workbook Downloads" in your Google Drive with columns for Name, Email, Time, Day, Date, Timezone, Source Page, and Email Status.',
      confirmLabel: 'Create Google Sheet',
      onConfirm: async () => {
        setConfirmDialog(null);
        setBusyMessage('Creating your Google Sheet in Drive...');
        setBannerNotice(null);
        try {
          const created = await createWorkbookSpreadsheet(token, DEFAULT_SPREADSHEET_TITLE);
          const nextSettings: WorkspaceSettings = {
            ownerUid: user.uid,
            spreadsheetId: created.spreadsheetId,
            spreadsheetUrl: created.spreadsheetUrl,
            spreadsheetTitle: created.spreadsheetTitle,
            sheetName: created.sheetName,
            lastSyncedAt: '',
            autoNotifyOwner: settings?.autoNotifyOwner ?? true,
          };
          await saveSettingsToFirestore(nextSettings);
          setBannerNotice({
            type: 'success',
            text: `Created "${created.spreadsheetTitle}" in your Google Drive. Click "Sync New Rows to Google Sheet" whenever you want to add downloads.`,
          });
        } catch (err) {
          if (!handleAuthExpired(err)) {
            setBannerNotice({
              type: 'error',
              text: 'Could not create the Google Sheet right now. Please try again.',
            });
          }
        } finally {
          setBusyMessage(null);
        }
      },
    });
  };

  const unsyncedLeads = leads.filter((l) => !l.syncedToSheet);
  const unsentEmailLeads = leads.filter((l) => !l.emailSent);

  const requestSyncRows = () => {
    if (!token || !settings?.spreadsheetId || unsyncedLeads.length === 0) return;
    setConfirmDialog({
      title: `Sync ${unsyncedLeads.length} Row(s) to Google Sheet?`,
      description: `This will append ${unsyncedLeads.length} new workbook download record(s) to "${settings.spreadsheetTitle}" in your Google Drive.`,
      confirmLabel: `Sync ${unsyncedLeads.length} Row(s)`,
      items: unsyncedLeads.slice(0, 6).map((l) => `${l.firstName} (${l.email}) — ${l.date} ${l.time}`),
      onConfirm: async () => {
        setConfirmDialog(null);
        setBusyMessage(`Syncing ${unsyncedLeads.length} row(s) to Google Sheets...`);
        setBannerNotice(null);
        try {
          const result = await appendLeadsToSheet(
            token,
            settings.spreadsheetId,
            settings.sheetName,
            unsyncedLeads
          );
          for (const lead of unsyncedLeads) {
            try {
              await updateDoc(doc(db, 'workbookLeads', lead.id), {
                syncedToSheet: true,
                updatedAt: serverTimestamp(),
              });
            } catch (error) {
              handleFirestoreError(error, OperationType.UPDATE, `workbookLeads/${lead.id}`);
            }
          }
          const syncedAt = new Date().toISOString();
          await saveSettingsToFirestore({
            ...settings,
            sheetName: result.resolvedSheetName,
            lastSyncedAt: syncedAt,
          });
          setLeads((prev) =>
            prev.map((item) =>
              unsyncedLeads.some((u) => u.id === item.id)
                ? { ...item, syncedToSheet: true }
                : item
            )
          );
          setBannerNotice({
            type: 'success',
            text: `Added ${result.updatedRows} row(s) to "${settings.spreadsheetTitle}".`,
          });
        } catch (err) {
          if (!handleAuthExpired(err)) {
            setBannerNotice({
              type: 'error',
              text: 'Could not sync rows to your Google Sheet. Please check that the sheet still exists in Drive.',
            });
          }
        } finally {
          setBusyMessage(null);
        }
      },
    });
  };

  const requestSendEmails = (targets: WorkbookLeadRecord[]) => {
    if (!token || targets.length === 0) return;
    const pdfUrl = SITE_CONFIG.workbook.directPdfUrl.startsWith('http')
      ? SITE_CONFIG.workbook.directPdfUrl
      : `${window.location.origin}${SITE_CONFIG.workbook.directPdfUrl}`;

    setConfirmDialog({
      title: `Send Welcome Email to ${targets.length} Reader(s)?`,
      description: `This will send the 2027 Personal Year Numerology Workbook email directly from your Gmail account (${OWNER_EMAIL})${
        settings?.autoNotifyOwner ? ' and send a short summary copy to you' : ''
      }.`,
      confirmLabel: `Send ${targets.length} Email(s)`,
      items: targets.slice(0, 8).map((l) => `${l.firstName} <${l.email}>`),
      onConfirm: async () => {
        setConfirmDialog(null);
        setBusyMessage(`Sending ${targets.length} email(s) via Gmail...`);
        setBannerNotice(null);
        const sentNow: WorkbookLeadRecord[] = [];
        try {
          for (const lead of targets) {
            await sendWelcomeEmailViaGmail(token, lead, pdfUrl);
            const sentAt = new Date().toISOString();
            try {
              await updateDoc(doc(db, 'workbookLeads', lead.id), {
                emailSent: true,
                emailSentAt: sentAt,
                updatedAt: serverTimestamp(),
              });
            } catch (error) {
              handleFirestoreError(error, OperationType.UPDATE, `workbookLeads/${lead.id}`);
            }
            sentNow.push({ ...lead, emailSent: true, emailSentAt: sentAt });
            setLeads((prev) =>
              prev.map((item) =>
                item.id === lead.id ? { ...item, emailSent: true, emailSentAt: sentAt } : item
              )
            );
          }

          if (settings?.autoNotifyOwner && sentNow.length > 0) {
            await sendOwnerSummaryEmail(token, OWNER_EMAIL, sentNow);
          }

          setBannerNotice({
            type: 'success',
            text: `Sent ${sentNow.length} welcome email(s) via Gmail.`,
          });
        } catch (err) {
          if (!handleAuthExpired(err)) {
            setBannerNotice({
              type: 'error',
              text:
                sentNow.length > 0
                  ? `Sent ${sentNow.length} email(s), then stopped due to a Gmail error. Please retry the remaining readers.`
                  : 'Could not send emails via Gmail right now. Please try again.',
            });
          }
        } finally {
          setBusyMessage(null);
        }
      },
    });
  };

  const handleToggleAutoNotify = async () => {
    if (!settings) return;
    try {
      await saveSettingsToFirestore({
        ...settings,
        autoNotifyOwner: !settings.autoNotifyOwner,
      });
    } catch {
      setBannerNotice({ type: 'error', text: 'Could not update your notification preference.' });
    }
  };

  const handleExportCsv = () => {
    const header = ['Name', 'Email', 'Time', 'Day', 'Date', 'Timezone', 'Source Page', 'Synced', 'Email Sent'];
    const rows = leads.map((l) => [
      l.firstName,
      l.email,
      l.time,
      l.day,
      l.date,
      l.timezone,
      l.sourcePage,
      l.syncedToSheet ? 'Yes' : 'No',
      l.emailSent ? 'Yes' : 'No',
    ]);
    const csv = [header, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workbook-downloads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (isCheckingAuth) {
    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <SeoHead
          title="Workbook Sheet & Email Dashboard | Spiritual Meaning"
          description="Owner dashboard for syncing Free 2027 Workbook downloads to Google Sheets and sending welcome emails via Gmail."
          path="/workbook-leads/"
          noindex
        />
        <p className="text-sm text-[#5E6C7A]">Checking your sign-in session...</p>
      </section>
    );
  }

  if (needsAuth) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <SeoHead
          title="Workbook Sheet & Email Dashboard | Spiritual Meaning"
          description="Owner dashboard for syncing Free 2027 Workbook downloads to Google Sheets and sending welcome emails via Gmail."
          path="/workbook-leads/"
          noindex
        />
        <div className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-8 sm:p-12 text-center space-y-6">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E]">
            Owner Workspace
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#161B2E]">
            Connect Google Sheets &amp; Gmail
          </h1>
          <p className="text-base text-[#2A2F3D] leading-relaxed max-w-xl mx-auto">
            Sign in with your owner Google account (<strong>{OWNER_EMAIL}</strong>) to create your
            Google Sheet in Drive, sync every workbook download (name, email, time, day, and date),
            and send welcome emails directly through Gmail—with zero coding.
          </p>
          <div className="flex flex-col items-center gap-3 pt-2">
            <GoogleSignInButton onClick={handleLogin} disabled={isLoggingIn} />
            {authNotice && (
              <p className="text-xs text-[#9A3412]" role="alert">
                {authNotice}
              </p>
            )}
          </div>
          <p className="text-xs text-[#5E6C7A] max-w-md mx-auto pt-2">
            Public readers never need to sign in—their workbook requests are automatically saved
            here whenever they download the Free 2027 Workbook.
          </p>
        </div>
      </section>
    );
  }

  if (!isOwner) {
    return (
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <SeoHead
          title="Owner Access Required | Spiritual Meaning"
          description="Owner-only access for Spiritual Meaning workbook downloads."
          path="/workbook-leads/"
          noindex
        />
        <div className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-8 sm:p-10 space-y-5">
          <h1 className="font-editorial text-3xl text-[#161B2E]">Owner Account Required</h1>
          <p className="text-sm text-[#2A2F3D] leading-relaxed">
            You are signed in as <strong>{user?.email}</strong>. To protect reader privacy, only
            the verified owner account (<strong>{OWNER_EMAIL}</strong>) can view downloads and sync
            to Google Sheets.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#161B2E] text-[#FAF7F2] text-sm font-medium rounded-sm cursor-pointer hover:bg-[#232B45]"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out &amp; Switch Account</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center px-5 py-2.5 border border-[#C9BCA6] text-[#161B2E] text-sm font-medium rounded-sm hover:bg-[#F2ECE1]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
      <SeoHead
        title="Workbook Sheet & Email Dashboard | Spiritual Meaning"
        description="Owner dashboard for syncing Free 2027 Workbook downloads to Google Sheets and sending welcome emails via Gmail."
        path="/workbook-leads/"
        noindex
      />

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DFD5C3]">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-2">
            Owner Workspace · Google Sheets &amp; Gmail
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#161B2E]">
            Workbook Downloads Tracker
          </h1>
          <p className="mt-2 text-sm text-[#5E6C7A]">
            Signed in as <strong className="text-[#161B2E]">{user?.email}</strong>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void loadDashboardData()}
            disabled={loadingData || Boolean(busyMessage)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#C9BCA6] hover:bg-[#F2ECE1] text-[#161B2E] text-xs font-semibold rounded-sm cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={leads.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#C9BCA6] hover:bg-[#F2ECE1] text-[#161B2E] text-xs font-semibold rounded-sm cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#5E6C7A] hover:text-[#161B2E] cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Notice / Progress */}
      {(busyMessage || bannerNotice) && (
        <div
          role="status"
          className={`rounded-sm p-4 border text-sm flex items-center justify-between gap-4 ${
            busyMessage
              ? 'bg-[#F2ECE1] border-[#B88E3A]/40 text-[#161B2E]'
              : bannerNotice?.type === 'success'
              ? 'bg-[#EEF5EE] border-[#7EA37E]/50 text-[#1F4A24]'
              : 'bg-[#FBF0EE] border-[#C97B6E]/50 text-[#7A271A]'
          }`}
        >
          <span>{busyMessage || bannerNotice?.text}</span>
          {!busyMessage && (
            <button
              type="button"
              onClick={() => setBannerNotice(null)}
              className="text-current opacity-70 hover:opacity-100 cursor-pointer"
              aria-label="Dismiss message"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Downloads', value: leads.length },
          { label: 'Synced to Sheet', value: leads.filter((l) => l.syncedToSheet).length },
          { label: 'Pending Sheet Sync', value: unsyncedLeads.length },
          { label: 'Pending Welcome Emails', value: unsentEmailLeads.length },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-5"
          >
            <p className="text-xs text-[#5E6C7A]">{stat.label}</p>
            <p className="mt-1 font-editorial text-3xl text-[#161B2E] tabular-nums">
              {loadingData ? '—' : stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* One-Click Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Step 1: Google Sheet */}
        <div className="bg-[#111625] text-[#FAF7F2] border border-[#D4B26A]/35 rounded-sm p-6 sm:p-8 space-y-5 celestial-grid-bg">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D4B26A] mb-1.5">
                Step 1 · Google Drive &amp; Sheets
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal">
                {settings?.spreadsheetId ? 'Your Sheet Is Ready' : 'Create Your Google Sheet'}
              </h2>
            </div>
            <FileSpreadsheet className="w-6 h-6 text-[#D4B26A] shrink-0" />
          </div>

          {settings?.spreadsheetId ? (
            <div className="space-y-4">
              <p className="text-sm text-[#D6DAE2] leading-relaxed">
                Connected to <strong>{settings.spreadsheetTitle}</strong>
                {settings.lastSyncedAt
                  ? ` · Last synced ${new Date(settings.lastSyncedAt).toLocaleString()}`
                  : ''}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={requestSyncRows}
                  disabled={unsyncedLeads.length === 0 || Boolean(busyMessage)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625] text-sm font-semibold rounded-sm transition-colors cursor-pointer disabled:opacity-50"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>
                    {unsyncedLeads.length > 0
                      ? `Sync ${unsyncedLeads.length} New Row(s)`
                      : 'All Rows Synced'}
                  </span>
                </button>
                <a
                  href={settings.spreadsheetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#FAF7F2]/30 hover:border-[#D4B26A] text-[#FAF7F2] text-xs font-semibold rounded-sm"
                >
                  <span>Open Google Sheet</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-[#D6DAE2] leading-relaxed">
                Click once to automatically create a formatted spreadsheet in your Google Drive with
                Name, Email, Time, Day, Date, and Email Status columns.
              </p>
              <button
                type="button"
                onClick={requestCreateSheet}
                disabled={Boolean(busyMessage)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625] text-sm font-semibold rounded-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Create Google Sheet in Drive</span>
              </button>
            </div>
          )}
        </div>

        {/* Step 2: Gmail */}
        <div className="bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8A651E] mb-1.5">
                Step 2 · Gmail Delivery
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-[#161B2E]">
                Send Welcome Emails
              </h2>
            </div>
            <Mail className="w-6 h-6 text-[#8A651E] shrink-0" />
          </div>
          <p className="text-sm text-[#2A2F3D] leading-relaxed">
            Deliver the styled welcome email with the 35-page PDF download link from{' '}
            <strong>{OWNER_EMAIL}</strong> to every reader who has not received one yet.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => requestSendEmails(unsentEmailLeads)}
              disabled={unsentEmailLeads.length === 0 || Boolean(busyMessage)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#161B2E] hover:bg-[#232B45] text-[#FAF7F2] text-sm font-semibold rounded-sm transition-colors cursor-pointer disabled:opacity-50"
            >
              <Mail className="w-4 h-4" />
              <span>
                {unsentEmailLeads.length > 0
                  ? `Send ${unsentEmailLeads.length} Pending Email(s)`
                  : 'All Emails Sent'}
              </span>
            </button>
            {settings && (
              <label className="inline-flex items-center gap-2 text-xs text-[#2A2F3D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.autoNotifyOwner}
                  onChange={() => void handleToggleAutoNotify()}
                  className="accent-[#161B2E]"
                />
                <span>Send me a summary copy</span>
              </label>
            )}
          </div>
        </div>
      </div>

      {/* Downloads Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#161B2E]">
            Saved Downloads
          </h2>
          <p className="inline-flex items-center gap-1.5 text-xs text-[#5E6C7A]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8A651E]" />
            <span>Private to {OWNER_EMAIL}</span>
          </p>
        </div>

        <div className="overflow-x-auto bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm">
          <table className="w-full text-left text-sm border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-[#DFD5C3] bg-[#F2ECE1] text-xs uppercase tracking-[0.1em] text-[#5E6C7A]">
                <th className="py-3 px-4 font-semibold">Name</th>
                <th className="py-3 px-4 font-semibold">Email</th>
                <th className="py-3 px-4 font-semibold">Time</th>
                <th className="py-3 px-4 font-semibold">Day</th>
                <th className="py-3 px-4 font-semibold">Date</th>
                <th className="py-3 px-4 font-semibold">Sheet</th>
                <th className="py-3 px-4 font-semibold">Email</th>
                <th className="py-3 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFD5C3]">
              {loadingData ? (
                Array.from({ length: 3 }).map((_, idx) => (
                  <tr key={idx}>
                    <td colSpan={8} className="py-4 px-4">
                      <div className="h-4 bg-[#E9E0D1] rounded-sm animate-pulse w-3/4" />
                    </td>
                  </tr>
                ))
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 px-4 text-center text-sm text-[#5E6C7A]">
                    No workbook downloads yet. Test it anytime on the{' '}
                    <Link
                      to="/free-2027-workbook/"
                      className="text-[#8A651E] underline underline-offset-4 hover:text-[#161B2E]"
                    >
                      Free 2027 Workbook page
                    </Link>
                    —your entry will appear right here immediately.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#F2ECE1]/50">
                    <td className="py-3.5 px-4 font-medium text-[#161B2E]">{lead.firstName}</td>
                    <td className="py-3.5 px-4 text-[#2A2F3D]">{lead.email}</td>
                    <td className="py-3.5 px-4 text-[#5E6C7A] tabular-nums whitespace-nowrap">
                      {lead.time}
                    </td>
                    <td className="py-3.5 px-4 text-[#5E6C7A] whitespace-nowrap">{lead.day}</td>
                    <td className="py-3.5 px-4 text-[#5E6C7A] tabular-nums whitespace-nowrap">
                      {lead.date}
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      {lead.syncedToSheet ? (
                        <span className="inline-flex items-center gap-1 text-[#1F4A24]">
                          <Check className="w-3.5 h-3.5" />
                          Synced
                        </span>
                      ) : (
                        <span className="text-[#8A651E]">Pending</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      {lead.emailSent ? (
                        <span className="inline-flex items-center gap-1 text-[#1F4A24]">
                          <Check className="w-3.5 h-3.5" />
                          Sent
                        </span>
                      ) : (
                        <span className="text-[#8A651E]">Pending</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {lead.emailSent ? (
                        <span className="text-xs text-[#5E6C7A]">Done</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => requestSendEmails([lead])}
                          disabled={Boolean(busyMessage)}
                          className="text-xs font-semibold text-[#161B2E] hover:text-[#8A651E] underline underline-offset-4 cursor-pointer disabled:opacity-50"
                        >
                          Send Email
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmDialog && (
        <div
          className="fixed inset-0 z-50 bg-[#111625]/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-modal-title"
        >
          <div className="bg-[#FAF7F2] border border-[#C9BCA6] rounded-sm max-w-md w-full p-6 sm:p-7 space-y-4 shadow-xl">
            <h3
              id="confirm-modal-title"
              className="font-editorial text-2xl text-[#161B2E]"
            >
              {confirmDialog.title}
            </h3>
            <p className="text-sm text-[#2A2F3D] leading-relaxed">{confirmDialog.description}</p>
            {confirmDialog.items && confirmDialog.items.length > 0 && (
              <ul className="text-xs text-[#5E6C7A] bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-3 space-y-1 max-h-40 overflow-y-auto">
                {confirmDialog.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="px-4 py-2 text-xs font-semibold text-[#5E6C7A] hover:text-[#161B2E] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void confirmDialog.onConfirm()}
                className="px-5 py-2.5 bg-[#161B2E] hover:bg-[#232B45] text-[#FAF7F2] text-xs font-semibold rounded-sm cursor-pointer"
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
