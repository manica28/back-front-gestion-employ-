import type { Request, Response } from 'express';
import attendanceService from '../services/attendance.service';

class AttendanceController {
  async create(req: Request, res: Response) {
    try {
      const attendance = await attendanceService.createAttendance(req.body);
      res.status(201).json(attendance);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async getByEmployee(req: Request, res: Response) {
    try {
      const { employeeId } = req.params;
      if (!employeeId) return res.status(400).json({ error: 'employeeId requis' });
      const attendances = await attendanceService.getAttendancesByEmployee(employeeId);
      res.json(attendances);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getByCompany(req: Request, res: Response) {
    try {
      const { companyId } = req.params;
      if (!companyId) return res.status(400).json({ error: 'companyId requis' });
      const { startDate, endDate } = req.query;
      const attendances = await attendanceService.getAttendancesByCompany(
        companyId,
        startDate ? new Date(startDate as string + 'T00:00:00Z') : undefined,
        endDate ? new Date(endDate as string + 'T23:59:59.999Z') : undefined
      );
      res.json(attendances);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ error: 'ID requis' });
      const attendance = await attendanceService.updateAttendance(id, req.body);
      res.json(attendance);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ error: 'ID requis' });
      await attendanceService.deleteAttendance(id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async mark(req: Request, res: Response) {
    try {
      const { employeeId, date, status, hoursWorked, checkIn, checkOut, notes } = req.body;
      if (!employeeId || !date || !status) return res.status(400).json({ error: 'Données incomplètes' });
      const attendance = await attendanceService.markAttendance(employeeId, new Date(date + 'T00:00:00Z'), status, hoursWorked, checkIn, checkOut, notes);
      res.json(attendance);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async checkIn(req: Request, res: Response) {
    try {
      const { employeeId } = req.body;
      console.log('Contrôleur checkIn appelé avec employeeId:', employeeId);
      if (!employeeId) return res.status(400).json({ error: 'employeeId requis' });
      const attendance = await attendanceService.checkIn(employeeId);
      console.log('Résultat checkIn:', attendance);
      res.json(attendance);
    } catch (error: any) {
      console.error('Erreur checkIn:', error);
      res.status(400).json({ error: error.message });
    }
  }

  async checkOut(req: Request, res: Response) {
    try {
      const { employeeId } = req.body;
      if (!employeeId) return res.status(400).json({ error: 'employeeId requis' });
      const attendance = await attendanceService.checkOut(employeeId);
      res.json(attendance);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}

export default new AttendanceController();