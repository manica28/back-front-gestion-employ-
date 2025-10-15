declare class AttendanceService {
    createAttendance(data: any): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
    }>;
    getAttendancesByEmployee(employeeId: string): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
    }[]>;
    updateAttendance(id: string, data: any): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
    }>;
    deleteAttendance(id: string): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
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
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
    })[]>;
    markAttendance(employeeId: string, date: Date, status: string, hoursWorked?: number): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
    }>;
}
declare const _default: AttendanceService;
export default _default;
//# sourceMappingURL=attendance.service.d.ts.map