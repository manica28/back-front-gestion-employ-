import attendanceRepository from '../repositories/attendance.repository';
class AttendanceService {
    async createAttendance(data) {
        // Validation
        if (!data.employeeId || !data.date || !data.status) {
            throw new Error('Données invalides');
        }
        return await attendanceRepository.create(data);
    }
    async getAttendancesByEmployee(employeeId) {
        return await attendanceRepository.findByEmployee(employeeId);
    }
    async updateAttendance(id, data) {
        return await attendanceRepository.update(id, data);
    }
    async deleteAttendance(id) {
        return await attendanceRepository.delete(id);
    }
    async getAttendancesByCompany(companyId, startDate, endDate) {
        const start = startDate || new Date(new Date().getFullYear(), new Date().getMonth(), 1);
        const end = endDate || new Date();
        return await attendanceRepository.findByCompanyAndDateRange(companyId, start, end);
    }
    async markAttendance(employeeId, date, status, hoursWorked) {
        const existing = await attendanceRepository.findByEmployeeAndDate(employeeId, date);
        if (existing) {
            return await attendanceRepository.update(existing.id, { status, hoursWorked: hoursWorked || 0 });
        }
        else {
            return await attendanceRepository.create({ employeeId, date, status, hoursWorked: hoursWorked || 0 });
        }
    }
}
export default new AttendanceService();
//# sourceMappingURL=attendance.service.js.map