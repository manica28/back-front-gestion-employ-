import type { Request, Response } from 'express';
import employeeService from '../services/employee.service';

class EmployeeController {
  async create(req: Request, res: Response) {
    try {
      const { companyId } = req.params;
      if (!companyId) return res.status(400).json({ error: 'companyId requis' });

      const employeeData = {
        ...req.body,
        companyId
      };

      const employee = await employeeService.createEmployee(employeeData);
      res.status(201).json(employee);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const { companyId } = req.params;
      if (!companyId) return res.status(400).json({ error: 'companyId requis' });
      const employees = await employeeService.getEmployees(companyId);
      res.json(employees);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ error: 'ID requis' });
      const employee = await employeeService.getEmployeeById(id);
      res.json(employee);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ error: 'ID requis' });
      const employee = await employeeService.updateEmployee(id, req.body);
      res.json(employee);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ error: 'ID requis' });
      await employeeService.deleteEmployee(id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new EmployeeController();