import payrollService from '../services/payroll.service';
class PayrollController {
    async createCycle(req, res) {
        try {
            const cycle = await payrollService.createPayrollCycle(req.body);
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
            const { payslipId, amount } = req.body;
            const payment = await payrollService.createPayment(payslipId, amount);
            res.status(201).json(payment);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
export default new PayrollController();
//# sourceMappingURL=payroll.controller.js.map