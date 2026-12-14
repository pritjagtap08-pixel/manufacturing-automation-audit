/**
 * Manufacturing Automation Audit - Google Apps Script receiver.
 * First valid submission creates a Google Sheet, saves the lead,
 * and emails a notification to the site owner.
 */
const OWNER_EMAIL = "pritjagtap08@gmail.com";
const SPREADSHEET_NAME = "Manufacturing Automation Audit - Customer Leads";
const SHEET_NAME = "Submissions";

function doPost(e) {
  try {
    const raw = e && e.parameter && e.parameter.payload;
    if (!raw) throw new Error("Missing submission payload.");

    const data = JSON.parse(raw);

    // Ignore bots that fill the hidden honeypot field.
    if (String(data.website || "").trim()) {
      return jsonResponse_({ ok: true });
    }

    const name = clean_(data.name, 120);
    const company = clean_(data.company, 160);
    const email = clean_(data.email, 200);
    const phone = clean_(data.phone, 60);
    const industry = clean_(data.industry, 120);
    const consent = data.consent === true || String(data.consent).toLowerCase() === "true";

    if (!name || !company || !email || !phone || !consent) {
      throw new Error("Required fields or contact consent are missing.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Invalid email address.");
    }

    const score = Math.max(0, Math.min(20, Number(data.audit_score) || 0));
    const answers = Array.isArray(data.audit_answers) ? data.audit_answers : [];
    const answerSummary = answers.map(function (item) {
      return clean_(item.area || item.question, 160) + ": " + clean_(item.answer, 40);
    }).join("\n");

    const destination = getOrCreateSheet_();
    const receivedAt = new Date();

    destination.sheet.appendRow([
      receivedAt,
      safeCell_(name),
      safeCell_(company),
      safeCell_(email),
      safeCell_(phone),
      safeCell_(industry),
      score,
      safeCell_(answerSummary),
      "Yes"
    ]);

    const body = [
      "A new Manufacturing Automation Audit enquiry was received.",
      "",
      "Name: " + name,
      "Company: " + company,
      "Email: " + email,
      "Phone: " + phone,
      "Manufacturing sector: " + (industry || "Not specified"),
      "Audit score: " + score + " / 20",
      "",
      "Audit answers:",
      answerSummary || "Not available",
      "",
      "Consent to contact: Yes",
      "Received: " + receivedAt.toString(),
      "",
      "Customer leads spreadsheet: " + destination.spreadsheet.getUrl()
    ].join("\n");

    MailApp.sendEmail({
      to: OWNER_EMAIL,
      subject: "New manufacturing audit enquiry - " + company,
      body: body,
      name: "Manufacturing Automation Audit"
    });

    return jsonResponse_({ ok: true, message: "Submission received." });
  } catch (error) {
    console.error(error && error.stack ? error.stack : error);
    return jsonResponse_({
      ok: false,
      message: "The submission could not be processed. Please try again later."
    });
  }
}

function getOrCreateSheet_() {
  const properties = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);

  try {
    let spreadsheetId = properties.getProperty("LEADS_SPREADSHEET_ID");
    let spreadsheet;

    if (spreadsheetId) {
      spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    } else {
      spreadsheet = SpreadsheetApp.create(SPREADSHEET_NAME);
      properties.setProperty("LEADS_SPREADSHEET_ID", spreadsheet.getId());
    }

    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Submitted at",
        "Full name",
        "Company",
        "Business email",
        "Phone / WhatsApp",
        "Manufacturing sector",
        "Audit score (out of 20)",
        "Audit answers",
        "Consent to contact"
      ]);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, 9).setFontWeight("bold");
      sheet.autoResizeColumns(1, 9);
    }

    return { spreadsheet: spreadsheet, sheet: sheet };
  } finally {
    lock.releaseLock();
  }
}

function clean_(value, maxLength) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, maxLength);
}

// Store customer-submitted text as plain text, not spreadsheet formulas.
function safeCell_(value) {
  const text = String(value == null ? "" : value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
