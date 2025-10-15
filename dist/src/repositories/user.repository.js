import prisma from '../prisma/client';
class UserRepository {
    async create(data) {
        return await prisma.user.create({ data });
    }
    async findByEmail(email) {
        return await prisma.user.findUnique({
            where: { email },
            include: { company: true }
        });
    }
    async findById(id) {
        return await prisma.user.findUnique({
            where: { id },
            include: { company: true }
        });
    }
    async findByCompany(companyId) {
        return await prisma.user.findMany({
            where: { companyId }
        });
    }
    async update(id, data) {
        return await prisma.user.update({
            where: { id },
            data
        });
    }
    async delete(id) {
        return await prisma.user.delete({
            where: { id }
        });
    }
}
export default new UserRepository();
//# sourceMappingURL=user.repository.js.map