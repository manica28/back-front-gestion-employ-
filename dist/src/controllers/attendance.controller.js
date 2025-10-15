import attendanceService from '../services/attendance.service';
class AttendanceController {
    async create(req, res) {
        try {
            const attendance = await attendanceService.createAttendance(req.body);
            res.status(201).json(attendance);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async getByEmployee(req, res) {
        try {
            const { employeeId } = req.params;
            if (!employeeId)
                return res.status(400).json({ error: 'employeeId requis' });
            const attendances = await attendanceService.getAttendancesByEmployee(employeeId);
            res.json(attendances);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async getByCompany(req, res) {
        try {
            const { companyId } = req.params;
            if (!companyId)
                return res.status(400).json({ error: 'companyId requis' });
            const { startDate, endDate } = req.query;
            const attendances = await attendanceService.getAttendancesByCompany(companyId, startDate ? new Date(startDate) : undefined, endDate ? new Date(endDate) : undefined);
            res.json(attendances);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async update(req, res) {
        try {
            const { id } = req.params;
            if (!id)
                return res.status(400).json({ error: 'ID requis' });
            const attendance = await attendanceService.updateAttendance(id, req.body);
            res.json(attendance);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async delete(req, res) {
        try {
            const { id } = req.params;
            if (!id)
                return res.status(400).json({ error: 'ID requis' });
            await attendanceService.deleteAttendance(id);
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async mark(req, res) {
        try {
            const { employeeId, date, status, hoursWorked } = req.body;
            if (!employeeId || !date || !status)
                return res.status(400).json({ error: 'Données incomplètes' });
            const attendance = await attendanceService.markAttendance(employeeId, new Date(date), status, hoursWorked);
            res.json(attendance);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
export default new AttendanceController();
//# sourceMappingURL=attendance.controller.js.map