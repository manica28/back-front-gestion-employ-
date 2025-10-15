import prisma from '../prisma/client';
class CompanyRepository {
    async create(data) {
        return await prisma.company.create({ data });
    }
    async findAll() {
        return await prisma.company.findMany({
            include: { users: true, employees: true, payRuns: true }
        });
    }
    async findById(id) {
        return await prisma.company.findUnique({
            where: { id },
            include: { users: true, employees: true, payRuns: true }
        });
    }
    async update(id, data) {
        return await prisma.company.update({
            where: { id },
            data
        });
    }
    async delete(id) {
        return await prisma.company.update({
            where: { id },
            data: { isActive: false }
        });
    }
}
export default new CompanyRepository();
//# sourceMappingURL=company.repository.js.map