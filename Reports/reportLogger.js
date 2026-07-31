import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit';

export async function writeExecutionReport(notes, testName, outputDir = 'Reports') {
  const currentFile = fileURLToPath(import.meta.url);
  const currentDir = path.dirname(currentFile);
  const reportDir = path.resolve(currentDir, outputDir);

  fs.mkdirSync(reportDir, { recursive: true });

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const safeTestName = testName.replace(/[^a-zA-Z0-9-_]+/g, '_');
  const excelPath = path.join(reportDir, `${safeTestName}_${timestamp}.xlsx`);
  const pdfPath = path.join(reportDir, `${safeTestName}_${timestamp}.pdf`);

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Execution Notes');
  sheet.columns = [
    { header: 'No.', key: 'no', width: 8 },
    { header: 'Note', key: 'note', width: 80 }
  ];

  notes.forEach((note, index) => {
    sheet.addRow({ no: index + 1, note });
  });

  await workbook.xlsx.writeFile(excelPath);

  await new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 30 });
    const stream = fs.createWriteStream(pdfPath);

    doc.on('error', reject);
    stream.on('finish', resolve);
    stream.on('error', reject);

    doc.pipe(stream);
    doc.fontSize(16).text(`Test Execution Report - ${testName}`, { underline: true });
    doc.moveDown();
    doc.fontSize(11);

    notes.forEach((note, index) => {
      doc.text(`${index + 1}. ${note}`);
      doc.moveDown(0.3);
    });

    doc.end();
  });

  return { excelPath, pdfPath };
}
