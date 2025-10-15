import prisma from '../prisma/client';

class PayrollRepository {
  // PayRun
  async createCycle(data: any) {
    return await prisma.payRun.create({ data });
  }

  async findCyclesByCompany(companyId: string) {
    return await prisma.payRun.findMany({
      where: { companyId },
      include: { payslips: true }
    });
  }

  async findCycleById(id: string) {
    return await prisma.payRun.findUnique({
      where: { id },
      include: {
        payslips: true,
        company: true
      }
    });
  }

  async updateCycle(id: string, data: any) {
    return await prisma.payRun.update({
      where: { id },
      data
    });
  }

  // Payslip
  async createPayslip(data: any) {
    return await prisma.payslip.create({ data });
  }

  async findPayslipsByEmployee(employeeId: string) {
    return await prisma.payslip.findMany({
      where: { employeeId },
      include: { payRun: true, payments: true }
    });
  }

  async findPayslipById(id: string) {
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

  async updatePayslip(id: string, data: any) {
    return await prisma.payslip.update({
      where: { id },
      data
    });
  }

  // Payment
  async createPayment(data: any) {
    return await prisma.payment.create({ data });
  }

  async findPaymentsByPayslip(payslipId: string) {
    return await prisma.payment.findMany({
      where: { payslipId }
    });
  }

  async findPayslipsByPayRun(payRunId: string) {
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

  async getCompanyPayments(companyId: string) {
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

  async getCompanyPayslips(companyId: string) {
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