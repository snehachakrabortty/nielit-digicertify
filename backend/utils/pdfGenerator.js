const fs = require('fs').promises;
const path = require('path');
const puppeteer = require('puppeteer');

/**
 * Replace placeholders in template with student data
 * @param {string} html - HTML template
 * @param {Object} student - Student data
 * @param {string} certId - Certificate ID
 * @returns {string}
 */
function fillTemplate(html, student, certId) {
  let filled = html;
  for (const key in student) {
    const re = new RegExp(`{{\\s*${key}\\s*}}`, 'gi');
    filled = filled.replace(re, student[key] || '');
  }
  filled = filled.replace(/{{\s*CertificateID\s*}}/gi, certId);
  return filled;
}

/**
 * Generate a unique 8-digit CertificateID: YYYY + 4 random digits
 * @param {string} issueDate - IssueDate string (YYYY-MM-DD or similar)
 * @returns {string}
 */
function generateCertificateID(issueDate) {
  // Get last 2 digits of year
  let year = '25';
  if (issueDate && issueDate.length >= 4) {
    year = issueDate.slice(2, 4);
  }
  // 6 random digits
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `${year}${rand}`;
}

/**
 * Generate PDFs for each student
 * @param {Array<Object>} students
 * @param {string} templatePath
 * @param {string} outputDir
 * @returns {Promise<Array<string>>} - Array of PDF file paths
 */
async function generatePDFs(students, templatePath, outputDir) {
  const templateHtml = await fs.readFile(templatePath, 'utf-8');
  const browser = await puppeteer.launch({ headless: 'new' });
  const pdfPaths = [];

  try {
    for (const student of students) {
      const certId = generateCertificateID(student.IssueDate);
      const html = fillTemplate(templateHtml, student, certId);
      const page = await browser.newPage();
      await page.setContent(html, { waitUntil: 'networkidle0' });
      const fileName = `${(student.Name || 'Student').replace(/[^a-z0-9_\-]/gi, '_')}_${certId}.pdf`;
      const filePath = path.join(outputDir, fileName);
      await page.pdf({ path: filePath, format: 'A4', printBackground: true });
      await page.close();
      pdfPaths.push(filePath);
    }
  } finally {
    await browser.close();
  }
  return pdfPaths;
}

module.exports = { generatePDFs };
