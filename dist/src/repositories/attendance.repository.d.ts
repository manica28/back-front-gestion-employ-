declare class AttendanceRepository {
    create(data: any): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
    }>;
    findByEmployee(employeeId: string): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
    }[]>;
    findByEmployeeAndDate(employeeId: string, date: Date): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
    } | null>;
    update(id: string, data: any): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
    }>;
    delete(id: string): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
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
        status: import("../generated/prisma").$Enums.StatutPointage;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        date: Date;
        hoursWorked: import("../generated/prisma/runtime/library").Decimal;
    })[]>;
}
declare const _default: AttendanceRepository;
export default _default;
//# sourceMappingURL=attendance.repository.d.ts.map