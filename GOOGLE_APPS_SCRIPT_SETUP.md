# Connect customer enquiries to email and Google Sheets

After setup, every valid enquiry is added to a Google Sheet and an email notification is sent to **pritjagtap08@gmail.com**.

## 1. Create the Apps Script receiver

1. Sign in to the Google account that should own the lead spreadsheet.
2. Open https://script.google.com/home/start
3. Create a new project named **Manufacturing Automation Audit Leads**.
4. Open `Code.gs`, replace its contents with the code in this repository at `google-apps-script/Code.gs`, and save.

## 2. Deploy as a web app

1. Click **Deploy → New deployment**.
2. Click the gear icon and choose **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone**, so public website visitors can submit.
5. Click **Deploy** and approve the Google permissions for Sheets and email.
6. Copy the Web app URL. It must end with `/exec`.

The endpoint is public so website visitors can submit without signing in. Do not put passwords, API keys, or private credentials in the public website.

## 3. Finish the connection

Send the copied Web app URL in this chat. The website's `lead-bridge.js` will be updated with it and deployed.

## 4. Where enquiries go

The first valid submission automatically creates a Google spreadsheet named **Manufacturing Automation Audit - Customer Leads** in the Google account used to deploy the script. New submissions are added to its **Submissions** tab. Email alerts are sent to **pritjagtap08@gmail.com** and include the spreadsheet link.

## Test before sharing

Submit one test enquiry after the web app URL is connected. Confirm that the row appears in the spreadsheet and that the email notification arrives. Avoid entering sensitive customer or financial information in this public form.
