import companyRepository from '../repositories/company.repository';
import userRepository from '../repositories/user.repository';
import employeeRepository from '../repositories/employee.repository';

class CompanyService {
  async createCompany(data: any) {
    // Validation
    if (!data.name) {
      throw new Error('Nom requis');
    }
    return await companyRepository.create(data);
  }

  async getCompanies(page: number = 1, limit: number = 10) {
    return await companyRepository.findAll(page, limit);
  }

  async getCompanyById(id: string) {
    const company = await companyRepository.findById(id);
    if (!company) {
      throw new Error('Entreprise non trouvée');
    }
    return company;
  }

  async updateCompany(id: string, data: any) {
    return await companyRepository.update(id, data);
  }

  async deleteCompany(id: string) {
    return await companyRepository.delete(id);
  }

  async getCompanyUsers(companyId: string) {
    return await userRepository.findByCompany(companyId);
  }

  async getAllEmployees(page: number = 1, limit: number = 10) {
    return await employeeRepository.findAllWithCompany(page, limit);
  }
}

export default new CompanyService();