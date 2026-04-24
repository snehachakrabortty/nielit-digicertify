const fs = require('fs');
const archiver = require('archiver');

/**
 * Zips the given PDF files into a single ZIP file.
 * @param {Array<string>} pdfPaths - Array of PDF file paths
 * @param {string} zipPath - Output ZIP file path
 * @returns {Promise<void>}
 */
function zipFiles(pdfPaths, zipPath) {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(zipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', resolve);
    archive.on('error', reject);

    archive.pipe(output);
    pdfPaths.forEach(filePath => {
      const name = filePath.split(/[\\/]/).pop();
      archive.file(filePath, { name });
    });
    archive.finalize();
  });
}

module.exports = { zipFiles };
