# Backend Gestion des Salaires Multi-Entreprises

## 📋 Description

API REST complète en TypeScript pour la gestion des salaires d'entreprises multiples. Le système permet aux super administrateurs de créer et gérer des entreprises, aux administrateurs de gérer leurs employés et cycles de paie, et aux caissiers d'enregistrer les paiements. Support spécial pour les employés journaliers et honoraires avec gestion des pointages pour éviter les paiements d'absences.

## 🛠️ Stack Technique

- **Node.js** + **Express.js** : Framework web
- **TypeScript** : Typage statique
- **Prisma ORM** : Base de données MySQL
- **Zod** : Validation des données
- **bcrypt** : Hashage des mots de passe
- **jsonwebtoken (JWT)** : Authentification
- **pdfkit** : Génération de PDF (bulletins, reçus)
- **Nodemon/ts-node-dev** : Développement

## 🏗️ Architecture

Le projet suit une architecture en couches claire :

- **Repository** : Couche d'accès aux données (Prisma)
- **Service** : Logique métier et calculs
- **Controller** : Gestion des requêtes/réponses HTTP
- **Routes** : Définition des endpoints REST
- **Middlewares** : Authentification, autorisation, validation
- **Validators** : Schémas Zod pour validation
- **Utils** : Fonctions utilitaires (JWT, PDF)

## 📊 Entités Principales

### Utilisateur (User)
- Gestion des rôles : SUPER_ADMIN, ADMIN, CAISSIER
- Authentification JWT
- Association à une entreprise (sauf SUPER_ADMIN)

### Entreprise (Company)
- Gestion multi-entreprises
- Permissions pour super admin
- Contient utilisateurs, employés, cycles de paie

### Employé (Employee)
- Informations personnelles et professionnelles
- Types de contrat : JOURNALIER, SALAIRE_FIXE, HONORAIRE, CDD, CDI, STAGE, FREELANCE
- Calcul de salaire basé sur les pointages pour journaliers/honoraires

### Pointage (Attendance)
- Suivi quotidien des présences/absences
- Statuts : PRESENT, ABSENT, RETARD, CONGE, MALADE, AUTRE
- Crucial pour le calcul des salaires journaliers/honoraires

### Cycle de Paie (PayRun)
- Périodes de paie (MENSUEL, HEBDOMADAIRE, JOURNALIER)
- Statuts : BROUILLON, APPROUVE, CLOTURE
- Audit : créateur, approbateur, clôtureur

### Bulletin de Paie (Payslip)
- Calcul automatique des salaires
- Statuts : BROUILLON, APPROUVE, PAYE_PARTIEL, PAYE_TOTAL
- Génération PDF

### Paiement (Payment)
- Enregistrement des paiements
- Méthodes : ESPECES, VIREMENT_BANCAIRE, ORANGE_MONEY, WAVE, FREE_MONEY, CHEQUE, AUTRE
- Génération de reçus PDF

## 🔐 Système de Rôles (RBAC)

### SUPER_ADMIN
- Création et gestion des entreprises
- Création d'administrateurs et caissiers
- Accès limité aux entreprises qui l'autorisent

### ADMIN
- Gestion complète de son entreprise
- CRUD employés, cycles de paie
- Validation et approbation des bulletins
- Autorisation d'accès super admin

### CAISSIER
- Enregistrement des paiements
- Génération de reçus
- Consultation des bulletins et paiements

### EMPLOYE (futur)
- Accès en lecture à ses bulletins

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (v18+)
- MySQL
- npm ou yarn

### Étapes d'installation

