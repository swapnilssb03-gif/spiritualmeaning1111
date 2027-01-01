import { SITE_CONFIG } from '../config/site';

export interface WorkbookLeadRecord {
  id: string;
  firstName: string;
  email: string;
  time: string;
  day: string;
  date: string;
  timezone: string;
  sourcePage: string;
  pdfDownloaded: boolean;
  syncedToSheet: boolean;
  emailSent: boolean;
  emailSentAt: string;
}

export class WorkspaceAuthError extends Error {
  constructor(message = 'Your Google session expired. Please sign in again to continue.') {
    super(message);
    this.name = 'WorkspaceAuthError';
  }
}

const SHEET_HEADERS = [
  'Name',
  'Email',
  'Time',
  'Day',
  'Date',
  'Timezone',
  'Source Page',
  'Email Sent',
  'Email Sent At',
  'Lead ID',
];

export const DEFAULT_SHEET_TITLE = 'Workbook Downloads';
export const DEFAULT_SPREADSHEET_TITLE = 'Spiritual Meaning — 2027 Workbook Downloads';

function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function encodeBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function encodeMimeHeader(value: string): string {
  const clean = value.replace(/[\r\n]+/g, ' ').trim();
  const hasNonAscii = /[^\x20-\x7E]/.test(clean);
  if (!hasNonAscii) return clean;
  const bytes = new TextEncoder().encode(clean);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `=?UTF-8?B?${btoa(binary)}?=`;
}

async function googleFetch(url: string, accessToken: string, init: RequestInit = {}) {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });

  if (res.status === 401) {
    throw new WorkspaceAuthError();
  }

  if (!res.ok) {
    const errorText = await res.text().catch(() => '');
    throw new Error(errorText || `Google API error (${res.status})`);
  }

  return res.json();
}

export async function createWorkbookSpreadsheet(
  accessToken: string,
  title: string = DEFAULT_SPREADSHEET_TITLE
): Promise<{ spreadsheetId: string; spreadsheetUrl: string; spreadsheetTitle: string; sheetName: string }> {
  const created = (await googleFetch(
    'https://sheets.googleapis.com/v4/spreadsheets',
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        properties: { title },
        sheets: [
          {
            properties: {
              title: DEFAULT_SHEET_TITLE,
              gridProperties: { frozenRowCount: 1 },
            },
          },
        ],
      }),
    }
  )) as {
    spreadsheetId: string;
    spreadsheetUrl: string;
    properties?: { title?: string };
    sheets?: { properties?: { sheetId?: number; title?: string } }[];
  };

  const spreadsheetId = created.spreadsheetId;
  const sheetId = created.sheets?.[0]?.properties?.sheetId ?? 0;
  const sheetName = created.sheets?.[0]?.properties?.title || DEFAULT_SHEET_TITLE;
  const range = encodeURIComponent(`'${sheetName.replace(/'/g, "''")}'!A1:J1`);

  await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}?valueInputOption=RAW`,
    accessToken,
    {
      method: 'PUT',
      body: JSON.stringify({ values: [SHEET_HEADERS] }),
    }
  );

  // Format header row cleanly with deep navy background and ivory bold text.
  await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        requests: [
          {
            repeatCell: {
              range: {
                sheetId,
                startRowIndex: 0,
                endRowIndex: 1,
                startColumnIndex: 0,
                endColumnIndex: SHEET_HEADERS.length,
              },
              cell: {
                userEnteredFormat: {
                  backgroundColor: { red: 0.067, green: 0.086, blue: 0.145 },
                  textFormat: {
                    foregroundColor: { red: 0.98, green: 0.97, blue: 0.95 },
                    bold: true,
                  },
                },
              },
              fields: 'userEnteredFormat(backgroundColor,textFormat)',
            },
          },
          {
            autoResizeDimensions: {
              dimensions: {
                sheetId,
                dimension: 'COLUMNS',
                startIndex: 0,
                endIndex: SHEET_HEADERS.length,
              },
            },
          },
        ],
      }),
    }
  );

  return {
    spreadsheetId,
    spreadsheetUrl:
      created.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`,
    spreadsheetTitle: created.properties?.title || title,
    sheetName,
  };
}

