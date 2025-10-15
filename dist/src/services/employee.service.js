import employeeRepository from '../repositories/employee.repository';
import payrollRepository from '../repositories/payroll.repository';
class EmployeeService {
    async createEmployee(data) {
        // Validation business
        if (!data.firstName || !data.lastName || !data.companyId) {
            throw new Error('Données invalides');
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
        // Pour JOURNALIER et HONORAIRE, ne compter que les jours PRESENT
        const employee = await employeeRepository.findById(employeeId);
        if (!employee)
            return 0;
        const attendances = employee.attendances || [];
        let workedDays = 0;
        if (employee.contractType === 'JOURNALIER' || employee.contractType === 'HONORAIRE') {
            // Ne compter que les jours marqués comme PRESENT
            workedDays = attendances.filter((entry) => entry.date >= startDate && entry.date <= endDate && entry.status === 'PRESENT').length;
        }
        else {
            // Pour autres contrats, compter tous les jours avec heures > 0
            workedDays = attendances.filter((entry) => entry.date >= startDate && entry.date <= endDate && entry.hoursWorked > 0).length;
        }
        return workedDays;
    }
    async generatePayslip(employeeId, payrollCycleId, grossSalary, deductions, bonuses) {
        const netSalary = grossSalary - deductions + bonuses;
        const data = {
            employeeId,
            payrollCycleId,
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