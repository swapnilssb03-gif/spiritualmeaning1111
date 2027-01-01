/**
 * Spiritual Meaning — Free 2027 Personal Year Numerology Workbook
 * Google Sheets Logger + Automated Email Trigger (Google Apps Script)
 *
 * How it works:
 * 1. Receives POST requests from the Spiritual Meaning website when a reader
 *    submits their Name & Email to unlock/download the workbook.
 * 2. Appends a new row to the "Workbook Downloads" tab in this Google Sheet:
 *    Name | Email | Time | Day | Date | Timezone | Source Page | Event | Email Sent | ISO Timestamp
 * 3. Sends an automated welcome email containing the 35-page PDF download link
 *    to the reader, and a notification email to OWNER_EMAIL.
 *
 * Security notes:
 * - No API keys required in the browser.
 * - Sanitizes values against Google Sheets formula injection.
 * - Uses LockService to prevent concurrent writes from colliding.
 * - Validates email syntax and enforces strict field lengths.
 */

const CONFIG = {
  SHEET_NAME: 'Workbook Downloads',
  BRAND_NAME: 'Spiritual Meaning',
  OWNER_EMAIL: 'swapnilssb03@gmail.com',
  SEND_OWNER_NOTIFICATION: true,
  SEND_READER_EMAIL: true,
  // Live public PDF URL on your custom domain (used in the reader welcome email).
  PDF_DOWNLOAD_URL:
    'https://spiritualmeaning.info/assets/aistudio/2027-Personal-Year-Numerology-Workbook_2295b551.pdf',
  // Google Drive folder where you keep this Sheet:
  // https://drive.google.com/drive/folders/1FVQ1Akso-Tu9qQIkL0XAeOJ_WSK7bHn0
  YOUTUBE_URL: 'https://www.youtube.com/@spiritualmeaning1111/',
  INSTAGRAM_URL: 'https://www.instagram.com/spiritualmeaning1111/',
  FACEBOOK_URL: 'https://www.facebook.com/spiritualmeaning1111',
  CONTACT_EMAIL: 'dreamsignals@yahoo.com',
  // Default timezone used if the visitor payload does not supply one.
  DEFAULT_TIMEZONE: 'Asia/Kolkata',
  HEADERS: [
    'Name',
    'Email',
    'Time',
    'Day',
    'Date',
    'Timezone',
    'Source Page',
    'Event',
    'Email Sent',
    'ISO Timestamp',
  ],
};

/**
 * Health check endpoint (visit the deployed /exec URL in a browser to verify).
 */
function doGet() {
  return jsonResponse({
    ok: true,
    service: 'Spiritual Meaning Workbook Logger',
    sheet: CONFIG.SHEET_NAME,
  });
}

/**
 * Handles POST submissions from the website's WorkbookFormCard.
 * Uses text/plain JSON payloads to avoid CORS preflight failures in browsers.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(rawBody);

    // Honeypot check: ignore automated bot submissions silently.
    if (data.website && String(data.website).trim() !== '') {
      return jsonResponse({ ok: true, ignored: true });
    }

    const name = cleanText(data.name || data.firstName, 100);
    const email = cleanText(data.email, 254).toLowerCase();
    const event = cleanText(data.event || 'workbook_signup', 40);
    const sourcePage = cleanText(data.sourcePage || '/', 200);
    const timezone = cleanText(data.timezone || CONFIG.DEFAULT_TIMEZONE, 80);

    if (!name) {
      return jsonResponse({ ok: false, error: 'Missing name' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: 'Invalid email address' });
    }

    const now = new Date();
    const safeTz = resolveTimeZone(timezone);
    const time = cleanText(data.time, 40) || Utilities.formatDate(now, safeTz, 'hh:mm:ss a');
    const day = cleanText(data.day, 20) || Utilities.formatDate(now, safeTz, 'EEEE');
    const date = cleanText(data.date, 30) || Utilities.formatDate(now, safeTz, 'yyyy-MM-dd');
    const isoTimestamp = cleanText(data.isoTimestamp, 40) || now.toISOString();

    const rawPdfUrl = CONFIG.PDF_DOWNLOAD_URL || cleanText(data.pdfUrl, 500);
    const pdfUrl = /^https?:\/\//i.test(rawPdfUrl) ? rawPdfUrl : '';

    const sheet = getOrCreateSheet();
    let emailSent = 'No (download event)';

    if (event === 'workbook_signup') {
      const sentStatuses = [];

      if (CONFIG.SEND_READER_EMAIL) {
        sendReaderWelcomeEmail(name, email, pdfUrl);
        sentStatuses.push('Reader');
      }
      if (CONFIG.SEND_OWNER_NOTIFICATION && CONFIG.OWNER_EMAIL) {
        sendOwnerNotificationEmail({ name, email, time, day, date, timezone: safeTz, sourcePage });
        sentStatuses.push('Owner');
      }

      emailSent = sentStatuses.length > 0 ? sentStatuses.join(' + ') : 'Disabled';
    }

    sheet.appendRow([
      escapeSheetFormula(name),
      escapeSheetFormula(email),
      escapeSheetFormula(time),
      escapeSheetFormula(day),
      escapeSheetFormula(date),
      escapeSheetFormula(safeTz),
      escapeSheetFormula(sourcePage),
      escapeSheetFormula(event),
      escapeSheetFormula(emailSent),
      escapeSheetFormula(isoTimestamp),
    ]);

    return jsonResponse({ ok: true, emailSent: emailSent });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? String(err.message) : 'Unexpected server error',
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {
      // Ignore lock release errors
    }
  }
}

/**
 * Optional one-click test from the Apps Script editor.
 * Run this once to grant Google Sheets & Gmail permissions and create the header row.
 */
