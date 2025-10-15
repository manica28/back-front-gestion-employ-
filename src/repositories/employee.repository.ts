import prisma from '../prisma/client';

class EmployeeRepository {
  async create(data: any) {
    return await prisma.employee.create({ data });
  }

  async findAll(companyId: string) {
    return await prisma.employee.findMany({
      where: { companyId, isActive: true },
      include: { company: true, attendances: true, payslips: true }
    });
  }

  async findById(id: string) {
    return await prisma.employee.findUnique({
      where: { id },
      include: { company: true, attendances: true, payslips: true }
    });
  }

  async findByEmail(email: string) {
    return await prisma.employee.findUnique({
      where: { email }
    });
  }

  async update(id: string, data: any) {
    return await prisma.employee.update({
      where: { id },
      data
    });
  }

  async delete(id: string) {
    return await prisma.employee.update({
      where: { id },
      data: { isActive: false }
    });
  }

  async findByCompanyAndStatus(companyId: string, isActive: boolean) {
    return await prisma.employee.findMany({
      where: { companyId, isActive }
    });
  }

  async findAllWithCompany(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const [employees, total] = await Promise.all([
      prisma.employee.findMany({
        where: { isActive: true },
        include: { company: true },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.employee.count({
        where: { isActive: true }
      })
    ]);

    return {
      employees,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  }
}

export default new EmployeeRepository();