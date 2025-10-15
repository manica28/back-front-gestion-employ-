declare class AttendanceRepository {
    private normalizeToUTCDate;
    create(data: any): Promise<{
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
    findByEmployee(employeeId: string): Promise<{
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
    findByEmployeeAndDate(employeeId: string, date: Date): Promise<{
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
    } | null>;
    update(id: string, data: any): Promise<{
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
    delete(id: string): Promise<{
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
    findByCompanyAndDateRange(companyId: string, startDate: Date, endDate: Date): Promise<({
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
}
declare const _default: AttendanceRepository;
export default _default;
//# sourceMappingURL=attendance.repository.d.ts.map