function testSetup() {
  const sheet = getOrCreateSheet();
  const now = new Date();
  const tz = CONFIG.DEFAULT_TIMEZONE;
  sheet.appendRow([
    'Test Reader',
    CONFIG.OWNER_EMAIL,
    Utilities.formatDate(now, tz, 'hh:mm:ss a'),
    Utilities.formatDate(now, tz, 'EEEE'),
    Utilities.formatDate(now, tz, 'yyyy-MM-dd'),
    tz,
    '/free-2027-workbook/',
    'setup_test',
    'Test only',
    now.toISOString(),
  ]);
  Logger.log('Setup complete. Sheet "%s" is ready.', sheet.getName());
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(CONFIG.HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, CONFIG.HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#111625');
    headerRange.setFontColor('#FAF7F2');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, CONFIG.HEADERS.length);
  }
  return sheet;
}

function sendReaderWelcomeEmail(name, email, pdfUrl) {
  const safeName = escapeHtml(name);
  const safePdfUrl = pdfUrl ? escapeHtml(pdfUrl) : '';
  const subject = 'Your Free 2027 Personal Year Numerology Workbook';

  const plainBody = [
    `Hi ${name},`,
    '',
    'Thank you for downloading the 35-page Free 2027 Personal Year Numerology Workbook from Spiritual Meaning.',
    pdfUrl ? `\nDownload your PDF here:\n${pdfUrl}\n` : '',
    'Quick reminder of the 2027 formula:',
    'Birth Month (reduced) + Birth Day (reduced) + 2 (since 2 + 0 + 2 + 7 = 11 -> 2), reduced to a single digit from 1 to 9.',
    '',
    `Watch our video guides: ${CONFIG.YOUTUBE_URL}`,
    `Follow on Instagram: ${CONFIG.INSTAGRAM_URL}`,
    '',
    'With light,',
    CONFIG.BRAND_NAME,
    '',
    'Note: Offered for self-reflection, educational insight, and entertainment purposes.',
  ].join('\n');

  const downloadBlock = safePdfUrl
    ? `<p style="margin:24px 0;"><a href="${safePdfUrl}" style="display:inline-block;background:#D4B26A;color:#111625;text-decoration:none;font-weight:600;padding:12px 24px;border-radius:3px;">Download Your 35-Page PDF</a></p>`
    : `<p style="margin:20px 0;color:#2A2F3D;">Your 35-page fillable &amp; printable PDF is unlocked right on the website page where you signed up.</p>`;

  const htmlBody = `
    <div style="font-family:Georgia,serif;background:#FAF7F2;padding:32px 20px;color:#161B2E;">
      <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #DFD5C3;padding:32px;">
        <p style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#8A651E;margin:0 0 12px;">
          Spiritual Meaning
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
        ${downloadBlock}
        <p style="font-family:Arial,sans-serif;font-size:13px;line-height:1.6;color:#5E6C7A;margin:16px 0;">
          <strong>Tip:</strong> Open the PDF in Adobe Acrobat Reader or Preview to type directly inside the boxes, or print it to write by hand.
        </p>
        <hr style="border:none;border-top:1px solid #DFD5C3;margin:24px 0;" />
        <p style="font-family:Arial,sans-serif;font-size:13px;color:#2A2F3D;margin:0 0 8px;">
          With light,<br /><strong>${CONFIG.BRAND_NAME}</strong>
        </p>
        <p style="font-family:Arial,sans-serif;font-size:12px;color:#5E6C7A;margin:12px 0 0;">
          <a href="${CONFIG.YOUTUBE_URL}" style="color:#8A651E;">YouTube</a> &nbsp;·&nbsp;
          <a href="${CONFIG.INSTAGRAM_URL}" style="color:#8A651E;">Instagram</a> &nbsp;·&nbsp;
          <a href="${CONFIG.FACEBOOK_URL}" style="color:#8A651E;">Facebook</a> &nbsp;·&nbsp;
          <a href="mailto:${CONFIG.CONTACT_EMAIL}" style="color:#8A651E;">${CONFIG.CONTACT_EMAIL}</a>
        </p>
        <p style="font-family:Arial,sans-serif;font-size:11px;color:#848D9A;margin:16px 0 0;">
          Offered for self-reflection, cultural and educational insight, and entertainment purposes.
        </p>
      </div>
    </div>
  `;

  MailApp.sendEmail({
    to: email,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    name: CONFIG.BRAND_NAME,
  });
}

function sendOwnerNotificationEmail(details) {
  const subject = `New Workbook Download: ${details.name}`;
  const body = [
    'Someone just requested the Free 2027 Personal Year Numerology Workbook:',
    '',
    `Name: ${details.name}`,
    `Email: ${details.email}`,
    `Date: ${details.date}`,
    `Day: ${details.day}`,
    `Time: ${details.time} (${details.timezone})`,
    `Source Page: ${details.sourcePage}`,
    '',
    'This entry has been saved to your Google Sheet ("Workbook Downloads").',
  ].join('\n');

  MailApp.sendEmail({
    to: CONFIG.OWNER_EMAIL,
    subject: subject,
    body: body,
    name: `${CONFIG.BRAND_NAME} Workbook Tracker`,
  });
}

function cleanText(value, maxLen) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function escapeSheetFormula(value) {
  const s = String(value ?? '');
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveTimeZone(tz) {
  try {
    Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
    return tz;
  } catch (_) {
    return CONFIG.DEFAULT_TIMEZONE;
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
