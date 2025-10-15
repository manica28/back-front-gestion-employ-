import attendanceRepository from '../repositories/attendance.repository';
class AttendanceService {
    // Helper method to normalize date to UTC date-only
    normalizeToUTCDate(date) {
        return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
    }
    async createAttendance(data) {
        // Validation
        if (!data.employeeId || !data.date || !data.status) {
            throw new Error('Données invalides');
        }
        // Convertir la date string en objet Date si nécessaire et normaliser à date-only UTC
        const dateObj = typeof data.date === 'string' ? new Date(data.date) : data.date;
        const dateOnly = this.normalizeToUTCDate(dateObj);
        const attendanceData = {
            ...data,
            date: dateOnly
        };
        return await attendanceRepository.create(attendanceData);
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
        const now = new Date();
        const start = startDate ? this.normalizeToUTCDate(startDate) : new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
        const end = endDate ? this.normalizeToUTCDate(endDate) : new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 23, 59, 59, 999));
        return await attendanceRepository.findByCompanyAndDateRange(companyId, start, end);
    }
    async markAttendance(employeeId, date, status, hoursWorked, checkIn, checkOut, notes) {
        const normalizedDate = this.normalizeToUTCDate(date);
        const existing = await attendanceRepository.findByEmployeeAndDate(employeeId, normalizedDate);
        // Calcul automatique des heures travaillées si checkIn et checkOut sont fournis
        let calculatedHours = hoursWorked;
        if (checkIn && checkOut && !hoursWorked) {
            const start = new Date(`1970-01-01T${checkIn}`);
            const end = new Date(`1970-01-01T${checkOut}`);
            calculatedHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60); // Convertir en heures
        }
        const data = {
            status,
            hoursWorked: calculatedHours || 0,
            checkIn,
            checkOut,
            notes
        };
        if (existing) {
            return await attendanceRepository.update(existing.id, data);
        }
        else {
            return await attendanceRepository.create({
                employeeId,
                date: normalizedDate,
                ...data
            });
        }
    }
    // Méthode pour pointer l'entrée
    async checkIn(employeeId, date) {
        const attendanceDate = date || new Date();
        const normalizedDate = this.normalizeToUTCDate(attendanceDate);
        const timeString = attendanceDate.toISOString().slice(11, 16); // HH:MM format from UTC
        // Vérifier s'il y a déjà un pointage aujourd'hui
        const existing = await attendanceRepository.findByEmployeeAndDate(employeeId, normalizedDate);
        if (existing && existing.checkIn) {
            throw new Error('Déjà pointé entrée aujourd\'hui');
        }
        if (existing) {
            // Mettre à jour le checkIn si pas encore défini
            return await attendanceRepository.update(existing.id, {
                checkIn: timeString
            });
        }
        // Créer un nouveau pointage
        return await this.markAttendance(employeeId, normalizedDate, 'PRESENT', undefined, timeString, undefined);
    }
    // Méthode pour pointer la sortie
    async checkOut(employeeId, date) {
        const attendanceDate = date || new Date();
        const normalizedDate = this.normalizeToUTCDate(attendanceDate);
        const timeString = attendanceDate.toISOString().slice(11, 16); // HH:MM format from UTC
        // Chercher le pointage d'aujourd'hui
        const existing = await attendanceRepository.findByEmployeeAndDate(employeeId, normalizedDate);
        if (!existing || !existing.checkIn) {
            throw new Error('Aucune entrée enregistrée pour aujourd\'hui');
        }
        if (existing.checkOut) {
            throw new Error('Déjà pointé sortie aujourd\'hui');
        }
        // Calculer les heures travaillées
        const start = new Date(`1970-01-01T${existing.checkIn}:00Z`);
        const end = new Date(`1970-01-01T${timeString}:00Z`);
        const hoursWorked = Math.max(0, (end.getTime() - start.getTime()) / (1000 * 60 * 60));
        // Mettre à jour le checkOut
        return await attendanceRepository.update(existing.id, {
            checkOut: timeString,
            hoursWorked
        });
    }
}
export default new AttendanceService();
//# sourceMappingURL=attendance.service.js.map