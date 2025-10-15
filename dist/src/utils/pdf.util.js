import fs from 'fs';
const PDFDocument = require('pdfkit');
class PDFUtil {
    generatePayslip(payslip, employee) {
        const doc = new PDFDocument();
        const fileName = `payslip_${payslip.id}.pdf`;
        const filePath = `uploads/${fileName}`;
        doc.pipe(fs.createWriteStream(filePath));
        doc.fontSize(20).text('Bulletin de Paie', { align: 'center' });
        doc.moveDown();
        doc.fontSize(14).text(`Employé: ${employee.firstName} ${employee.lastName}`);
        doc.text(`Salaire brut: ${payslip.grossSalary}`);
        doc.text(`Déductions: ${payslip.deductions}`);
        doc.text(`Bonus: ${payslip.bonuses}`);
        doc.text(`Salaire net: ${payslip.netSalary}`);
        doc.end();
        return filePath;
    }
    generateReceipt(payment) {
        const doc = new PDFDocument();
        const fileName = `receipt_${payment.id}.pdf`;
        const filePath = `uploads/${fileName}`;
        doc.pipe(fs.createWriteStream(filePath));
        doc.fontSize(20).text('Reçu de Paiement', { align: 'center' });
        doc.moveDown();
        doc.fontSize(14).text(`Montant: ${payment.amount}`);
        doc.text(`Date: ${payment.paymentDate}`);
        doc.end();
        return filePath;
    }
}
export default new PDFUtil();
//# sourceMappingURL=pdf.util.js.map