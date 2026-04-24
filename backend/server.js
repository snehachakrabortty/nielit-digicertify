const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

const uploadDirs = [
  './backend/uploads',
  './backend/uploads/templates',
  './backend/uploads/excels',
  './backend/uploads/pdfs'
];
uploadDirs.forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const excelStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './backend/uploads/excels');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const uploadExcel = multer({ storage: excelStorage });

app.post('/upload-excel', uploadExcel.single('excel'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.json({ filePath: req.file.path, fileName: req.file.filename });
});



const excelParser = require('./utils/excelParser');
const pdfGenerator = require('./utils/pdfGenerator');
const zipUtil = require('./utils/zipUtil');

app.post('/generate-certificates', uploadExcel.single('excel'), async (req, res) => {
  
  if (!req.file) {
    return res.status(400).json({ error: 'Missing Excel file' });
  }
  try {
    const excelPath = req.file.path;
    const templatePath = path.resolve(__dirname, 'templates', 'default_template.html');
    const pdfOutputDir = path.resolve(__dirname, 'uploads', 'pdfs');

    let students;
    try {
      students = await excelParser.parseExcel(excelPath);
    } catch (excelErr) {
      console.error('Excel parsing error:', excelErr.message);
      
      const ExcelJS = require('exceljs');
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(excelPath);
      const worksheet = workbook.worksheets[0];
      let headerRow = worksheet.getRow(1).values;
      if (headerRow[0] === null || headerRow[0] === undefined || headerRow[0] === '') {
        headerRow = headerRow.slice(1);
      }
      headerRow = headerRow.map(h => (h || '').toString().trim());
      console.log('Received Excel headers:', headerRow);
      return res.status(400).json({ error: 'Excel parsing error', details: excelErr.message, headers: headerRow });
    }
    console.log('Parsed students:', students);
    if (!Array.isArray(students) || students.length === 0) {
      return res.status(400).json({ error: 'No student data found in Excel' });
    }

    const pdfPaths = await pdfGenerator.generatePDFs(students, templatePath, pdfOutputDir);
    if (!Array.isArray(pdfPaths) || pdfPaths.length === 0) {
      return res.status(500).json({ error: 'PDF generation failed' });
    }

    const zipFileName = `certificates_${Date.now()}.zip`;
    const zipPath = path.resolve(__dirname, 'uploads', zipFileName);
    await zipUtil.zipFiles(pdfPaths, zipPath);

    res.download(zipPath, zipFileName);

    setTimeout(() => {
      pdfPaths.forEach(file => {
        fs.unlink(file, () => {});
      });
      fs.unlink(excelPath, () => {});
    }, 5000);
  } catch (err) {
    console.error('Certificate generation error:', err);
    res.status(500).json({ error: 'Certificate generation failed', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
