# Connect the Free 2027 Workbook to Google Sheets & Automated Email

This site deploys as a public static website (including GitHub Pages), so visitors should **not** have to sign into Google just to download the workbook. Instead, a small Google Apps Script bound to your own Google Sheet handles everything securely under your Google account:

1. Saves every reader's **Name, Email, Time, Day, Date, Timezone, Source Page, Event, Email Sent, and ISO Timestamp** directly to your Google Sheet in Drive.
2. Triggers an **automated welcome email** to the reader with the 35-page PDF download link.
3. Sends a **notification email** to `swapnilssb03@gmail.com` for every new signup.

## 5-Minute Setup

1. **Create a Google Sheet in Google Drive**
   - Name it e.g. `Spiritual Meaning — 2027 Workbook Downloads`.
2. **Add the script**
   - Inside the sheet, click **Extensions → Apps Script**.
   - Delete any starter code in `Code.gs`, paste the contents of `google-apps-script/Code.gs`, and click **Save**.
   - *(Optional)* Set `PDF_DOWNLOAD_URL` to your live public PDF URL (e.g. `https://yourdomain.com/assets/aistudio/2027-Personal-Year-Numerology-Workbook_2295b551.pdf`). Leaving it blank automatically uses the live URL sent by the website.
   - *(Optional)* Change `OWNER_EMAIL` or `DEFAULT_TIMEZONE` if needed.
3. **Authorize & create headers**
   - In the Apps Script editor dropdown, choose `testSetup` and click **Run**.
   - Approve the Google permissions prompt once (allows writing to this sheet and sending emails from your Gmail). You can delete the single test row afterwards.
4. **Deploy as a Web App**
   - Click **Deploy → New deployment**.
   - Select type **Web app**.
   - Set **Execute as:** `Me`
   - Set **Who has access:** `Anyone`
   - Click **Deploy** and copy the generated **`https://script.google.com/macros/s/.../exec`** URL.
5. **Connect it to the website**
   - Add the URL to your environment variable `VITE_WORKBOOK_SCRIPT_URL` (for GitHub Pages, add it under **Settings → Secrets and variables → Actions → Variables** as `VITE_WORKBOOK_SCRIPT_URL`), **or** paste it directly into `formEndpoint` in `src/config/site.ts`.
   - Rebuild / redeploy the site.

Once connected, every reader who enters their Name and Email will automatically appear as a new row in Google Sheets, receive the workbook email, and trigger a notification email to you.
