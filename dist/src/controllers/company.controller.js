import companyService from '../services/company.service';
class CompanyController {
    async create(req, res) {
        try {
            const company = await companyService.createCompany(req.body);
            res.status(201).json(company);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async getAll(req, res) {
        try {
            const companies = await companyService.getCompanies();
            res.json(companies);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async getById(req, res) {
        try {
            const { id } = req.params;
            if (!id)
                return res.status(400).json({ error: 'ID requis' });
            const company = await companyService.getCompanyById(id);
            res.json(company);
        }
        catch (error) {
            res.status(404).json({ error: error.message });
        }
    }
    async update(req, res) {
        try {
            const { id } = req.params;
            if (!id)
                return res.status(400).json({ error: 'ID requis' });
            const company = await companyService.updateCompany(id, req.body);
            res.json(company);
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
            await companyService.deleteCompany(id);
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
export default new CompanyController();
//# sourceMappingURL=company.controller.js.map