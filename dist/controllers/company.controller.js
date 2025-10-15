import companyService from '../services/company.service';
import userService from '../services/user.service';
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
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            // Validation des paramètres
            if (page < 1 || limit < 1 || limit > 100) {
                return res.status(400).json({ error: 'Paramètres de pagination invalides' });
            }
            const result = await companyService.getCompanies(page, limit);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async getAllForAccessRequest(req, res) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            // Validation des paramètres
            if (page < 1 || limit < 1 || limit > 100) {
                return res.status(400).json({ error: 'Paramètres de pagination invalides' });
            }
            const result = await companyService.getCompanies(page, limit);
            res.json(result);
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
    async uploadLogo(req, res) {
        try {
            const { id } = req.params;
            if (!id)
                return res.status(400).json({ error: 'ID de compagnie requis' });
            if (!req.file) {
                return res.status(400).json({ error: 'Aucun fichier fourni' });
            }
            const logoPath = `/uploads/${req.file.filename}`;
            const company = await companyService.updateCompany(id, { logo: logoPath });
            res.json({
                message: 'Logo uploadé avec succès',
                company: {
                    id: company.id,
                    name: company.name,
                    logo: company.logo
                }
            });
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async createUser(req, res) {
        try {
            const { companyId } = req.params;
            if (!companyId)
                return res.status(400).json({ error: 'ID de compagnie requis' });
            const userData = { ...req.body, companyId };
            const user = await userService.register(userData);
            res.status(201).json(user);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async getCompanyUsers(req, res) {
        try {
            const { companyId } = req.params;
            if (!companyId)
                return res.status(400).json({ error: 'ID de compagnie requis' });
            const users = await companyService.getCompanyUsers(companyId);
            res.json(users);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async getAllEmployees(req, res) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            // Validation des paramètres
            if (page < 1 || limit < 1 || limit > 100) {
                return res.status(400).json({ error: 'Paramètres de pagination invalides' });
            }
            const result = await companyService.getAllEmployees(page, limit);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
export default new CompanyController();
//# sourceMappingURL=company.controller.js.map