1. **Cloner le repository**
   ```bash
   git clone <repository-url>
   cd backend-gestion-salaires
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configuration de l'environnement**
   ```bash
   cp .env.example .env
   ```
   Configurer les variables :
   ```env
   DATABASE_URL="mysql://user:password@localhost:3306/payroll_db"
   JWT_SECRET="your-super-secret-jwt-key"
   JWT_REFRESH_SECRET="your-refresh-secret"
   PORT=3000
   ```

4. **Configuration de la base de données**
   ```bash
   # Générer le client Prisma
   npm run db:generate

   # Créer les tables
   npm run db:push

   # (Optionnel) Alimenter avec des données de test
   npm run db:seed
   ```

5. **Démarrage du serveur**
   ```bash
   # Mode développement
   npm run dev

   # Mode production
   npm run build
   npm start
   ```

## 📡 API Endpoints

### 🔑 Authentification
- `POST /api/auth/register-superadmin` - Créer super admin
- `POST /api/auth/login` - Connexion utilisateur

### 🏢 Gestion des Entreprises (SUPER_ADMIN)
- `POST /api/companies` - Créer entreprise
- `GET /api/companies` - Lister toutes les entreprises
- `GET /api/companies/:id` - Détails entreprise
- `PUT /api/companies/:id` - Modifier entreprise
- `DELETE /api/companies/:id` - Supprimer entreprise
- `POST /api/companies/:id/allow-superadmin` - Autoriser accès super admin

### 👥 Gestion des Utilisateurs (ADMIN)
- `POST /api/companies/:companyId/users` - Créer admin/caissier
- `GET /api/companies/:companyId/users` - Lister utilisateurs entreprise
- `PUT /api/users/:id/permissions` - Modifier permissions

### 👷 Gestion des Employés (ADMIN)
- `POST /api/companies/:companyId/employees` - Créer employé
- `GET /api/companies/:companyId/employees` - Lister employés
- `GET /api/companies/:companyId/employees/:employeeId` - Détails employé
- `PUT /api/companies/:companyId/employees/:employeeId` - Modifier employé
- `PATCH /api/companies/:companyId/employees/:employeeId/toggle` - Activer/désactiver employé

### 📅 Gestion des Pointages (ADMIN)
- `POST /api/attendances` - Créer pointage
- `POST /api/attendances/mark` - Marquer présence/absence
- `GET /api/attendances/employee/:employeeId` - Pointages employé
- `GET /api/attendances/company/:companyId` - Pointages entreprise
- `PUT /api/attendances/:id` - Modifier pointage
- `DELETE /api/attendances/:id` - Supprimer pointage

### 💰 Gestion de la Paie (ADMIN/CAISSIER)
- `POST /api/companies/:companyId/payruns` - Créer cycle de paie
- `GET /api/companies/:companyId/payruns` - Lister cycles
- `POST /api/companies/:companyId/payruns/:id/approve` - Approuver cycle
- `POST /api/companies/:companyId/payruns/:id/close` - Clôturer cycle
- `GET /api/companies/:companyId/payruns/:id/payslips` - Bulletins du cycle
- `POST /api/companies/:companyId/payruns/:id/payslips/export` - Export PDF bulk
- `POST /api/companies/:companyId/payslips/:id/export` - Export PDF individuel

### 💳 Gestion des Paiements (CAISSIER)
- `POST /api/companies/:companyId/payslips/:id/payments` - Créer paiement
- `GET /api/companies/:companyId/payments` - Lister paiements
- `GET /api/companies/:companyId/payments/:id/receipt` - Télécharger reçu PDF

### 📊 Dashboards Personnalisés par Rôle

#### SUPER_ADMIN
- `GET /api/dashboard/super-admin/stats` - Statistiques globales (toutes entreprises)

#### ADMIN
- `GET /api/dashboard/admin/stats` - Statistiques entreprise
- `GET /api/dashboard/admin/salary-chart` - Graphique salaires (6 derniers mois)
- `GET /api/dashboard/admin/employees` - Employés filtrés par critères

#### CAISSIER
- `GET /api/dashboard/caissier/stats` - Statistiques paiements et encaissements

#### EMPLOYEE (futur)
- `GET /api/dashboard/employee/stats` - Infos personnelles + derniers bulletins + taux présence

## 🎯 Fonctionnalités Clés

### Calcul Intelligent des Salaires
- **Employés salariés** : Salaire fixe mensuel
- **Journaliers/Honoraires** : Calcul basé sur les jours présents uniquement
- Déductions et bonus configurables
- Gestion des absences pour éviter sur-paiement

### Gestion des Pointages
- Suivi quotidien obligatoire pour journaliers/honoraires
- Statuts détaillés (présent, absent, congé, maladie, etc.)
- Interface pour marquer rapidement les présences
- Filtrage automatique des jours non travaillés

### Workflow de Paie
1. Création du cycle de paie (BROUILLON)
2. Génération automatique des bulletins
3. Approbation par l'admin (APPROUVE)
4. Enregistrement des paiements par le caissier
5. Clôture du cycle (CLOTURE)

### Sécurité et Audit
- JWT avec refresh tokens
- Middlewares d'autorisation par rôle
- Champs d'audit (createdBy, approvedBy, etc.)
- Logs des actions importantes

### Génération de Documents
- Bulletins de paie PDF
- Reçus de paiement PDF
- Export en bulk possible

## 📝 Scripts Disponibles

```json
{
  "dev": "nodemon --exec ts-node src/index.ts",
  "build": "tsc",
  "start": "node dist/src/index.js",
  "db:generate": "npx prisma generate",
  "db:push": "npx prisma db push",
  "db:seed": "ts-node src/prisma/seed.ts",
  "db:migrate": "npx prisma migrate dev",
  "test": "jest"
}
```

## 🧪 Tests

```bash
npm test
```

## 📚 Documentation API

La documentation complète des endpoints avec exemples de requêtes est disponible via Postman Collection ou Swagger (à implémenter).

### Exemple de requête

```bash
# Connexion
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@company.com","password":"password"}'

# Créer employé
curl -X POST http://localhost:3000/api/companies/123/employees \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "contractType": "CDI",
    "salary": 2500.00
  }'
```

## 🔧 Configuration Avancée

### Variables d'environnement
- `DATABASE_URL` : Connexion MySQL
- `JWT_SECRET` : Clé secrète JWT
- `JWT_REFRESH_SECRET` : Clé refresh JWT
- `PORT` : Port du serveur (défaut: 3000)

### Base de données
Le schéma Prisma gère automatiquement :
- Création des tables
- Relations entre entités
- Contraintes et indexes
- Migrations pour évolution

## 🚀 Déploiement

1. Build l'application : `npm run build`
2. Configurer variables d'environnement
3. Migrer la base : `npm run db:migrate`
4. Démarrer : `npm start`

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature
3. Commiter les changements
4. Push et créer une PR

## 📄 Licence

MIT License - voir le fichier LICENSE pour plus de détails.

---

**Développé avec ❤️ pour simplifier la gestion des salaires d'entreprise**