import prisma from '../prisma/client';
class CompanyRepository {
    async create(data) {
        return await prisma.company.create({ data });
    }
    async findAll(page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [companies, total] = await Promise.all([
            prisma.company.findMany({
                where: { isActive: true },
                include: { users: true, employees: true, payRuns: true },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma.company.count({
                where: { isActive: true }
            })
        ]);
        return {
            companies,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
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