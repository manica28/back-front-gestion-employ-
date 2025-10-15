declare class AttendanceService {
    private normalizeToUTCDate;
    createAttendance(data: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.StatutPointage;
        employeeId: string;
        date: Date;
        checkIn: string | null;
        checkOut: string | null;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
        notes: string | null;
    }>;
    getAttendancesByEmployee(employeeId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.StatutPointage;
        employeeId: string;
        date: Date;
        checkIn: string | null;
        checkOut: string | null;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
        notes: string | null;
    }[]>;
    updateAttendance(id: string, data: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.StatutPointage;
        employeeId: string;
        date: Date;
        checkIn: string | null;
        checkOut: string | null;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
        notes: string | null;
    }>;
    deleteAttendance(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.StatutPointage;
        employeeId: string;
        date: Date;
        checkIn: string | null;
        checkOut: string | null;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
        notes: string | null;
    }>;
    getAttendancesByCompany(companyId: string, startDate?: Date, endDate?: Date): Promise<({
        employee: {
            id: string;
            email: string | null;
            firstName: string;
            lastName: string;
            createdAt: Date;
            updatedAt: Date;
            companyId: string;
            address: string | null;
            phone: string | null;
            isActive: boolean;
            position: string;
            contractType: import("../generated/prisma").$Enums.ContractType;
            salary: import("../generated/prisma/runtime/library").Decimal;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.StatutPointage;
        employeeId: string;
        date: Date;
        checkIn: string | null;
        checkOut: string | null;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
        notes: string | null;
    })[]>;
    markAttendance(employeeId: string, date: Date, status: string, hoursWorked?: number, checkIn?: string, checkOut?: string, notes?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.StatutPointage;
        employeeId: string;
        date: Date;
        checkIn: string | null;
        checkOut: string | null;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
        notes: string | null;
    }>;
    checkIn(employeeId: string, date?: Date): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.StatutPointage;
        employeeId: string;
        date: Date;
        checkIn: string | null;
        checkOut: string | null;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
        notes: string | null;
    }>;
    checkOut(employeeId: string, date?: Date): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.StatutPointage;
        employeeId: string;
        date: Date;
        checkIn: string | null;
        checkOut: string | null;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
        notes: string | null;
    }>;
}
declare const _default: AttendanceService;
export default _default;
//# sourceMappingURL=attendance.service.d.ts.map