import prisma from '../prisma/client';
class EmployeeRepository {
    async create(data) {
        return await prisma.employee.create({ data });
    }
    async findAll(companyId) {
        return await prisma.employee.findMany({
            where: { companyId, isActive: true },
            include: { company: true, attendances: true, payslips: true }
        });
    }
    async findById(id) {
        return await prisma.employee.findUnique({
            where: { id },
            include: { company: true, attendances: true, payslips: true }
        });
    }
    async findByEmail(email) {
        return await prisma.employee.findUnique({
            where: { email }
        });
    }
    async update(id, data) {
        return await prisma.employee.update({
            where: { id },
            data
        });
    }
    async delete(id) {
        return await prisma.employee.update({
            where: { id },
            data: { isActive: false }
        });
    }
    async findByCompanyAndStatus(companyId, isActive) {
        return await prisma.employee.findMany({
            where: { companyId, isActive }
        });
    }
    async findAllWithCompany(page = 1, limit = 10) {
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
//# sourceMappingURL=employee.repository.js.map