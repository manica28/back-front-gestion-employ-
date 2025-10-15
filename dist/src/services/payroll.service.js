import payrollRepository from '../repositories/payroll.repository';
import employeeService from './employee.service';
class PayrollService {
    async createPayrollCycle(data) {
        return await payrollRepository.createCycle(data);
    }
    async getPayrollCycles(companyId) {
        return await payrollRepository.findCyclesByCompany(companyId);
    }
    async generatePayslipsForCycle(cycleId) {
        const cycle = await payrollRepository.findCycleById(cycleId);
        if (!cycle)
            throw new Error('Cycle non trouvé');
        const employees = await employeeService.getEmployees(cycle.companyId);
        const payslips = [];
        for (const employee of employees) {
            const daysWorked = await employeeService.calculateDaysWorked(employee.id, cycle.startDate, cycle.endDate);
            const grossSalary = (Number(employee.salary) / 30) * daysWorked; // Assuming monthly salary
            const deductions = grossSalary * 0.1; // Example 10%
            const bonuses = 0; // Example
            const payslip = await employeeService.generatePayslip(employee.id, cycleId, grossSalary, deductions, bonuses);
            payslips.push(payslip);
        }
        return payslips;
    }
    async getPayslipsByEmployee(employeeId) {
        return await payrollRepository.findPayslipsByEmployee(employeeId);
    }
    async approvePayslip(id) {
        return await payrollRepository.updatePayslip(id, { isApproved: true });
    }
    async createPayment(payslipId, amount) {
        return await payrollRepository.createPayment({ payslipId, amount });
    }
}
export default new PayrollService();
//# sourceMappingURL=payroll.service.js.map