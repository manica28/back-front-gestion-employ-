import express from 'express';
import companyAccessRequestController from '../controllers/companyAccessRequest.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { authorizationMiddleware } from '../middlewares/authorization.middleware';
import { Role } from '../types/enums/enumerations';
const router = express.Router();
// Get access requests for a company
router.get('/:id/access-requests', authMiddleware, authorizationMiddleware([Role.ADMIN]), companyAccessRequestController.getIncomingRequests);
// Create a new access request for a company
router.post('/:id/access-requests', authMiddleware, authorizationMiddleware([Role.ADMIN, Role.CAISSIER]), companyAccessRequestController.createRequest);
// Update a request (approve/deny)
router.patch('/access-requests/:companyId/:requestId', authMiddleware, authorizationMiddleware([Role.ADMIN]), companyAccessRequestController.updateRequest);
// Get outgoing access requests
router.get('/access-requests/outgoing', authMiddleware, authorizationMiddleware([Role.ADMIN, Role.CAISSIER]), companyAccessRequestController.getOutgoingRequests);
// Get available companies for access requests
router.get('/access-requests/companies', authMiddleware, authorizationMiddleware([Role.ADMIN, Role.CAISSIER]), companyAccessRequestController.getCompaniesForAccessRequest);
export default router;
//# sourceMappingURL=companyAccessRequest.routes.js.map