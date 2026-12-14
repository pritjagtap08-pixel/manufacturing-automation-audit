# Manufacturing Automation Audit

A static, interactive website for a quick manufacturing-process automation audit.

## Deployment
Published with GitHub Pages through `.github/workflows/pages.yml`.

## Lead form
The receiver source is in `google-apps-script/Code.gs`. Follow `GOOGLE_APPS_SCRIPT_SETUP.md` to deploy it as a Google Apps Script web app. After the endpoint URL is added to `lead-bridge.js`, the first valid customer submission creates a Google Sheet and sends an email notification to `pritjagtap08@gmail.com`.

Never commit Google passwords, API keys, or private credentials to this public repository.
