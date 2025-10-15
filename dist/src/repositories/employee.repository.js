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
}
export default new EmployeeRepository();
//# sourceMappingURL=employee.repository.js.map