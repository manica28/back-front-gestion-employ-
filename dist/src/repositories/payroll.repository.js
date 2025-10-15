import prisma from '../prisma/client';
class PayrollRepository {
    // PayRun
    async createCycle(data) {
        return await prisma.payRun.create({ data });
    }
    async findCyclesByCompany(companyId) {
        return await prisma.payRun.findMany({
            where: { companyId },
            include: { payslips: true }
        });
    }
    async findCycleById(id) {
        return await prisma.payRun.findUnique({
            where: { id },
            include: { payslips: true }
        });
    }
    async updateCycle(id, data) {
        return await prisma.payRun.update({
            where: { id },
            data
        });
    }
    // Payslip
    async createPayslip(data) {
        return await prisma.payslip.create({ data });
    }
    async findPayslipsByEmployee(employeeId) {
        return await prisma.payslip.findMany({
            where: { employeeId },
            include: { payRun: true, payments: true }
        });
    }
    async findPayslipById(id) {
        return await prisma.payslip.findUnique({
            where: { id },
            include: { employee: true, payRun: true, payments: true }
        });
    }
    async updatePayslip(id, data) {
        return await prisma.payslip.update({
            where: { id },
            data
        });
    }
    // Payment
    async createPayment(data) {
        return await prisma.payment.create({ data });
    }
    async findPaymentsByPayslip(payslipId) {
        return await prisma.payment.findMany({
            where: { payslipId }
        });
    }
}
export default new PayrollRepository();
//# sourceMappingURL=payroll.repository.js.map