export async function resolveSheetTabName(
  accessToken: string,
  spreadsheetId: string,
  preferredName?: string
): Promise<string> {
  const meta = (await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=sheets.properties.title`,
    accessToken
  )) as { sheets?: { properties?: { title?: string } }[] };

  const titles = (meta.sheets || [])
    .map((s) => s.properties?.title)
    .filter((t): t is string => Boolean(t));

  if (preferredName && titles.includes(preferredName)) {
    return preferredName;
  }
  return titles[0] || DEFAULT_SHEET_TITLE;
}

export async function appendLeadsToSheet(
  accessToken: string,
  spreadsheetId: string,
  sheetName: string,
  leads: WorkbookLeadRecord[]
): Promise<{ updatedRows: number; resolvedSheetName: string }> {
  const resolvedSheetName = await resolveSheetTabName(accessToken, spreadsheetId, sheetName);
  const safeSheet = resolvedSheetName.replace(/'/g, "''");
  const range = encodeURIComponent(`'${safeSheet}'!A:J`);

  const rows = leads.map((lead) => [
    lead.firstName,
    lead.email,
    lead.time,
    lead.day,
    lead.date,
    lead.timezone,
    lead.sourcePage,
    lead.emailSent ? 'Yes' : 'No',
    lead.emailSentAt || '',
    lead.id,
  ]);

  const result = (await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({ values: rows }),
    }
  )) as { updates?: { updatedRows?: number } };

  return {
    updatedRows: result.updates?.updatedRows ?? rows.length,
    resolvedSheetName,
  };
}

export async function sendWelcomeEmailViaGmail(
  accessToken: string,
  lead: WorkbookLeadRecord,
  pdfUrl: string
): Promise<void> {
  const subject = 'Your Free 2027 Personal Year Numerology Workbook';
  const safeName = escapeHtml(lead.firstName);
  const safePdfUrl = escapeHtml(pdfUrl);
  const boundary = `sm_boundary_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const plainBody = [
    `Hi ${lead.firstName},`,
    '',
    'Thank you for downloading the 35-page Free 2027 Personal Year Numerology Workbook from Spiritual Meaning.',
    '',
    `Download your PDF here:\n${pdfUrl}`,
    '',
    'Quick reminder of the 2027 formula:',
    'Birth Month (reduced) + Birth Day (reduced) + 2 (since 2 + 0 + 2 + 7 = 11 -> 2), reduced to a single digit from 1 to 9.',
    '',
    `Watch our video guides: ${SITE_CONFIG.youtubeUrl}`,
    `Follow on Instagram: ${SITE_CONFIG.instagramUrl}`,
    '',
    'With light,',
    SITE_CONFIG.brandName,
    '',
    'Note: Offered for self-reflection, cultural and educational insight, and entertainment purposes.',
  ].join('\n');

  const htmlBody = `
    <div style="font-family:Georgia,serif;background:#FAF7F2;padding:32px 20px;color:#161B2E;">
      <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #DFD5C3;padding:32px;">
        <p style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#8A651E;margin:0 0 12px;">
          ${escapeHtml(SITE_CONFIG.brandName)}
        </p>
        <h1 style="font-size:26px;font-weight:normal;margin:0 0 16px;color:#161B2E;">
          Your 2027 Personal Year Workbook is Ready
        </h1>
        <p style="font-family:Arial,sans-serif;font-size:15px;line-height:1.65;color:#2A2F3D;margin:0 0 12px;">
          Hi ${safeName},
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;line-height:1.65;color:#2A2F3D;margin:0 0 12px;">
          Thank you for requesting the <strong>35-page fillable &amp; printable 2027 Personal Year Numerology Workbook</strong>. 2027 reduces to 11 (and 2)—a quiet year for intuition, steady pacing, and honest reflection.
        </p>
        <p style="margin:24px 0;">
          <a href="${safePdfUrl}" style="display:inline-block;background:#D4B26A;color:#111625;text-decoration:none;font-weight:600;padding:12px 24px;border-radius:3px;">
            Download Your 35-Page PDF
          </a>
        </p>
        <p style="font-family:Arial,sans-serif;font-size:13px;line-height:1.6;color:#5E6C7A;margin:16px 0;">
          <strong>Tip:</strong> Open the PDF in Adobe Acrobat Reader or Preview to type directly inside the boxes, or print it to write by hand.
        </p>
        <hr style="border:none;border-top:1px solid #DFD5C3;margin:24px 0;" />
        <p style="font-family:Arial,sans-serif;font-size:13px;color:#2A2F3D;margin:0 0 8px;">
          With light,<br /><strong>${escapeHtml(SITE_CONFIG.brandName)}</strong>
        </p>
        <p style="font-family:Arial,sans-serif;font-size:12px;color:#5E6C7A;margin:12px 0 0;">
          <a href="${SITE_CONFIG.youtubeUrl}" style="color:#8A651E;">YouTube ${escapeHtml(SITE_CONFIG.youtubeHandle)}</a> &nbsp;&middot;&nbsp;
          <a href="${SITE_CONFIG.instagramUrl}" style="color:#8A651E;">Instagram ${escapeHtml(SITE_CONFIG.youtubeHandle)}</a>
        </p>
        <p style="font-family:Arial,sans-serif;font-size:11px;color:#848D9A;margin:16px 0 0;">
          Offered for self-reflection, cultural and educational insight, and entertainment purposes.
        </p>
      </div>
    </div>
  `;

  const rawMessage = [
    `To: ${lead.email.replace(/[\r\n]+/g, '')}`,
    `Subject: ${encodeMimeHeader(subject)}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    plainBody,
    '',
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    htmlBody,
    '',
    `--${boundary}--`,
  ].join('\r\n');

  await googleFetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({ raw: encodeBase64Url(rawMessage) }),
    }
  );
}

export async function sendOwnerSummaryEmail(
  accessToken: string,
  ownerEmail: string,
  leads: WorkbookLeadRecord[]
): Promise<void> {
  if (leads.length === 0) return;
  const subject =
    leads.length === 1
      ? `Workbook Email Sent: ${leads[0].firstName}`
      : `Workbook Emails Sent (${leads.length} Readers)`;

  const lines = leads.map(
    (l) => `- ${l.firstName} <${l.email}> | ${l.date} (${l.day}) at ${l.time} [${l.timezone}]`
  );
  const body = [
    `Welcome email(s) sent for the Free 2027 Personal Year Numerology Workbook:`,
    '',
    ...lines,
  ].join('\n');

  const rawMessage = [
    `To: ${ownerEmail.replace(/[\r\n]+/g, '')}`,
    `Subject: ${encodeMimeHeader(subject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    '',
    body,
  ].join('\r\n');

  await googleFetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({ raw: encodeBase64Url(rawMessage) }),
    }
  );
}
