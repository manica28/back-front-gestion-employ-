const prisma = require('./client');
async function main() {
    // Créer une entreprise
    const company = await prisma.company.create({
        data: {
            name: 'Entreprise Test',
            address: '123 Rue Test',
            email: 'test@company.com'
        }
    });
    // Créer un super admin
    await prisma.user.create({
        data: {
            email: 'superadmin@test.com',
            password: '$2b$10$6fOGvaqakYbnyLZgvnK8d.q78YXPeDVFA0a9NrsI9h1/8BgSSw11.',
            firstName: 'Super',
            lastName: 'Admin',
            role: 'SUPER_ADMIN',
            companyId: null
        }
    });
    // Créer un employé
    await prisma.employee.create({
        data: {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@company.com',
            position: 'Développeur',
            contractType: 'CDI',
            salary: 3000,
            companyId: company.id
        }
    });
    console.log('Seed completed');
}
main()
    .catch(e => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
export {};
//# sourceMappingURL=seed.js.map