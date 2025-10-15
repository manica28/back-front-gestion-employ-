import payrollRepository from '../repositories/payroll.repository';
import employeeService from './employee.service';
import prisma from '../prisma/client';
import PDFUtil from '../utils/pdf.util';
import fs from 'fs';
class PayrollService {
    async createPayrollCycle(data) {
        return await payrollRepository.createCycle(data);
    }
    async getPayrollCycles(companyId) {
        return await payrollRepository.findCyclesByCompany(companyId);
    }
    async generatePayslipsForCycle(cycleId) {
        const cycle = await payrollRepository.findCycleById(cycleId);
        if (!cycle)
            throw new Error('Cycle non trouvé');
        const employees = await employeeService.getEmployees(cycle.companyId);
        const payslips = [];
        for (const employee of employees) {
            const daysWorked = await employeeService.calculateDaysWorked(employee.id, cycle.startDate, cycle.endDate);
            // Utiliser la logique de calcul selon le type de contrat
            const grossSalary = this.calculateSalaryByContractType(employee, daysWorked);
            const deductions = grossSalary * 0.1; // Example 10%
            const bonuses = 0; // Example
            const payslip = await employeeService.generatePayslip(employee.id, cycleId, grossSalary, deductions, bonuses);
            payslips.push(payslip);
        }
        // Récupérer les bulletins avec toutes les données nécessaires pour la génération PDF
        const fullPayslips = await payrollRepository.findPayslipsByPayRun(cycleId);
        // Enrichir chaque bulletin avec les données d'assiduité
        for (const payslip of fullPayslips) {
            const employee = await employeeService.getEmployeeById(payslip.employeeId);
            const attendances = employee.attendances.filter(att => att.date >= cycle.startDate && att.date <= cycle.endDate);
            payslip.employee = { ...payslip.employee, attendances };
        }
        return fullPayslips;
    }
    async getPayslipsByEmployee(employeeId) {
        return await payrollRepository.findPayslipsByEmployee(employeeId);
    }
    async approvePayslip(id) {
        return await payrollRepository.updatePayslip(id, { isApproved: true });
    }
    async createPayment(payslipId, amount, method = 'ESPECES', createdBy) {
        console.log('Service createPayment - payslipId:', payslipId, 'amount:', amount, 'method:', method, 'createdBy:', createdBy);
        // Check if payslip exists
        const payslip = await payrollRepository.findPayslipById(payslipId);
        if (!payslip) {
            throw new Error('Bulletin de paie non trouvé');
        }
        // Check if user exists
        const userExists = await prisma.user.findUnique({ where: { id: createdBy } });
        if (!userExists) {
            throw new Error('Utilisateur non trouvé');
        }
        console.log('Service createPayment - data object:', { payslipId, amount, method, createdBy });
        const result = await payrollRepository.createPayment({ payslipId, amount, method, createdBy });
        console.log('Service createPayment - result:', result);
        // Générer le reçu PDF automatiquement
        try {
            // Récupérer le paiement complet avec toutes les relations
            const fullPayment = await prisma.payment.findUnique({
                where: { id: result.id },
                include: {
                    payslip: {
                        include: {
                            employee: true,
                            payRun: {
                                include: {
                                    company: true
                                }
                            }
                        }
                    },
                    creator: true
                }
            });
            if (fullPayment) {
                const receiptPath = await PDFUtil.generateReceipt(fullPayment);
                // Mettre à jour le chemin du reçu
                await prisma.payment.update({
                    where: { id: result.id },
                    data: { receiptPath }
                });
                console.log('Reçu PDF généré:', receiptPath);
            }
        }
        catch (pdfError) {
            console.error('Erreur génération PDF:', pdfError);
            // Ne pas faire échouer le paiement si la génération PDF échoue
        }
        // Update payslip status based on total payments
        const updatedPayslip = await payrollRepository.findPayslipById(payslipId);
        if (!updatedPayslip) {
            throw new Error('Bulletin de paie non trouvé après création du paiement');
        }
        const totalPayments = updatedPayslip.payments.reduce((sum, payment) => sum + Number(payment.amount), 0);
        const netSalary = Number(updatedPayslip.netSalary);
        let newStatus = 'PAYE_PARTIEL';
        if (totalPayments >= netSalary) {
            newStatus = 'PAYE_TOTAL';
        }
        await payrollRepository.updatePayslip(payslipId, { status: newStatus });
        return result;
    }
    async getCompanyPayments(companyId) {
        return await payrollRepository.getCompanyPayments(companyId);
    }
    async approvePayRun(payRunId) {
        return await payrollRepository.updateCycle(payRunId, { status: 'APPROUVE' });
    }
    async closePayRun(payRunId) {
        return await payrollRepository.updateCycle(payRunId, { status: 'CLOTURE' });
    }
    async getPayRunPayslips(payRunId) {
        return await payrollRepository.findPayslipsByPayRun(payRunId);
    }
    // Méthode utilitaire pour obtenir les détails du calcul de salaire (version améliorée)
    getSalaryCalculationDetails(employee, workedValue, grossSalary, attendancesCount = 0) {
        const baseSalary = Number(employee.salary);
        const contractType = employee.contractType;
        let explanation = '';
        let unit = '';
        let salaryLabel = '';
        let presenceInfo = '';
        if (attendancesCount > 0) {
            presenceInfo = `- Présences enregistrées: ${attendancesCount}\n`;
        }
        else {
            presenceInfo = `- Aucune présence trouvée, valeurs par défaut utilisées\n`;
        }
        switch (contractType) {
            case 'JOURNALIER':
                unit = 'jours';
                salaryLabel = 'FCFA par jour';
                explanation = `Paiement journée complète dès entrée enregistrée. ${baseSalary.toLocaleString()} ${salaryLabel} × ${workedValue} ${unit} = ${grossSalary.toLocaleString()} FCFA`;
                break;
            case 'HONORAIRE':
                unit = 'heures';
                salaryLabel = 'FCFA par heure';
                explanation = `${baseSalary.toLocaleString()} ${salaryLabel} × ${workedValue} ${unit} = ${grossSalary.toLocaleString()} FCFA `;
                break;
            case 'CDI':
                unit = 'jours_absence';
                salaryLabel = 'FCFA par mois';
                const workingDaysInMonth = 22;
                const dailyRate = (baseSalary / workingDaysInMonth).toFixed(2);
                const absenceDeduction = (Number(dailyRate) * workedValue).toFixed(2);
                explanation = `${baseSalary.toLocaleString()} ${salaryLabel} - (${dailyRate} FCFA/jour × ${workedValue} ${unit.replace('_', ' ')}) = ${grossSalary.toLocaleString()} FCFA`;
                break;
            case 'CDD':
            case 'SALAIRE_FIXE':
                unit = 'jours';
                salaryLabel = 'FCFA par mois';
                const dailyRateCDD = (baseSalary / 30).toFixed(2);
                explanation = `${baseSalary.toLocaleString()} ${salaryLabel} ÷ 30 jours × ${workedValue} ${unit} = ${grossSalary.toLocaleString()} FCFA`;
                break;
            case 'FREELANCE':
                unit = 'heures';
                salaryLabel = 'FCFA par heure';
                explanation = `${baseSalary.toLocaleString()} ${salaryLabel} × ${workedValue} ${unit} = ${grossSalary.toLocaleString()} FCFA`;
                break;
            case 'STAGE':
                unit = 'jours';
                salaryLabel = 'FCFA par mois';
                explanation = `${baseSalary.toLocaleString()} ${salaryLabel} ÷ 30 jours × ${workedValue} ${unit} = ${grossSalary.toLocaleString()} FCFA`;
                break;
            default:
                unit = 'jours';
                salaryLabel = 'FCFA';
                explanation = `Calcul par défaut: ${grossSalary.toLocaleString()} FCFA`;
        }
        return `${presenceInfo}- Type: ${contractType}\n- Salaire configuré: ${baseSalary.toLocaleString()} ${salaryLabel}\n- Valeur travaillée: ${workedValue} ${unit}\n- Calcul: ${explanation}`;
    }
    /**
     * Fonction utilitaire pour calculer les heures travaillées à partir des checkIn/checkOut
     * @param checkIn - Heure d'entrée (format HH:MM)
     * @param checkOut - Heure de sortie (format HH:MM)
     * @returns Nombre d'heures travaillées (décimal)
     */
    calculateHoursFromTimestamps(checkIn, checkOut) {
        if (!checkIn || !checkOut)
            return 0;
        try {
            // Convertir les heures en minutes depuis minuit
            const checkInParts = checkIn.split(':');
            const checkOutParts = checkOut.split(':');
            if (checkInParts.length !== 2 || checkOutParts.length !== 2)
                return 0;
            const checkInHours = Number(checkInParts[0]);
            const checkInMinutes = Number(checkInParts[1]);
            const checkOutHours = Number(checkOutParts[0]);
            const checkOutMinutes = Number(checkOutParts[1]);
            if (isNaN(checkInHours) || isNaN(checkInMinutes) || isNaN(checkOutHours) || isNaN(checkOutMinutes)) {
                return 0;
            }
            const checkInTotalMinutes = checkInHours * 60 + checkInMinutes;
            const checkOutTotalMinutes = checkOutHours * 60 + checkOutMinutes;
            // Calculer la différence en minutes
            const workedMinutes = checkOutTotalMinutes - checkInTotalMinutes;
            // Convertir en heures décimales
            const workedHours = workedMinutes / 60;
            // Retourner 0 si négatif (erreur de saisie)
            return Math.max(0, workedHours);
        }
        catch (error) {
            console.error('Erreur calcul heures:', error);
            return 0;
        }
    }
    /**
     * Fonction de calcul dynamique des salaires basée sur les présences réelles
     * @param employee - Données de l'employé
     * @param attendances - Liste des présences pour la période
     * @param startDate - Date de début de la période
     * @param endDate - Date de fin de la période
     * @returns Objet contenant le salaire calculé et les détails
     */
    calculateDynamicSalary(employee, attendances, startDate, endDate) {
        const baseSalary = Number(employee.salary);
        let workedValue = 0;
        let calculationType = '';
        let unit = '';
        // Filtrer les attendances pour la période donnée
        const periodAttendances = attendances.filter(attendance => attendance.date >= startDate && attendance.date <= endDate);
        switch (employee.contractType) {
            case 'JOURNALIER':
                // Journaliers : calculer le nombre de jours travaillés × taux journalier
                // workedValue = nombre de jours avec présence
                console.log('DEBUG JOURNALIER - periodAttendances.length:', periodAttendances.length);
                console.log('DEBUG JOURNALIER - periodAttendances:', periodAttendances.map(att => ({ date: att.date, checkIn: att.checkIn, checkOut: att.checkOut, status: att.status })));
                workedValue = periodAttendances.filter(att => att.checkIn).length;
                console.log('DEBUG JOURNALIER - workedValue:', workedValue);
                calculationType = 'journalier';
                unit = 'jours';
                break;
            case 'HONORAIRE':
            case 'FREELANCE':
                // Honoraires/Freelance : cumuler les heures travaillées
                workedValue = periodAttendances.reduce((sum, att) => {
                    let hours = 0;
                    // Priorité : utiliser hoursWorked s'il existe et > 0
                    if (att.hoursWorked && Number(att.hoursWorked) > 0) {
                        hours = Number(att.hoursWorked);
                    }
                    // Sinon, calculer à partir des checkIn/checkOut
                    else if (att.checkIn && att.checkOut) {
                        hours = this.calculateHoursFromTimestamps(att.checkIn, att.checkOut);
                    }
                    return sum + hours;
                }, 0);
                calculationType = 'horaire';
                unit = 'heures';
                break;
            case 'CDI':
                // CDI : salaire mensuel contractuel, ajustement uniquement pour absences/congés non payés
                const absenceDays = periodAttendances.filter(att => att.status === 'ABSENT' || att.status === 'CONGE').length;
                workedValue = absenceDays; // Nombre de jours d'absence
                calculationType = 'cdi_fixed';
                unit = 'jours_absence';
                break;
            case 'CDD':
            case 'SALAIRE_FIXE':
                // Contrats fixes : compter les jours travaillés
                workedValue = periodAttendances.filter(att => att.status === 'PRESENT' && att.hoursWorked > 0).length;
                calculationType = 'mensuel';
                unit = 'jours';
                break;
            case 'STAGE':
                // Stage : compter les jours travaillés
                workedValue = periodAttendances.filter(att => att.status === 'PRESENT' && att.hoursWorked > 0).length;
                calculationType = 'mensuel';
                unit = 'jours';
                break;
            default:
                // Valeur par défaut
                workedValue = periodAttendances.filter(att => att.status === 'PRESENT' && att.hoursWorked > 0).length;
                calculationType = 'default';
                unit = 'jours';
        }
        // Calcul du salaire selon le type
        let grossSalary = 0;
        let calculation = '';
        let hourlyRate = baseSalary; // Par défaut pour honoraires/freelance
        if (calculationType === 'journalier') {
            // Pour journaliers, on garde l'ancien calcul (jours × salaire journalier)
            // mais seulement si on n'a pas changé la logique pour utiliser les heures
            grossSalary = baseSalary * workedValue;
            console.log('DEBUG JOURNALIER - grossSalary:', grossSalary);
            calculation = `${baseSalary.toLocaleString()} FCFA/jour × ${workedValue} ${unit} = ${grossSalary.toLocaleString()} FCFA`;
        }
        else if (calculationType === 'horaire') {
            // Pour calcul horaire (journaliers modifiés ou honoraires/freelance)
            if (employee.contractType === 'JOURNALIER') {
                // Pour journaliers : taux horaire = salaire journalier / 8 heures
                hourlyRate = baseSalary / 8;
                grossSalary = hourlyRate * workedValue;
                calculation = `(${baseSalary.toLocaleString()} FCFA/jour ÷ 8h) × ${workedValue.toFixed(2)} ${unit} = ${grossSalary.toLocaleString()} FCFA`;
            }
            else {
                // Pour honoraires/freelance : taux horaire direct
                hourlyRate = baseSalary;
                grossSalary = hourlyRate * workedValue;
                calculation = `${hourlyRate.toLocaleString()} FCFA/heure × ${workedValue.toFixed(2)} ${unit} = ${grossSalary.toLocaleString()} FCFA`;
            }
        }
        else if (calculationType === 'mensuel') {
            const dailyRate = baseSalary / 30; // Salaire mensuel divisé par 30 jours
            grossSalary = dailyRate * workedValue;
            calculation = `${baseSalary.toLocaleString()} FCFA/mois ÷ 30 jours × ${workedValue} ${unit} = ${grossSalary.toLocaleString()} FCFA`;
        }
        else if (calculationType === 'cdi_fixed') {
            // CDI : salaire mensuel contractuel moins déductions pour absences
            const workingDaysInMonth = 22; // Jours ouvrés typiques par mois
            const dailyRate = baseSalary / workingDaysInMonth;
            const absenceDeduction = dailyRate * workedValue; // workedValue = nombre de jours d'absence
            grossSalary = baseSalary - absenceDeduction;
            calculation = `${baseSalary.toLocaleString()} FCFA/mois - (${dailyRate.toFixed(2)} FCFA/jour × ${workedValue} jours absence) = ${grossSalary.toLocaleString()} FCFA`;
        }
        return {
            grossSalary,
            workedValue,
            unit,
            calculationType,
            calculation,
            attendancesCount: periodAttendances.length,
            contractType: employee.contractType
        };
    }
    // Fonction utilitaire pour calculer le salaire selon le type de contrat (version legacy)
    // IMPORTANT: L'interprétation du champ 'salary' dépend du type de contrat:
    // - JOURNALIER: 'salary' = montant payé PAR JOUR (ex: 50,000 FCFA = 50k par jour)
    // - HONORAIRE/FREELANCE: 'salary' = montant payé PAR HEURE travaillée
    // - CDI/CDD/SALAIRE_FIXE/STAGE: 'salary' = salaire mensuel (FCFA/mois)
    calculateSalaryByContractType(employee, workedValue, periodDays = 30) {
        const baseSalary = Number(employee.salary);
        switch (employee.contractType) {
            case 'JOURNALIER':
                // Pour journaliers : paiement par jour (50,000 FCFA/jour)
                // Salaire = montant par jour × jours travaillés
                // Exemple: 50,000 FCFA/jour × 8 jours = 400,000 FCFA
                // workedValue = jours travaillés
                return baseSalary * workedValue;
            case 'HONORAIRE':
                // Pour honoraires : salaire = montant par heure × heures travaillées
                // workedValue = heures travaillées totales
                return baseSalary * workedValue;
            case 'CDI':
            case 'CDD':
            case 'SALAIRE_FIXE':
                // Pour contrats fixes : salaire mensuel divisé par nombre de jours travaillés
                // Exemple: 500,000 FCFA/mois ÷ 30 jours × 22 jours = ~366,667 FCFA
                // workedValue = jours travaillés
                return (baseSalary / periodDays) * workedValue;
            case 'FREELANCE':
                // Freelance : montant par heure × heures travaillées
                return baseSalary * workedValue;
            case 'STAGE':
                // Stage : souvent salaire fixe mensuel
                return (baseSalary / periodDays) * workedValue;
            default:
                // Valeur par défaut : salaire mensuel
                return (baseSalary / periodDays) * workedValue;
        }
    }
    async approvePayRunWithAllEmployees(payRunId, contractTypeFilter) {
        // Get the payrun details
        const payRun = await payrollRepository.findCycleById(payRunId);
        if (!payRun)
            throw new Error('Cycle de paie non trouvé');
        // Get all active employees for the company
        const allEmployees = await employeeService.getEmployees(payRun.companyId);
        // Filter employees if contract type filter is provided
        const employeesToProcess = contractTypeFilter && contractTypeFilter.length > 0
            ? allEmployees.filter(employee => contractTypeFilter.includes(employee.contractType))
            : allEmployees;
        // Generate payslips for all selected/filtered employees
        const payslips = [];
        for (const employee of employeesToProcess) {
            // Récupérer les attendances de l'employé pour la période
            const employeeWithAttendances = await employeeService.getEmployeeById(employee.id);
            const attendances = employeeWithAttendances.attendances || [];
            // Calcul dynamique du salaire basé sur les présences réelles
            const salaryCalculation = this.calculateDynamicSalary(employee, attendances, payRun.startDate, payRun.endDate);
            // Gestion des cas d'absence pour journaliers et honoraires
            let finalGrossSalary = salaryCalculation.grossSalary;
            let finalWorkedValue = salaryCalculation.workedValue;
            if (salaryCalculation.attendancesCount === 0 || finalWorkedValue === 0) {
                console.log(`⚠️ Aucune présence trouvée pour ${employee.firstName} ${employee.lastName}`);
                if (employee.contractType === 'JOURNALIER' || employee.contractType === 'HONORAIRE' || employee.contractType === 'FREELANCE') {
                    // Pour journaliers et honoraires : salaire = 0 si aucune présence
                    console.log(`💰 ${employee.contractType}: Aucune présence = salaire 0 FCFA`);
                    finalWorkedValue = 0;
                    finalGrossSalary = 0;
                }
                else if (employee.contractType === 'CDI') {
                    // Pour CDI : salaire mensuel contractuel complet si aucune absence enregistrée
                    finalWorkedValue = 0; // Aucune absence
                    finalGrossSalary = Number(employee.salary);
                    console.log(`💰 CDI: Aucune absence enregistrée = salaire complet ${finalGrossSalary.toLocaleString()} FCFA`);
                }
                else if (employee.contractType === 'CDD' || employee.contractType === 'SALAIRE_FIXE') {
                    // Pour contrats permanents, considérer 22 jours ouvrés par mois
                    finalWorkedValue = 22;
                    finalGrossSalary = (Number(employee.salary) / 30) * finalWorkedValue;
                }
                else {
                    // Valeur par défaut pour autres contrats
                    finalWorkedValue = 22;
                    finalGrossSalary = (Number(employee.salary) / 30) * finalWorkedValue;
                }
            }
            // Log détaillé pour déboguer les calculs
            const calculationDetails = this.getSalaryCalculationDetails(employee, finalWorkedValue, finalGrossSalary, salaryCalculation.attendancesCount);
            console.log(`💰 Calcul salaire pour ${employee.firstName} ${employee.lastName}:`);
            console.log(calculationDetails);
            const deductions = finalGrossSalary * 0.1; // 10% deductions
            const bonuses = 0;
            const payslip = await employeeService.generatePayslip(employee.id, payRunId, finalGrossSalary, deductions, bonuses);
            payslips.push(payslip);
        }
        // Approve the payrun
        await payrollRepository.updateCycle(payRunId, { status: 'APPROUVE' });
        return {
            payRun: await payrollRepository.findCycleById(payRunId),
            payslips,
            totalEmployees: employeesToProcess.length,
            contractTypeFilter: contractTypeFilter || []
        };
    }
    // Keep the old method for backward compatibility but mark as deprecated
    async approvePayRunWithPayslips(payRunId, selectedEmployeeIds) {
        console.warn('approvePayRunWithPayslips is deprecated. Use approvePayRunWithAllEmployees instead.');
        return this.approvePayRunWithAllEmployees(payRunId);
    }
    /**
     * Fonction publique pour calculer dynamiquement le salaire d'un employé
     * basée sur ses données de présence pour une période donnée
     * @param employeeId - ID de l'employé
     * @param startDate - Date de début de la période
     * @param endDate - Date de fin de la période
     * @returns Objet contenant le salaire calculé et les détails
     */
    async calculateEmployeeSalary(employeeId, startDate, endDate) {
        // Récupérer l'employé avec ses attendances
        const employee = await employeeService.getEmployeeById(employeeId);
        const attendances = employee.attendances || [];
        // Calculer le salaire dynamiquement
        const salaryCalculation = this.calculateDynamicSalary(employee, attendances, startDate, endDate);
        return {
            employee: {
                id: employee.id,
                firstName: employee.firstName,
                lastName: employee.lastName,
                contractType: employee.contractType,
                baseSalary: Number(employee.salary)
            },
            calculation: salaryCalculation,
            period: {
                startDate,
                endDate
            }
        };
    }
    async getCompanyPayslips(companyId) {
        return await payrollRepository.getCompanyPayslips(companyId);
    }
    async generateReceiptPDF(companyId, paymentId) {
        // Récupérer le paiement avec toutes les informations nécessaires
        const payment = await prisma.payment.findUnique({
            where: { id: paymentId },
            include: {
                payslip: {
                    include: {
                        employee: true,
                        payRun: {
                            include: {
                                company: true
                            }
                        }
                    }
                },
                creator: true
            }
        });
        if (!payment) {
            throw new Error('Paiement non trouvé');
        }
        // Vérifier que le paiement appartient à la bonne entreprise
        if (payment.payslip.payRun.companyId !== companyId) {
            throw new Error('Paiement non autorisé pour cette entreprise');
        }
        // Si le reçu existe déjà, le retourner
        if (payment.receiptPath && fs.existsSync(payment.receiptPath)) {
            return { filePath: payment.receiptPath };
        }
        // Générer le nouveau reçu PDF
        const filePath = await PDFUtil.generateReceipt(payment);
        // Mettre à jour le chemin du reçu dans la base de données
        await prisma.payment.update({
            where: { id: paymentId },
            data: { receiptPath: filePath }
        });
        return { filePath };
    }
}
export default new PayrollService();
//# sourceMappingURL=payroll.service.js.map