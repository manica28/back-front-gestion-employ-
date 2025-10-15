export var Role;
(function (Role) {
    Role["SUPER_ADMIN"] = "SUPER_ADMIN";
    Role["ADMIN"] = "ADMIN";
    Role["CAISSIER"] = "CAISSIER";
})(Role || (Role = {}));
export var PeriodePaie;
(function (PeriodePaie) {
    PeriodePaie["MENSUEL"] = "MENSUEL";
    PeriodePaie["HEBDOMADAIRE"] = "HEBDOMADAIRE";
    PeriodePaie["JOURNALIER"] = "JOURNALIER";
})(PeriodePaie || (PeriodePaie = {}));
export var ContractType;
(function (ContractType) {
    ContractType["JOURNALIER"] = "JOURNALIER";
    ContractType["SALAIRE_FIXE"] = "SALAIRE_FIXE";
    ContractType["HONORAIRE"] = "HONORAIRE";
    ContractType["CDD"] = "CDD";
    ContractType["CDI"] = "CDI";
    ContractType["STAGE"] = "STAGE";
    ContractType["FREELANCE"] = "FREELANCE";
})(ContractType || (ContractType = {}));
export var StatutEmploye;
(function (StatutEmploye) {
    StatutEmploye["ACTIF"] = "ACTIF";
    StatutEmploye["CONGE"] = "CONGE";
    StatutEmploye["SUSPENDU"] = "SUSPENDU";
    StatutEmploye["DEMISSIONNE"] = "DEMISSIONNE";
    StatutEmploye["LICENCIE"] = "LICENCIE";
    StatutEmploye["RETRAITE"] = "RETRAITE";
    StatutEmploye["INACTIF"] = "INACTIF";
})(StatutEmploye || (StatutEmploye = {}));
export var StatutCycle;
(function (StatutCycle) {
    StatutCycle["BROUILLON"] = "BROUILLON";
    StatutCycle["APPROUVE"] = "APPROUVE";
    StatutCycle["CLOTURE"] = "CLOTURE";
})(StatutCycle || (StatutCycle = {}));
export var StatutPaiement;
(function (StatutPaiement) {
    StatutPaiement["EN_ATTENTE"] = "EN_ATTENTE";
    StatutPaiement["PAYE_PARTIEL"] = "PAYE_PARTIEL";
    StatutPaiement["PAYE_TOTAL"] = "PAYE_TOTAL";
})(StatutPaiement || (StatutPaiement = {}));
export var ModePaiement;
(function (ModePaiement) {
    ModePaiement["ESPECES"] = "ESPECES";
    ModePaiement["VIREMENT_BANCAIRE"] = "VIREMENT_BANCAIRE";
    ModePaiement["ORANGE_MONEY"] = "ORANGE_MONEY";
    ModePaiement["WAVE"] = "WAVE";
    ModePaiement["FREE_MONEY"] = "FREE_MONEY";
    ModePaiement["CHEQUE"] = "CHEQUE";
    ModePaiement["AUTRE"] = "AUTRE";
})(ModePaiement || (ModePaiement = {}));
export var TypeDocument;
(function (TypeDocument) {
    TypeDocument["BULLETIN_SALAIRE"] = "BULLETIN_SALAIRE";
    TypeDocument["RECU_PAIEMENT"] = "RECU_PAIEMENT";
    TypeDocument["FACTURE"] = "FACTURE";
    TypeDocument["LISTE_EMARGEMENT"] = "LISTE_EMARGEMENT";
    TypeDocument["LISTE_PAIEMENTS"] = "LISTE_PAIEMENTS";
    TypeDocument["RAPPORT_PAIE"] = "RAPPORT_PAIE";
})(TypeDocument || (TypeDocument = {}));
export var StatutPointage;
(function (StatutPointage) {
    StatutPointage["PRESENT"] = "PRESENT";
    StatutPointage["ABSENT"] = "ABSENT";
    StatutPointage["RETARD"] = "RETARD";
    StatutPointage["CONGE"] = "CONGE";
    StatutPointage["MALADE"] = "MALADE";
    StatutPointage["AUTRE"] = "AUTRE";
})(StatutPointage || (StatutPointage = {}));
//# sourceMappingURL=enumerations.js.map