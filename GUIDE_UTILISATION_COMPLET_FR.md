# Guide Complet d'Utilisation de la Plateforme du Cabinet d'Avocats

> **Juridiction & Conformité :** Droit camerounais, Actes Uniformes OHADA, Réglementation CEMAC, **Loi n° 2024/017 du 24 juillet 2024** portant organisation de la profession d'avocat et protection des données à caractère personnel, Secret Professionnel Absolu et Règles CARPA.
> **Langues de l'interface :** Français (`/fr/...`) et Anglais (`/en/...`).

---

## Table des Matières

1. [Présentation Générale & Philosophie Déontologique](#1-présentation-générale--philosophie-déontologique)
2. [Rôles, Habilitations & Cloisonnement du Secret Professionnel](#2-rôles-habilitations--cloisonnement-du-secret-professionnel)
3. [Première Connexion, Double Authentification (2FA) & Sécurité des Appareils](#3-première-connexion-double-authentification-2fa--sécurité-des-appareils)
4. [Tableau de Bord & Navigation Globale](#4-tableau-de-bord--navigation-globale)
5. [Demandes Entrantes & Pipeline Prospects (`/fr/inquiries`)](#5-demandes-entrantes--pipeline-prospects-frinquiries)
6. [Contrôle des Conflits d'Intérêts (`/fr/conflicts`)](#6-contrôle-des-conflits-dintérêts-frconflicts)
7. [Répertoire des Clients, Parties Adverses & Tiers (`/fr/parties`)](#7-répertoire-des-clients-parties-adverses--tiers-frparties)
8. [Cycle de Vie des Dossiers, Missions & Procédures (`/fr/matters`)](#8-cycle-de-vie-des-dossiers-missions--procédures-frmatters)
9. [Gestion Électronique des Documents (GED), Modèles & Signature Électronique (`/fr/documents`)](#9-gestion-électronique-des-documents-ged-modèles--signature-électronique-frdocuments)
10. [Tâches, Délais, Notes Internes & Suivi du Temps (`/fr/tasks`)](#10-tâches-délais-notes-internes--suivi-du-temps-frtasks)
11. [Calendrier Judiciaire, Audiences, Renvois & Flux ICS (`/fr/calendar`)](#11-calendrier-judiciaire-audiences-renvois--flux-ics-frcalendar)
12. [Facturation, Conventions d'Honoraires, Paiements & Fonds Clients CARPA (`/fr/finance`)](#12-facturation-conventions-dhonoraires-paiements--fonds-clients-carpa-frfinance)
13. [Rapports, Charge de Travail & Indicateurs de Pilotage (`/fr/reports`)](#13-rapports-charge-de-travail--indicateurs-de-pilotage-frreports)
14. [Bibliothèque Juridique Numérique OHADA / Cameroun / CEMAC (`/fr/library`)](#14-bibliothèque-juridique-numérique-ohada--cameroun--cemac-frlibrary)
15. [Palais Mobile (PWA Installable) & Mode Hors-Ligne Chiffré (`/fr/mobile`)](#15-palais-mobile-pwa-installable--mode-hors-ligne-chiffré-frmobile)
16. [Portail Client Sécurisé & Cloisonné (`/fr/portal`)](#16-portail-client-sécurisé--cloisonné-frportal)
17. [Assistance par Intelligence Artificielle Supervisée (Module IA)](#17-assistance-par-intelligence-artificielle-supervisée-module-ia)
18. [Administration, Utilisateurs, Workflows, Audit, Sauvegardes & Réversibilité (`/fr/admin/*`)](#18-administration-utilisateurs-workflows-audit-sauvegardes--réversibilité-fradmin)
19. [Foire Aux Questions (FAQ) & Bonnes Pratiques Quotidiennes](#19-foire-aux-questions-faq--bonnes-pratiques-quotidiennes)

---

## 1. Présentation Générale & Philosophie Déontologique

La plateforme est conçue autour d'un objet central unique : **le Dossier (`Matter`)** et l'intégralité de son cycle de vie, depuis la première prise de contact d'un prospect jusqu'à la clôture définitive, l'archivage réglementaire et la conservation légale.

### Règles cardinales garanties par le système :
- **Souveraineté & « Air-Gap » par défaut :** Toutes les intégrations externes (Portail Client, Synchronisation Google Drive, Intelligence Artificielle, Signature électronique externe, Flux Calendrier ICS) sont **désactivées par défaut (`OFF`)**. Leur activation requiert une décision expresse d'un Associé (`PARTNER`) consignée dans le registre des transferts externes (conformité **Loi n° 2024/017**).
- **Immuabilité probatoire :**
  - Une pièce validée (`VALIDATED`) n'est **jamais écrasée** : toute modification crée une nouvelle version numérotée (`v2`, `v3`...) scellée par empreinte cryptographique **SHA-256**.
  - Une audience renvoyée n'efface jamais la date initiale : le système conserve l'audience reportée (`POSTPONED`) et crée la nouvelle audience de renvoi chaînée.
  - Le journal d'audit (`AuditLog`) et l'historique des changements de statut (`StatusChange`) sont en **ajout seul (append-only)** : aucune suppression ni altération n'est permise.
- **Devise & Fiscalité :** Montants gérés par défaut en **Franc CFA (`XAF`)** avec calcul exact en virgule fixe (`Decimal`), sans erreur d'arrondi.

---

## 2. Rôles, Habilitations & Cloisonnement du Secret Professionnel

La plateforme distingue **7 rôles canoniques** dont les menus et les actions s'adaptent automatiquement dès la connexion :

| Rôle | Clé Technique | Périmètre Métier & Droits Principaux |
| :--- | :--- | :--- |
| **Associé Gérant / Associé** | `PARTNER` | **Accès complet métier, déontologique et gouvernance.** Crée et supervise tous les dossiers (`STANDARD` et auto-jointure tracée sur `STRICT`), lève les conflits d'intérêts (`conflict.waive`), valide les factures, paiements et mouvements CARPA, approuve les accès exceptionnels et exporte l'audit global. |
| **Avocat Responsable (Principal)** | `LEAD_LAWYER` | Dirige les dossiers qui lui sont confiés, constitue l'équipe du dossier, valide les pièces et échéances procédurales, prépare les conventions d'honoraires et sollicite la clôture. |
| **Avocat Collaborateur** | `ASSOCIATE_LAWYER` | Travaille sur les dossiers dont il est membre : rédige actes, conclusions et notes, gère missions/procédures, planifie audiences et saisit ses temps et débours. |
| **Secrétaire / Assistant(e) Juridique** | `SECRETARY` | Accueil client, enregistrement des demandes/prospects, création des fiches parties, ouverture administrative de dossiers `STANDARD`, agenda, courriers/communications et saisie initiale des reçus de paiement. |
| **Comptable** | `ACCOUNTANT` | Gestion financière sur les dossiers non `STRICT` : conventions d'honoraires, émission/validation des factures, encaissements, frais/débours, livre auxiliaire CARPA et rapports financiers. |
| **Administrateur Fonctionnel** | `FUNCTIONAL_ADMIN` | Gestion des comptes utilisateurs, paramétrage des workflows métiers, référentiels, modèles et politiques de rétention. **Aucun accès au contenu des dossiers juridiques.** |
| **Administrateur Technique** | `TECHNICAL_ADMIN` | Supervision technique, sauvegardes chiffrées, journal d'audit global, incidents de sécurité et intégrations système. **Aucun accès aux dossiers juridiques** (secret professionnel Loi n° 2024/017), sauf **Accès Exceptionnel temporaire** approuvé par un Associé (max. 4 heures). |

> **Important :** Lors du premier déploiement de production, deux comptes initiaux sont créés :
> - **Compte Associé (`PARTNER`)** : utilisez ce compte pour travailler sur les dossiers, les audiences, les clients, les finances et la gestion quotidienne du cabinet.
> - **Compte Administrateur Technique (`TECHNICAL_ADMIN`)** : utilisez ce compte pour créer les comptes des collaborateurs (`/fr/admin/users`), vérifier les sauvegardes et superviser l'infrastructure (`/fr/admin/system`).

---

## 3. Première Connexion, Double Authentification (2FA) & Sécurité des Appareils

### 3.1 Se connecter (`/fr/login`)
1. Rendez-vous sur `/fr/login` (ou `/en/login` pour l'interface anglaise).
2. Saisissez votre adresse email professionnelle et votre mot de passe.
3. **Protection anti-force brute :** Après **5 tentatives infructueuses**, le compte est temporairement verrouillé pendant **15 minutes** et l'événement est consigné dans le journal d'audit.

### 3.2 Enrôlement à la Double Authentification TOTP (`/fr/2fa/setup`)
La double authentification est obligatoire pour les rôles sensibles (`PARTNER`, `LEAD_LAWYER`, `ASSOCIATE_LAWYER`, `ACCOUNTANT`, `FUNCTIONAL_ADMIN`, `TECHNICAL_ADMIN`) :
1. À la première connexion, l'écran `/fr/2fa/setup` affiche un **QR Code**.
2. Ouvrez votre application d'authentification (**Google Authenticator**, **Microsoft Authenticator**, **FreeOTP** ou **Authy**) sur votre téléphone et scannez le QR Code (ou saisissez la clé manuelle).
3. Entrez le code à 6 chiffres généré pour confirmer.
4. **Codes de secours :** Téléchargez ou copiez précieusement vos **codes de secours à usage unique** dans un coffre sécurisé, cochez la confirmation et terminez.

### 3.3 Gestion & Révocation à Distance des Appareils (`/fr/settings/security`)
1. Accédez à votre menu profil (en haut à droite) → **Sécurité** (`/fr/settings/security`).
2. Vous visualisez la liste de tous les **postes de travail et smartphones de palais** connectés à votre compte (nom du terminal, adresse IP, date de dernière activité).
3. **En cas de perte ou de vol d'un téléphone au palais :** Cliquez sur **« Révoquer »** en face de l'appareil concerné. Dès sa prochaine connexion réseau, le téléphone est immédiatement déconnecté et son coffre local hors-ligne est intégralement purgé à distance.

---

## 4. Tableau de Bord & Navigation Globale

### 4.1 Le Tableau de Bord (`/fr/dashboard`)
Votre point d'ancrage quotidien regroupe :
- **Bandeau d'alertes prioritaires :** Délais procéduraux imminents, conflits d'intérêts en attente, demandes d'accès exceptionnel à approuver.
- **Mes prochaines audiences & rendez-vous :** Vue synthétique des 7 prochains jours.
- **Mes tâches urgentes & en retard.**
- **Activité récente sur vos dossiers.**

### 4.2 Barre Supérieure (Top Bar)
- **Recherche Globale (`Ctrl + K` ou `Cmd + K`) :** Recherche instantanée et insensible aux accents dans les dossiers, parties, documents et tâches **strictement filtrée selon vos droits d'accès**.
- **Bouton `+ Créer` :** Accès rapide en 1 clic pour enregistrer une demande prospect, une partie, un dossier, une tâche ou une audience.
- **Indicateur Réseau & Coffre Hors-Ligne :** Indique si vous êtes `En ligne` ou en mode `Hors-ligne chiffré` et permet de synchroniser manuellement votre coffre mobile.
- **Cloche de Notifications :** Rappels d'audiences, échéances dépassées, validations requises et factures échues.

---

## 5. Demandes Entrantes & Pipeline Prospects (`/fr/inquiries`)

Avant même l'ouverture formelle d'un dossier, toute sollicitation (appel téléphonique, visite au cabinet, recommandation, email) est tracée dans **Pratique → Demandes & Prospects** :

1. **Créer une demande :** Cliquez sur **Nouvelle demande**, renseignez l'identité du demandeur, ses coordonnées, le domaine juridique (Contentieux civil, Droit commercial OHADA, Social, Pénal, Conseil, Immobilier...) et le résumé du besoin.
2. **Qualification & Affectation :** Suivez l'avancement sur le tableau **Kanban** (`Nouveau` → `En qualification` → `Vérification conflit` → `Proposition d'honoraires` → `Accepté` / `Refusé`).
3. **Décision & Conversion en Dossier :** Une fois la vérification de conflit d'intérêts effectuée et l'accord trouvé, convertissez directement la demande en **Client actif + Nouveau Dossier** sans ressaisir les informations.

---

## 6. Contrôle des Conflits d'Intérêts (`/fr/conflicts`)

Conformément à la déontologie du Barreau du Cameroun, aucun dossier ne doit être ouvert sans vérification préalable d'absence de conflit d'intérêts :

1. Rendez-vous dans **Pratique → Conflits d'intérêts** (`/fr/conflicts`) (ou directement à l'étape 1 de création d'un dossier).
2. Saisissez le nom du futur client, des dirigeants sociaux ou de la partie adverse.
3. **Moteur de recherche phonétique & trigrammes (`pg_trgm` + `unaccent`) :** Le système détecte les correspondances exactes et proches (fautes de frappe, variantes orthographiques, anciens dossiers archivés, parties adverses passées, sociétés affiliées).
4. **Résultat & Décision :**
   - **Aucune correspondance (`CLEAR`) :** Le certificat de contrôle est horodaté et lié au dossier.
   - **Conflit potentiel détecté (`POTENTIAL_CONFLICT`) :** Le dossier est bloqué jusqu'à examen. Seul un **Associé (`PARTNER`)** peut enregistrer une **Dérogation motivée par écrit (`WAIVED`)** ou refuser le mandat.

---

## 7. Répertoire des Clients, Parties Adverses & Tiers (`/fr/parties`)

Accessible via **Pratique → Clients & Parties** (`/fr/parties`) :

- **Types de fiches :**
  - **Personnes physiques (`INDIVIDUAL`) :** État civil, CNI/Passeport, profession, téléphone, email, adresse, ville.
  - **Personnes morales (`COMPANY`) :** Raison sociale, numéro **RCCM**, **NIU** (Identifiant Unique), forme juridique OHADA (SARL, SA, SAS, GIE...), représentant légal, siège social.
  - **Acteurs judiciaires & Tiers :** Confrères avocats adverses, Huissiers de justice, Notaires, Experts judiciaires, Juridictions.
- **Détection de doublons & Suppression douce (`Soft Delete`) :** Une partie rattachée à un dossier n'est jamais détruite physiquement afin de préserver l'intégrité historique des contrôles de conflits ; elle peut être archivée.

---

## 8. Cycle de Vie des Dossiers, Missions & Procédures (`/fr/matters`)

### 8.1 Ouverture d'un Dossier (`/fr/matters/new`)
L'assistant d'ouverture guide l'avocat étape par étape :
1. **Contrôle de conflit préalable.**
2. **Identification :** Intitulé du dossier (ex: *SABC SA c/ État du Cameroun*), catégorie juridique, avocat responsable (`Lead Lawyer`), priorité (`BASSE`, `NORMALE`, `HAUTE`, `URGENTE`).
3. **Niveau de Confidentialité :**
   - `STANDARD` : Accessible aux avocats du cabinet selon les règles de rôle.
   - `RESTRICTED` (Restreint) : Limité à l'équipe assignée et aux Associés ; exclu par défaut des outils IA et du Portail Client.
   - `STRICT` (Strictement Confidentiel) : **Cloisonnement absolu.** Seuls l'avocat responsable et les membres explicitement nommés voient l'existence du dossier. Un Associé non membre qui doit y accéder déclenche une **auto-jointure formelle auditée** avec notification immédiate à l'avocat responsable.
4. **Référencement automatique :** Le système attribue une référence unique séquentielle inaltérable.

### 8.2 Vue Détaillée d'un Dossier (`/fr/matters/[id]`)
La fiche dossier centralise tous les onglets métiers :
- **Synthèse & Workflow :** Progression d'étape contrôlée par le moteur de workflow (aucun saut d'étape interdit).
- **Parties au dossier :** Client(s), Partie(s) adverse(s), Avocat(s) adverse(s), Huissier, Expert, Magistrat/Juridiction.
- **Équipe du dossier :** Gestion des membres internes avec niveaux `VIEW` (Lecture), `EDIT` (Écriture) ou `MANAGE` (Gestion).
- **Missions & Procédures Judiciaires :** Suivi des instances devant le TPI, TGI, Cour d'Appel, Cour Suprême du Cameroun, CCJA (Abidjan) ou tribunaux arbitraux (numéro de rôle/RG, chambre, statut procédural).
- **Journal des Communications :** Traçabilité des courriers officiels, exploits d'huissier, appels, réunions et emails rattachés au dossier.
- **Gel Juridique (`Destruction Hold`) & Clôture :** Vérification de liste de contrôle avant clôture (tâches soldées, factures réglées, pièces classées), validation de clôture par un Associé, puis application automatique de la durée légale de conservation.

---

## 9. Gestion Électronique des Documents (GED), Modèles & Signature Électronique (`/fr/documents`)

### 9.1 Dépôt, Quarantaine Antivirus & Versioning
1. Depuis `/fr/documents` ou l'onglet **Documents** d'un dossier, cliquez sur **Ajouter un document**.
2. Chaque fichier déposé reçoit :
   - Une **empreinte SHA-256** garantissant son intégrité.
   - Un **contrôle antivirus ClamAV** automatique (`PENDING` → `CLEAN` ou blocage `INFECTED`).
3. **Ajouter une nouvelle version (`+ Version`) :** Chargez une révision d'un projet de conclusions ou de contrat. Les versions `v1`, `v2`, `v3` restent toutes conservées.
4. **Validation (`VALIDATED`) :** Une fois validée par un Associé ou l'Avocat Responsable, la version devient **strictement immuable** (prête pour signification, dépôt au greffe ou partage client).

### 9.2 Génération Documentaire & Signature Électronique
- **Modèles d'actes :** Génération automatisée de projets d'assignations, conclusions, procurations et conventions pré-remplis avec les métadonnées du dossier et des parties.
- **Parapheur & Signature Électronique Interne :** Circuit de visa et scellement cryptographique avec certificat d'horodatage et piste d'audit complète (si activé par l'Associé).

---

## 10. Tâches, Délais, Notes Internes & Suivi du Temps (`/fr/tasks`)

Accessible via **Espace de travail → Mes tâches** (`/fr/tasks`) :
- **Vues Liste & Kanban :** Suivez les tâches par statut (`À faire`, `En cours`, `En attente`, `À valider`, `Terminé`).
- **Listes de contrôle (Checklists) :** Décomposez une formalité complexe (ex: *Constitution et dépôt de dossier d'appel*) en sous-étapes cochables.
- **Notes Internes vs Notes Partageables :**
  - Par défaut, toute note créée sur un dossier est **strictement interne** (`shareable = false`) et couverte par le secret des échanges internes du cabinet.
  - Seule une personne habilitée (`note.share`) peut marquer explicitement une note d'information comme partageable sur le Portail Client.
- **Feuilles de Temps (`Time Entries`) :** Enregistrez les minutes/heures passées par dossier (facturables ou non facturables) pour alimenter automatiquement la facturation au temps passé.

---

## 11. Calendrier Judiciaire, Audiences, Renvois & Flux ICS (`/fr/calendar`)

Accessible via **Espace de travail → Calendrier** (`/fr/calendar`) :
- **Types d'événements :**
  - `HEARING` : Audience judiciaire (plaidoirie, mise en état, référé, délibéré).
  - `PROCEDURAL_DEADLINE` : Délai procédural de rigueur (délai d'appel, opposition à injonction de payer OHADA sous 15 jours, dépôt de mémoire).
  - `MEETING` : Rendez-vous client ou réunion interne.
- **Gestion Déontologique des Renvois d'Audience :**
  - Lorsqu'une affaire est renvoyée à la barre, cliquez sur **Renvoyer l'audience (`Postpone`)**.
  - Indiquez le motif du renvoi (ex: *Communication de pièces adverses*) et la nouvelle date.
  - L'audience initiale passe au statut `POSTPONED` et la nouvelle audience est créée avec un lien de filiation complet (`replacesEventId`), préservant tout l'historique procédural du dossier.
- **Validation des Délais de Rigueur :** Un délai procédural critique requiert une validation formelle (`deadline.validate`) pour disparaître des alertes rouges.
- **Abonnement Agenda ICS (lecture seule) :** Si activé, permet de synchroniser ses audiences sur téléphone avec niveau d'exposition masqué pour préserver la confidentialité des noms clients.

---

## 12. Facturation, Conventions d'Honoraires, Paiements & Fonds Clients CARPA (`/fr/finance`)

Accessible via **Finance → Facturation & Fonds** (`/fr/finance`) :

### 12.1 Conventions d'Honoraires (`Fee Agreements`)
Conformément à l'article 18 de la Loi n° 2024/017, formalisez la convention d'honoraires par dossier :
- Forfait (`FIXED`), Taux horaire (`HOURLY`), Abonnement périodique (`RETAINER`) ou Honoraire de résultat complémentaire (`SUCCESS_FEE`).
- Suivi du statut de signature de la convention.

### 12.2 Factures & Statut Financier Calculé (`Invoices`)
1. Créez un projet de facture (`DRAFT`) avec lignes d'honoraires, débours refacturables et taxes applicables en `XAF`.
2. Soumettez pour validation (`TO_VALIDATE`), puis validation/émission par un Associé ou le Comptable habilité (`invoice.validate`).
3. **Règle d'intégrité comptable :** Le statut de paiement (`Impayée`, `Partiellement payée`, `Soldée`, `En retard`) n'est **jamais modifié à la main** : il est calculé mathématiquement en temps réel à partir des seuls paiements validés.

### 12.3 Encaissements & Modes de Règlement Cameroun (`Payments`)
- Modes pris en charge : **Virement bancaire**, **Chèque**, **Espèces**, **Mobile Money (MTN MoMo / Orange Money)**, **Carte**.
- **Double contrôle :** Tout paiement saisi (par ex. par le Secrétariat) reste en attente jusqu'à sa **validation comptable (`payment.validate`)** avant d'impacter le solde dû de la facture.

### 12.4 Livre Auxiliaire des Fonds Clients — CARPA (`Client Funds`)
- Séparation stricte entre le chiffre d'affaires du cabinet et les **fonds détenus pour le compte de tiers/clients** (consignations, indemnités transactionnelles, séquestres).
- Chaque entrée ou décaissement CARPA fait l'objet d'une écriture dédiée et d'une validation par un Associé (`fund.validate`), interdisant tout solde client négatif.

---

## 13. Rapports, Charge de Travail & Indicateurs de Pilotage (`/fr/reports`)

Accessible aux Associés, Avocats Responsables et Comptables via **Pilotage → Rapports & Indicateurs** (`/fr/reports`) :
- Répartition du portefeuille de dossiers par matière juridique.
- Taux de respect des délais et tâches échues.
- **Charge de travail par avocat (`Workload`) :** Nombre de dossiers actifs, audiences de la semaine et tâches critiques par collaborateur pour équilibrer les affectations.

---

## 14. Bibliothèque Juridique Numérique OHADA / Cameroun / CEMAC (`/fr/library`)

Accessible à tous les membres du cabinet via **Pratique → Bibliothèque** (`/fr/library`) :

1. **Corpus intégré dès l'installation :**
   - **Actes Uniformes OHADA :** *AUPRVE révisé (recouvrement et voies d'exécution)*, *AUDCG (droit commercial général, bail professionnel)*, etc.
   - **Législation Camerounaise :** *Loi n° 2024/017 (profession d'avocat, secret professionnel, CARPA)*, *Code Pénal camerounais (Loi n° 2016/007)*, etc.
   - **Réglementation CEMAC / COBAC.**
   - **Modèles internes du cabinet** (ex: trame de conclusions en réplique devant le TGI).
2. **Recherche instantanée :** Tapez un concept ou numéro d'article (ex: `injonction`, `saisie-attribution`, `secret professionnel`, `Article 308`).
3. **Actions rapides en 1 clic sur chaque article :**
   - **« Copier citation » :** Copie la référence formatée dans le presse-papiers pour l'insérer dans vos conclusions.
   - **« Lier au dossier » :** Attache directement l'article de loi comme note de recherche juridique dans le dossier client de votre choix.

---

## 15. Palais Mobile (PWA Installable) & Mode Hors-Ligne Chiffré (`/fr/mobile`)

Conçu spécialement pour les déplacements au Palais de Justice, en expertise ou en garde à vue :

### 15.1 Installer l'Application sur Smartphone (iOS / Android)
- Sur **Android (Chrome)** : Ouvrez la plateforme, appuyez sur la bannière **« Installer l'application Cabinet »** (ou menu `⋮` → *Ajouter à l'écran d'accueil*).
- Sur **iPhone / iPad (Safari)** : Appuyez sur le bouton **Partager** → **Sur l'écran d'accueil**.

### 15.2 Utiliser le Hub Palais Mobile (`/fr/mobile`)
Quatre onglets tactiles optimisés à une main :
1. **Audiences :** Vos audiences du jour et des 7 prochains jours. Bouton **« Compte-rendu d'audience »** pour noter immédiatement à la barre la date de renvoi, la composition du tribunal ou un incident d'audience.
2. **Délais :** Vos tâches urgentes validables d'un simple geste.
3. **Scan Pièce :** Active directement l'appareil photo arrière du téléphone pour photographier une pièce adverse communiquée à la barre, un exploit d'huissier ou un PV, et l'envoyer instantanément dans le dossier (avec quarantaine antivirus automatique).
4. **Alertes :** Notifications urgentes du cabinet.

### 15.3 Mode Hors-Ligne Chiffré (`AES-256-GCM`) & Conflits (`409`)
- **Périmètre limité de sécurité :** Seuls vos dossiers actifs assignés, vos audiences à 14 jours et vos tâches sont mis en cache localement, **intégralement chiffrés en `AES-256-GCM`** via Web Crypto API.
- **Zéro écrasement silencieux :** Si vous modifiez une tâche hors-ligne au tribunal pendant qu'un associé la modifie au cabinet, lors du retour réseau une fenêtre de **Résolution de Conflit (`409 Conflict`)** affiche les deux versions côte à côte afin que vous choisissiez explicitement laquelle conserver.

---

## 16. Portail Client Sécurisé & Cloisonné (`/fr/portal`)

> **Prérequis :** Désactivé par défaut. Doit être activé globalement par un Associé dans `/fr/admin/system`, puis activé **dossier par dossier** (`STANDARD` uniquement — les dossiers `RESTRICTED` et `STRICT` en sont exclus d'office).

1. **Authentification totalement séparée :** Les comptes clients (`ClientPortalAccount`) sont isolés dans un royaume d'authentification distinct des utilisateurs internes du cabinet (`User`). Un client ne peut jamais obtenir une session interne.
2. **Invitation d'un client (côté Avocat) :**
   - Ouvrez la fiche d'un dossier `STANDARD` → section **Portail Client**.
   - Activez l'accès portail sur le dossier et cliquez sur **Inviter le client**.
   - Transmettez au client le jeton d'activation à usage unique (valable **48 heures**).
3. **Activation & Espace Client (`/fr/portal/login` et `/fr/portal`) :**
   - Le client définit son mot de passe personnel (minimum 10 caractères) et accède uniquement aux éléments **explicitement partagés** par l'avocat :
     - Pièces validées (`VALIDATED`), saines (`CLEAN`) et marquées **Partagées avec le client**.
     - Notes explicitement marquées partageables et dates d'audience partagées.
     - Factures émises et solde restant dû.
     - Dépôt sécurisé de pièces justificatives par le client (placées automatiquement en **quarantaine `DRAFT` + `PENDING`** jusqu'au scan antivirus et validation de l'avocat) et messagerie structurée.
4. **Révocation immédiate :** En 1 clic depuis le dossier, l'avocat peut révoquer l'accès d'un client, invalidant instantanément toutes ses sessions actives.

---

## 17. Assistance par Intelligence Artificielle Supervisée (Module IA)

> **Prérequis :** Désactivé par défaut (`ai.enabled = false`). Nécessite l'approbation d'un transfert externe dans `/fr/admin/system` (conformité Loi n° 2024/017) et l'activation explicite sur le dossier concerné.

1. **Pseudonymisation automatique avant envoi :** Avant tout appel au modèle, le moteur de caviardage interne (`redaction`) masque automatiquement les emails, numéros de téléphone, CNI, RCCM, NIU et noms des parties identifiées.
2. **Exclusion des dossiers sensibles :** Les dossiers `RESTRICTED` et `STRICT` sont bloqués par garde-fou serveur.
3. **Supervision Humaine Obligatoire (Règle `BR-18`) :**
   - Toute synthèse, extraction chronologique ou proposition rédactionnelle générée par l'IA porte le statut **`PENDING_REVIEW` (Brouillon IA non vérifié)**.
   - Un avocat habilité (`ai.review`) doit **relire, corriger si nécessaire et valider (`APPROVED`) ou rejeter (`REJECTED`)** la suggestion avant toute utilisation dans le dossier. Chaque requête et révision est tracée dans l'audit.

---

## 18. Administration, Utilisateurs, Workflows, Audit, Sauvegardes & Réversibilité (`/fr/admin/*`)

### 18.1 Gestion des Utilisateurs (`/fr/admin/users`)
Accessible aux rôles `PARTNER`, `FUNCTIONAL_ADMIN` et `TECHNICAL_ADMIN` :
1. Cliquez sur **« Créer un utilisateur »**.
2. Renseignez le nom complet (ex: *Me Suzanne MBARGA*), l'email professionnel, le rôle parmi les 7 rôles canoniques et la langue (`FR` / `EN`).
3. **Mot de passe temporaire unique :** Copiez le mot de passe temporaire affiché une seule fois à l'écran et transmettez-le de manière sécurisée au collaborateur.
4. **Règles de sécurité strictes :**
   - **Auto-modification interdite :** Personne ne peut modifier son propre rôle ni désactiver son propre compte.
   - **Conservation de l'historique :** Un utilisateur ayant une activité enregistrée (dossiers, actes, factures, audit) ne peut jamais être supprimé ; utilisez **Désactiver** (ce qui révoque immédiatement toutes ses sessions actives).

### 18.2 Matrice des Rôles (`/fr/admin/roles`) & Workflows (`/fr/admin/workflows`)
- `/fr/admin/roles` : Consultation transparente des 113 permissions et de leur attribution exacte par rôle.
- `/fr/admin/workflows` : Visualisation et paramétrage des étapes et transitions autorisées pour les demandes, dossiers, pièces, tâches et factures.

### 18.3 Accès Exceptionnels « Bris de Glace » (`/fr/admin/access-grants`)
Lorsqu'un `TECHNICAL_ADMIN` doit diagnostiquer une anomalie technique sur un dossier précis :
1. L'administrateur technique soumet une demande motivée dans `/fr/admin/access-grants` en précisant le dossier et la raison technique.
2. Un **Associé (`PARTNER`)** examine la demande et l'approuve pour une durée strictement bornée (1 à 4 heures maximum).
3. Un bandeau ambré permanent s'affiche pendant toute la durée de l'accès, chaque lecture est journalisée, et l'accès peut être révoqué à la seconde près par l'Associé.

### 18.4 Journal d'Audit Immuable (`/fr/admin/audit`)
- Consultation et filtrage par acteur, action, type d'entité, dossier ou plage de dates (connexions, échecs de mot de passe, refus de permission, téléchargements de pièces, validations financières, dérogations de conflits).
- Export CSV réservé aux Associés (`audit.export`).

### 18.5 Supervision Système, Sauvegardes & Export de Réversibilité (`/fr/admin/system`)
- **État de santé :** Vérification en temps réel de PostgreSQL, du stockage et de l'antivirus ClamAV.
- **Sauvegardes chiffrées & Tests de restauration :** Déclenchement et suivi des sauvegardes locales et (si approuvé) synchronisation chiffrée Google Drive.
- **Interrupteurs Souverains (Feature Flags) :** Contrôle centralisé d'activation/désactivation du Portail Client, de l'IA, de Google Drive, de l'ICS et de la Réversibilité, avec registre légal des transferts externes.
- **Export de Réversibilité Scellé (`ZIP + SHA-256`) :**
  - Par dossier (`/api/matters/[id]/export`) ou global cabinet (`/api/admin/reversibility/export`, réservé aux Associés/Admins lorsque le drapeau de réversibilité est ouvert).
  - Génère une archive autonome contenant toutes les pièces classées par catégories, `manifest.json` avec empreintes SHA-256 vérifiables, `resume_dossier.csv`, `journal_chronologique.csv`, `registre_communications.csv` et `decompte_financier.csv`, garantissant une indépendance technologique totale du cabinet.

---

## 19. Foire Aux Questions (FAQ) & Bonnes Pratiques Quotidiennes

**Q1 : Pourquoi le compte `admin@gmail.com` (`TECHNICAL_ADMIN`) ne voit-il pas les onglets Dossiers, Calendrier ou Tâches ?**
> C'est une exigence fondamentale du secret professionnel de l'avocat (**Loi camerounaise n° 2024/017**). L'administrateur informatique gère les comptes utilisateurs, la sécurité et les sauvegardes, mais n'a pas accès au secret des dossiers clients. Pour gérer les dossiers, audiences, tâches et factures, connectez-vous avec le compte **Associé (`PARTNER`)** ou créez vos comptes **Avocats (`LEAD_LAWYER`, `ASSOCIATE_LAWYER`)** depuis `/fr/admin/users`.

**Q2 : Comment inviter toute l'équipe du cabinet après l'installation ?**
> 1. Connectez-vous avec le compte Associé (`PARTNER`) ou Administrateur Technique (`TECHNICAL_ADMIN`).
> 2. Allez dans **Administration → Utilisateurs & Rôles** (`/fr/admin/users`).
> 3. Cliquez sur **Créer un utilisateur** pour chaque avocat associé, avocat collaborateur, secrétaire et comptable, et remettez-leur leur mot de passe temporaire afin qu'ils activent leur **2FA** dès leur première connexion.

**Q3 : Que faire si un avocat perd son téléphone contenant son application 2FA ou l'application PWA ?**
> 1. Dans `/fr/settings/security` (ou via un administrateur dans `/fr/admin/users`), cliquez sur **Révoquer les sessions / Révoquer l'appareil** pour couper tout accès et effacer le coffre hors-ligne du téléphone égaré.
> 2. Un administrateur habilité (`user.edit`) peut réinitialiser le 2FA du collaborateur afin qu'il ré-enrôle son nouveau téléphone.

**Q4 : Peut-on supprimer par erreur une facture émise ou une pièce validée ?**
> Non. Une pièce validée est figée (seule une nouvelle version peut être ajoutée) et une facture émise ne se supprime jamais physiquement (elle fait l'objet d'une annulation comptable motivée tracée dans l'audit).
