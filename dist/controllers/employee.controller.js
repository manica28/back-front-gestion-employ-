import employeeService from '../services/employee.service';
class EmployeeController {
    async create(req, res) {
        try {
            const { companyId } = req.params;
            if (!companyId)
                return res.status(400).json({ error: 'companyId requis' });
            const employeeData = {
                ...req.body,
                companyId
            };
            const employee = await employeeService.createEmployee(employeeData);
            res.status(201).json(employee);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async getAll(req, res) {
        try {
            const { companyId } = req.params;
            if (!companyId)
                return res.status(400).json({ error: 'companyId requis' });
            const employees = await employeeService.getEmployees(companyId);
            res.json(employees);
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
            const employee = await employeeService.getEmployeeById(id);
            res.json(employee);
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
            const employee = await employeeService.updateEmployee(id, req.body);
            res.json(employee);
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
            await employeeService.deleteEmployee(id);
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
export default new EmployeeController();
//# sourceMappingURL=employee.controller.js.map