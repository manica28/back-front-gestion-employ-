import companyAccessRequestService from '../services/companyAccessRequest.service';
class CompanyAccessRequestController {
    async createRequest(req, res) {
        try {
            const { id } = req.params;
            const { message } = req.body;
            const requesterId = req.user.id;
            if (!id) {
                return res.status(400).json({ error: 'ID de l\'entreprise cible requis' });
            }
            const request = await companyAccessRequestService.createRequest(requesterId, id, message);
            res.status(201).json(request);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async getOutgoingRequests(req, res) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const requesterId = req.user.id;
            // Validation des paramètres
            if (page < 1 || limit < 1 || limit > 100) {
                return res.status(400).json({ error: 'Paramètres de pagination invalides' });
            }
            const result = await companyAccessRequestService.getOutgoingRequests(requesterId, page, limit);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async getIncomingRequests(req, res) {
        try {
            const { id } = req.params;
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const userId = req.user.id;
            if (!id) {
                return res.status(400).json({ error: 'ID de l\'entreprise requis' });
            }
            // Validation des paramètres
            if (page < 1 || limit < 1 || limit > 100) {
                return res.status(400).json({ error: 'Paramètres de pagination invalides' });
            }
            const result = await companyAccessRequestService.getIncomingRequests(id, userId, page, limit);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async updateRequest(req, res) {
        try {
            const { companyId, requestId } = req.params;
            const { action, message } = req.body;
            const responderId = req.user.id;
            if (!companyId) {
                return res.status(400).json({ error: 'ID de l\'entreprise requis' });
            }
            if (!requestId) {
                return res.status(400).json({ error: 'ID de la demande requis' });
            }
            if (!action || (action !== 'approve' && action !== 'deny')) {
                return res.status(400).json({ error: 'Action requise: "approve" ou "deny"' });
            }
            const request = await companyAccessRequestService.updateRequest(requestId, responderId, action, message);
            res.json(request);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async getRequestById(req, res) {
        try {
            const { id } = req.params;
            if (!id) {
                return res.status(400).json({ error: 'ID de la demande requis' });
            }
            const request = await companyAccessRequestService.getRequestById(id);
            res.json(request);
        }
        catch (error) {
            res.status(404).json({ error: error.message });
        }
    }
    async getCompaniesForAccessRequest(req, res) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const userId = req.user.id;
            // Validation des paramètres
            if (page < 1 || limit < 1 || limit > 100) {
                return res.status(400).json({ error: 'Paramètres de pagination invalides' });
            }
            const result = await companyAccessRequestService.getCompaniesForAccessRequest(userId, page, limit);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
export default new CompanyAccessRequestController();
//# sourceMappingURL=companyAccessRequest.controller.js.map