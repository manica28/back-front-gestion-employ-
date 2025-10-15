import payrollService from '../services/payroll.service';
import employeeService from '../services/employee.service';
class PayrollController {
    async createCycle(req, res) {
        try {
            const { companyId } = req.params;
            if (!companyId)
                return res.status(400).json({ error: 'companyId requis' });
            const user = req.user;
            if (!user || !user.id)
                return res.status(401).json({ error: 'Utilisateur non authentifié' });
            const cycleData = {
                name: req.body.name,
                startDate: new Date(req.body.startDate),
                endDate: new Date(req.body.endDate),
                description: req.body.description,
                period: 'MENSUEL',
                companyId,
                createdBy: user.id
            };
            console.log('cycleData:', cycleData);
            const cycle = await payrollService.createPayrollCycle(cycleData);
            res.status(201).json(cycle);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async getCycles(req, res) {
        try {
            const { companyId } = req.params;
            if (!companyId)
                return res.status(400).json({ error: 'companyId requis' });
            const cycles = await payrollService.getPayrollCycles(companyId);
            res.json(cycles);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async generatePayslips(req, res) {
        try {
            const { cycleId } = req.params;
            if (!cycleId)
                return res.status(400).json({ error: 'cycleId requis' });
            const payslips = await payrollService.generatePayslipsForCycle(cycleId);
            res.json(payslips);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async generatePayslipsForPayRun(req, res) {
        try {
            const { companyId, payRunId } = req.params;
            if (!companyId)
                return res.status(400).json({ error: 'companyId requis' });
            if (!payRunId)
                return res.status(400).json({ error: 'payRunId requis' });
            const payslips = await payrollService.generatePayslipsForCycle(payRunId);
            res.json(payslips);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async getPayslipsByEmployee(req, res) {
        try {
            const { employeeId } = req.params;
            if (!employeeId)
                return res.status(400).json({ error: 'employeeId requis' });
            const payslips = await payrollService.getPayslipsByEmployee(employeeId);
            res.json(payslips);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async approvePayslip(req, res) {
        try {
            const { id } = req.params;
            if (!id)
                return res.status(400).json({ error: 'ID requis' });
            const payslip = await payrollService.approvePayslip(id);
            res.json(payslip);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async createPayment(req, res) {
        try {
            console.log('Controller createPayment - START');
            const { payslipId } = req.params;
            const { amount, method } = req.body;
            console.log('Controller createPayment - params:', req.params, 'body:', req.body);
            console.log('Controller createPayment - payslipId:', payslipId, 'amount:', amount, 'method:', method);
            if (!payslipId)
                return res.status(400).json({ error: 'payslipId requis' });
            const user = req.user;
            if (!user || !user.id)
                return res.status(401).json({ error: 'Utilisateur non authentifié' });
            console.log('Controller createPayment - user.id:', user.id, typeof user.id);
            // Validate and parse amount
            const parsedAmount = Number(amount);
            if (isNaN(parsedAmount) || parsedAmount <= 0) {
                return res.status(400).json({ error: 'Montant invalide' });
            }
            // Validate method
            const validMethods = ['ESPECES', 'VIREMENT_BANCAIRE', 'ORANGE_MONEY', 'WAVE', 'FREE_MONEY', 'CHEQUE', 'AUTRE'];
            if (!validMethods.includes(method)) {
                return res.status(400).json({ error: 'Méthode de paiement invalide' });
            }
            console.log('Controller createPayment - calling service with:', payslipId, parsedAmount.toString(), method, user.id);
            const payment = await payrollService.createPayment(payslipId, parsedAmount.toString(), method, user.id);
            console.log('Controller createPayment - payment created:', payment);
            res.status(201).json(payment);
        }
        catch (error) {
            console.error('Controller createPayment error:', error);
            res.status(400).json({ error: error.message });
        }
    }
    async getCompanyPayments(req, res) {
        try {
            const { companyId } = req.params;
            if (!companyId)
                return res.status(400).json({ error: 'companyId requis' });
            const payments = await payrollService.getCompanyPayments(companyId);
            res.json(payments);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async approvePayRun(req, res) {
        try {
            const { payRunId } = req.params;
            const { contractTypeFilter } = req.body; // Optional: array of contract types to filter
            if (!payRunId)
                return res.status(400).json({ error: 'payRunId requis' });
            // Validate contractTypeFilter if provided
            if (contractTypeFilter && !Array.isArray(contractTypeFilter)) {
                return res.status(400).json({ error: 'contractTypeFilter doit être un tableau' });
            }
            const result = await payrollService.approvePayRunWithAllEmployees(payRunId, contractTypeFilter);
            res.json(result);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async closePayRun(req, res) {
        try {
            const { payRunId } = req.params;
            if (!payRunId)
                return res.status(400).json({ error: 'payRunId requis' });
            const payRun = await payrollService.closePayRun(payRunId);
            res.json(payRun);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async getPayRunPayslips(req, res) {
        try {
            const { payRunId } = req.params;
            if (!payRunId)
                return res.status(400).json({ error: 'payRunId requis' });
            const payslips = await payrollService.getPayRunPayslips(payRunId);
            res.json(payslips);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async exportPayRunPayslips(req, res) {
        try {
            const { payRunId } = req.params;
            if (!payRunId)
                return res.status(400).json({ error: 'payRunId requis' });
            // Récupérer tous les bulletins du cycle de paie avec données complètes
            const payslips = await payrollService.getPayRunPayslips(payRunId);
            if (!payslips || payslips.length === 0) {
                return res.status(404).json({ error: 'Aucun bulletin trouvé pour ce cycle de paie' });
            }
            // Générer un PDF combiné pour tous les bulletins
            const PDFUtil = (await import('../utils/pdf.util')).default;
            const pdfBuffers = [];
            for (const payslip of payslips) {
                // Récupérer les données complètes de l'employé avec présences
                const employee = await employeeService.getEmployeeById(payslip.employeeId);
                const attendances = employee.attendances || [];
                // Générer le PDF pour ce bulletin
                const pdfPath = await PDFUtil.generatePayslip(payslip, employee, attendances);
                // Lire le fichier PDF généré
                const fs = await import('fs');
                const pdfBuffer = fs.readFileSync(pdfPath);
                pdfBuffers.push(pdfBuffer);
                // Nettoyer le fichier temporaire
                fs.unlinkSync(pdfPath);
            }
            // Combiner tous les PDFs en un seul (pour simplifier, on retourne le premier pour l'instant)
            // TODO: Implémenter la combinaison de PDFs multiples
            const combinedPdfBuffer = pdfBuffers[0];
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename="bulletins-paie-${payRunId}.pdf"`);
            res.send(combinedPdfBuffer);
        }
        catch (error) {
            console.error('Erreur export bulletins:', error);
            res.status(500).json({ error: error.message });
        }
    }
    async downloadReceipt(req, res) {
        try {
            const { companyId, paymentId } = req.params;
            if (!companyId || !paymentId) {
                return res.status(400).json({ error: 'companyId et paymentId requis' });
            }
            const receipt = await payrollService.generateReceiptPDF(companyId, paymentId);
            if (!receipt) {
                return res.status(404).json({ error: 'Reçu non trouvé' });
            }
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename="recu-${paymentId}.pdf"`);
            res.sendFile(receipt.filePath, { root: process.cwd() });
        }
        catch (error) {
            console.error('Erreur téléchargement reçu:', error);
            res.status(500).json({ error: error.message });
        }
    }
    async getCompanyPayslips(req, res) {
        try {
            const { companyId } = req.params;
            if (!companyId)
                return res.status(400).json({ error: 'companyId requis' });
            const payslips = await payrollService.getCompanyPayslips(companyId);
            res.json(payslips);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async calculateEmployeeSalary(req, res) {
        try {
            const { employeeId } = req.params;
            const { startDate, endDate } = req.query;
            if (!employeeId)
                return res.status(400).json({ error: 'employeeId requis' });
            if (!startDate || !endDate) {
                return res.status(400).json({
                    error: 'Les paramètres startDate et endDate sont requis'
                });
            }
            const result = await payrollService.calculateEmployeeSalary(employeeId, new Date(startDate), new Date(endDate));
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
export default new PayrollController();
//# sourceMappingURL=payroll.controller.js.map