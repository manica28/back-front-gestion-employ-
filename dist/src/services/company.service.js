import companyRepository from '../repositories/company.repository';
class CompanyService {
    async createCompany(data) {
        // Validation
        if (!data.name) {
            throw new Error('Nom requis');
        }
        return await companyRepository.create(data);
    }
    async getCompanies() {
        return await companyRepository.findAll();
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
}
export default new CompanyService();
//# sourceMappingURL=company.service.js.map