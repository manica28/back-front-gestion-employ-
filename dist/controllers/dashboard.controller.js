import prisma from '../prisma/client';
class DashboardController {
    // Dashboard SUPER_ADMIN - Stats globales
    async getSuperAdminStats(req, res) {
        try {
            const companies = await prisma.company.findMany({ where: { isActive: true } });
            const totalCompanies = companies.length;
            const employees = await prisma.employee.findMany({ where: { isActive: true } });
            const totalEmployees = employees.length;
            const payslips = await prisma.payslip.findMany({
                include: { payments: true }
            });
            const totalSalary = employees.reduce((sum, emp) => sum + Number(emp.salary), 0);
            const paid = payslips.reduce((sum, slip) => sum + slip.payments.reduce((pSum, p) => pSum + Number(p.amount), 0), 0);
            const remaining = totalSalary - paid;
            res.json({
                totalCompanies,
                totalEmployees,
                totalSalary,
                paid,
                remaining
            });
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    // Monthly stats for super admin charts
    async getSuperAdminMonthlyStats(req, res) {
        try {
            const sixMonthsAgo = new Date();
            sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
            // Companies created
            const companies = await prisma.company.findMany({
                where: { createdAt: { gte: sixMonthsAgo } },
                select: { createdAt: true }
            });
            // Employees created
            const employees = await prisma.employee.findMany({
                where: { createdAt: { gte: sixMonthsAgo } },
                select: { createdAt: true }
            });
            // Payments
            const payments = await prisma.payment.findMany({
                where: { paymentDate: { gte: sixMonthsAgo } },
                select: { paymentDate: true, amount: true }
            });
            // Group by month
            const monthNames = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
            const monthlyData = [];
            for (let i = 5; i >= 0; i--) {
                const date = new Date();
                date.setMonth(date.getMonth() - i);
                const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                const companiesCount = companies.filter(c => c.createdAt.toISOString().slice(0, 7) === monthKey).length;
                const employeesCount = employees.filter(e => e.createdAt.toISOString().slice(0, 7) === monthKey).length;
                const paymentsAmount = payments.filter(p => p.paymentDate.toISOString().slice(0, 7) === monthKey).reduce((sum, p) => sum + Number(p.amount), 0);
                monthlyData.push({
                    month: monthNames[date.getMonth()],
                    companies: companiesCount,
                    employees: employeesCount,
                    montant: paymentsAmount
                });
            }
            res.json(monthlyData);
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    // Payment methods distribution for super admin
    async getSuperAdminPaymentMethodsDistribution(req, res) {
        try {
            const payments = await prisma.payment.findMany({
                select: { method: true }
            });
            const distribution = payments.reduce((acc, payment) => {
                acc[payment.method] = (acc[payment.method] || 0) + 1;
                return acc;
            }, {});
            res.json(distribution);
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    // Dashboard ADMIN - Stats entreprise
    async getAdminStats(req, res) {
        try {
            const user = req.user;
            if (!user.companyId)
                return res.status(403).json({ error: 'Accès non autorisé' });
            const employees = await prisma.employee.findMany({
                where: { companyId: user.companyId, isActive: true }
            });
            const payslips = await prisma.payslip.findMany({
                where: { employee: { companyId: user.companyId } },
                include: { payments: true }
            });
            const totalSalary = employees.reduce((sum, emp) => sum + Number(emp.salary), 0);
            const paid = payslips.reduce((sum, slip) => sum + slip.payments.reduce((pSum, p) => pSum + Number(p.amount), 0), 0);
            const remaining = totalSalary - paid;
            const activeEmployees = employees.length;
            res.json({ totalSalary, paid, remaining, activeEmployees });
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    // Dashboard CAISSIER - Stats paiements
    async getCaissierStats(req, res) {
        try {
            const user = req.user;
            if (!user.companyId)
                return res.status(403).json({ error: 'Accès non autorisé' });
            const payments = await prisma.payment.findMany({
                where: { payslip: { employee: { companyId: user.companyId } } },
                include: { payslip: { include: { employee: true } } }
            });
            const totalPayments = payments.length;
            const totalAmount = payments.reduce((sum, p) => sum + Number(p.amount), 0);
            // Paiements du mois en cours
            const now = new Date();
            const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            const monthlyPayments = payments.filter(p => p.paymentDate >= startOfMonth);
            const monthlyAmount = monthlyPayments.reduce((sum, p) => sum + Number(p.amount), 0);
            res.json({
                totalPayments,
                totalAmount,
                monthlyPayments: monthlyPayments.length,
                monthlyAmount
            });
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    // Dashboard EMPLOYEE - Infos personnelles
    async getEmployeeStats(req, res) {
        try {
            const user = req.user;
            if (!user.id)
                return res.status(401).json({ error: 'Non authentifié' });
            // Trouver l'employé correspondant à l'utilisateur
            const employee = await prisma.employee.findFirst({
                where: { email: user.email },
                include: {
                    payslips: {
                        include: { payRun: true, payments: true },
                        orderBy: { generatedAt: 'desc' },
                        take: 5
                    },
                    attendances: {
                        orderBy: { date: 'desc' },
                        take: 30
                    }
                }
            });
            if (!employee)
                return res.status(404).json({ error: 'Employé non trouvé' });
            const recentPayslips = employee.payslips;
            const recentAttendances = employee.attendances;
            // Calcul des stats de présence
            const presentDays = recentAttendances.filter((a) => a.status === 'PRESENT').length;
            const absentDays = recentAttendances.filter((a) => a.status === 'ABSENT').length;
            const totalDays = recentAttendances.length;
            const attendanceRate = totalDays > 0 ? (presentDays / totalDays) * 100 : 0;
            res.json({
                employee: {
                    id: employee.id,
                    firstName: employee.firstName,
                    lastName: employee.lastName,
                    position: employee.position,
                    salary: employee.salary,
                    contractType: employee.contractType
                },
                recentPayslips,
                attendanceStats: {
                    presentDays,
                    absentDays,
                    totalDays,
                    attendanceRate: Math.round(attendanceRate * 100) / 100
                }
            });
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    // Méthodes existantes pour compatibilité
    async getKPIs(req, res) {
        return this.getAdminStats(req, res);
    }
    async getSalaryChart(req, res) {
        try {
            const user = req.user;
            if (!user.companyId)
                return res.status(403).json({ error: 'Accès non autorisé' });
            // Masse salariale des 6 derniers mois pour l'entreprise de l'admin
            const sixMonthsAgo = new Date();
            sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
            const payslips = await prisma.payslip.findMany({
                where: {
                    employee: { companyId: user.companyId },
                    generatedAt: { gte: sixMonthsAgo }
                },
                orderBy: { generatedAt: 'asc' }
            });
            // Grouper par mois
            const chartData = {};
            payslips.forEach((slip) => {
                const month = slip.generatedAt.toISOString().slice(0, 7); // YYYY-MM
                if (!chartData[month])
                    chartData[month] = 0;
                chartData[month] += Number(slip.grossSalary);
            });
            res.json(chartData);
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    async getFilteredEmployees(req, res) {
        try {
            const user = req.user;
            if (!user.companyId)
                return res.status(403).json({ error: 'Accès non autorisé' });
            const { contractType, position, isActive } = req.query;
            const where = { companyId: user.companyId };
            if (contractType)
                where.contractType = contractType;
            if (position)
                where.position = position;
            if (isActive !== undefined)
                where.isActive = isActive === 'true';
            const employees = await prisma.employee.findMany({ where });
            res.json(employees);
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    // Enhanced dashboard data for Admin
    async getEmployeeContractTypeDistribution(req, res) {
        try {
            const user = req.user;
            if (!user.companyId)
                return res.status(403).json({ error: 'Accès non autorisé' });
            const employees = await prisma.employee.findMany({
                where: { companyId: user.companyId, isActive: true },
                select: { contractType: true }
            });
            const distribution = employees.reduce((acc, emp) => {
                acc[emp.contractType] = (acc[emp.contractType] || 0) + 1;
                return acc;
            }, {});
            res.json(distribution);
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    async getEmployeePositionDistribution(req, res) {
        try {
            const user = req.user;
            if (!user.companyId)
                return res.status(403).json({ error: 'Accès non autorisé' });
            const employees = await prisma.employee.findMany({
                where: { companyId: user.companyId, isActive: true },
                select: { position: true }
            });
            const distribution = employees.reduce((acc, emp) => {
                acc[emp.position] = (acc[emp.position] || 0) + 1;
                return acc;
            }, {});
            res.json(distribution);
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    async getPaymentMethodsDistribution(req, res) {
        try {
            const user = req.user;
            if (!user.companyId)
                return res.status(403).json({ error: 'Accès non autorisé' });
            const payments = await prisma.payment.findMany({
                where: {
                    payslip: { employee: { companyId: user.companyId } }
                },
                select: { method: true }
            });
            const distribution = payments.reduce((acc, payment) => {
                acc[payment.method] = (acc[payment.method] || 0) + 1;
                return acc;
            }, {});
            res.json(distribution);
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    async getPaymentStatusSummary(req, res) {
        try {
            const user = req.user;
            if (!user.companyId)
                return res.status(403).json({ error: 'Accès non autorisé' });
            const payslips = await prisma.payslip.findMany({
                where: { employee: { companyId: user.companyId } },
                include: { payments: true }
            });
            let totalPaid = 0;
            let totalPending = 0;
            let partialPaid = 0;
            let fullyPaid = 0;
            payslips.forEach((slip) => {
                const paidAmount = slip.payments.reduce((sum, p) => sum + Number(p.amount), 0);
                const remaining = Number(slip.netSalary) - paidAmount;
                if (paidAmount === 0) {
                    totalPending += Number(slip.netSalary);
                }
                else if (remaining > 0) {
                    partialPaid += 1;
                    totalPaid += paidAmount;
                    totalPending += remaining;
                }
                else {
                    fullyPaid += 1;
                    totalPaid += Number(slip.netSalary);
                }
            });
            res.json({
                totalPaid,
                totalPending,
                partialPaidCount: partialPaid,
                fullyPaidCount: fullyPaid,
                totalPayslips: payslips.length
            });
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    async getRecentPayments(req, res) {
        try {
            const user = req.user;
            if (!user.companyId)
                return res.status(403).json({ error: 'Accès non autorisé' });
            const payments = await prisma.payment.findMany({
                where: {
                    payslip: { employee: { companyId: user.companyId } }
                },
                include: {
                    payslip: {
                        include: { employee: true }
                    }
                },
                orderBy: { paymentDate: 'desc' },
                take: 10
            });
            res.json(payments);
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
    async getAttendanceSummary(req, res) {
        try {
            const user = req.user;
            if (!user.companyId)
                return res.status(403).json({ error: 'Accès non autorisé' });
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            const attendances = await prisma.attendance.findMany({
                where: {
                    employee: { companyId: user.companyId },
                    date: { gte: thirtyDaysAgo }
                },
                select: { status: true }
            });
            const summary = attendances.reduce((acc, att) => {
                acc[att.status] = (acc[att.status] || 0) + 1;
                return acc;
            }, {});
            const total = attendances.length;
            const present = summary.PRESENT || 0;
            const absent = summary.ABSENT || 0;
            const attendanceRate = total > 0 ? (present / total) * 100 : 0;
            res.json({
                summary,
                total,
                present,
                absent,
                attendanceRate: Math.round(attendanceRate * 100) / 100
            });
        }
        catch (error) {
            res.status(500).json({ error: error instanceof Error ? error.message : 'Erreur inconnue' });
        }
    }
}
export default new DashboardController();
//# sourceMappingURL=dashboard.controller.js.map