/**
 * Global Configuration Variables
 */

const SPREADSHEET_ID = "https://docs.google.com/spreadsheets/d/1aQdRbw2JGnp3tc1q9P7-Q4kSFBw-E59buINwlzqySvA/edit?usp=sharing";
const SPREADSHEET_NAME = "Sheet1";

/**
 * Serves the core HTML page structure to the client browser.
 */
function doGet(e) {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('DEMO RESULT PORTAL')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Searches the designated Google Sheet for a match against the user-supplied PIN.
 * * @param {string} pin - The unique student PIN number entered in the search bar.
 * @return {Object} Structured JSON containing success status and student matrix parameters.
 */
function getStudentResult(pin) {
  if (!pin) {
    return { success: false, message: "PIN parameter is completely empty." };
  }

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SPREADSHEET_NAME);
    
    if (!sheet) {
      return { success: false, message: "Data source sheet could not be found." };
    }

    const data = sheet.getDataRange().getValues();
    
    // Normalize user target parameter string to guarantee lookup accuracy
    const targetPin = pin.trim().toUpperCase();

    // Skip index row 0 (headers) and iterate over records
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const sheetPin = String(row[1]).trim().toUpperCase(); // Column B: PIN No

      if (sheetPin === targetPin) {
        return {
          success: true,
          sNo: row[0],
          pin: row[1],
          name: row[2],
          t1: Number(row[3]) || 0,
          a1: Number(row[4]) || 0,
          dla: Number(row[5]) || 0,
          total: Number(row[6]) || 0,
          average: Number(row[7]) || 0
        };
      }
    }

    // Return fallback failure if iteration loop completes without intercepting a match
    return { success: false };

  } catch (error) {
    return { success: false, message: error.toString() };
  }
}
