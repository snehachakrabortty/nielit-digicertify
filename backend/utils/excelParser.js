const ExcelJS = require('exceljs');

/**
 * Parses an Excel file and returns an array of student objects.
 * Each object: { Name, Course, Duration, StartDate, EndDate, IssueDate }
 * @param {string} filePath - Path to the Excel file
 * @returns {Promise<Array<Object>>}
 */
async function parseExcel(filePath) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.worksheets[0];
  const students = [];

  // Find header row
  const headerRow = worksheet.getRow(1);
  // ExcelJS .values is 1-indexed, so values[0] is usually null
  let headers = headerRow.values;
  if (headers[0] === null || headers[0] === undefined || headers[0] === '') {
    headers = headers.slice(1);
  }
  headers = headers.map(h => (h || '').toString().trim());

  const fieldMap = {
    Name: headers.findIndex(h => /name/i.test(h)),
    Course: headers.findIndex(h => /course/i.test(h)),
    Duration: headers.findIndex(h => /duration/i.test(h)),
    StartDate: headers.findIndex(h => /start.?date/i.test(h)),
    EndDate: headers.findIndex(h => /end.?date/i.test(h)),
    IssueDate: headers.findIndex(h => /issue.?date/i.test(h)),
  };

  // Check for missing headers
  const missing = Object.entries(fieldMap).filter(([key, idx]) => idx === -1).map(([key]) => key);
  if (missing.length > 0) {
    throw new Error('Excel file is missing required headers: ' + missing.join(', '));
  }

  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // skip header
    let values = row.values;
    if (values[0] === null || values[0] === undefined || values[0] === '') {
      values = values.slice(1);
    }
    const student = {};
    for (const key in fieldMap) {
      const idx = fieldMap[key];
      student[key] = idx >= 0 ? (values[idx] || '').toString().trim() : '';
    }
    // Only push if Name and Course are present
    if (student.Name && student.Course) students.push(student);
  });
  return students;
}

module.exports = { parseExcel };
