import companyRepository from '../repositories/company.repository';
import userRepository from '../repositories/user.repository';
import employeeRepository from '../repositories/employee.repository';
class CompanyService {
    async createCompany(data) {
        // Validation
        if (!data.name) {
            throw new Error('Nom requis');
        }
        return await companyRepository.create(data);
    }
    async getCompanies(page = 1, limit = 10) {
        return await companyRepository.findAll(page, limit);
    }
    async getCompanyById(id) {
        const company = await companyRepository.findById(id);
        if (!company) {
            throw new Error('Entreprise non trouvée');
        }
        return company;
    }
    async updateCompany(id, data) {
        return await companyRepository.update(id, data);
    }
    async deleteCompany(id) {
        return await companyRepository.delete(id);
    }
    async getCompanyUsers(companyId) {
        return await userRepository.findByCompany(companyId);
    }
    async getAllEmployees(page = 1, limit = 10) {
        return await employeeRepository.findAllWithCompany(page, limit);
    }
}
export default new CompanyService();
//# sourceMappingURL=company.service.js.map