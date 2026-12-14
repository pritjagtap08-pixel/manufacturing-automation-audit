# Google Apps Script setup for customer enquiries

This receiver is prepared for the website's form. Once deployed and connected, it will:
- Save enquiries in a Google Sheet named **Manufacturing Automation Audit - Customer Leads**.
- Send an email alert to **pritjagtap08@gmail.com**.

## Step 1 — Open Google Apps Script

Sign in to the Google account that should own the customer lead sheet: **pritjagtap08@gmail.com**.

Open https://script.google.com/home/start and click **New project**.

## Step 2 — Paste the receiver code

Open the `Code.gs` file in this repository:
https://github.com/pritjagtap08-pixel/manufacturing-automation-audit/blob/main/google-apps-script/Code.gs

Copy all its code. In your new Apps Script project, select the default `Code.gs`, delete the sample code, paste the copied code, and click Save.

## Step 3 — Deploy as a web app

At the top right:
1. Click **Deploy → New deployment**.
2. Beside **Select type**, choose **Web app**.
3. Set **Execute as** to **Me** (your Google account).
4. Set **Who has access** to **Anyone** (not “Anyone with Google account”), so customers do not need to sign in.
5. Click **Deploy**.
6. Approve Google's permission prompts for Sheets and email.

Google's official guide: https://developers.google.com/apps-script/guides/web

## Step 4 — Copy the web app URL

Copy the **Web app URL** shown by Google. It should begin with:
`https://script.google.com/macros/s/`
and end with:
`/exec`

Send that URL in the same ChatGPT conversation. Do not send your Google password or any verification code.

## Step 5 — Connect it to the website

The website still needs this URL inserted into `lead-bridge.js` and redeployed. Until this is done, the website's form will tell visitors that the connection is not ready. Do not rely on test enquiries until the URL has been connected and tested.

## Where will the leads go?

After the first successful enquiry, the script creates the lead spreadsheet automatically in your Google Drive. Each enquiry is added to its **Submissions** tab, and an email alert is sent to **pritjagtap08@gmail.com**.

## Important

The web app is publicly callable so website visitors can submit the form. It runs as your Google account and can send mail and create/update the spreadsheet. Keep the script limited to the supplied form purpose. Test it with one sample enquiry, check the spreadsheet and email, and avoid collecting sensitive personal or financial information.
