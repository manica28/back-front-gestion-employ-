import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const PDFDocument = require('pdfkit');
class PDFUtil {
    async generatePayslip(payslip, employee, attendances = []) {
        // Calcul des statistiques de présence
        const totalDays = attendances.length;
        const presentDays = attendances.filter(a => a.status === 'PRESENT').length;
        const absentDays = attendances.filter(a => a.status === 'ABSENT').length;
        const lateDays = attendances.filter(a => a.status === 'RETARD').length;
        const totalHours = attendances.reduce((sum, a) => sum + Number(a.hoursWorked || 0), 0);
        const doc = new PDFDocument({
            margin: 50,
            size: 'A4'
        });
        const fileName = `payslip_${payslip.id}.pdf`;
        const filePath = `uploads/${fileName}`;
        const writeStream = fs.createWriteStream(filePath);
        doc.pipe(writeStream);
        const pageWidth = doc.page.width;
        const leftMargin = 50;
        const rightMargin = pageWidth - 50;
        const contentWidth = rightMargin - leftMargin;
        // ========== EN-TÊTE AVEC BANDEAU BLEU ==========
        doc.rect(0, 0, pageWidth, 120)
            .fill('#2563eb');
        doc.fillColor('#ffffff')
            .fontSize(28)
            .font('Helvetica-Bold')
            .text('BULLETIN DE PAIE', leftMargin, 35, { align: 'center', width: contentWidth });
        doc.fillColor('#e0e7ff')
            .fontSize(11)
            .font('Helvetica')
            .text(`No ${payslip.id}`, leftMargin, 75, { align: 'center', width: contentWidth });
        doc.fontSize(10)
            .text(`Genere le ${new Date(payslip.generatedAt || payslip.createdAt).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })}`, leftMargin, 92, { align: 'center', width: contentWidth });
        let yPos = 140;
        // ========== INFORMATIONS ENTREPRISE ==========
        if (payslip.payRun?.company) {
            const company = payslip.payRun.company;
            // Fond de l'encadré
            doc.roundedRect(leftMargin, yPos, contentWidth, 95, 5)
                .fill('#f1f5f9');
            // Bordure de l'encadré
            doc.roundedRect(leftMargin, yPos, contentWidth, 95, 5)
                .lineWidth(2)
                .stroke('#cbd5e1');
            yPos += 15;
            doc.fillColor('#2563eb')
                .fontSize(12)
                .font('Helvetica-Bold')
                .text('ENTREPRISE', leftMargin + 15, yPos);
            yPos += 20;
            doc.fillColor('#1e293b')
                .fontSize(11)
                .font('Helvetica-Bold')
                .text(company.name, leftMargin + 15, yPos);
            yPos += 18;
            doc.fillColor('#64748b')
                .fontSize(9)
                .font('Helvetica');
            if (company.address) {
                doc.text(`Adresse: ${company.address}`, leftMargin + 15, yPos);
                yPos += 12;
            }
            if (company.phone) {
                doc.text(`Tel: ${company.phone}`, leftMargin + 15, yPos);
                yPos += 12;
            }
            if (company.email) {
                doc.text(`Email: ${company.email}`, leftMargin + 15, yPos);
            }
            yPos += 25;
        }
        // ========== DÉTAILS EMPLOYÉ ET CONTRAT ==========
        const columnWidth = (contentWidth - 20) / 2;
        const leftColumn = leftMargin;
        const rightColumn = leftMargin + columnWidth + 20;
        // Employé (gauche)
        const empBoxHeight = 140;
        doc.roundedRect(leftColumn, yPos, columnWidth, empBoxHeight, 5)
            .fill('#fef9c3');
        doc.roundedRect(leftColumn, yPos, columnWidth, empBoxHeight, 5)
            .lineWidth(2)
            .stroke('#eab308');
        doc.fillColor('#92400e')
            .fontSize(11)
            .font('Helvetica-Bold')
            .text('EMPLOYÉ', leftColumn + 10, yPos + 12);
        doc.fillColor('#1e293b')
            .fontSize(10)
            .font('Helvetica-Bold')
            .text(`${employee.firstName} ${employee.lastName}`, leftColumn + 10, yPos + 32, { width: columnWidth - 20 });
        let empYPos = yPos + 50;
        doc.fillColor('#64748b')
            .fontSize(8)
            .font('Helvetica');
        if (employee.position) {
            doc.text(`Poste: ${employee.position}`, leftColumn + 10, empYPos);
            empYPos += 11;
        }
        if (employee.email) {
            doc.text(`Email: ${employee.email}`, leftColumn + 10, empYPos, { width: columnWidth - 20 });
            empYPos += 11;
        }
        if (employee.phone) {
            doc.text(`Tel: ${employee.phone}`, leftColumn + 10, empYPos);
            empYPos += 11;
        }
        if (employee.address) {
            doc.text(`Adresse: ${employee.address}`, leftColumn + 10, empYPos, { width: columnWidth - 20 });
        }
        // Contrat (droite)
        const contractBoxHeight = 140;
        doc.roundedRect(rightColumn, yPos, columnWidth, contractBoxHeight, 5)
            .fill('#dbeafe');
        doc.roundedRect(rightColumn, yPos, columnWidth, contractBoxHeight, 5)
            .lineWidth(2)
            .stroke('#3b82f6');
        doc.fillColor('#1e40af')
            .fontSize(11)
            .font('Helvetica-Bold')
            .text('CONTRAT', rightColumn + 10, yPos + 12);
        doc.fillColor('#1e293b')
            .fontSize(10)
            .font('Helvetica-Bold')
            .text(this.getContractTypeLabel(employee.contractType), rightColumn + 10, yPos + 32, { width: columnWidth - 20 });
        let contYPos = yPos + 50;
        doc.fillColor('#64748b')
            .fontSize(8)
            .font('Helvetica');
        doc.text(`Salaire de base: ${Number(employee.salary).toLocaleString()} FCFA`, rightColumn + 10, contYPos);
        contYPos += 11;
        doc.text(`Date d'embauche: ${new Date(employee.createdAt).toLocaleDateString('fr-FR')}`, rightColumn + 10, contYPos);
        contYPos += 11;
        // Add contract conditions if available, but not in schema, so skip
        yPos += 150;
        // ========== PÉRIODE ET RÉSUMÉ DE TRAVAIL ==========
        if (payslip.payRun) {
            // Fond vert
            doc.roundedRect(leftMargin, yPos, contentWidth, 120, 5)
                .fill('#dcfce7');
            // Bordure verte
            doc.roundedRect(leftMargin, yPos, contentWidth, 120, 5)
                .lineWidth(2)
                .stroke('#4ade80');
            yPos += 15;
            doc.fillColor('#166534')
                .fontSize(12)
                .font('Helvetica-Bold')
                .text('PÉRIODE ET RÉSUMÉ DE TRAVAIL', leftMargin + 15, yPos);
            yPos += 22;
            doc.fillColor('#64748b')
                .fontSize(9)
                .font('Helvetica')
                .text(`Periode: ${new Date(payslip.payRun.startDate).toLocaleDateString('fr-FR')} au ${new Date(payslip.payRun.endDate).toLocaleDateString('fr-FR')}`, leftMargin + 15, yPos);
            yPos += 20;
            doc.text(`Jours travaillés: ${presentDays}/${totalDays}`, leftMargin + 15, yPos);
            yPos += 12;
            doc.text(`Heures travaillées: ${totalHours.toFixed(2)}h`, leftMargin + 15, yPos);
            yPos += 12;
            doc.text(`Absences: ${absentDays} jours`, leftMargin + 15, yPos);
            yPos += 12;
            doc.text(`Retards: ${lateDays} jours`, leftMargin + 15, yPos);
            yPos += 25;
        }
        // ========== DÉTAIL DU CALCUL DU SALAIRE ==========
        // Fond bleu clair
        doc.roundedRect(leftMargin, yPos, contentWidth, 180, 5)
            .fill('#dbeafe');
        // Bordure bleue
        doc.roundedRect(leftMargin, yPos, contentWidth, 180, 5)
            .lineWidth(2)
            .stroke('#3b82f6');
        yPos += 15;
        doc.fillColor('#1e40af')
            .fontSize(12)
            .font('Helvetica-Bold')
            .text('DÉTAIL DU CALCUL DU SALAIRE', leftMargin + 15, yPos);
        yPos += 22;
        doc.fillColor('#64748b')
            .fontSize(9)
            .font('Helvetica');
        // Logique de calcul selon le type de contrat
        const baseSalary = Number(employee.salary);
        let calculationSteps = [];
        switch (employee.contractType) {
            case 'JOURNALIER':
                const dailyRate = baseSalary / 30; // Approximation
                const workedDays = presentDays;
                const grossFromDays = workedDays * dailyRate;
                calculationSteps = [
                    `Taux journalier: ${baseSalary.toLocaleString()} FCFA / 30 = ${dailyRate.toFixed(2)} FCFA/jour`,
                    `Jours travaillés: ${workedDays}`,
                    `Salaire brut (jours): ${workedDays} × ${dailyRate.toFixed(2)} = ${grossFromDays.toFixed(2)} FCFA`
                ];
                break;
            case 'SALAIRE_FIXE':
            case 'CDD':
            case 'CDI':
                calculationSteps = [
                    `Salaire mensuel fixe: ${baseSalary.toLocaleString()} FCFA`,
                    `Salaire brut: ${baseSalary.toLocaleString()} FCFA`
                ];
                break;
            case 'HONORAIRE':
            case 'FREELANCE':
                calculationSteps = [
                    `Honoraires convenus: ${baseSalary.toLocaleString()} FCFA`,
                    `Salaire brut: ${baseSalary.toLocaleString()} FCFA`
                ];
                break;
            case 'STAGE':
                calculationSteps = [
                    `Allocation de stage: ${baseSalary.toLocaleString()} FCFA`,
                    `Salaire brut: ${baseSalary.toLocaleString()} FCFA`
                ];
                break;
            default:
                calculationSteps = [`Salaire de base: ${baseSalary.toLocaleString()} FCFA`];
        }
        calculationSteps.forEach(step => {
            doc.text(`• ${step}`, leftMargin + 15, yPos);
            yPos += 14;
        });
        yPos += 10;
        // Ligne de séparation
        doc.moveTo(leftMargin + 15, yPos)
            .lineTo(rightMargin - 15, yPos)
            .lineWidth(1)
            .stroke('#9ca3af');
        yPos += 15;
        // Tableau des montants finaux
        const amounts = [
            { label: 'Salaire brut', value: payslip.grossSalary },
            { label: 'Déductions', value: payslip.deductions, negative: true },
        ];
        if (payslip.bonuses > 0) {
            amounts.push({ label: 'Bonus', value: payslip.bonuses });
        }
        amounts.push({ label: 'Salaire net', value: payslip.netSalary });
        amounts.forEach((item, index) => {
            const isLast = index === amounts.length - 1;
            if (isLast) {
                // Ligne de séparation avant le total
                yPos += 3;
                doc.moveTo(leftMargin + 15, yPos)
                    .lineTo(rightMargin - 15, yPos)
                    .lineWidth(2)
                    .stroke('#2563eb');
                yPos += 12;
                doc.fillColor('#2563eb').fontSize(11).font('Helvetica-Bold');
            }
            else {
                doc.fillColor('#1e293b').fontSize(9).font('Helvetica');
            }
            doc.text(item.label, leftMargin + 15, yPos);
            const valueText = `${item.negative ? '-' : ''}${Number(item.value).toLocaleString()} FCFA`;
            doc.text(valueText, leftMargin + 15, yPos, { align: 'right', width: contentWidth - 30 });
            yPos += isLast ? 18 : 16;
        });
        yPos += 15;
        // ========== PIED DE PAGE ==========
        doc.fillColor('#64748b')
            .fontSize(9)
            .font('Helvetica')
            .text('Ce bulletin de paie est établi conformément aux dispositions légales en vigueur.', leftMargin, yPos, { align: 'center', width: contentWidth });
        doc.fillColor('#94a3b8')
            .fontSize(8)
            .text('Document généré automatiquement - Conservez ce document pour vos archives.', leftMargin, yPos + 14, { align: 'center', width: contentWidth });
        doc.fillColor('#cbd5e1')
            .fontSize(7)
            .text(`Document généré le ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}`, leftMargin, yPos + 30, { align: 'center', width: contentWidth });
        doc.end();
        return new Promise((resolve, reject) => {
            writeStream.on('finish', () => {
                resolve(filePath);
            });
            writeStream.on('error', (error) => {
                reject(error);
            });
        });
    }
    async generateReceipt(payment) {
        const doc = new PDFDocument({
            margin: 50,
            size: 'A4'
        });
        const fileName = `receipt_${payment.id}.pdf`;
        const filePath = `uploads/${fileName}`;
        const writeStream = fs.createWriteStream(filePath);
        doc.pipe(writeStream);
        const pageWidth = doc.page.width;
        const leftMargin = 50;
        const rightMargin = pageWidth - 50;
        const contentWidth = rightMargin - leftMargin;
        // ========== EN-TÊTE AVEC BANDEAU BLEU ==========
        doc.rect(0, 0, pageWidth, 120)
            .fill('#2563eb');
        doc.fillColor('#ffffff')
            .fontSize(28)
            .font('Helvetica-Bold')
            .text('RECU DE PAIEMENT', leftMargin, 35, { align: 'center', width: contentWidth });
        doc.fillColor('#e0e7ff')
            .fontSize(11)
            .font('Helvetica')
            .text(`No ${payment.id}`, leftMargin, 75, { align: 'center', width: contentWidth });
        doc.fontSize(10)
            .text(`Emis le ${new Date(payment.paymentDate || payment.createdAt).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })}`, leftMargin, 92, { align: 'center', width: contentWidth });
        let yPos = 140;
        // ========== INFORMATIONS ENTREPRISE ==========
        if (payment.payslip?.payRun?.company) {
            const company = payment.payslip.payRun.company;
            // Fond de l'encadré
            doc.roundedRect(leftMargin, yPos, contentWidth, 95, 5)
                .fill('#f1f5f9');
            // Bordure de l'encadré
            doc.roundedRect(leftMargin, yPos, contentWidth, 95, 5)
                .lineWidth(2)
                .stroke('#cbd5e1');
            yPos += 15;
            doc.fillColor('#2563eb')
                .fontSize(12)
                .font('Helvetica-Bold')
                .text('ENTREPRISE', leftMargin + 15, yPos);
            yPos += 20;
            doc.fillColor('#1e293b')
                .fontSize(11)
                .font('Helvetica-Bold')
                .text(company.name, leftMargin + 15, yPos);
            yPos += 18;
            doc.fillColor('#64748b')
                .fontSize(9)
                .font('Helvetica');
            if (company.address) {
                doc.text(`Adresse: ${company.address}`, leftMargin + 15, yPos);
                yPos += 12;
            }
            if (company.phone) {
                doc.text(`Tel: ${company.phone}`, leftMargin + 15, yPos);
                yPos += 12;
            }
            if (company.email) {
                doc.text(`Email: ${company.email}`, leftMargin + 15, yPos);
            }
            yPos += 25;
        }
        // ========== SECTION BÉNÉFICIAIRE ET CAISSIER ==========
        const columnWidth = (contentWidth - 20) / 2;
        const leftColumn = leftMargin;
        const rightColumn = leftMargin + columnWidth + 20;
        // Bénéficiaire (gauche)
        if (payment.payslip?.employee) {
            const employee = payment.payslip.employee;
            const boxHeight = 110;
            // Fond jaune
            doc.roundedRect(leftColumn, yPos, columnWidth, boxHeight, 5)
                .fill('#fef9c3');
            // Bordure jaune
            doc.roundedRect(leftColumn, yPos, columnWidth, boxHeight, 5)
                .lineWidth(2)
                .stroke('#eab308');
            doc.fillColor('#92400e')
                .fontSize(11)
                .font('Helvetica-Bold')
                .text('BENEFICIAIRE', leftColumn + 10, yPos + 12);
            doc.fillColor('#1e293b')
                .fontSize(10)
                .font('Helvetica-Bold')
                .text(`${employee.firstName} ${employee.lastName}`, leftColumn + 10, yPos + 32, { width: columnWidth - 20 });
            let empYPos = yPos + 50;
            doc.fillColor('#64748b')
                .fontSize(8)
                .font('Helvetica');
            if (employee.position) {
                doc.text(`Poste: ${employee.position}`, leftColumn + 10, empYPos);
                empYPos += 11;
            }
            if (employee.email) {
                doc.text(`Email: ${employee.email}`, leftColumn + 10, empYPos, { width: columnWidth - 20 });
                empYPos += 11;
            }
            if (employee.phone) {
                doc.text(`Tel: ${employee.phone}`, leftColumn + 10, empYPos);
            }
        }
        // Caissier (droite)
        if (payment.creator) {
            const cashier = payment.creator;
            const boxHeight = 110;
            // Fond bleu clair
            doc.roundedRect(rightColumn, yPos, columnWidth, boxHeight, 5)
                .fill('#dbeafe');
            // Bordure bleue
            doc.roundedRect(rightColumn, yPos, columnWidth, boxHeight, 5)
                .lineWidth(2)
                .stroke('#3b82f6');
            doc.fillColor('#1e40af')
                .fontSize(11)
                .font('Helvetica-Bold')
                .text('CAISSIER', rightColumn + 10, yPos + 12);
            doc.fillColor('#1e293b')
                .fontSize(10)
                .font('Helvetica-Bold')
                .text(`${cashier.firstName} ${cashier.lastName}`, rightColumn + 10, yPos + 32, { width: columnWidth - 20 });
            let cashYPos = yPos + 50;
            doc.fillColor('#64748b')
                .fontSize(8)
                .font('Helvetica');
            if (cashier.email) {
                doc.text(`Email: ${cashier.email}`, rightColumn + 10, cashYPos, { width: columnWidth - 20 });
            }
        }
        yPos += 130;
        // ========== DÉTAILS DU PAIEMENT ==========
        if (payment.payslip) {
            // Fond vert
            doc.roundedRect(leftMargin, yPos, contentWidth, 145, 5)
                .fill('#dcfce7');
            // Bordure verte
            doc.roundedRect(leftMargin, yPos, contentWidth, 145, 5)
                .lineWidth(2)
                .stroke('#4ade80');
            yPos += 15;
            doc.fillColor('#166534')
                .fontSize(12)
                .font('Helvetica-Bold')
                .text('DETAILS DU PAIEMENT', leftMargin + 15, yPos);
            yPos += 22;
            doc.fillColor('#64748b')
                .fontSize(9)
                .font('Helvetica')
                .text(`Periode: ${new Date(payment.payslip.payRun?.startDate).toLocaleDateString('fr-FR')} au ${new Date(payment.payslip.payRun?.endDate).toLocaleDateString('fr-FR')}`, leftMargin + 15, yPos);
            yPos += 20;
            // Ligne de séparation
            doc.moveTo(leftMargin + 15, yPos)
                .lineTo(rightMargin - 15, yPos)
                .lineWidth(1)
                .stroke('#9ca3af');
            yPos += 15;
            // Tableau des montants
            const amounts = [
                { label: 'Salaire brut', value: payment.payslip.grossSalary },
                { label: 'Deductions', value: payment.payslip.deductions, negative: true },
            ];
            if (payment.payslip.bonuses > 0) {
                amounts.push({ label: 'Bonus', value: payment.payslip.bonuses });
            }
            amounts.push({ label: 'Salaire net', value: payment.payslip.netSalary });
            amounts.forEach((item, index) => {
                const isLast = index === amounts.length - 1;
                if (isLast) {
                    // Ligne de séparation avant le total
                    yPos += 3;
                    doc.moveTo(leftMargin + 15, yPos)
                        .lineTo(rightMargin - 15, yPos)
                        .lineWidth(2)
                        .stroke('#10b981');
                    yPos += 12;
                    doc.fillColor('#166534').fontSize(11).font('Helvetica-Bold');
                }
                else {
                    doc.fillColor('#1e293b').fontSize(9).font('Helvetica');
                }
                doc.text(item.label, leftMargin + 15, yPos);
                const valueText = `${item.negative ? '-' : ''}${Number(item.value).toLocaleString()} FCFA`;
                doc.text(valueText, leftMargin + 15, yPos, { align: 'right', width: contentWidth - 30 });
                yPos += isLast ? 18 : 16;
            });
        }
        yPos += 15;
        // ========== MONTANT PAYÉ ==========
        doc.roundedRect(leftMargin, yPos, contentWidth, 75, 5)
            .fill('#10b981');
        doc.fillColor('#ffffff')
            .fontSize(12)
            .font('Helvetica')
            .text('MONTANT PAYE', leftMargin, yPos + 18, { align: 'center', width: contentWidth });
        doc.fontSize(26)
            .font('Helvetica-Bold')
            .text(`${Number(payment.amount)} FCFA`, leftMargin, yPos + 38, { align: 'center', width: contentWidth });
        yPos += 90;
        // ========== MÉTHODE ET STATUT ==========
        const infoBoxWidth = (contentWidth - 15) / 2;
        // Méthode de paiement
        doc.roundedRect(leftMargin, yPos, infoBoxWidth, 55, 5)
            .fill('#dbeafe');
        doc.roundedRect(leftMargin, yPos, infoBoxWidth, 55, 5)
            .lineWidth(2)
            .stroke('#60a5fa');
        doc.fillColor('#64748b')
            .fontSize(8)
            .font('Helvetica')
            .text('METHODE DE PAIEMENT', leftMargin + 10, yPos + 12);
        doc.fillColor('#1e40af')
            .fontSize(11)
            .font('Helvetica-Bold')
            .text(this.getPaymentMethodLabel(payment.method), leftMargin + 10, yPos + 30, { width: infoBoxWidth - 20 });
        // Statut
        const status = payment.payslip?.status || 'PAYE_PARTIEL';
        const statusColor = status === 'PAYE_TOTAL' ? '#10b981' : status === 'PAYE_PARTIEL' ? '#f59e0b' : '#ef4444';
        const statusBg = status === 'PAYE_TOTAL' ? '#d1fae5' : '#fef3c7';
        const statusBorder = status === 'PAYE_TOTAL' ? '#34d399' : '#fbbf24';
        doc.roundedRect(leftMargin + infoBoxWidth + 15, yPos, infoBoxWidth, 55, 5)
            .fill(statusBg);
        doc.roundedRect(leftMargin + infoBoxWidth + 15, yPos, infoBoxWidth, 55, 5)
            .lineWidth(2)
            .stroke(statusBorder);
        doc.fillColor('#64748b')
            .fontSize(8)
            .font('Helvetica')
            .text('STATUT DU PAIEMENT', leftMargin + infoBoxWidth + 25, yPos + 12);
        doc.fillColor(statusColor)
            .fontSize(11)
            .font('Helvetica-Bold')
            .text(this.getPaymentStatusLabel(status), leftMargin + infoBoxWidth + 25, yPos + 30, { width: infoBoxWidth - 20 });
        yPos += 75;
        // ========== PIED DE PAGE ==========
        doc.fillColor('#64748b')
            .fontSize(9)
            .font('Helvetica')
            .text('Ce recu certifie que le paiement mentionne ci-dessus a ete effectue.', leftMargin, yPos, { align: 'center', width: contentWidth });
        doc.fillColor('#94a3b8')
            .fontSize(8)
            .text('Conservez ce document comme preuve de paiement.', leftMargin, yPos + 14, { align: 'center', width: contentWidth });
        doc.fillColor('#cbd5e1')
            .fontSize(7)
            .text(`Document genere le ${new Date().toLocaleDateString('fr-FR')} a ${new Date().toLocaleTimeString('fr-FR')}`, leftMargin, yPos + 30, { align: 'center', width: contentWidth });
        doc.end();
        return new Promise((resolve, reject) => {
            writeStream.on('finish', () => {
                resolve(filePath);
            });
            writeStream.on('error', (error) => {
                reject(error);
            });
        });
    }
    getPaymentMethodLabel(method) {
        const methods = {
            'ESPECES': 'Especes',
            'VIREMENT_BANCAIRE': 'Virement bancaire',
            'CHEQUE': 'Cheque',
            'ORANGE_MONEY': 'Orange Money',
            'WAVE': 'Wave',
            'FREE_MONEY': 'Free Money',
            'AUTRE': 'Autre'
        };
        return methods[method] || method;
    }
    getPaymentStatusLabel(status) {
        const statuses = {
            'PAYE_TOTAL': 'Paye integralement',
            'PAYE_PARTIEL': 'Paiement partiel',
            'NON_PAYE': 'Non paye'
        };
        return statuses[status] || status;
    }
    getContractTypeLabel(contractType) {
        const types = {
            'JOURNALIER': 'Journalier',
            'SALAIRE_FIXE': 'Salaire fixe',
            'HONORAIRE': 'Honoraire',
            'CDD': 'CDD',
            'CDI': 'CDI',
            'STAGE': 'Stage',
            'FREELANCE': 'Freelance'
        };
        return types[contractType] || contractType;
    }
}
export default new PDFUtil();
//# sourceMappingURL=pdf.util.js.map