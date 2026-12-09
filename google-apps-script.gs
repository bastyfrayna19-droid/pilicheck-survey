/**
 * OPTIONAL: Log every PiliCheck survey response to a Google Sheet.
 *
 * 1. Create a new Google Sheet (e.g., "PiliCheck Survey Responses").
 * 2. Extensions → Apps Script. Delete the sample code and paste this whole file.
 * 3. Deploy → New deployment → type "Web app"
 *      Execute as: Me
 *      Who has access: Anyone
 * 4. Authorize, then copy the Web app URL (ends in /exec).
 * 5. Paste it into CONFIG.sheetsWebAppUrl in index.html and push to GitHub.
 */

const SHEET_NAME = 'Responses';

const HEADERS = [
  'id', 'submitted', 'consent',
  'tried', 'respondent_name', 'sex', 'age', 'role', 'it_experience', 'device',
  'UI1', 'UI2', 'UI3', 'UI4', 'UI5', 'UI6', 'UI7', 'UI8', 'UI9', 'UI10',
  'UX1', 'UX2', 'UX3', 'UX4', 'UX5', 'UX6', 'UX7', 'UX8', 'UX9', 'UX10',
  'ui_mean', 'ux_mean', 'ui_comments', 'ux_comments'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
    }
    sh.appendRow(HEADERS.map(h => (data[h] === undefined ? '' : data[h])));
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
