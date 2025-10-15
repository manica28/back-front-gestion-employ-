import prisma from './client';
import bcrypt from 'bcrypt';
async function main() {
    // Hash du mot de passe "password123"
    const hashedPassword = await bcrypt.hash('password123', 10);
    // Créer ou mettre à jour l'entreprise
    const company = await prisma.company.upsert({
        where: { name: 'Entreprise Test' },
        update: {},
        create: {
            name: 'Entreprise Test',
            address: '123 Rue Test',
            email: 'test@company.com'
        }
    });
    // Créer ou mettre à jour le super admin
    await prisma.user.upsert({
        where: { email: 'talla.ndiaye@example.com' },
        update: {
            password: hashedPassword,
            firstName: 'Talla',
            lastName: 'Ndiaye',
            role: 'SUPER_ADMIN',
            companyId: null
        },
        create: {
            email: 'talla.ndiaye@example.com',
            password: hashedPassword,
            firstName: 'Talla',
            lastName: 'Ndiaye',
            role: 'SUPER_ADMIN',
            companyId: null
        }
    });
    // Créer ou mettre à jour l'admin pour l'entreprise
    await prisma.user.upsert({
        where: { email: 'admin@company.com' },
        update: {
            password: hashedPassword,
            firstName: 'Admin',
            lastName: 'Entreprise',
            role: 'ADMIN',
            companyId: company.id
        },
        create: {
            email: 'admin@company.com',
            password: hashedPassword,
            firstName: 'Admin',
            lastName: 'Entreprise',
            role: 'ADMIN',
            companyId: company.id
        }
    });
    // Créer ou mettre à jour le caissier pour l'entreprise
    await prisma.user.upsert({
        where: { email: 'caissier@company.com' },
        update: {
            password: hashedPassword,
            firstName: 'Caissier',
            lastName: 'Entreprise',
            role: 'CAISSIER',
            companyId: company.id
        },
        create: {
            email: 'caissier@company.com',
            password: hashedPassword,
            firstName: 'Caissier',
            lastName: 'Entreprise',
            role: 'CAISSIER',
            companyId: company.id
        }
    });
    // Créer ou mettre à jour l'employé
    await prisma.employee.upsert({
        where: { email: 'john@company.com' },
        update: {
            firstName: 'John',
            lastName: 'Doe',
            position: 'Développeur',
            contractType: 'CDI',
            salary: 3000,
            companyId: company.id
        },
        create: {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@company.com',
            position: 'Développeur',
            contractType: 'CDI',
            salary: 3000,
            companyId: company.id
        }
    });
    console.log('Seed completed - Test users created/updated:');
    console.log('- talla.ndiaye@example.com (password123)');
    console.log('- admin@company.com (password123)');
    console.log('- caissier@company.com (password123)');
}
main()
    .catch(e => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map