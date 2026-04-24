# 🚀 DigiCertify: Minimal Company-Ready Certificate Generator (For NIELIT Ranchi)

## 🎯 Goal
Create a professional, minimal full-stack app that allows NIELIT to generate digital certificates in bulk via `.xlsx` file upload. The platform should be simple, clean, and avoid unnecessary features like login unless needed later.

---

## ✅ Must-Have Features (MVP)

1. Upload Excel file containing student data.
2. Use a default hardcoded certificate HTML template.
3. Generate a PDF for each student by replacing placeholders like `{{name}}`, `{{course}}`, `{{date}}` in the default template.
4. Bundle all PDFs into a single ZIP file.
5. Download the ZIP file from the frontend.

---

## 🧰 Tech Stack

| Component   | Technology        |
|-------------|-------------------|
| Frontend    | React.js, Axios   |
| Backend     | Node.js, Express.js |
| File Upload | Multer            |
| PDF Engine  | Puppeteer         |
| Excel Parser| xlsx or ExcelJS   |

---

## 📁 Suggested File Structure

digicertify/
├── backend/
│ ├── server.js
│ ├── routes/
│ │ └── certificate.js (optional, if you want to separate routes)
│ ├── utils/
│ │ ├── pdfGenerator.js
│ │ ├── zipUtil.js
│ │ └── excelParser.js
│ └── uploads/
│ ├── templates/ (contains default_template.html only)
│ ├── excels/
│ └── pdfs/
├── frontend/
│ ├── src/
│ │ ├── App.js
│ │ └── pages/CertificateGenerator.js

yaml
Copy
Edit

---

## 🛠️ File-by-File Instructions for Copilot Agent

### 📌 Start by generating `backend/server.js`

**Goal:** Create a simple Express backend with:
- `/upload-excel`: accepts `.xlsx`
- `/generate-certificates`: generates PDFs using the default template and returns a ZIP

### 📌 Then build utils:
- `utils/excelParser.js`: parse `.xlsx` to extract student data
- `utils/pdfGenerator.js`: use Puppeteer to fill in HTML and make PDFs
- `utils/zipUtil.js`: zip all generated PDFs

### 📌 Frontend:
- React form to upload Excel file
- “Generate” button to call `/generate-certificates`
- On success: auto-download the ZIP

---

## 🎨 Certificate Template (example HTML)
```html
<h1>Certificate of Completion</h1>
<p>This is to certify that <strong>{{name}}</strong> has completed the <strong>{{course}}</strong> course on {{date}}.</p>


✅ Constraints

-No login required.

-UI should be clean and admin-friendly.

-Focus only on .xlsx → PDF → ZIP generation.


✨ Final Output

-On clicking "Generate Certificates", the user should get:

-A ZIP file named certificates.zip
Inside: Rahul_Gupta.pdf, Anjali_Verma.pdf, etc.

---