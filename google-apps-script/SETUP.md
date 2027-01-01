# Connect the Free 2027 Workbook Directly to Your Google Sheet

Your Drive folder:
`https://drive.google.com/drive/folders/1FVQ1Akso-Tu9qQIkL0XAeOJ_WSK7bHn0`

Every reader who enters their **Name** and **Email** on `https://spiritualmeaning.info/` (with zero login required) will automatically:
1. Appear as a new row inside your Google Sheet (`Name | Email | Time | Day | Date | Timezone | Source Page | Event | Email Sent | ISO Timestamp`).
2. Receive an automated welcome email containing the 35-page PDF download link.
3. Send a notification email to `swapnilssb03@gmail.com`.

## 2-Minute Setup

1. Open your Google Drive folder above → click **New → Google Sheets**, and name it `Spiritual Meaning — 2027 Workbook Downloads`.
2. Inside that sheet, click **Extensions → Apps Script**.
3. Delete any starter code in `Code.gs`, paste the entire contents of `google-apps-script/Code.gs`, and click **Save**.
4. Select `testSetup` in the dropdown and click **Run** once (approve the Google permission prompt so the script can append rows and send emails from your account). You can delete the sample row afterward.
5. Click **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and copy the **`https://script.google.com/macros/s/.../exec`** URL.
6. Either paste that `/exec` URL here in chat (I will connect it straight into the site for you) **or** add it in GitHub under **Settings → Secrets and variables → Actions → Variables** as `VITE_WORKBOOK_SCRIPT_URL`, then redeploy.

Once connected, open your Google Sheet inside that Drive folder anytime to see every signup and download live.
