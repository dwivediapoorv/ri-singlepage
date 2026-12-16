// In your Google Sheet: Extensions > Apps Script, paste this file, save.
// Project Settings > Script properties: add SECRET (any long random text).
// Deploy > New deployment > Web app. Execute as: Me. Access: Anyone.
// Put the web app URL in SHEETS_WEBHOOK_URL and the same secret in SHEETS_SECRET.

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  if (!secret || data.secret !== secret) return reply(false);

  // A leading quote stops a visitor's text from running as a formula.
  const safe = (v) => (/^[=+\-@]/.test(v || "") ? "'" + v : v || "");
  SpreadsheetApp.getActiveSpreadsheet()
    .getSheets()[0]
    .appendRow([new Date(), safe(data.name), safe(data.email), safe(data.phone), safe(data.details)]);
  return reply(true);
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}
