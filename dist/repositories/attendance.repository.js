import prisma from '../prisma/client';
class AttendanceRepository {
    // Helper method to normalize date to UTC date-only
    normalizeToUTCDate(date) {
        return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
    }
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
        // Use exact date equality for precise matching of attendance records
        const normalizedDate = this.normalizeToUTCDate(date);
        return await prisma.attendance.findFirst({
            where: {
                employeeId,
                date: { equals: normalizedDate }
            }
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
        const normalizedStartDate = this.normalizeToUTCDate(startDate);
        const normalizedEndDate = this.normalizeToUTCDate(endDate);
        return await prisma.attendance.findMany({
            where: {
                employee: { companyId },
                date: { gte: normalizedStartDate, lte: normalizedEndDate }
            },
            include: { employee: true },
            orderBy: { date: 'asc' }
        });
    }
}
export default new AttendanceRepository();
//# sourceMappingURL=attendance.repository.js.map