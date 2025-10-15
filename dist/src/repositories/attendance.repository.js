import prisma from '../prisma/client';
class AttendanceRepository {
    async create(data) {
        return await prisma.attendance.create({ data });
    }
    async findByEmployee(employeeId) {
        return await prisma.attendance.findMany({
            where: { employeeId },
            orderBy: { date: 'desc' }
        });
    }
    async findByEmployeeAndDate(employeeId, date) {
        return await prisma.attendance.findFirst({
            where: { employeeId, date }
        });
    }
    async update(id, data) {
        return await prisma.attendance.update({
            where: { id },
            data
        });
    }
    async delete(id) {
        return await prisma.attendance.delete({
            where: { id }
        });
    }
    async findByCompanyAndDateRange(companyId, startDate, endDate) {
        return await prisma.attendance.findMany({
            where: {
                employee: { companyId },
                date: { gte: startDate, lte: endDate }
            },
            include: { employee: true },
            orderBy: { date: 'asc' }
        });
    }
}
export default new AttendanceRepository();
//# sourceMappingURL=attendance.repository.js.map