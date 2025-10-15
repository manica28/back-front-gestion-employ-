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
            include: {
                payslips: true,
                company: true
            }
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
            include: {
                employee: true,
                payRun: {
                    include: { company: true }
                },
                payments: true
            }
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
    async findPayslipsByPayRun(payRunId) {
        return await prisma.payslip.findMany({
            where: { payRunId },
            include: {
                employee: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        position: true,
                        email: true,
                        phone: true,
                        address: true,
                        contractType: true,
                        salary: true,
                        createdAt: true
                    }
                },
                payRun: {
                    include: { company: true }
                },
                payments: true
            }
        });
    }
    async getCompanyPayments(companyId) {
        return await prisma.payment.findMany({
            where: {
                payslip: {
                    payRun: {
                        companyId
                    }
                }
            },
            include: {
                payslip: {
                    include: {
                        employee: {
                            select: {
                                id: true,
                                firstName: true,
                                lastName: true
                            }
                        }
                    }
                }
            }
        });
    }
    async getCompanyPayslips(companyId) {
        return await prisma.payslip.findMany({
            where: {
                payRun: {
                    companyId
                }
            },
            include: {
                employee: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        position: true
                    }
                },
                payRun: {
                    select: {
                        id: true,
                        name: true,
                        startDate: true,
                        endDate: true
                    }
                },
                payments: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    }
}
export default new PayrollRepository();
//# sourceMappingURL=payroll.repository.js.map