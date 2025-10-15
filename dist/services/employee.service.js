import employeeRepository from '../repositories/employee.repository';
import payrollRepository from '../repositories/payroll.repository';
class EmployeeService {
    async createEmployee(data) {
        // Validation business
        if (!data.firstName || !data.lastName || !data.companyId) {
            throw new Error('Données invalides');
        }
        // Vérifier l'unicité de l'email
        if (data.email) {
            const existingEmployee = await employeeRepository.findByEmail(data.email);
            if (existingEmployee) {
                throw new Error('Un employé avec cet email existe déjà');
            }
        }
        return await employeeRepository.create(data);
    }
    async getEmployees(companyId) {
        return await employeeRepository.findAll(companyId);
    }
    async getEmployeeById(id) {
        const employee = await employeeRepository.findById(id);
        if (!employee) {
            throw new Error('Employé non trouvé');
        }
        return employee;
    }
    async updateEmployee(id, data) {
        // Validation
        return await employeeRepository.update(id, data);
    }
    async deleteEmployee(id) {
        return await employeeRepository.delete(id);
    }
    async calculateDaysWorked(employeeId, startDate, endDate) {
        const employee = await employeeRepository.findById(employeeId);
        if (!employee)
            return 0;
        const attendances = employee.attendances || [];
        if (employee.contractType === 'JOURNALIER') {
            // Pour journaliers : paiement par jour (50,000 FCFA/jour)
            // Si l'employé a pointé (présence enregistrée), on paie 1 jour
            const workedDays = attendances.filter((entry) => entry.date >= startDate && entry.date <= endDate && entry.hoursWorked > 0).length;
            return workedDays; // Retourner le nombre de jours travaillés
        }
        else if (employee.contractType === 'HONORAIRE') {
            // Pour honoraires : cumuler les heures travaillées (flexible)
            const totalHours = attendances
                .filter((entry) => entry.date >= startDate && entry.date <= endDate)
                .reduce((sum, entry) => sum + Number(entry.hoursWorked || 0), 0);
            return totalHours; // Retourner les heures travaillées
        }
        else {
            // Pour autres contrats : compter les jours travaillés
            const workedDays = attendances.filter((entry) => entry.date >= startDate && entry.date <= endDate && entry.hoursWorked > 0).length;
            return workedDays; // Retourner le nombre de jours
        }
    }
    async generatePayslip(employeeId, payRunId, grossSalary, deductions, bonuses) {
        const netSalary = grossSalary - deductions + bonuses;
        const data = {
            employeeId,
            payRunId,
            grossSalary,
            netSalary,
            deductions,
            bonuses
        };
        return await payrollRepository.createPayslip(data);
    }
}
export default new EmployeeService();
//# sourceMappingURL=employee.service.js.map