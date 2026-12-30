/* Novarea Training Platform — Novarea Textiles Bénin */
(function(){
'use strict';
let GROUPS=['Store','Cutting','B1','B2','B3','B4','B5','B6','B7','Expatriés'];
let GID={};GROUPS.forEach((g,i)=>GID[g]='g'+i);
let ROOMS={Cutting:'Big Canteen',B6:'Training Room',B4:'Small Canteen',Store:'Magasins RMWH / FGWH',Expatriés:'Conference Room',B1:'Sur la ligne',B2:'Sur la ligne',B3:'Sur la ligne',B5:'Sur la ligne',B7:'Sur la ligne'};
let SLOTS=['12h00 – 13h30','13h45 – 15h15'];
const TRACKS={PROD:'Production',CUT:'Cutting',STORE:'Store',QC:'Qualité',HR:'RH',NURSE:'Infirmerie',HSE:'HSE',  '5S':'5S',ENG:'Anglais',FR:'Français',EVAL:'Évaluation'};
const JOURS=['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const FORM_VIEWS=['mon','materiel','planning','presence','supports','evaluations','whatsapp'];
const SHORT={messages:'Messages',materiel:'Documents',mon:'Programme',supports:'Supports',evaluations:'Évals',whatsapp:'WhatsApp'};
const NAV=[['accueil','Accueil','M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'],
['mon','Mon programme','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2'],
['materiel','Supports de formation','M12 3v12M7 11l5 5 5-5M5 20h14'],
['planning','Planning','M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z'],
['calendrier','Calendrier','M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18'],
['presence','Présence','M9 12l2 2 4-4M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'],
['participants','Participants','M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75'],
['supports','Supports et quiz','M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM8 20a3 3 0 0 1-3-3'],
['evaluations','Évaluations','M4 20V10M10 20V4M16 20v-7M22 20H2'],
['rapports','Rapports','M3 3v16a2 2 0 0 0 2 2h16M7 16V9M12 16V5M17 16v-4'],
['whatsapp','Images WhatsApp','M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z']];
const SEED_SIGNS=[
['RM Warehouse','Magasin matières premières','Magasin',1],['Fabric Store','Magasin tissus','Magasin',1],['Finished Goods Warehouse','Magasin produits finis','Magasin',1],['CTPAT Warehouse','Magasin CT-PAT','Magasin',1],
['Airport Zone','Zone Aéroport','Production',1],['Killed Garments','Vêtements déclassés','Production',1],['IT Room','Salle informatique','Technique',1],['Generator Room','Groupes électrogènes','Technique',1],
['Security Post','Poste de sécurité','Technique',1],['Electrical Panels','Tableaux électriques','Technique',1],['Compressor Room','Compresseurs','Technique',1],['Chemical Store','Produits chimiques','Technique',1],
['COO Office','Bureau du COO','Administration',0],['CHRO Office','Bureau du DRH','Administration',0],['Conference Room','Salle de conférence','Administration',0],['Finance Office','Bureau des finances','Administration',0],
['Training Room','Salle de formation','Personnel',0],['Small Canteen','Petite cantine','Personnel',0],['Big Canteen','Grande cantine','Personnel',0]
].map((r,i)=>({id:'s'+i,en:r[0],fr:r[1],cat:r[2],restricted:!!r[3]}));
const Q4={code:'LES_4_QUESTIONS',title:'Les 4 questions de la semaine qualité',items:[
{q:'Quelle est la politique qualité de Novarea ? (5 points)',a:'Les 5 points de la politique qualité'},
{q:'Quelle est la politique aiguilles et outils tranchants ? (5 points)',a:'Les 5 points de la politique aiguilles'},
{q:"Qui est l'auditeur QMS ?",a:'Alex'},
{q:"Pour mon opération critique : donne 3 raisons pour lesquelles elle est critique.",a:'3 raisons, propres au poste de la personne'}]};

/* ---------- langue et thème ---------- */
let LANG='fr';try{LANG=localStorage.getItem('ntb_lang')==='en'?'en':'fr';}catch(e){}
document.documentElement.lang=LANG;
const JOURS_EN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MOIS_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const EN={"Rappel : vos effectifs ne sont pas encore confirmés.":"Reminder: your headcount is not confirmed yet.","Relance des formateurs":"Trainer reminders","Confirmez vos effectifs":"Confirm your headcount","Vérifiez le nombre de participants de chaque groupe que vous animez. Si la liste est inexacte, corrigez-la : le service RH sera informé.":"Check the number of participants in each group you teach. If the list is wrong, correct it: the HR team will be informed.","participants":"participants","participant":"participant","Voir la liste":"See the list","Effectif correct":"Headcount is correct","Je corrige":"I need to correct it","Effectif réel":"Actual headcount","Remarque (noms manquants, départs…)":"Note (missing names, departures…)","Valider mes effectifs":"Confirm my headcount","Effectifs confirmés. Merci !":"Headcount confirmed. Thank you!","Effectifs":"Headcount","Revoir mes effectifs":"Review my headcount","Application installée":"App installed","Sur iPhone : touchez le bouton Partager, puis « Sur l’écran d’accueil ».":"On iPhone: tap the Share button, then “Add to Home Screen”.","Ouvrez le menu du navigateur (⋮), puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».":"Open the browser menu (⋮), then “Install app” or “Add to Home screen”.","Français":"Français","English":"English","Passer":"Skip","C’est parti":"Let’s go","Aide":"Help","Revoir le tutoriel":"Replay the tutorial","Bienvenue sur la plateforme de formation":"Welcome to the training platform","Merci de contribuer au programme de formation de Novarea Textiles Bénin. Ici, vous voyez vos séances et vous pointez la présence des participants, depuis votre téléphone.":"Thank you for contributing to the Novarea Textiles Benin training programme. Here you can see your sessions and record participants’ attendance, right from your phone.","Chaque jour, vos séances apparaissent par créneau, avec le groupe et la salle. Les flèches changent de jour ; « Aujourd’hui » ramène à la date du jour.":"Each day, your sessions appear by time slot, with the group and room. The arrows change the day; “Today” brings you back to the current date.","Touchez « Pointer la présence » sur une séance, puis Présent ou Absent pour chaque participant. « Tous présents » va plus vite. Tout est enregistré automatiquement.":"Tap “Mark attendance” on a session, then Present or Absent for each participant. “All present” is faster. Everything is saved automatically.","Un bouton génère l’image du programme du jour, prête à partager dans les groupes WhatsApp.":"One button generates the day’s schedule image, ready to share in WhatsApp groups.","L’engrenage en haut permet de changer la langue ou l’apparence, et d’installer l’application sur l’écran d’accueil. Vous pouvez revoir ce guide à tout moment.":"The gear icon at the top lets you change the language or appearance, and install the app on your home screen. You can replay this guide at any time.","Bonjour":"Hello","matin":"morning","après-midi":"afternoon","nuit":"night","Villa n° 28, Villas Fadoul, quartier Haie Vive, Cocotiers, Cotonou, Bénin":"Villa No. 28, Villas Fadoul, Haie Vive district, Cocotiers, Cotonou, Benin","Paramètres":"Settings","Se déconnecter":"Sign out","Langue":"Language","Apparence":"Appearance","Clair":"Light","Sombre":"Dark","Cycle":"Cycle","Application":"App","Fermer":"Close","Installer l’application":"Install the app","Pour l’installer : menu du navigateur, puis « Ajouter à l’écran d’accueil ».":"To install: browser menu, then “Add to Home screen”.","Programme":"Schedule","Supports":"Materials","Évals":"Assess.","Image WhatsApp du jour":"WhatsApp image of the day","Mon programme":"My schedule","Mon programme du jour":"My schedule today","Aujourd’hui":"Today","À pointer":"To mark","Liste vide":"Empty list","Tous présents (non pointés)":"All present (unmarked)","Pointer la présence":"Mark attendance","Fermer la feuille":"Close sheet","Formateur":"Trainer","— choisir —":"— choose —","Choisissez un formateur.":"Choose a trainer.","Vos séances, créneau par créneau. Ouvrez une séance pour pointer les participants.":"Your sessions, slot by slot. Open a session to mark participants.","Séances du jour par formateur.":"Today’s sessions by trainer.","Mot de passe oublié ?":"Forgot password?","Saisissez d’abord votre adresse e-mail.":"Enter your e-mail address first.","Si un compte existe pour cette adresse, un e-mail de réinitialisation vient d’être envoyé. Pensez à vérifier les indésirables.":"If an account exists for this address, a reset e-mail has just been sent. Check your spam folder too.","Nouveau mot de passe":"New password","Nouveau mot de passe (8 caractères minimum)":"New password (8 characters minimum)","Confirmez le mot de passe":"Confirm password","Les deux mots de passe sont différents.":"The two passwords do not match.","Mot de passe modifié.":"Password changed.","Ce lien a expiré ou a déjà été utilisé. Redemandez-en un.":"This link has expired or was already used. Request a new one.","Jour précédent":"Previous day","Jour suivant":"Next day","Bientôt":"Soon","Bientôt disponible":"Coming soon","En préparation":"In preparation","Le programme de formation de l’usine du Togo rejoindra la plateforme.":"The Togo factory training programme will join the platform.","Cette section accueillera le planning, les présences, les supports et les évaluations de Novarea Textiles Togo, avec les mêmes outils que NTB.":"This section will host the schedule, attendance, materials and assessments for Novarea Textiles Togo, with the same tools as NTB.","Planning et calendrier des formations":"Training schedule and calendar","Listes de participants et présence":"Participant lists and attendance","Supports, quiz et évaluations":"Materials, quizzes and assessments","Rapports par cycle":"Reports per cycle","Retour à l’accueil":"Back to home","Installer l’application":"Install the app","Charge hebdomadaire":"Weekly workload","Séances planifiées et feuilles de présence saisies par semaine":"Planned sessions and attendance sheets entered, per week","Planifiées":"Planned","Feuilles saisies":"Sheets entered","Fiabilité du programme":"Programme reliability","Séances appuyées par un document réel":"Sessions backed by a real document","sourcées":"sourced","Présence par groupe":"Attendance by group","Taux de présence saisi":"Recorded attendance rate","Saisie des présences":"Attendance entry","Aucune présence saisie pour ce cycle. Elle apparaîtra ici dès le premier pointage.":"No attendance entered for this cycle. It will appear here after the first roll call.","sourcées sur un document réel":"backed by a real document","proposées par les RH, à valider":"proposed by HR, to validate","évaluations validées":"assessments passed","Les séances du cycle par jour, semaine ou mois. Cliquez sur un jour pour voir le détail.":"The cycle’s sessions by day, week or month. Click a day to see the detail.","Jour":"Day","Semaine":"Week","Mois":"Month","Précédent":"Previous","Suivant":"Next","Aujourd’hui":"Today","Pas de séance ce jour-là (week-end ou jour non travaillé).":"No session that day (weekend or non-working day).","Les listes de groupe issues du rapport journalier des effectifs (Daily Manpower Report), avec leur assiduité. Cliquez sur une personne pour sa fiche.":"Group lists from the Daily Manpower Report, with their attendance. Click a person for their profile.","nom":"name","Participant":"Participant","Présences":"Attendances","Taux":"Rate","Quiz moyen":"Average quiz","Aucune liste de participants. Ajoutez les noms de chaque groupe dans la page Présence.":"No participant list. Add each group’s names on the Attendance page.","300 premiers résultats : affinez la recherche.":"First 300 results: refine the search.","Choisissez une personne dans la liste des participants.":"Pick a person from the participants list.","séances suivies":"sessions attended","absences":"absences","quiz moyen /5":"average quiz /5","quiz à 4/5 ou plus":"quizzes at 4/5 or more","Historique de formation":"Training history","30 dernières séances pointées":"Last 30 sessions marked","Pas encore d’évaluation saisie.":"No assessment entered yet.","Badges":"Badges","Assidu":"Consistent","90 % de présence minimum, 5 séances pointées au moins":"At least 90% attendance over 5+ sessions","Quiz parfait":"Perfect quiz","Au moins un 5/5 à un quiz oral":"At least one 5/5 on an oral quiz","Métier validé":"Trade skill passed","Évaluation orale validée":"Oral assessment passed","Régulier":"Regular","10 séances suivies":"10 sessions attended","Aucune présence saisie pour cette personne pour le moment.":"No attendance entered for this person yet.","présent":"present","absent":"absent","quiz":"quiz","métier":"trade skill","tronc commun":"common core","Indicateurs calculés à partir des présences, quiz et évaluations réellement saisis.":"Indicators computed from the attendance, quizzes and assessments actually entered.","7 jours":"7 days","30 jours":"30 days","Tout le cycle":"Whole cycle","séances sur la période":"sessions in the period","feuilles saisies":"sheets entered","couverture de saisie":"entry coverage","taux de présence":"attendance rate","Présents et absents":"Present and absent","Présents":"Present","Absents":"Absent","Par semaine":"By week","Répartition par thème":"Breakdown by theme","Séances de la période":"Sessions in the period","Charge des formateurs":"Trainer workload","Aucune présence saisie sur la période.":"No attendance entered in the period.","Pas encore de données.":"No data yet.","Alertes":"Alerts","Aucune alerte : tout est en ordre.":"No alerts: everything is in order.","Aucun résultat.":"No results.","Rechercher… ( / )":"Search… ( / )","Recherche globale":"Global search","Réduire le menu":"Collapse menu","Hors cycle":"Outside cycle","Graphique":"Chart","sourcée":"sourced","validée":"validated","Pas encore de feuille saisie.":"No sheet entered yet.","Pointer la présence":"Mark attendance","Feuilles saisies par jour (20 attendues : 10 groupes × 2 créneaux)":"Sheets entered per day (20 expected: 10 groups × 2 slots)","Lun":"Mon","Mar":"Tue","Mer":"Wed","Jeu":"Thu","Ven":"Fri","Connexion":"Sign in","Ressources Humaines":"Human Resources","● PLATEFORME":"● PLATFORM","● BÉNIN":"● BENIN",
"Accueil":"Home","Calendrier":"Calendar","Participants":"Participants","Rapports":"Reports","Rapports et analyses":"Reports and analytics","Fiche participant":"Participant profile","Planning":"Schedule","Présence":"Attendance","Supports et quiz":"Materials and quizzes","Évaluations":"Assessments","Signalétique":"Signage","Images WhatsApp":"WhatsApp images","Équipe":"Team","Quitter":"Sign out",
"Navigation":"Navigation","Cycle":"Cycle","Novembre 2026":"November 2026","Décembre 2026":"December 2026","Année 2027":"Year 2027",
"RH":"HR","Formateur":"Trainer","Chef de département":"Department head","Lecture seule":"Read only",
"Adresse e-mail":"E-mail address","Mot de passe (8 caractères minimum)":"Password (8 characters minimum)","Se connecter":"Sign in","Créer mon accès":"Create my access","Première connexion ? Créer mon accès":"First time? Create my access","J’ai déjà un accès":"I already have access",
"Plateforme de formation · Novarea Textiles Bénin":"Training platform · Novarea Textiles Bénin","E-mail ou mot de passe incorrect.":"Incorrect e-mail or password.",
"Compte créé. Confirmez votre adresse via l’e-mail reçu, puis connectez-vous.":"Account created. Confirm your address using the e-mail you received, then sign in.",
"Accès en attente":"Access pending","Se déconnecter":"Sign out",
"Données partagées en ligne":"Shared data online","Connexion…":"Connecting…","Novarea Textiles Bénin · Ressources Humaines":"Novarea Textiles Benin · Human Resources",
"Programme de formation":"Training programme","séances planifiées":"planned sessions","séances sourcées sur un document réel":"sessions backed by a real document","séances proposées par les RH, à valider":"sessions proposed by HR, to be validated","conflits de formateur":"trainer conflicts","séances sans formateur confirmé":"sessions without a confirmed trainer","feuilles de présence saisies":"attendance sheets entered","taux de présence saisi":"attendance rate recorded","évaluations en cours":"assessments in progress",
"Date":"Date","Ouvrir le planning":"Open the schedule","Image WhatsApp du jour":"Today's WhatsApp image",
"À confirmer":"To be confirmed","Équipe formation":"Training team",
"Groupe":"Group","Salle":"Room","Créneau":"Slot","Modifier":"Edit","Module":"Module","Formateur : ":"Trainer: ",
"12h00 – 13h30":"12:00 – 13:30","13h45 – 15h15":"13:45 – 15:15",
"Par jour":"By day","Par groupe":"By group","Par formateur":"By trainer","Importer un planning":"Import a schedule","Exporter en CSV":"Export to CSV",
"Un formateur ne peut pas être dans deux salles au même créneau : les conflits sont encadrés en rouge.":"A trainer cannot be in two rooms at the same time: conflicts are outlined in red.",
"à valider":"to validate","modifié":"edited","Contenu proposé par les RH, en attente de validation":"Content proposed by HR, awaiting validation",
"Séance annulée":"Session cancelled","Enregistrer":"Save","Rétablir l'original":"Restore the original","Fermer":"Close","Annuler":"Cancel","Retirer":"Remove",
"Séance mise à jour.":"Session updated.","Séance rétablie.":"Session restored.","Cycle importé.":"Schedule imported.","Choisissez d'abord le fichier.":"Choose the file first.",
"Choisissez le fichier JSON des séances (même format que « Novembre_Seances_Novembre_2026.json »).":"Choose the sessions JSON file.",
"Choisissez le fichier JSON des séances (même format que « Novarea_Seances_Novembre_2026.json »).":"Choose the sessions JSON file (same format as “Novarea_Seances_Novembre_2026.json”).",
"Nom du cycle":"Cycle name","Premier jour":"First day","Jours non travaillés (AAAA-MM-JJ, séparés par des virgules)":"Non-working days (YYYY-MM-DD, comma-separated)","Fichier des séances":"Sessions file","Importer":"Import",
"Fichier illisible : il doit être une liste de séances avec day, slot, group, code, trainer.":"Unreadable file: it must be a list of sessions with day, slot, group, code, trainer.",
"Téléchargement indisponible ici.":"Download not available here.","Image enregistrée.":"Image saved.","Fichier enregistré.":"File saved.","Téléchargement impossible.":"Download failed.","Copié.":"Copied.","Copie refusée par le navigateur.":"Copy refused by the browser.",
"Enregistrement refusé ou impossible.":"Save refused or impossible.","Suppression impossible.":"Deletion impossible.","Chargement impossible.":"Loading failed.",
"Présence et quiz oral":"Attendance and oral quiz","Pointez chaque participant et notez le quiz de 5 questions (réussite à 4/5). La feuille signée papier FORM-RH-01 reste la preuve ; ici, on garde le suivi.":"Mark each participant and score the 5-question quiz (pass mark 4/5). The signed paper sheet FORM-RH-01 remains the proof; here we keep the tracking.",
"Aucune séance pour ce groupe à ce créneau.":"No session for this group in this slot.","Pointer tous les non pointés présents":"Mark all unmarked as present",
"N°":"No.","Nom et prénoms":"Full name","Quiz /5":"Quiz /5","Présent":"Present","Absent":"Absent","Un nom par ligne":"One name per line","Enregistrer la liste":"Save the list","Source : le rapport journalier des effectifs (Daily Manpower Report). Aucun nom n'est préchargé.":"Source: the Daily Manpower Report. No name is preloaded.",
"Supports et quiz ":"Materials and quizzes","Catalogue des modules du cycle. Chaque module peut avoir son quiz oral de 5 questions, que le formateur lance depuis son téléphone.":"Catalogue of the cycle's modules. Each module can have its 5-question oral quiz, which the trainer launches from their phone.",
"Recherche":"Search","code ou titre":"code or title","Thème":"Theme","Tous":"All","Filtrer":"Filter","Lancer « Les 4 questions »":"Start “The 4 questions”","Créer le quiz":"Create the quiz","Lancer":"Start","Aucun module ne correspond.":"No matching module.",
"Production":"Production","Qualité":"Quality","Infirmerie":"Clinic","Anglais":"English","Français":"French","Évaluation":"Assessment",
"Juste":"Correct","À revoir":"To review","Recommencer":"Restart","Voir la réponse attendue":"Show the expected answer","(réponse non renseignée)":"(answer not filled in)",
"Réponse attendue":"Expected answer","Ajouter une question":"Add a question","Ce quiz de référence n'est pas modifiable.":"This reference quiz cannot be edited.","Quiz enregistré.":"Quiz saved.","Écrivez les questions d'après le support de séance : aucune question n'est inventée par la plateforme.":"Write the questions from the session material: the platform invents no question.",
"Évaluations orales":"Oral assessments","Dix énoncés VRAI ou FAUX, 7 sur 10 pour réussir. Pour le métier, 7/10 avec un geste « à revoir » ne vaut pas validation.":"Ten TRUE or FALSE statements, 7 out of 10 to pass. For the trade, 7/10 with a gesture “to review” is not a pass.",
"Ce cycle ne contient pas de séance d'évaluation.":"This cycle contains no assessment session.","Journée":"Day","Examinateurs : ":"Examiners: ","aucune séance d'évaluation pour ce groupe ce jour-là":"no assessment session for this group that day",
"Copier la liste de rattrapage":"Copy the make-up list","Nom":"Name","Résultat":"Result","Acquis":"Mastered","Validé":"Passed","À rattraper":"To retake","Compréhension":"Comprehension","Métier":"Trade","Entretien":"Interview","Geste au poste":"Gesture at the workstation","Tronc commun":"Common core",
"Signalétique ":"Signage","Plaques de porte A3 paysage, bleu marine, anglais en grand et français en italique. Modifiez le texte, l'image se met à jour.":"A3 landscape door signs, navy blue, English in large type and French in italics. Edit the text and the image updates.",
"Le logo est celui du dossier Training Materials. À compléter sur site : numéro de salle, pictogrammes de sécurité, traits de coupe et fond perdu pour l'impression à la taille réelle.":"The logo comes from the Training Materials folder. To complete on site: room number, safety pictograms, crop marks and bleed for full-size printing.",
"Ajouter une plaque":"Add a sign","Anglais (grand)":"English (large)","Français (italique)":"French (italic)","Catégorie":"Category","Bandeau « accès réservé »":"“Restricted access” banner","Télécharger l'image":"Download the image","accès réservé":"restricted access","Plaque enregistrée.":"Sign saved.","Plaque retirée.":"Sign removed.","Aperçu de la plaque":"Sign preview",
"Magasin":"Warehouse","Technique":"Technical","Personnel":"Staff",
"Sur la ligne":"On the line","Magasins RMWH / FGWH":"RMWH / FGWH warehouses",
"Une image par jour, au format téléphone, à partager dans les groupes. La langue de l’image suit celle de l’interface (FR ou EN).":"One image per day, in phone format, to share in the groups. The image language follows the interface language (FR or EN).",
"Aujourd’hui est avant le début du cycle : premier jour affiché.":"Today is before the start of the cycle: showing the first day.","Aujourd’hui est après la fin du cycle : dernier jour affiché.":"Today is after the end of the cycle: showing the last day.","Aujourd’hui n’est pas un jour travaillé : prochain jour travaillé affiché.":"Today is not a working day: showing the next working day.","Rappels de séance":"Session reminders","Activer les rappels":"Enable reminders","Activer les rappels de séance":"Enable session reminders","Activer":"Enable","Plus tard":"Later","Désactiver":"Turn off","Envoyer un test":"Send a test","Recevez une notification 15 min et 5 min avant chaque training, même application fermée.":"Get a notification 15 min and 5 min before each training, even when the app is closed.","Rappels activés : 15 min et 5 min avant chaque training.":"Reminders on: 15 min and 5 min before each training.","Rappels activés.":"Reminders enabled.","Autorisation refusée.":"Permission denied.","Activation impossible.":"Could not enable.","Envoi impossible.":"Could not send.","Notification de test envoyée : elle arrive dans moins d’une minute.":"Test notification sent: it arrives within a minute.","Non disponible sur ce navigateur.":"Not available on this browser.","Sur iPhone, installez d’abord l’application sur l’écran d’accueil pour recevoir les rappels.":"On iPhone, first install the app on your home screen to receive reminders.","Notifications bloquées : autorisez-les dans les réglages du navigateur pour ce site.":"Notifications blocked: allow them in your browser settings for this site.","Messages":"Messages","Messages aux formateurs":"Messages to trainers","Envoyez une annonce : pop-up dans l’interface des formateurs, notification sur le téléphone et WhatsApp, au choix.":"Send an announcement: pop-up in the trainers’ interface, phone notification and WhatsApp, as you choose.","Nouveau message":"New message","Titre":"Title","Message":"Message","Destinataires":"Recipients","Canaux":"Channels","Tous les formateurs":"All trainers","Choisir des personnes":"Pick people","Envoyer":"Send","Pop-up dans l’application":"Pop-up in the app","Notification sur le téléphone":"Phone notification","WhatsApp (ouvre les conversations)":"WhatsApp (opens the chats)","La notification téléphone n’arrive qu’aux personnes qui ont activé les rappels. WhatsApp s’ouvre avec le message prêt : il suffit d’appuyer sur Envoyer.":"The phone notification only reaches people who enabled reminders. WhatsApp opens with the message ready: just tap Send.","Messages envoyés":"Sent messages","Aucun message envoyé pour le moment.":"No message sent yet.","Lecture":"Read","Destinataires":"Recipients","Supprimer":"Delete","Supprimer ce message ?":"Delete this message?","Titre et message requis.":"Title and message required.","Choisissez au moins un destinataire.":"Pick at least one recipient.","Choisissez au moins un canal.":"Pick at least one channel.","Envoi impossible.":"Could not send.","Message des RH":"Message from HR","J’ai lu":"Got it","Plus tard":"Later","Envoyer sur WhatsApp":"Send on WhatsApp","Chaque bouton ouvre WhatsApp avec le message déjà écrit : il reste à appuyer sur Envoyer.":"Each button opens WhatsApp with the message already written: just tap Send.","Partager dans un groupe ou un contact":"Share to a group or contact","Copier le message":"Copy the message","Par personne":"Per person","Aucun destinataire.":"No recipient.","Message copié.":"Message copied.","Ajoutez d’abord un numéro.":"Add a number first.","Numéro WhatsApp":"WhatsApp number","Utilisé par les RH pour vous écrire sur WhatsApp.":"Used by HR to message you on WhatsApp.","Numéro enregistré.":"Number saved.","Enregistrement impossible.":"Could not save.","Test programmé : la notification sonne dans 15 secondes. Vous pouvez fermer l’application.":"Test scheduled: the notification rings in 15 seconds. You can close the app.","Si une notification n’arrive pas : Réglages du téléphone > Applications > Novarea Training > Batterie > « Non restreinte ».":"If a notification does not arrive: phone Settings > Apps > Novarea Training > Battery > “Unrestricted”.","Jour précédent":"Previous day","Jour suivant":"Next day","Copier le texte WhatsApp":"Copy the WhatsApp text","Aperçu de l'image WhatsApp":"WhatsApp image preview",
"Équipe et accès":"Team and access","Invitez une personne par e-mail et choisissez son rôle. Elle crée son mot de passe à la première connexion.":"Invite a person by e-mail and choose their role. They create their password at first sign-in.",
"Chargement…":"Loading…","e-mail":"e-mail","Nom (facultatif)":"Name (optional)","Inviter":"Invite","Accès actifs":"Active access","Invitations en attente":"Pending invitations","E-mail":"E-mail","Rôle":"Role",
"Invitation impossible.":"Invitation failed.","Invitation enregistrée.":"Invitation saved.","Changement impossible.":"Change failed.","Rôle modifié.":"Role updated.",
"Former, suivre, progresser.":"Train, track, progress.","La plateforme de formation de Novarea Textiles Bénin.":"The training platform of Novarea Textiles Benin.","Programme du jour":"Today’s schedule","Chaque formateur voit ses séances, ses salles et ses groupes.":"Each trainer sees their sessions, rooms and groups.","Présences et quiz":"Attendance and quizzes","La feuille de présence se remplit en quelques touches.":"The attendance sheet is filled in a few taps.","Rappels de séance":"Session reminders","Une notification 15 et 5 minutes avant le début.":"A notification 15 and 5 minutes before the start.","Aucun":"None","Rechercher une personne…":"Search for a person…","accès non créé":"no access yet","sans pop-up":"no pop-up","Votre rôle":"Your role","Mode clair":"Light mode","Mode sombre":"Dark mode","Langue":"Language",
"Programme de formation et supports de l’usine du Togo.":"Training programme and materials of the Togo plant.","Cette section est réservée à l’équipe RH.":"This section is reserved for the HR team.","Supports de formation":"Training materials","Ajouter des documents":"Add documents","Documents internes, visibles uniquement après connexion.":"Internal documents, visible only after signing in.","Aucun document. Utilisez « Ajouter des documents ».":"No documents. Use “Add documents”.","Aucun document pour le moment.":"No documents yet.","Aucun planning NTT enregistré.":"No NTT schedule saved.","Télécharger":"Download","Téléchargement…":"Downloading…","Envoi":"Uploading","document(s) ajouté(s)":"document(s) added","échec(s)":"failed","Supprimer ce document ?":"Delete this document?","Formation NTT":"NTT training","Plannings":"Schedules","Cours d’anglais":"English classes","Affichages des départements":"Department displays","Discipline":"Discipline","Propreté et 5S":"Housekeeping and 5S","Ressources humaines et autres":"HR and other",
"Présence NTT":"NTT attendance","Participants NTT":"NTT participants","Profils NTT":"NTT profiles","Rapports NTT":"NTT reports","WhatsApp du jour NTT":"NTT WhatsApp of the day","Il manque les listes de participants.":"Participant lists are missing.","Il manque les listes de participants et les feuilles de présence.":"Participant lists and attendance sheets are missing.","Aucune image du jour n’est préparée pour NTT.":"No daily image has been prepared for NTT.","Pas encore disponible":"Not available yet","Pas encore disponible pour NTT":"Not available for NTT yet","Voir le planning NTT":"See the NTT schedule","Revenir à NTB":"Back to NTB","Planning NTT":"NTT schedule","Programme de formation de l’usine du Togo.":"Training programme of the Togo plant.","Supports NTT":"NTT materials","Documents de formation de l’usine du Togo.":"Training documents of the Togo plant.","Évaluations NTT":"NTT evaluations","Tests et quiz. Aucun résultat n’est encore enregistré pour NTT.":"Tests and quizzes. No results recorded for NTT yet.","Tests et quiz":"Tests and quizzes",
"documents de formation":"training documents","Aucune séance NTT aujourd’hui.":"No NTT session today.","Les séances par jour et par mois. Cliquez sur un jour pour voir le détail.":"Sessions by day and month. Click a day to see the details.","2 séances":"2 sessions","Sam":"Sat","titre":"title","Aucun document ne correspond.":"No matching document.","Documents de formation de l’usine du Togo, visibles uniquement après connexion.":"Training documents of the Togo plant, visible only after signing in.","Tests et quiz de l’usine du Togo.":"Tests and quizzes of the Togo plant.","Aucun résultat n’est encore enregistré pour NTT.":"No results recorded for NTT yet.","Pointez chaque participant et notez le quiz.":"Mark each participant and grade the quiz.","Aucune liste de participants NTT pour le moment. Le pointage sera possible dès leur réception.":"No NTT participant list yet. Attendance can be marked once received.","Les listes de groupe, avec leur assiduité.":"Group lists with attendance.","Aucune liste de participants NTT pour le moment.":"No NTT participant list yet.","Présences et évaluations par période.":"Attendance and evaluations by period.","Les rapports NTT apparaîtront après les premiers pointages.":"NTT reports will appear after the first attendance records.","L’image du jour à partager.":"The image of the day to share.",
"Feuilles saisies par jour et par créneau":"Sheets filled by day and slot","Documents de formation":"Training documents",
"Le support de chaque séance du jour, à télécharger en PDF ou PowerPoint.":"The material for each of today's sessions, to download as PDF or PowerPoint.","Les documents NTT sont dans « Supports et quiz ».":"NTT documents are under “Materials and quizzes”.","Les supports ne sont pas accessibles. ":"The materials cannot be reached. ","Support non disponible":"No material yet","Ajouter le support":"Add the material","Importer les supports":"Import the materials","modules du cycle avec support":"cycle modules with material","nom(s) non reconnu(s)":"unrecognised file name(s)","Choisissez un formateur dans la liste pour voir ses supports.":"Choose a trainer in the list to see their materials.","Réessayer":"Retry",
"Supports du jour":"Today's training materials","Les supports des modules du jour, en PDF ou PowerPoint":"Materials for the day's modules, as PDF or PowerPoint","Aucune séance ce jour.":"No session on this day.","Voir par formateur":"View by trainer","Le support du jour, à télécharger en PDF ou PowerPoint.":"Today's material, to download as PDF or PowerPoint.",
"Supports disponibles":"Training materials available","Modules du cycle avec et sans support sur la plateforme":"Cycle modules with and without material on the platform","disponibles":"available","avec support":"with material","sans support":"without material","Voir les modules sans support":"See modules without material",
"Les documents des séances du jour":"Documents for the day's sessions","Voir par séance":"View by session","Tous les documents NTT":"All NTT documents","Tous les modules du cycle":"All modules this cycle",
"Supports de formation":"Training materials",
"Expatriés":"Expatriates","Groupe ":"Group ","Salle : ":"Room: ","Titre (ex. Changement de salle demain)":"Title (e.g. Room change tomorrow)","Votre message…":"Your message…","✓ Tous les formateurs ont confirmé leurs effectifs.":"✓ All trainers have confirmed their headcount.","Effectifs confirmés par les formateurs":"Headcounts confirmed by trainers","Aucune confirmation pour le moment.":"No confirmation yet.","Les trois défauts les plus fréquents":"Top 3 defects","Contrôle A (A Check)":"A Check","Carton vert, carton jaune, carton rouge":"Green card, Yellow card, Red card","Les opérations critiques":"Critical operations","Le rapport 7/0":"7/0 Report","La carte des 10 défauts":"10 Defect card","La codification des défauts":"Defect codes","Inspection des tissus":"Fabric inspection","Inspection de la coupe":"Cutting inspection","Audit AQL":"AQL audit","Avant l’arrivée et documentation":"Pre-arrival & documentation","Réception, déchargement et bon de réception (GRN)":"Receiving, offloading & GRN","Inspection, empilage et étiquetage":"Inspection, stacking & labeling","Confirmation du style et planification ERP (Tracker360)":"Style confirmation & ERP planning (Tracker360)","Sorties, rapprochement et rapports":"Issuance, reconciliation & reporting","Entrées en production et bordereau (challan)":"Production intake & challan","CTPAT, détection d’aiguilles et mise en carton":"CTPAT, needle detection & carton packing","Bon de mouvement, étiquettes et rangement":"Movement slip, stickers & storage","Inspection finale et contrôles avant chargement":"Final inspection & pre-loading checks","Chargement, scellage et registres d’expédition":"Loading, sealing & dispatch records",
"Modules de formation du cycle, hors évaluations":"Training modules of the cycle, excluding assessments","Livrets d’évaluation et de rattrapage":"Assessment and resit booklets",
"Prochain rattrapage":"Next resit","Prochaine évaluation":"Next assessment","aujourd’hui":"today","Jour de rattrapage !":"Resit day!","Jour d’évaluation !":"Assessment day!","groupes concernés":"groups concerned","groupe concerné":"group concerned","Vous évaluez":"You are assessing","Ouvrir les livrets":"Open the booklets","Saisir les résultats":"Enter results",
"Quiz de 10 questions VRAI ou FAUX, 7 sur 10 pour réussir.":"A 10-question TRUE or FALSE quiz, 7 out of 10 to pass.","Évaluation validée":"Assessment passed","Quiz d’évaluation réussi":"Assessment quiz passed",
"Quiz compréhension":"Comprehension quiz","Quiz métier":"Trade quiz","Quiz tronc commun":"Common core quiz",
"Quiz de compréhension : 7 sur 10 pour réussir. Entretien noté sur 8 : 5 pour réussir.":"Comprehension quiz: 7 out of 10 to pass. Interview scored out of 8: 5 to pass.","Entretien /8":"Interview /8","entretien":"interview",
"Consultation seule.":"Read only.","Saisie fermée : elle ouvre uniquement le jour de l’évaluation.":"Entry closed: it opens only on the assessment day.","Saisie ouverte aujourd’hui pour votre épreuve uniquement.":"Entry open today for your own test only.","Saisie fermée : vous n’évaluez pas ce groupe aujourd’hui.":"Entry closed: you are not assessing this group today.",
"Droits de saisie des évaluations non mis à jour.":"Assessment entry rights were not updated."
};
const RX=[
[/^Télécharger en (PDF|PowerPoint) : (.+)$/,'Download as $1: $2'],
[/^Votre nom \((.+)\) ne correspond à aucun formateur du plan\. Choisissez un formateur dans la liste pour voir son programme\.$/,'Your name ($1) does not match any trainer in the plan. Choose a trainer in the list to see their programme.'],
[/^Tous mes modules du cycle \((\d+)\)$/,'All my modules this cycle ($1)'],
[/^Novarea Textiles Togo : (\d+) jours, (\d+) séances, de (\d+)h(\d+) à (\d+)h(\d+)\.$/,'Novarea Textiles Togo: $1 days, $2 sessions, from $3:$4 to $5:$6.'],
[/^(\d+) sélectionné\(s\)$/,'$1 selected'],[/^(\d+) \/ (\d+) lu\(s\)$/,'$1 / $2 read'],
[/^Métier (.+)$/,'Trade skill $1'],[/^Geste au poste (.+)$/,'Hands-on skill $1'],[/^Tronc commun (.+)$/,'Common core $1'],[/^Compréhension (.+)$/,'Comprehension $1'],[/^Entretien (.+)$/,'Interview $1'],
[/^(\d+) séances en conflit de formateur$/,'$1 sessions with a trainer conflict'],[/^(\d+) séances sans formateur confirmé dans les 5 prochains jours$/,'$1 sessions without a confirmed trainer in the next 5 days'],[/^(\d+) feuilles de présence non saisies aujourd’hui$/,'$1 attendance sheets not entered today'],
[/^(\d+) séances$/,'$1 sessions'],[/^(\d+) sourcées$/,'$1 sourced'],[/^(\d+) à valider$/,'$1 to validate'],[/^(\d+) participants$/,'$1 participants'],[/^Groupe (.+)$/,'Group $1'],[/^(.+) · (\d+) \/ 20 feuilles saisies$/,'$1 · $2 / 20 sheets entered'],
[/^Équipe formation · (\d+) séances? · (\d+) groupes?$/,'Training team · $1 sessions · $2 groups'],[/^(.+) · (\d+) séances par ce créneau$/,'$1'],
[/^Cycle (.+) : (\d+) jours, (\d+) séances, 10 groupes, de 12h00 à 15h30\.$/,'Cycle $1: $2 days, $3 sessions, 10 groups, from 12:00 to 15:30.'],
[/^(\d+) séances en conflit de formateur\. Modifiez l'une des deux\.$/,'$1 sessions with a trainer conflict. Edit one of the two.'],
[/^(\d+) présents$/,'$1 present'],[/^(\d+) absents$/,'$1 absent'],[/^(\d+) non pointés$/,'$1 not marked'],[/^(\d+) ≥ 4\/5 au quiz$/,'$1 ≥ 4/5 on the quiz'],
[/^La liste du groupe (.+) est vide\. Collez les noms ci-dessous \(un par ligne\) pour pouvoir pointer\.$/,'The list for group $1 is empty. Paste the names below (one per line) to mark attendance.'],
[/^La liste du groupe (.+) est vide\. Ajoutez-la dans la page Présence\.$/,'The list for group $1 is empty. Add it on the Attendance page.'],
[/^Liste du groupe (.+)$/,'List of group $1'],[/^Liste enregistrée \((\d+) noms\)\.$/,'List saved ($1 names).'],
[/^Note du quiz pour (.+)$/,'Quiz score for $1'],[/^Modifier le quiz \((\d+)\)$/,'Edit the quiz ($1)'],
[/^(.*) · question (\d+) sur (\d+)$/,'$1 · question $2 of $3'],[/^Réussi \(seuil (\d+)\/(\d+)\)$/,'Passed (threshold $1/$2)'],[/^À reprendre \(seuil (\d+)\/(\d+)\)$/,'To retake (threshold $1/$2)'],
[/^(.*) · (\d+) séances? · (\d+) groupes?$/,(m,w,a,b)=>(w==='À confirmer'?'To be confirmed':w)+' · '+a+(a>1?' sessions · ':' session · ')+b+(b>1?' groups':' group')],[/^Question (\d+)$/,'Question $1'],
[/^(\d+) validés$/,'$1 passed'],[/^(\d+) à rattraper$/,'$1 to retake'],[/^(\d+) à saisir$/,'$1 to enter'],
[/^(\d+) séances lues\.$/,'$1 sessions read.'],[/^Téléchargement impossible : (.+)$/,'Download failed: $1'],
[/^Votre rôle \((.+)\) ne permet pas cette modification\.$/,'Your role ($1) does not allow this change.'],
[/^Le compte (.+) n’a pas encore de rôle\. Demandez au service RH de vous inviter, puis reconnectez-vous\.$/,'The account $1 has no role yet. Ask the HR department to invite you, then sign in again.'],
[/^Retirer l’accès de (.+) \?$/,'Remove access for $1?']
];
const FR_NOMS={'Small Canteen':'Petite cantine','Big Canteen':'Grande cantine','Training Room':'Salle de formation','Conference Room':'Salle de conférence',Store:'Magasin',Cutting:'Coupe'};
function frT(s){return Object.prototype.hasOwnProperty.call(FR_NOMS,s)?FR_NOMS[s]:s.replace(/^(Store|Cutting)(?= · )|(?<=^Liste du groupe )(Store|Cutting)$/,m=>FR_NOMS[m]);}
function T(s){if(typeof s!=='string')return s;if(LANG!=='en')return frT(s);if(Object.prototype.hasOwnProperty.call(EN,s))return EN[s];for(const [r,t] of RX)if(r.test(s))return s.replace(r,t);return s;}
function applyTheme(){let t=null;try{t=localStorage.getItem('ntb_theme');}catch(e){}if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);else document.documentElement.removeAttribute('data-theme');}
function effTheme(){return document.documentElement.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');}
let deferredInstall=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;});
function prefsBar(site){
  const tb=h('button',{class:'pbtn',type:'button',title:effTheme()==='dark'?'Mode clair':'Mode sombre','aria-label':effTheme()==='dark'?'Mode clair':'Mode sombre',onclick:()=>{const n=effTheme()==='dark'?'light':'dark';try{localStorage.setItem('ntb_theme',n);}catch(e){}applyTheme();const d=n==='dark';tb.textContent=d?'☀':'☾';const l=T(d?'Mode clair':'Mode sombre');tb.title=l;tb.setAttribute('aria-label',l);}},effTheme()==='dark'?'☀':'☾');
  const lb=c=>h('button',{class:'pbtn'+(LANG===c.toLowerCase()?' on':''),type:'button',lang:c.toLowerCase(),onclick:()=>{if(LANG===c.toLowerCase())return;try{localStorage.setItem('ntb_lang',c.toLowerCase());}catch(e){}location.reload();}},c);
  const ib=h('button',{class:'pbtn inst',type:'button',hidden:!deferredInstall,title:'Installer l\u2019application','aria-label':'Installer l\u2019application',onclick:async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;ib.hidden=true;}},'⬇');
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;ib.hidden=false;});
  window.addEventListener('appinstalled',()=>{deferredInstall=null;ib.hidden=true;});
  const sb2=c=>h('button',{class:'pbtn'+(c===siteNow()?' on':''),type:'button','data-site':c,title:c==='NTT'?'Novarea Textiles Togo':'Novarea Textiles Bénin',onclick:()=>setSite(c)},c);
  return h('div',{class:'prefs'},site?h('div',{class:'lang site',role:'group','aria-label':'Site'},sb2('NTB'),sb2('NTT')):null,h('div',{class:'lang',role:'group','aria-label':'Langue'},lb('FR'),lb('EN')),tb,ib);}

/* ---------- utilitaires ---------- */
const $=(s,r)=>(r||document).querySelector(s);
function h(tag,attrs,...kids){const e=document.createElement(tag);
  for(const k in (attrs||{})){const v=attrs[k];if(v==null||v===false)continue;
    if(k==='class')e.className=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='value')e.value=v;else if(k==='placeholder'||k==='title'||k==='aria-label'||k==='alt')e.setAttribute(k,T(v));else if(k==='checked')e.checked=!!v;else e.setAttribute(k,v===true?'':v);}
  for(const c of kids.flat()){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(T(String(c))));}
  return e;}
const san=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'');
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
let toastT;function toast(m){const old=$('.toast');if(old)old.remove();const t=h('div',{class:'toast',role:'status'},m);document.body.append(t);clearTimeout(toastT);toastT=setTimeout(()=>t.remove(),2600);}
function pad(n){return String(n).padStart(2,'0');}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function parseISO(s){const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);}

/* ---------- données (Supabase : auth, rôles, temps réel) ---------- */
const SB_URL='https://awuwholudajqxppfeign.supabase.co',SB_KEY='sb_publishable_tI9zmUatS08mzavcNDMX6w_YqwlXcKR';
const COLS=['ed','att','ros','ev','quiz','sign','cyc','eff'];
const WRITE={rh:COLS,formateur:['att','ev','quiz','eff'],head:[],lecture:[]};
const ROLES={rh:'RH',formateur:'Formateur',head:'Chef de département',lecture:'Lecture seule'};
const cache={};COLS.forEach(c=>cache[c]={});
let sb=null,user=null,role=null,online=false,myName='';
const chains={};
function canWrite(col){return (WRITE[role]||[]).includes(col);}
function deny(){toast('Votre rôle ('+(ROLES[role]||'—')+') ne permet pas cette modification.');}
function save(col,id,data){
  if(!canWrite(col)){deny();return;}
  cache[col][id]=data;schedule();
  const k=col+'/'+id;
  chains[k]=(chains[k]||Promise.resolve()).then(()=>sb.from('ntb_docs').upsert({coll:col,id,data,updated_by:user.id,updated_at:new Date().toISOString()})).then(r=>{if(r.error)throw r.error;}).catch(e=>{toast('Enregistrement refusé ou impossible.');loadDocs();});
}
function del(col,id){
  if(!canWrite(col)){deny();return;}
  delete cache[col][id];schedule();
  sb.from('ntb_docs').delete().eq('coll',col).eq('id',id).then(r=>{if(r.error)toast('Suppression impossible.');});
}
async function loadDocs(){
  let from=0;const o={};COLS.forEach(c=>o[c]={});
  for(;;){const r=await sb.from('ntb_docs').select('coll,id,data').range(from,from+999);
    if(r.error){toast('Chargement impossible.');return;}
    r.data.forEach(d=>{if(o[d.coll])o[d.coll][d.id]=d.data;});
    if(r.data.length<1000)break;from+=1000;}
  COLS.forEach(c=>cache[c]=o[c]);online=true;setStatus();schedule();
}
function subscribe(){
  sb.channel('ntb_docs').on('postgres_changes',{event:'*',schema:'public',table:'ntb_docs'},p=>{
    if(p.eventType==='DELETE'){const o=p.old;if(o&&cache[o.coll])delete cache[o.coll][o.id];}
    else{const n=p.new;if(n&&cache[n.coll])cache[n.coll][n.id]=n.data;}
    schedule();}).subscribe(st=>{online=st==='SUBSCRIBED';setStatus();});
  if(role!=='rh')sb.channel('ntb_msgs').on('postgres_changes',{event:'INSERT',schema:'public',table:'ntb_msgs'},()=>checkMsgs()).subscribe();
}
const dl={save:async({filename,data})=>{const b=data instanceof Blob?data:new Blob([data],{type:'text/plain;charset=utf-8'});
  const cap=window.Capacitor;
  if(cap&&cap.isNativePlatform&&cap.isNativePlatform()){
    const b64=await new Promise((ok,ko)=>{const f=new FileReader();f.onload=()=>ok(String(f.result).split(',')[1]);f.onerror=ko;f.readAsDataURL(b);});
    const w=await cap.Plugins.Filesystem.writeFile({path:filename,data:b64,directory:'CACHE'});
    try{await cap.Plugins.Share.share({title:filename,files:[w.uri]});}catch(e){throw {code:'declined'};}
    return;}
  const u=URL.createObjectURL(b);const a=h('a',{href:u,download:filename});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);}};
function setStatus(m){const e=$('#status');if(!e)return;e.textContent=T(online?'Données partagées en ligne':'Connexion…');}
/* ---------- connexion ---------- */
/* volet de présentation à côté du formulaire de connexion */
function authIntro(){
  const item=(ico,t,d)=>h('li',null,h('span',{class:'aic','aria-hidden':'true'},ico),h('div',null,h('b',null,t),h('span',null,d)));
  return h('section',{class:'aintro'},
    h('div',{class:'abrand'},h('img',{src:'icon-192.png?v=2',alt:'',width:44,height:44}),h('span',null,'Novarea Training')),
    h('h2',null,'Former, suivre, progresser.'),
    h('p',{class:'alead'},'La plateforme de formation de Novarea Textiles Bénin.'),
    h('ul',null,
      item('◷','Programme du jour','Chaque formateur voit ses séances, ses salles et ses groupes.'),
      item('✓','Présences et quiz','La feuille de présence se remplit en quelques touches.'),
      item('⤓','Supports de formation','Le support du jour, à télécharger en PDF ou PowerPoint.'),
      item('◉','Rappels de séance','Une notification 15 et 5 minutes avant le début.')));
}
function authScreen(msg){
  document.body.className='authpage';
  const app=$('#app');app.replaceChildren();document.body.classList.toggle('role-formateur',role==='formateur');
  let mode='in';
  const em=h('input',{type:'email',placeholder:'Adresse e-mail',autocomplete:'email',required:true});
  const pw=h('input',{type:'password',placeholder:'Mot de passe (8 caractères minimum)',autocomplete:'current-password',required:true});
  const err=h('p',{class:'autherr',role:'alert'},msg||'');
  const btn=h('button',{class:'btn big',type:'submit'},'Se connecter');
  const sw=h('button',{class:'linkbtn',type:'button'},'Première connexion ? Créer mon accès');
  const forgot=h('button',{class:'linkbtn',type:'button',onclick:async()=>{
    err.className='autherr';
    if(!em.value.trim()||!em.checkValidity()){err.textContent=T('Saisissez d’abord votre adresse e-mail.');em.focus();return;}
    forgot.disabled=true;
    const f=await sb.auth.resetPasswordForEmail(em.value.trim(),{redirectTo:location.origin});
    forgot.disabled=false;
    if(f.error){err.textContent=T('Envoi impossible.')+' '+f.error.message;return;}
    err.className='autherr okmsg';err.textContent=T('Si un compte existe pour cette adresse, un e-mail de réinitialisation vient d’être envoyé. Pensez à vérifier les indésirables.');}},'Mot de passe oublié ?');
  const form=h('form',{class:'authcard',onsubmit:async e=>{e.preventDefault();err.className='autherr';err.textContent='';btn.disabled=true;
    const f=mode==='in'?await sb.auth.signInWithPassword({email:em.value.trim(),password:pw.value}):await sb.auth.signUp({email:em.value.trim(),password:pw.value,options:{emailRedirectTo:location.origin}});
    btn.disabled=false;
    if(f.error){err.textContent=f.error.message==='Invalid login credentials'?T('E-mail ou mot de passe incorrect.'):f.error.message;return;}
    if(mode==='up'&&!f.data.session){err.className='autherr okmsg';err.textContent=T('Compte créé. Confirmez votre adresse via l’e-mail reçu, puis connectez-vous.');return;}
    start();}},
    brandEl('div'),h('h1',null,'Connexion'),h('p',null,'Novarea Textiles Bénin · Ressources Humaines'),em,pw,err,btn,forgot,sw);
  sw.onclick=()=>{mode=mode==='in'?'up':'in';btn.textContent=T(mode==='in'?'Se connecter':'Créer mon accès');sw.textContent=T(mode==='in'?'Première connexion ? Créer mon accès':'J’ai déjà un accès');forgot.hidden=mode!=='in';pw.autocomplete=mode==='in'?'current-password':'new-password';};
  app.append(h('div',{class:'authprefs'},prefsBar()),h('div',{class:'authwrap two'},authIntro(),form));
}
function newPwScreen(){
  document.body.className='authpage';
  const app=$('#app');app.replaceChildren();
  const field=ph=>h('input',{type:'password',placeholder:ph,autocomplete:'new-password',minlength:8,required:true});
  const a=field('Nouveau mot de passe (8 caractères minimum)'),b=field('Confirmez le mot de passe');
  const err=h('p',{class:'autherr',role:'alert'},'');
  const btn=h('button',{class:'btn big',type:'submit'},'Enregistrer');
  const form=h('form',{class:'authcard',onsubmit:async e=>{e.preventDefault();err.textContent='';
    if(a.value!==b.value){err.textContent=T('Les deux mots de passe sont différents.');return;}
    btn.disabled=true;const f=await sb.auth.updateUser({password:a.value});btn.disabled=false;
    if(f.error){err.textContent=f.error.message;return;}
    history.replaceState(null,'',location.pathname);toast(T('Mot de passe modifié.'));start();}},
    brandEl('div'),h('h1',null,'Nouveau mot de passe'),a,b,err,btn);
  app.append(h('div',{class:'authprefs'},prefsBar()),h('div',{class:'authwrap two'},authIntro(),form));
}
function pendingScreen(email){
  document.body.className='authpage';const app=$('#app');app.replaceChildren(h('div',{class:'authwrap'},h('div',{class:'authcard'},
    brandEl('div'),h('h1',null,'Accès en attente'),
    h('p',null,'Le compte '+email+' n’a pas encore de rôle. Demandez au service RH de vous inviter, puis reconnectez-vous.'),
    h('button',{class:'btn',onclick:async()=>{await sb.auth.signOut();authScreen();}},'Se déconnecter'))),h('div',{class:'authprefs'},prefsBar()));
}
window.LOGO='logo.png';let LOGOW='logo.png';
function whiteLogo(){return new Promise(res=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);LOGOW=c.toDataURL();res();};i.onerror=res;i.src='logo.png';});}
async function start(){
  const r=await sb.auth.getUser();user=r.data&&r.data.user;
  if(!user){authScreen();return;}
  const c=await sb.rpc('ntb_claim');role=c.data||null;
  if(!role){pendingScreen(user.email);return;}
  try{const pr=await sb.from('ntb_profiles').select('full_name').eq('id',user.id).maybeSingle();myName=(pr.data&&pr.data.full_name)||'';}catch(e){}
  document.body.className='role-'+role;
  try{await loadPlans();}catch(e){console.error(e);}
  buildShell();route();await loadDocs();subscribe();maybeConfirm();syncReminders().catch(()=>{});checkMsgs();
}
async function boot(){
  applyTheme();await whiteLogo();
  const m=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
  // à lire avant createClient, qui consomme puis efface le fragment d'URL
  const link=new URLSearchParams(location.hash.slice(1));
  sb=m.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
  const s=await sb.auth.getSession();
  if(link.get('error')){history.replaceState(null,'',location.pathname);if(!s.data.session){authScreen(T('Ce lien a expiré ou a déjà été utilisé. Redemandez-en un.'));return;}}
  if(s.data.session&&link.get('type')==='recovery')newPwScreen();
  else if(s.data.session)start();else authScreen();
}
/* ---------- cycles et séances ---------- */
const NOVCYC={id:'nov2026',name:'Novembre 2026',start:'2026-11-02',exclude:[],sessions:[],catalog:{},builtin:true};
const DECCYC={id:'dec2026',name:'Décembre 2026',start:'2026-12-01',exclude:['2026-12-25'],sessions:[],catalog:{},builtin:true};
const Y27CYC={id:'an2027',name:'Année 2027',start:'2027-01-04',exclude:['2027-01-07','2027-01-08','2027-03-09','2027-03-29','2027-05-06','2027-05-17','2027-11-01'],sessions:[],catalog:{},builtin:true};
const TFR={"QC - TR (01)":"Les trois défauts les plus fréquents","QC - TR (02)":"Contrôle A (A Check)","QC - TR (03)":"Carton vert, carton jaune, carton rouge","QC - TR (04)":"Les opérations critiques","QC - TR (06)":"Le rapport 7/0","QC - TR (07)":"La carte des 10 défauts","QC - TR (09)":"La codification des défauts","QU - TR (01)":"Inspection des tissus","QU - TR (02)":"Inspection de la coupe","QU - TR (03)":"Audit AQL","STORE - TR (01)":"Avant l’arrivée et documentation","STORE - TR (02)":"Réception, déchargement et bon de réception (GRN)","STORE - TR (03)":"Inspection, empilage et étiquetage","STORE - TR (04)":"Confirmation du style et planification ERP (Tracker360)","STORE - TR (05)":"Sorties, rapprochement et rapports","STORE - TR (07)":"Entrées en production et bordereau (challan)","STORE - TR (08)":"CTPAT, détection d’aiguilles et mise en carton","STORE - TR (09)":"Bon de mouvement, étiquettes et rangement","STORE - TR (10)":"Inspection finale et contrôles avant chargement","STORE - TR (11)":"Chargement, scellage et registres d’expédition"};
async function loadPlans(){
  const {data:rows,error}=await sb.from('ntb_plans').select('*').order('sort');
  if(error||!rows||!rows.length)throw new Error('plans');
  const byId={nov2026:NOVCYC,dec2026:DECCYC,an2027:Y27CYC};
  const nt=rows.filter(x=>x.id.startsWith('ntt_')).sort((a,b)=>b.sort-a.sort)[0];   // NTT : le programme le plus récent
  NTTPLAN=nt?nt.data:null;if(nt){NTTID=nt.id;NTTNAME=nt.name;}
  rows.forEach(row=>{const c=byId[row.id];if(!c)return;
    const o=row.data,g=Uint8Array.from(atob(o.grid),x=>x.charCodeAt(0)),src=new Set(o.src);
    c.name=row.name;c.start=row.start_date;c.exclude=row.exclude||[];
    c.catalog={};o.codes.forEach(x=>{c.catalog[x[0]]=[x[1],TFR[x[0]]||x[2]];});
    const out=[];for(let day=0;day<o.nd;day++)for(let sl=0;sl<2;sl++)for(let gi=0;gi<10;gi++){const p=(day*20+sl*10+gi)*2;if(g[p]===255)continue;
      out.push([day,sl,GROUPS[gi],o.codes[g[p]][0],o.trainers[g[p+1]],src.has(g[p])?'src':'prop']);}
    c.sessions=out;});
}
function cycles(){
  if(CTX==='NTT')return [nttCycle()];
  const l=[NOVCYC,DECCYC,Y27CYC];
  Object.entries(cache.cyc).forEach(([id,c])=>{try{l.push({id,name:c.name,start:c.start,exclude:c.exclude||[],sessions:JSON.parse(c.sessions),catalog:JSON.parse(c.catalog)});}catch(e){}});
  return l;}
const memoDays={};
function daysOf(cyc){
  if(cyc.days)return cyc.days;   // NTT : dates réelles, samedis compris
  const k=cyc.id+cyc.start+cyc.exclude.join();if(memoDays[k])return memoDays[k];
  const max=Math.max(...cyc.sessions.map(s=>s[0]));const out=[];const ex=new Set(cyc.exclude);
  let d=parseISO(cyc.start);
  while(out.length<=max){const wd=d.getDay();if(wd!==0&&wd!==6&&!ex.has(iso(d)))out.push(iso(d));d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);}
  return memoDays[k]=out;}
function dateLabel(s,short){const d=parseISO(s);const J=LANG==='en'?JOURS_EN:JOURS,M=LANG==='en'?MOIS_EN:MOIS;return (short?J[d.getDay()].slice(0,3)+' ':J[d.getDay()]+' ')+d.getDate()+' '+(short&&LANG==='en'?M[d.getMonth()].slice(0,3):M[d.getMonth()])+(short?'':' '+d.getFullYear());}
function sessionsOf(cyc){
  return cyc.sessions.map(r=>{
    const [day,slot,group,code,trainer,kind]=r;
    const ed=cache.ed[cyc.id+'_'+day+'_'+slot+'_'+GID[group]]||{};
    const c=ed.code||code;const cat=cyc.catalog[c]||cyc.catalog[code]||['',''];
    return {day,slot,group,code:c,trainer:ed.trainer||trainer,kind,off:!!ed.off,edited:!!(ed.code||ed.trainer||ed.off),track:cat[0],title:cat[1],key:cyc.id+'_'+day+'_'+slot+'_'+GID[group]};});}
function conflicts(list){const m={};const c=new Set();
  list.forEach(s=>{if(s.off||s.trainer==='À confirmer'||s.trainer==='Équipe formation')return;const k=s.day+'|'+s.slot+'|'+s.trainer;if(m[k]){c.add(s.key);c.add(m[k].key);}else m[k]=s;});
  return c;}

/* ---------- état ---------- */
const S={view:'accueil',cyc:'an2027',day:null,group:'B1',slot:0,pview:'jour',trainer:null,mod:null,q:'',track:'',evday:null,sign:null,wa:null,quizRun:null,expo:null};
function cyc(){const l=cycles();return l.find(c=>c.id===S.cyc)||l[0];}
function todayDay(c){const t=iso(new Date());const ds=daysOf(c);const i=ds.indexOf(t);if(i>=0)return i;return t<ds[0]?0:ds.length-1;}
function ensure(c){if(S.day==null||S.day>=daysOf(c).length)S.day=todayDay(c);}
/* « Aujourd’hui » : bascule sur le cycle qui contient la date du jour, puis sur le jour (ou le prochain jour travaillé) */
function goToday(){
  const t=iso(new Date());let c=cyc();let ds=daysOf(c);
  if(!ds.includes(t)){const hit=cycles().find(x=>daysOf(x).includes(t));if(hit){c=hit;ds=daysOf(c);S.cyc=hit.id;}}
  let i=ds.indexOf(t);
  if(i<0){
    if(t<ds[0]){i=0;toast(T('Aujourd’hui est avant le début du cycle : premier jour affiché.'));}
    else if(t>ds[ds.length-1]){i=ds.length-1;toast(T('Aujourd’hui est après la fin du cycle : dernier jour affiché.'));}
    else{i=ds.findIndex(d=>d>t);toast(T('Aujourd’hui n’est pas un jour travaillé : prochain jour travaillé affiché.'));}
  }
  S.day=i;S.calD=ds[i];S.calC=c.id;S.open=null;S.sl=null;render();window.scrollTo({top:0,behavior:'smooth'});}
function moveDay(d){const c=cyc();const ds=daysOf(c);const n=(S.day==null?todayDay(c):S.day)+d;if(n<0||n>=ds.length)return;S.sl=d>0?'r':'l';S.day=n;S.open=null;render();}
let cycInit=false;

/* ---------- rendu ---------- */
let rt=null;
function schedule(){if(rt)return;rt=setTimeout(()=>{rt=null;const a=document.activeElement;
  if(document.querySelector('.cs-ov')||a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&$('main').contains(a)&&a.type!=='button'){schedule();return;}render();},120);}
function go(v){location.hash=v;}
/* ---------- contexte de site : les mêmes écrans servent à NTB et à NTT ---------- */
const NTB_CTX={GROUPS,GID,ROOMS,SLOTS};
let CTX='NTB',NTB_SEL=null;
const SEL_KEYS=['cyc','day','group','slot','trainer','evday','pg','pq','person','open','wa','calD','calC','sign','q','track'];
function nttCycle(){
  const rows=NTTPLAN?NTTPLAN.weeks.flatMap(w=>w.rows):[],catalog={},seen={},n={},sessions=[];
  const groups=GROUPS;
  rows.forEach((r,day)=>r.slice(1).forEach((cell,k)=>{
    const [fr,en,trainer]=cell,key=fr;
    if(!seen[key]){const t=/^test\s*:/i.test(fr)?['EVAL','TEST']:/anglais/i.test(fr)?['ENG','ANGLAIS']:/qualit|copies|ouvriers/i.test(fr)?['QC','QUALITE']:/discipline/i.test(fr)?['HR','DISCIPLINE']:/travail d.[ée]quipe/i.test(fr)?['HR','EQUIPE']:['PROD','SOP'];
      n[t[1]]=(n[t[1]]||0)+1;seen[key]=[t[1]+'-'+n[t[1]],t[0]];}
    catalog[seen[key][0]]=[seen[key][1],LANG==='en'?en:fr];
    groups.forEach(g=>sessions.push([day,k,g,seen[key][0],trainer||'À confirmer','src']));}));
  return {id:NTTID,name:NTTNAME,start:rows.length?rows[0][0]:iso(new Date()),days:rows.length?rows.map(r=>r[0]):[iso(new Date())],exclude:[],sessions,catalog,builtin:true};}
function applyCtx(site){
  if(site===CTX){if(site==='NTT')setNttGroups();return;}
  if(site==='NTT'){
    NTB_SEL={};SEL_KEYS.forEach(k=>NTB_SEL[k]=S[k]);CTX='NTT';setNttGroups();
    Object.assign(S,{cyc:NTTID,day:null,group:GROUPS[0],slot:0,trainer:null,evday:null,pg:'',pq:'',person:null,open:null,wa:null,calD:null,calC:null,sign:null,q:'',track:''});
  }else{
    CTX='NTB';({GROUPS,GID,ROOMS,SLOTS}=NTB_CTX);if(NTB_SEL)Object.assign(S,NTB_SEL);}}
function setNttGroups(){
  GROUPS=(NTTPLAN&&NTTPLAN.groups)||['NTT'];GID={};ROOMS={};GROUPS.forEach((g,i)=>{GID[g]='ntt'+i;ROOMS[g]=(NTTPLAN&&NTTPLAN.rooms&&NTTPLAN.rooms[g])||'À confirmer';});
  SLOTS=(NTTPLAN&&NTTPLAN.slots)||NTB_CTX.SLOTS;}
function inNtb(fn){const was=CTX;if(was==='NTT')applyCtx('NTB');try{return fn();}finally{if(was==='NTT')applyCtx('NTT');}}
const weekDays=()=>CTX==='NTT'?[0,1,2,3,4,5]:[0,1,2,3,4];
/* site affiché : tant qu’on est sur NTT, chaque menu montre la version NTT (ou dit qu’elle n’existe pas encore) */
const SHARED_VIEWS=['messages','equipe'];
let SITE='NTB';try{if(sessionStorage.getItem('ntb_site')==='NTT')SITE='NTT';}catch(e){}
/* formateur du Togo : présent au planning NTT et dans aucun planning NTB ; il arrive directement sur NTT */
function nttOnly(){
  if(!NTTPLAN)return false;
  const toks=nrm(myName).split(/\s+/),mine=t=>parts(t||'').some(p=>toks.includes(nrm(p).split(/\s+/)[0]));
  return NTTPLAN.weeks.some(w=>w.rows.some(r=>r.slice(1).some(x=>x[2]&&mine(x[2]))))&&![NOVCYC,DECCYC,Y27CYC].some(c=>c.sessions.some(s=>mine(s[4])));}
function siteNow(){
  if(role==='formateur')return nttOnly()?'NTT':'NTB';
  if(S.view==='ntt'&&SITE!=='NTT'){SITE='NTT';try{sessionStorage.setItem('ntb_site','NTT');}catch(e){}}
  return SITE;}
function setSite(c){
  SITE=c;try{sessionStorage.setItem('ntb_site',c);}catch(e){}
  const v=c==='NTT'?'ntt':(role==='formateur'?'mon':'accueil');
  if(S.view===v||location.hash.slice(1)===v){S.view=v;render();}else go(v);
}
/* jours d'évaluation et de rattrapage : la page change d'allure et l'annonce */
const EXAM_VIEWS=['accueil','mon','materiel','planning','presence','evaluations'];
const isExam=x=>!x.off&&(CTX==='NTT'?/^TEST-/.test(x.code):matExam(x));
function examBanner(c,m){
  document.body.classList.remove('examday');
  if(S.quizRun||!EXAM_VIEWS.includes(S.view)||S.day==null)return;
  const ds=daysOf(c),all=sessionsOf(c).filter(isExam);
  const mine=role==='formateur'?myTrainerNames(c):[];
  const list=all.filter(x=>x.day===S.day);
  if(!list.length){
    if(S.view!=='accueil'&&S.view!=='mon')return;
    const today=iso(new Date()),next=all.map(x=>x.day).filter(d=>ds[d]>=today).sort((a,b)=>a-b)[0];
    if(next==null)return;
    const n=Math.round((parseISO(ds[next])-parseISO(today))/864e5),ratt=all.filter(x=>x.day===next).every(x=>x.code.startsWith('RATT'));
    m.prepend(h('button',{class:'examnext',type:'button',onclick:()=>{S.day=next;S.open=null;render();}},
      h('span',{'aria-hidden':'true'},'📝'),h('span',null,h('b',null,ratt?'Prochain rattrapage':'Prochaine évaluation'),' · '+dateLabel(ds[next])),
      h('span',{class:'examin'},n===0?T('aujourd’hui'):LANG==='en'?'in '+n+(n>1?' days':' day'):'dans '+n+(n>1?' jours':' jour'))));
    return;}
  document.body.classList.add('examday');
  const ratt=list.every(x=>x.code.startsWith('RATT'));
  const own=list.filter(x=>mine.includes(x.trainer)).sort((a,b)=>a.slot-b.slot);
  const groups=new Set(list.map(x=>x.group)).size;
  m.prepend(h('section',{class:'exam',role:'status'},
    h('span',{class:'examic','aria-hidden':'true'},'📝'),
    h('div',{class:'examtx'},h('h2',null,ratt?'Jour de rattrapage !':'Jour d’évaluation !'),
      h('p',null,dateLabel(ds[S.day])+' · '+groups+' '+T(groups>1?'groupes concernés':'groupe concerné')),
      own.length?h('p',{class:'examown'},T('Vous évaluez')+' : '+own.map(x=>T(x.group)+' ('+T(SLOTS[x.slot])+')').join(', ')):null),
    CTX==='NTT'?null:h('div',{class:'examact'},
      S.view==='materiel'?null:h('button',{class:'btn',type:'button',onclick:()=>go('materiel')},'Ouvrir les livrets'),
      S.view==='evaluations'?null:h('button',{class:'btn ghost',type:'button',onclick:()=>{S.evday=S.day;go('evaluations');}},'Saisir les résultats'))));}
function render(){
  if(!cycInit&&siteNow()!=='NTT'){cycInit=true;const t=iso(new Date());const hit=cycles().find(x=>x.sessions.length&&daysOf(x).includes(t));if(hit&&hit.id!==S.cyc){S.cyc=hit.id;S.day=null;}}
  applyCtx(siteNow()==='NTT'&&!SHARED_VIEWS.includes(S.view)?'NTT':'NTB');
  const c=cyc();ensure(c);setHello();
  const side=$('nav.snav');
  document.querySelectorAll('[data-site]').forEach(b=>b.classList.toggle('on',b.dataset.site===siteNow()));
  document.body.classList.toggle('site-ntt',siteNow()==='NTT');
  if(side){side.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.v===(S.view==='profil'?'participants':S.view)));
    const on=side.querySelector('a.on');if(on&&side.scrollWidth>side.clientWidth+4){const L=on.offsetLeft-(side.clientWidth-on.offsetWidth)/2;if(Math.abs(side.scrollLeft-L)>8)side.scrollTo({left:Math.max(0,L),behavior:'smooth'});}}
  const m=$('main');const sy=window.scrollY;m.replaceChildren(CTX==='NTT'?vNttPage(S.view,c):VIEWS[S.view](c));examBanner(c,m);syncEvalRights();window.scrollTo(0,sy);post();
  $$('.cycsel').forEach(sel=>sel.replaceChildren(...cycles().map(x=>h('option',{value:x.id,selected:x.id===S.cyc},x.name))));
}
const MARK='<svg class="mk" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="npg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2F6B3E"/><stop offset=".6" stop-color="#6FAE3E"/><stop offset="1" stop-color="#D4DC3C"/></linearGradient></defs><circle cx="24" cy="24" r="21" fill="none" stroke="url(#npg)" stroke-width="3.2"/><path d="M15.5 29.5a4.6 4.6 0 0 1-.6-9.1 5.6 5.6 0 0 1 5.6-6.6 6.2 6.2 0 0 1 7 0 5.6 5.6 0 0 1 5.6 6.6 4.6 4.6 0 0 1-.6 9.1" fill="none" stroke="#9CC23A" stroke-width="2" stroke-linecap="round"/><path d="M24 21v17M24 29l-4.5-2.2M24 29l4.5-2.2M24 34l-3-1.5M24 34l3-1.5" fill="none" stroke="#7FB13A" stroke-width="2" stroke-linecap="round"/></svg>';
function brandEl(tag,href){const e=h(tag,{class:'lg','aria-label':'Novarea Training Platform'});if(href)e.href=href;const i=new Image();i.src='logo.png';i.alt='Novarea Textiles Bénin';i.className='lgimg';e.append(i);return e;}
const ICON_GEAR='M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z';
const ICON_OUT='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9';
function siteSwitch(){
  const b=c=>h('button',{class:'pbtn'+(c===siteNow()?' on':''),type:'button','data-site':c,title:c==='NTT'?'Novarea Textiles Togo':'Novarea Textiles Bénin',onclick:()=>setSite(c)},c);
  const lb=c=>h('button',{class:'pbtn'+(LANG===c.toLowerCase()?' on':''),type:'button',lang:c.toLowerCase(),onclick:()=>{if(LANG===c.toLowerCase())return;try{localStorage.setItem('ntb_lang',c.toLowerCase());}catch(e){}location.reload();}},c);
  const lg=h('div',{class:'lang langg',role:'group','aria-label':'Langue'},lb('FR'),lb('EN'));
  if(role==='formateur')return lg;
  return h('span',{class:'swrap'},h('div',{class:'lang site siteg',role:'group','aria-label':'Site'},b('NTB'),b('NTT')),lg);}
/* ---------- rappels de séance (notifications push, 15 min et 5 min avant) ---------- */
const VAPID_PUB='BF2FszV1h_IrJgLCR8cbWGBIACQb31rafdQ9bWXaAizD8AWTgN63rj7hwDmyBV0dFgqr7PnqYt_xO6DPm4n2_js';
/* application Android (APK) : les rappels sont programmés sur le téléphone lui-même */
const NATIVE=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const LN=NATIVE&&window.Capacitor.Plugins.LocalNotifications;
const nativeOk=async()=>{try{return (await LN.checkPermissions()).display==='granted';}catch(e){return false;}};
const PUSH_OK='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const SLOT_START=[[12,0],[13,45]],SLOT_HM=['12h00','13h45'];
const b64u=x=>{const r=atob((x+'='.repeat((4-x.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0));};
async function pushSub(){if(!PUSH_OK)return null;try{const reg=await navigator.serviceWorker.ready;return await reg.pushManager.getSubscription();}catch(e){return null;}}
async function enablePush(){
  if(!PUSH_OK)throw new Error('unsupported');
  const perm=await Notification.requestPermission();if(perm!=='granted')throw new Error('denied');
  const reg=await navigator.serviceWorker.ready;
  const save=async sub=>{const j=sub.toJSON();return sb.from('ntb_push_subs').upsert({endpoint:j.endpoint,user_id:user.id,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:'endpoint'});};
  const mk=()=>reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID_PUB)});
  let sub=await reg.pushManager.getSubscription()||await mk();
  let r=await save(sub);
  if(r.error){try{await sub.unsubscribe();}catch(e){}sub=await mk();r=await save(sub);}   // appareil déjà utilisé par un autre compte
  if(r.error)throw r.error;
  await syncReminders(true);
}
async function disablePush(){
  const sub=await pushSub();
  if(sub){try{await sb.from('ntb_push_subs').delete().eq('endpoint',sub.endpoint);}catch(e){}try{await sub.unsubscribe();}catch(e){}}
  try{await sb.from('ntb_push_jobs').delete().eq('user_id',user.id).is('sent_at',null);}catch(e){}
}
let lastSync=0;document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncReminders().catch(()=>{});});
async function syncReminders(force){
  if(!user||!role)return;
  if(NATIVE){if(!await nativeOk())return;}else if(!PUSH_OK||Notification.permission!=='granted')return;
  if(!force&&Date.now()-lastSync<30*60000)return;
  if(!NATIVE&&!await pushSub())return;
  lastSync=Date.now();
  const now=Date.now(),lim=now+21*864e5,jobs=[],seen=new Set(),en=LANG==='en';
  inNtb(cycles).forEach(c=>{
    if(!c.sessions.length)return;
    const names=myTrainerNames(c);if(!names.length)return;
    const ds=daysOf(c),by={};
    sessionsOf(c).filter(x=>!x.off&&names.includes(x.trainer)).forEach(x=>{(by[x.day+'_'+x.slot]=by[x.day+'_'+x.slot]||[]).push(x);});
    Object.values(by).forEach(l=>{
      const x0=l[0],d=parseISO(ds[x0.day]);if(!d)return;
      const st=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),SLOT_START[x0.slot][0]-1,SLOT_START[x0.slot][1]);   // heure du Bénin = UTC+1
      if(st>lim)return;
      const what=l.map(x=>T(x.group)+' · '+x.code+' ('+T(ROOMS[x.group])+')').join(' ; ');
      [15,5].forEach(k=>{const fire=st-k*60000;if(fire<=now)return;const key=fire+'_'+k;if(seen.has(key))return;seen.add(key);
        jobs.push({user_id:user.id,fire_at:new Date(fire).toISOString(),kind:k,
          title:en?'Training in '+k+' min':'Training dans '+k+' min',
          body:k===15?(en?'Starts at ':'Début à ')+SLOT_HM[x0.slot]+' : '+what+(en?'. Get ready.':'. Préparez-vous.'):(en?'Time to start: ':'C’est l’heure de démarrer : ')+what+'.',
          trainer:names.join('|'),ed_keys:l.map(x=>x.key)});});
    });
  });
  if(NATIVE){await nativeSchedule(jobs);return;}
  try{
    await sb.from('ntb_push_jobs').delete().eq('user_id',user.id).is('sent_at',null).gt('fire_at',new Date().toISOString());
    for(let i=0;i<jobs.length;i+=100)await sb.from('ntb_push_jobs').insert(jobs.slice(i,i+100));
  }catch(e){console.error(e);}
}
async function nativeSchedule(jobs){
  try{
    await LN.createChannel({id:'rappels',name:'Rappels de séance',importance:5,visibility:1,vibration:true});
    const old=(await LN.getPending()).notifications.filter(n=>n.id<900000);
    if(old.length)await LN.cancel({notifications:old.map(n=>({id:n.id}))});
    jobs.sort((a,b)=>a.fire_at<b.fire_at?-1:1);
    const list=jobs.slice(0,200).map((j,i)=>({id:i+1,title:j.title,body:j.body,channelId:'rappels',schedule:{at:new Date(j.fire_at),allowWhileIdle:true}}));
    if(list.length)await LN.schedule({notifications:list});
  }catch(e){console.error(e);}}
async function nativeEnable(){
  const r=await LN.requestPermissions();if(r.display!=='granted')throw new Error('denied');
  await syncReminders(true);}
async function nativeTest(){
  try{await LN.createChannel({id:'rappels',name:'Rappels de séance',importance:5,visibility:1,vibration:true});
    await LN.schedule({notifications:[{id:900001,title:LANG==='en'?'Test reminder':'Rappel de test',body:LANG==='en'?'Reminders work on this phone.':'Les rappels fonctionnent sur ce téléphone.',channelId:'rappels',schedule:{at:new Date(Date.now()+15000),allowWhileIdle:true}}]});return true;}catch(e){return false;}}
function nativeRow(){
  const box=h('div',null);
  const draw=async()=>{box.replaceChildren();
    if(await nativeOk())box.append(h('p',{class:'mute',style:'margin:0 0 8px'},'✓ '+T('Rappels activés : 15 min et 5 min avant chaque training.')),
      h('button',{class:'btn ghost sm',type:'button',onclick:async()=>toast(T(await nativeTest()?'Test programmé : la notification sonne dans 15 secondes. Vous pouvez fermer l’application.':'Envoi impossible.'))},'Envoyer un test'),
      h('p',{class:'mute',style:'margin:8px 0 0;font-size:12.5px;line-height:1.5'},'Si une notification n’arrive pas : Réglages du téléphone > Applications > Novarea Training > Batterie > « Non restreinte ».'));
    else box.append(h('button',{class:'btn sm',type:'button',onclick:async()=>{try{await nativeEnable();toast(T('Rappels activés.'));}catch(e){toast(T('Autorisation refusée.'));}draw();}},'Activer les rappels'));};
  draw();return box;}
async function pushTest(){
  const r=await sb.from('ntb_push_jobs').insert({user_id:user.id,fire_at:new Date().toISOString(),kind:0,title:LANG==='en'?'Test reminder':'Rappel de test',body:LANG==='en'?'Reminders work on this device.':'Les rappels fonctionnent sur cet appareil.',trainer:'',ed_keys:[]});
  return !r.error;}
function pushRow(o){
  if(NATIVE)return nativeRow();
  const box=h('div',null);
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent),standalone=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
  const draw=async()=>{
    box.replaceChildren();
    if(!PUSH_OK||(ios&&!standalone)){box.append(h('span',{class:'mute'},ios&&!standalone?'Sur iPhone, installez d’abord l’application sur l’écran d’accueil pour recevoir les rappels.':'Non disponible sur ce navigateur.'));return;}
    if(Notification.permission==='denied'){box.append(h('span',{class:'mute'},'Notifications bloquées : autorisez-les dans les réglages du navigateur pour ce site.'));return;}
    const sub=Notification.permission==='granted'?await pushSub():null;
    if(sub){box.append(h('p',{class:'mute',style:'margin:0 0 8px'},'✓ '+T('Rappels activés : 15 min et 5 min avant chaque training.')),
      h('div',{class:'row'},h('button',{class:'btn ghost sm',type:'button',onclick:async e=>{e.target.disabled=true;toast(T(await pushTest()?'Notification de test envoyée : elle arrive dans moins d’une minute.':'Envoi impossible.'));e.target.disabled=false;}},'Envoyer un test'),
        h('button',{class:'btn ghost sm',type:'button',onclick:async()=>{await disablePush();draw();}},'Désactiver')));}
    else box.append(h('button',{class:'btn sm',type:'button',onclick:async e=>{e.target.disabled=true;try{await enablePush();toast(T('Rappels activés.'));}catch(err){toast(T(err&&err.message==='denied'?'Autorisation refusée.':'Activation impossible.'));}draw();}},'Activer les rappels'));
  };
  draw();return box;}
function openSettings(){
  let o=null;
  const themeNow=()=>{let t=null;try{t=localStorage.getItem('ntb_theme');}catch(e){}return t==='dark'||t==='light'?t:'auto';};
  const setTheme=n=>{try{if(n==='auto')localStorage.removeItem('ntb_theme');else localStorage.setItem('ntb_theme',n);}catch(e){}applyTheme();if(themeBtn.draw)themeBtn.draw();o.remove();openSettings();};
  const setLang=c=>{if(LANG===c)return;try{localStorage.setItem('ntb_lang',c);}catch(e){}location.reload();};
  const seg=(items,cur,on)=>h('div',{class:'seg sset'},items.map(([v,l])=>h('button',{type:'button',class:cur===v?'on':'',onclick:()=>on(v)},l)));
  const row=(label,ctrl)=>h('div',{class:'srow'},h('span',{class:'slab'},label),ctrl);
  const rows=[
    h('div',{class:'sacct'},h('span',{class:'av'},(user.email||'?').slice(0,1).toUpperCase()),h('div',null,h('b',null,ROLES[role]||''),h('small',null,myName||user.email),myName?h('small',null,user.email):null)),
    row('Langue',seg([['fr','Français'],['en','English']],LANG,setLang)),
    row('Apparence',seg([['auto','Auto'],['light','Clair'],['dark','Sombre']],themeNow(),setTheme))];
  if(role!=='formateur')rows.push(row('Site',h('div',{class:'row'},['NTB','NTT'].map(c=>h('button',{class:'btn sm'+(c===siteNow()?'':' ghost'),type:'button',onclick:()=>{o.remove();setSite(c);}},c)))));
  if(role!=='formateur')rows.push(row('Cycle',h('select',{class:'cycsel','aria-label':'Cycle',onchange:e=>{S.cyc=e.target.value;S.day=null;o.remove();render();}},cycles().map(x=>h('option',{value:x.id,selected:x.id===S.cyc},x.name)))));
  const standalone=NATIVE||matchMedia('(display-mode:standalone)').matches||navigator.standalone;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  if(standalone)rows.push(row('Application',h('span',{class:'mute'},'✓ '+T('Application installée'))));
  else rows.push(row('Application',h('div',null,
    h('button',{class:'btn sm',type:'button',onclick:async()=>{
      if(deferredInstall){deferredInstall.prompt();try{await deferredInstall.userChoice;}catch(e){}deferredInstall=null;o.remove();}
      else{const n=o.querySelector('.ihelp');n.hidden=!n.hidden;}}},'Installer l’application'),
    h('p',{class:'mute ihelp',hidden:true,style:'margin:8px 0 0;line-height:1.5'},ios?'Sur iPhone : touchez le bouton Partager, puis « Sur l’écran d’accueil ».':'Ouvrez le menu du navigateur (⋮), puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».'))));
  if(role==='formateur'||role==='rh')rows.push(row('Rappels de séance',pushRow(o)));
  if(role!=='rh')rows.push(row('Numéro WhatsApp',msgWaRow()));
  if(role==='formateur'&&myGroups(cyc()).length)rows.push(row('Effectifs',h('button',{class:'btn ghost sm',type:'button',onclick:()=>{o.remove();showConfirm(false);}},'Revoir mes effectifs')));
  if(role==='formateur')rows.push(row('Aide',h('button',{class:'btn ghost sm',type:'button',onclick:()=>{o.remove();showTutorial();}},'Revoir le tutoriel')));
  rows.push(h('div',{class:'row',style:'margin-top:16px'},h('button',{class:'btn ghost',type:'button',onclick:()=>o.remove()},'Fermer'),
    h('button',{class:'btn',type:'button',onclick:async()=>{await sb.auth.signOut();location.reload();}},'Se déconnecter')));
  o=overlay(h('div',{class:'settings'},h('h2',{style:'margin:0 0 12px'},'Paramètres'),...rows));
  return o;}

function firstName(){
  let n=(myName||'').trim();
  if(!n){n=(user&&user.email||'').split('@')[0].split(/[._+-]/)[0];return n?n.charAt(0).toUpperCase()+n.slice(1).toLowerCase():'';}
  const parts=n.split(/\s+/);
  const p=parts.find(x=>x!==x.toUpperCase())||parts[parts.length>1&&parts[0]===parts[0].toUpperCase()?1:0];
  return p.charAt(0).toUpperCase()+p.slice(1).toLowerCase();}
function setHello(){
  const e=document.getElementById('hello');if(!e)return;
  const hr=new Date().getHours();
  const [ic,lab]=hr>=5&&hr<12?['☀️','matin']:hr>=12&&hr<18?['🌤️','après-midi']:['🌙','nuit'];
  e.replaceChildren(h('span',{class:'hi'},T('Bonjour')+', ',h('b',null,firstName())),h('span',{class:'hem',title:T(lab),'aria-label':T(lab)},'😊 '+ic));}

const TUTO=[
  ['👋','Bienvenue sur la plateforme de formation','Merci de contribuer au programme de formation de Novarea Textiles Bénin. Ici, vous voyez vos séances et vous pointez la présence des participants, depuis votre téléphone.'],
  ['📅','Mon programme','Chaque jour, vos séances apparaissent par créneau, avec le groupe et la salle. Les flèches changent de jour ; « Aujourd’hui » ramène à la date du jour.'],
  ['✅','Pointer la présence','Touchez « Pointer la présence » sur une séance, puis Présent ou Absent pour chaque participant. « Tous présents » va plus vite. Tout est enregistré automatiquement.'],
  ['💬','Image WhatsApp du jour','Un bouton génère l’image du programme du jour, prête à partager dans les groupes WhatsApp.'],
  ['⚙️','Paramètres','L’engrenage en haut permet de changer la langue ou l’apparence, et d’installer l’application sur l’écran d’accueil. Vous pouvez revoir ce guide à tout moment.']
];
function tutoKey(){return 'ntb_tuto_'+(user&&user.id||'x');}
function showTutorial(){
  let i=0,o=null;
  const done=()=>{try{localStorage.setItem(tutoKey(),'1');}catch(e){}o.remove();setTimeout(maybeConfirm,200);};
  const draw=()=>{
    const [ic,ti,tx]=TUTO[i];const last=i===TUTO.length-1;
    const title=i===0?T('Bienvenue sur la plateforme de formation')+(firstName()?', '+firstName():''):T(ti);
    o.querySelector('.dlg').replaceChildren(h('div',{class:'tuto'},
      h('div',{class:'tico'},ic),h('h2',null,title),h('p',null,T(tx)),
      h('div',{class:'tdots'},TUTO.map((_,k)=>h('span',{class:k===i?'on':''}))),
      h('div',{class:'row'},
        last?null:h('button',{class:'btn ghost',type:'button',onclick:done},T('Passer')),
        h('button',{class:'btn',type:'button',onclick:()=>{if(last)done();else{i++;draw();}}},last?T('C’est parti'):T('Suivant')))));};
  o=overlay(h('div'));draw();}
function maybeTutorial(){if(role!=='formateur')return;let seen=null;try{seen=localStorage.getItem(tutoKey());}catch(e){}if(!seen)setTimeout(showTutorial,500);}

const ICON_SUN='M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4';
const ICON_MOON='M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z';
function isDark(){const t=document.documentElement.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches;}
function themeBtn(ic){
  const b=h('button',{class:'ibtn',type:'button',id:'themebtn'});
  const draw=()=>{const d=isDark();b.replaceChildren(ic(d?ICON_SUN:ICON_MOON));const l=T(d?'Mode clair':'Mode sombre');b.title=l;b.setAttribute('aria-label',l);};
  b.onclick=()=>{const n=isDark()?'light':'dark';try{localStorage.setItem('ntb_theme',n);}catch(e){}applyTheme();draw();};
  themeBtn.draw=draw;draw();return b;}

/* ---------- CONFIRMATION DES EFFECTIFS (formateurs) ---------- */
function myGroups(c){const mine=myTrainerNames(c);const set=new Set(sessionsOf(c).filter(x=>!x.off&&mine.includes(x.trainer)).map(x=>x.group));return GROUPS.filter(g=>set.has(g));}
function effDone(c){const e=cache.eff[user.id];if(!e||!e.groups)return false;return myGroups(c).every(g=>e.groups[g]);}
function maybeConfirm(){
  if(role!=='formateur'||!user)return;
  if(document.querySelector('.tuto'))return;
  const c=cyc();ensure(c);
  if(!myGroups(c).length||effDone(c))return;
  showConfirm(true);}
function showConfirm(force){
  const c=cyc();ensure(c);const gs=myGroups(c);if(!gs.length)return;
  const prev=(cache.eff[user.id]&&cache.eff[user.id].groups)||{};
  const st={};gs.forEach(g=>{const n=roster(g).length,p=prev[g];st[g]=p?{ok:!!p.ok,count:p.count,note:p.note||''}:{ok:null,count:n,note:''};});
  let remind=false;try{remind=!!force&&localStorage.getItem('ntb_effshown_'+user.id)==='1';localStorage.setItem('ntb_effshown_'+user.id,'1');}catch(e){}
  let o=null;
  const filled=g=>st[g].ok!==null&&(st[g].ok||(Number.isInteger(st[g].count)&&st[g].count>=0));
  const complete=()=>gs.every(filled);
  const tally=()=>gs.filter(filled).length+' / '+gs.length+(LANG==='en'?' groups completed':gs.length>1?' groupes renseignés':' groupe renseigné');
  const draw=()=>{
    const cards=gs.map(g=>{
      const names=roster(g),n=names.length,x=st[g];
      return h('section',{class:'panel econf'},
        h('div',{class:'row'},h('b',{class:'grow'},'Groupe '+g),h('span',{class:'pill'},n+' '+T(n>1?'participants':'participant'))),
        h('details',null,h('summary',null,T('Voir la liste')),h('ol',{class:'enames'},names.map(nm=>h('li',null,nm)))),
        h('div',{class:'row',style:'margin-top:8px'},
          h('button',{class:'btn sm'+(x.ok===true?'':' ghost'),type:'button',onclick:()=>{x.ok=true;x.count=n;draw();}},'✓ '+T('Effectif correct')),
          h('button',{class:'btn sm'+(x.ok===false?'':' ghost'),type:'button',onclick:()=>{x.ok=false;draw();}},T('Je corrige'))),
        x.ok===false?h('div',{class:'efix'},
          h('label',null,T('Effectif réel'),h('input',{type:'number',min:0,inputmode:'numeric',value:x.count==null?'':x.count,oninput:e=>{x.count=e.target.value===''?null:parseInt(e.target.value,10);upd();}})),
          h('label',null,T('Remarque (noms manquants, départs…)'),h('textarea',{rows:2,value:x.note,oninput:e=>{x.note=e.target.value;}}))):null);});
    const y=(o.querySelector('.econfw')||{}).scrollTop||0;   // le choix d’un groupe ne renvoie pas en haut
    o.querySelector('.dlg').replaceChildren(h('div',{class:'econfw'},
      h('h2',{style:'margin:0 0 6px'},T('Confirmez vos effectifs')),
      remind?h('p',{class:'pill warn',style:'margin:0 0 10px'},T('Rappel : vos effectifs ne sont pas encore confirmés.')):null,
      h('p',{class:'mute',style:'margin:0 0 12px;line-height:1.5'},T('Vérifiez le nombre de participants de chaque groupe que vous animez. Si la liste est inexacte, corrigez-la : le service RH sera informé.')),
      ...cards,
      h('div',{class:'row econfoot'},h('span',{class:'mute grow',id:'econfn'},tally()),
        force?null:h('button',{class:'btn ghost',type:'button',onclick:()=>o.remove()},T('Fermer')),
        h('button',{class:'btn',id:'econfgo',type:'button',disabled:!complete(),onclick:()=>{
          if(!complete())return;
          const groups={};gs.forEach(g=>{const n=roster(g).length,x=st[g];groups[g]={n,ok:x.ok,count:x.ok?n:x.count,note:x.ok?'':(x.note||'').trim()};});
          save('eff',user.id,{name:myName||user.email,email:user.email,at:new Date().toISOString(),groups});
          o.remove();toast(T('Effectifs confirmés. Merci !'));}},T('Valider mes effectifs')))));
    o.querySelector('.econfw').scrollTop=y;};
  const upd=()=>{const b=o.querySelector('#econfgo');if(b)b.disabled=!complete();const n=o.querySelector('#econfn');if(n)n.textContent=tally();};
  o=overlay(h('div'));if(force)o.onclick=null;o.classList.add('econfov');draw();}
function effPanel(){
  const wrap=h('div',null);
  const rows=[];
  Object.entries(cache.eff||{}).forEach(([uid,e])=>{Object.entries(e.groups||{}).forEach(([g,v])=>rows.push({name:e.name||e.email||uid,g,v,at:e.at}));});
  rows.sort((a,b)=>a.name.localeCompare(b.name)||GROUPS.indexOf(a.g)-GROUPS.indexOf(b.g));
  const done=h('div',{class:'panel'},h('h2',null,'Effectifs confirmés par les formateurs'),
    rows.length?h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,['Formateur','Groupe','Liste RH','Confirmé','Remarque','Date'].map(x=>h('th',null,x)))),
      h('tbody',null,rows.map(r=>h('tr',null,h('td',null,r.name),h('td',null,r.g),h('td',null,String(r.v.n)),
        h('td',null,r.v.ok?h('span',{class:'pill ok'},'✓ '+r.v.count):h('span',{class:'pill warn'},String(r.v.count))),
        h('td',null,r.v.note||''),h('td',null,r.at?new Date(r.at).toLocaleDateString('fr-FR'):'')))))):h('p',{class:'mute'},'Aucune confirmation pour le moment.'));
  const rel=h('div',{class:'panel'},h('h2',null,'Relance des formateurs'),h('p',{class:'mute'},'Chargement…'));
  wrap.append(rel,done);
  (async()=>{
    const [p,i]=await Promise.all([sb.from('ntb_profiles').select('email,full_name,role'),sb.from('ntb_invites').select('email,full_name,role')]);
    const confirmed=new Set(Object.values(cache.eff||{}).map(e=>String(e.email||'').toLowerCase()));
    const active=new Set((p.data||[]).map(x=>String(x.email).toLowerCase()));
    const todo=(i.data||[]).filter(x=>x.role==='formateur'&&!confirmed.has(String(x.email).toLowerCase()));
    if(!todo.length){rel.replaceChildren(h('h2',null,'Relance des formateurs'),h('p',null,'✓ Tous les formateurs ont confirmé leurs effectifs.'));return;}
    const url='https://ntb-training-platform.vercel.app';
    const subj='Plateforme de formation NTB : confirmation de vos effectifs';
    const msg='Bonjour,\n\nMerci de vous connecter à la plateforme de formation ('+url+') et de confirmer les effectifs de vos groupes. Cela prend moins d’une minute.\n\nSi vous n’avez pas encore d’accès, utilisez « Créer mon accès » avec cette adresse e-mail.\n\nMerci,\nRessources Humaines — Novarea Textiles Bénin';
    const mail='mailto:?bcc='+encodeURIComponent(todo.map(x=>x.email).join(','))+'&subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(msg);
    rel.replaceChildren(h('h2',null,'Relance des formateurs'),
      h('p',null,h('b',null,todo.length+' '),T(todo.length>1?'formateurs n’ont pas encore confirmé leurs effectifs.':'formateur n’a pas encore confirmé ses effectifs.')),
      h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,['Formateur','E-mail','Statut'].map(x=>h('th',null,x)))),
        h('tbody',null,todo.map(x=>h('tr',null,h('td',null,x.full_name||''),h('td',null,x.email),
          h('td',null,active.has(String(x.email).toLowerCase())?h('span',{class:'pill warn'},'Connecté, à confirmer'):h('span',{class:'pill bad'},'Accès non créé'))))))),
      h('div',{class:'row',style:'margin-top:12px'},
        h('a',{class:'btn',href:mail},'Relancer par e-mail'),
        h('button',{class:'btn ghost',type:'button',onclick:async()=>{try{await navigator.clipboard.writeText(msg);toast('Message copié pour WhatsApp.');}catch(e){toast('Copie impossible.');}}},'Copier le message WhatsApp')));
  })();
  return wrap;}

/* menu latéral du téléphone : ouverture, fermeture (lien, fond, glissement, Échap) */
function navOpen(on){if(!on)document.body.classList.remove('navanim');document.body.classList.toggle('navopen',on);document.documentElement.classList.toggle('navlock',on);const b=$('.colbtn');if(b)b.setAttribute('aria-expanded',on?'true':'false');}
/* le panneau suit le doigt : glisser depuis le bord gauche pour ouvrir, vers la gauche pour fermer */
(function(){let d=null;
  const clear=()=>{const n=$('nav.snav'),bg=$('.navbg');if(n){n.style.transition=n.style.transform=n.style.visibility='';}if(bg){bg.style.transition=bg.style.opacity='';}};
  document.addEventListener('touchstart',e=>{d=null;if(e.touches.length>1||!matchMedia('(max-width:900px)').matches||document.querySelector('.ov,.cs-ov'))return;
    const n=$('nav.snav');if(!n)return;const open=document.body.classList.contains('navopen'),t=e.touches[0];
    if(!open&&t.clientX>28)return;if(open&&!e.target.closest('.snav,.navbg'))return;
    d={n,open,x:t.clientX,y:t.clientY,w:n.offsetWidth,on:false,p:open?1:0,lx:t.clientX,lt:e.timeStamp,v:0};},{passive:true});
  document.addEventListener('touchmove',e=>{if(!d)return;const t=e.touches[0],dx=t.clientX-d.x,dy=t.clientY-d.y;
    if(!d.on){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;if(Math.abs(dy)>Math.abs(dx)){d=null;return;}
      d.on=true;document.body.classList.remove('navanim');d.n.style.transition='none';d.n.style.visibility='visible';const bg=$('.navbg');if(bg)bg.style.transition='none';}
    const dt=e.timeStamp-d.lt;if(dt>0)d.v=(t.clientX-d.lx)/dt;d.lx=t.clientX;d.lt=e.timeStamp;
    d.p=Math.max(0,Math.min(1,(d.open?1:0)+dx/d.w));
    d.n.style.transform='translate3d('+((d.p-1)*d.w)+'px,0,0)';const bg=$('.navbg');if(bg)bg.style.opacity=d.p;},{passive:true});
  const end=e=>{if(!d)return;const c=d;d=null;if(!c.on)return;
    const v=e.timeStamp-c.lt>90?0:c.v,go=v>.35?true:v<-.35?false:c.p>.5;
    clear();navOpen(go);};
  document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true});})();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('navopen'))navOpen(false);});
matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)navOpen(false);});
function buildShell(){
  const app=$('#app');app.replaceChildren();
  const ic=p=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.8');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');const q=document.createElementNS('http://www.w3.org/2000/svg','path');q.setAttribute('d',p);s.append(q);return s;};
  const items=NAV.filter(n=>role!=='formateur'||FORM_VIEWS.includes(n[0])).concat(role==='rh'?[['messages','Messages','M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'],['equipe','Équipe','M16 11a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0']]:[]);
  const sres=h('div',{class:'sres'});const gs=h('input',{id:'gs',type:'search',placeholder:'Rechercher… ( / )','aria-label':'Recherche globale',oninput:e=>runSearch(e.target.value,sres)});
  const top=h('header',{class:'ot'},h('button',{class:'colbtn',type:'button','aria-label':'Menu',onclick:()=>{if(matchMedia('(max-width:900px)').matches){const o=!document.body.classList.contains('navopen');document.body.classList.toggle('navanim',o);navOpen(o);return;}document.body.classList.toggle('nc');try{localStorage.setItem('ntb_nc',document.body.classList.contains('nc')?'1':'0');}catch(e){}}},ic('M4 6h16M4 12h16M4 18h16')),brandEl('a','#accueil'),h('div',{class:'sbox'},gs,sres),h('span',{class:'sp'}),h('button',{id:'bell',class:'bell',type:'button','aria-label':'Alertes',onclick:e=>{e.stopPropagation();openBell(e.currentTarget);}},ic('M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0')),
    h('select',{id:'cycsel',class:'cycsel','aria-label':'Cycle',onchange:e=>{S.cyc=e.target.value;S.day=null;render();}}),siteSwitch(),
    themeBtn(ic),
    h('button',{class:'ibtn',type:'button',title:'Paramètres','aria-label':'Paramètres',onclick:()=>openSettings()},ic(ICON_GEAR)),
    );
  const nav=h('nav',{class:'snav','aria-label':'Navigation'},h('div',{class:'navlist'},...items.map(([v,l,p])=>h('a',{href:'#'+v,'data-v':v,title:l},ic(p),h('span',{class:'lb'},l),h('span',{class:'sh'},SHORT[v]||l)))));
  nav.prepend(h('div',{class:'navh'},h('img',{src:'icon-192.png?v=2',alt:'',width:30,height:30}),h('span',null,'Novarea Training')));
  const who=(myName||(user&&user.email)||'').trim(),ini=who.split(/[\s@._+-]+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
  nav.append(h('div',{class:'navme'},h('span',{class:'av','aria-hidden':'true'},ini),h('span',{class:'who2',title:who},h('b',null,who),h('small',null,ROLES[role]||'')),
    h('button',{type:'button',title:'Se déconnecter','aria-label':'Se déconnecter',onclick:async()=>{await sb.auth.signOut();location.reload();}},ic(ICON_OUT))));
  nav.addEventListener('click',e=>{if(e.target.closest('a'))navOpen(false);});
  const navbg=h('div',{class:'navbg',onclick:()=>navOpen(false)});
  const foot=h('footer',{class:'foot'},
      h('div',{class:'ftxt fone'},h('b',null,'Novarea Training Platform'),' · Novarea Textiles · ',h('a',{href:'mailto:info@novarea-textiles.com'},'info@novarea-textiles.com')),
      h('span',{id:'status',hidden:true},''));
  try{if(localStorage.getItem('ntb_nc')==='1')document.body.classList.add('nc');}catch(e){}
  app.append(top,h('div',{class:'body2'},nav,h('div',{class:'col'},h('div',{class:'hello',id:'hello'}),h('main',{id:'main'}),foot)),navbg);navOpen(false);
  setStatus();setHello();maybeTutorial();
}
let routed=false;
function route(){if(!routed&&role)location.hash='#mon';let v=(location.hash||'#mon').slice(1);if(role==='formateur'&&!FORM_VIEWS.includes(v))v='mon';if(v==='messages'&&role!=='rh')v='mon';S.view=VIEWS[v]?v:'mon';const m=$('main');
  const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const show=()=>{if(m){m.classList.remove('leave');m.classList.add('enter');clearTimeout(route.t);route.t=setTimeout(()=>m.classList.remove('enter'),1000);}render();window.scrollTo({top:0});};
  if(m&&routed&&!red){m.classList.add('leave');clearTimeout(route.l);route.l=setTimeout(show,80);}else show();routed=true;}

/* ---------- composants ---------- */
function head(t,s){return h('section',{class:'hero'},h('h1',null,t),h('p',{class:'sub'},s));}
function dayPicker(c,onch){const ds=daysOf(c);
  return h('label',null,'Date',h('select',{onchange:e=>{S.day=+e.target.value;onch&&onch();render();}},ds.map((d,i)=>h('option',{value:i,selected:i===S.day},dateLabel(d,true)))));}
function sel(label,opts,cur,on){return h('label',null,label,h('select',{onchange:e=>on(e.target.value)},opts.map(o=>{const v=Array.isArray(o)?o[0]:o,t=Array.isArray(o)?o[1]:o;return h('option',{value:v,selected:String(v)===String(cur)},t);})));}
function slotCell(s,conf){return h('div',{class:'slot clk tr-'+s.track+(s.off?' off':'')+(conf?' conf':''),tabindex:0,role:'button',onclick:()=>sessionDrawer(s),onkeydown:e=>{if(e.key==='Enter')sessionDrawer(s);}},
  h('div',null,h('span',{class:'code'},s.code),' ',s.edited?h('span',{class:'pill lime'},'modifié'):null),
  h('div',{class:'ttl'},s.title),h('div',null,s.trainer));}
/* pop-up ouvert : le fond ne bouge plus (défilement bloqué, position conservée) */
(function(){let y=0,locked=false;const de=document.documentElement;
  const sync=()=>{const open=!!document.querySelector('.ov');
    if(open&&!locked){locked=true;y=window.scrollY;de.classList.add('ovlock');document.body.style.top='-'+y+'px';document.body.classList.add('ovlock');}
    else if(!open&&locked){locked=false;de.classList.remove('ovlock');document.body.classList.remove('ovlock');document.body.style.top='';window.scrollTo(0,y);}};
  new MutationObserver(sync).observe(document.body,{childList:true});})();
/* ---------- menus déroulants personnalisés (remplacent la liste native du navigateur) ---------- */
const CS_CHEV='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
const CS_CHECK='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function csClose(){document.querySelectorAll('.cs-ov').forEach(o=>o.remove());}
function labelTables(){
  document.querySelectorAll('.tw table').forEach(t=>{
    const hd=[...t.querySelectorAll('thead th')].map(th=>th.textContent.trim());if(!hd.length)return;
    t.parentElement.classList.add('stack-m');
    t.querySelectorAll('tbody tr').forEach(tr=>[...tr.children].forEach((td,i)=>{if(td.dataset.l!==(hd[i]||''))td.dataset.l=hd[i]||'';}));});}
new MutationObserver(labelTables).observe(document.documentElement,{childList:true,subtree:true});
function enhanceSelect(sel){
  if(sel._cs||sel.multiple||sel.hasAttribute('data-native')||!sel.parentNode)return;sel._cs=true;
  const wrap=h('span',{class:'cs'});
  const btn=h('button',{type:'button',class:'cs-btn','aria-haspopup':'listbox','aria-expanded':'false'});
  const lab=h('span',{class:'cs-lab'}),ch=h('span',{class:'cs-ch','aria-hidden':'true'});ch.innerHTML=CS_CHEV;btn.append(lab,ch);
  const al=sel.getAttribute('aria-label');if(al)btn.setAttribute('aria-label',al);
  sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
  sel.parentNode.insertBefore(wrap,sel);wrap.append(btn,sel);
  const draw=()=>{const o=sel.options[sel.selectedIndex];lab.textContent=o?o.textContent:'';if(!lab.textContent)lab.textContent='—';lab.classList.toggle('ph',!sel.value);btn.disabled=sel.disabled;};
  draw();sel.addEventListener('change',draw);
  new MutationObserver(draw).observe(sel,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','selected']});
  const open=()=>{
    csClose();
    const mobile=matchMedia('(max-width:640px)').matches;
    const items=[...sel.options].map((o,i)=>{const it=h('button',{type:'button',class:'cs-it'+(i===sel.selectedIndex?' on':''),role:'option','aria-selected':String(i===sel.selectedIndex),disabled:o.disabled},h('span',{class:'cs-t'},o.textContent||'—'),h('span',{class:'cs-ck'}));it.lastChild.innerHTML=CS_CHECK;it.dataset.i=i;return it;});
    const list=h('div',{class:'cs-list',role:'listbox'},items);
    const lt=al||(sel.closest('label')&&sel.closest('label').firstChild&&sel.closest('label').firstChild.textContent)||'';
    const menu=h('div',{class:'cs-menu'},mobile&&lt?h('div',{class:'cs-hd'},lt):null,list);
    const ov=h('div',{class:'ov cs-ov'+(mobile?' cs-sheet':'')},menu);
    const rm=Element.prototype.remove;let closing=false;
    ov.remove=()=>{if(closing)return;closing=true;ov.classList.add('out');btn.setAttribute('aria-expanded','false');setTimeout(()=>rm.call(ov),matchMedia('(prefers-reduced-motion:reduce)').matches?0:170);};
    ov.addEventListener('click',e=>{if(e.target===ov)ov.remove();});
    const pick=i=>{if(sel.isConnected&&i!==sel.selectedIndex){sel.selectedIndex=i;sel.dispatchEvent(new Event('change',{bubbles:true}));}ov.remove();try{btn.focus({preventScroll:true});}catch(e){}};
    items.forEach((it,i)=>it.addEventListener('click',()=>pick(i)));
    ov.addEventListener('keydown',e=>{
      const en=items.filter(x=>!x.disabled),cur=en.indexOf(document.activeElement);
      if(e.key==='ArrowDown'){e.preventDefault();en[Math.min(en.length-1,cur+1)].focus();}
      else if(e.key==='ArrowUp'){e.preventDefault();en[Math.max(0,cur-1)].focus();}
      else if(e.key==='Home'){e.preventDefault();en[0].focus();}
      else if(e.key==='End'){e.preventDefault();en[en.length-1].focus();}
      else if(e.key.length===1&&/\S/.test(e.key)){const f=en.find(x=>x.textContent.trim().toLowerCase().startsWith(e.key.toLowerCase()));if(f)f.focus();}});
    document.body.append(ov);
    btn.setAttribute('aria-expanded','true');
    if(!mobile){
      const r=btn.getBoundingClientRect(),vw=innerWidth,vh=innerHeight;
      const w=Math.min(Math.max(r.width,200),vw-16);
      let left=Math.min(Math.max(8,r.left),vw-w-8);
      const below=vh-r.bottom-12,above=r.top-12,want=Math.min(items.length*44+16,340);
      const up=below<Math.min(want,200)&&above>below;
      menu.style.width=w+'px';menu.style.left=left+'px';
      if(up){menu.style.bottom=(vh-r.top+6)+'px';menu.style.maxHeight=Math.min(340,above)+'px';menu.style.transformOrigin='bottom';}
      else{menu.style.top=(r.bottom+6)+'px';menu.style.maxHeight=Math.min(340,below)+'px';}
    }
    const on=items[sel.selectedIndex]||items.find(x=>!x.disabled);
    if(on){list.scrollTop=Math.max(0,on.offsetTop-list.clientHeight/2+on.offsetHeight/2);try{on.focus({preventScroll:true});}catch(e){}}
  };
  btn.addEventListener('click',e=>{e.preventDefault();open();});
  btn.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open();}});
}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.cs-ov')){e.stopImmediatePropagation();csClose();}},true);
let csW=innerWidth;window.addEventListener('resize',()=>{if(innerWidth!==csW){csW=innerWidth;csClose();}});
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.tagName==='SELECT')enhanceSelect(n);else if(n.querySelectorAll)n.querySelectorAll('select').forEach(enhanceSelect);}))).observe(document.documentElement,{childList:true,subtree:true});
document.querySelectorAll('select').forEach(enhanceSelect);
/* ---------- messages RH vers les formateurs : pop-up, notification téléphone, WhatsApp ---------- */
const msgWaText=m=>'*'+m.title+'*\n\n'+m.body+'\n\n— '+(LANG==='en'?'HR · Novarea Textiles Benin':'RH · Novarea Textiles Bénin');
const msgPhone=x=>{let d=String(x||'').replace(/\D/g,'');if(d.startsWith('00'))d=d.slice(2);if(d.length&&d.length<=10&&!d.startsWith('229'))d='229'+d;return d;};
const msgLink=(phone,text)=>'https://wa.me/'+msgPhone(phone)+'?text='+encodeURIComponent(text);
const msgSleep=ms=>new Promise(r=>setTimeout(r,ms));
const shownMsgs=new Set();let msgBusy=false;
async function checkMsgs(){
  if(!user||!role||role==='rh'||msgBusy)return;msgBusy=true;
  try{
    const since=new Date(Date.now()-30*864e5).toISOString();
    const [m,r]=await Promise.all([sb.from('ntb_msgs').select('id,title,body,sender_name,created_at').eq('popup',true).gt('created_at',since).order('created_at'),sb.from('ntb_msg_reads').select('msg_id').eq('user_id',user.id)]);
    if(m.error)return;
    const read=new Set((r.data||[]).map(x=>x.msg_id));
    for(const x of (m.data||[]).filter(x=>!read.has(x.id)&&!shownMsgs.has(x.id))){
      shownMsgs.add(x.id);
      await msgSleep(1500);   // laisse démarrer le tutoriel / la confirmation des effectifs, puis attend leur fin
      for(let i=0,calm=0;i<150&&calm<2;i++){if(document.querySelector('.ov:not(.cs-ov)'))calm=0;else calm++;if(calm<2)await msgSleep(600);}
      await showMsg(x);}
  }catch(e){console.error(e);}finally{msgBusy=false;}
}
function showMsg(m){return new Promise(res=>{
  let o;
  const ack=async()=>{try{await sb.from('ntb_msg_reads').upsert({msg_id:m.id,user_id:user.id},{onConflict:'msg_id,user_id'});}catch(e){}o.remove();};
  o=overlay(h('div',{class:'msgpop'},h('span',{class:'msgbadge'},'Message des RH'),h('h2',null,m.title),h('p',{class:'msgbody'},m.body),
    h('small',{class:'mute'},(m.sender_name||'RH')+' · '+new Date(m.created_at).toLocaleString(LANG==='en'?'en-GB':'fr-FR',{dateStyle:'medium',timeStyle:'short'})),
    h('div',{class:'row',style:'margin-top:16px'},h('button',{class:'btn',type:'button',onclick:ack},'J’ai lu'),h('button',{class:'btn ghost',type:'button',onclick:()=>o.remove()},'Plus tard'))));
  const orig=o.remove;o.remove=()=>{orig();res();};
});}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkMsgs();});
function msgWaRow(){
  const email=String(user.email||'').toLowerCase();
  const inp=h('input',{type:'tel',inputmode:'tel',autocomplete:'tel',placeholder:'229 01 XX XX XX XX',style:'width:100%'});
  sb.from('ntb_contacts').select('phone').eq('email',email).maybeSingle().then(r=>{if(r&&r.data)inp.value=r.data.phone||'';});
  return h('div',null,inp,
    h('button',{class:'btn ghost sm',type:'button',style:'margin-top:8px',onclick:async()=>{const r=await sb.from('ntb_contacts').upsert({email,phone:inp.value.trim(),updated_at:new Date().toISOString()},{onConflict:'email'});toast(T(r.error?'Enregistrement impossible.':'Numéro enregistré.'));}},'Enregistrer'),
    h('p',{class:'mute',style:'margin:6px 0 0;font-size:12.5px'},'Utilisé par les RH pour vous écrire sur WhatsApp.'));}
function msgShowWa(msg,rc,contacts){
  const text=msgWaText(msg);let o;
  const rows=rc.map(x=>{
    const inp=h('input',{type:'tel',inputmode:'tel',placeholder:'229…',value:contacts[x.email]||'',style:'min-width:0;width:100%'});
    const go=h('a',{class:'btn sm',target:'_blank',rel:'noopener'},'WhatsApp');
    const sync=()=>{const ok=msgPhone(inp.value).length>=8;go.classList.toggle('dis',!ok);go.href=ok?msgLink(inp.value,text):'#';};
    inp.addEventListener('input',sync);
    inp.addEventListener('change',async()=>{contacts[x.email]=inp.value.trim();await sb.from('ntb_contacts').upsert({email:x.email,phone:inp.value.trim(),updated_at:new Date().toISOString()},{onConflict:'email'});});
    go.addEventListener('click',e=>{if(go.classList.contains('dis')){e.preventDefault();toast(T('Ajoutez d’abord un numéro.'));}else go.textContent='✓ WhatsApp';});
    sync();
    return h('div',{class:'warow'},h('span',{class:'wan'},x.name),inp,go);});
  o=overlay(h('div',{class:'wadlg'},h('h2',{style:'margin:0 0 6px'},'Envoyer sur WhatsApp'),
    h('p',{class:'mute',style:'margin:0 0 10px'},'Chaque bouton ouvre WhatsApp avec le message déjà écrit : il reste à appuyer sur Envoyer.'),
    h('pre',{class:'wapre'},text),
    h('div',{class:'row',style:'margin:10px 0'},
      h('a',{class:'btn lime sm',href:'https://wa.me/?text='+encodeURIComponent(text),target:'_blank',rel:'noopener'},'Partager dans un groupe ou un contact'),
      h('button',{class:'btn ghost sm',type:'button',onclick:async()=>{try{await navigator.clipboard.writeText(text);toast('Message copié.');}catch(e){toast('Copie impossible.');}}},'Copier le message')),
    h('h3',{style:'margin:12px 0 6px'},'Par personne'),
    h('div',{class:'walist'},rows.length?rows:h('p',{class:'mute'},'Aucun destinataire.')),
    h('div',{class:'row',style:'margin-top:14px'},h('button',{class:'btn ghost',type:'button',onclick:()=>o.remove()},'Fermer'))));
}
function vMessages(){
  const box=h('div',{class:'msgs'},head('Messages aux formateurs','Envoyez une annonce : pop-up dans l’interface des formateurs, notification sur le téléphone et WhatsApp, au choix.'));
  const comp=h('div',{class:'panel'},h('p',{class:'mute'},'Chargement…')),hist=h('div',{class:'panel'});
  box.append(comp,hist);
  let people=[],contacts={},mode='all',query='';const sel=new Set();let chPopup=true,chPush=true,chWa=false;
  let ti=null,ta=null;
  const recips=()=>mode==='all'?people.filter(x=>x.role==='formateur'):people.filter(x=>sel.has(x.email));
  const load=async()=>{
    const [p,i,c]=await Promise.all([sb.from('ntb_profiles').select('id,email,full_name,role'),sb.from('ntb_invites').select('email,full_name,role'),sb.from('ntb_contacts').select('email,phone')]);
    const m=new Map();
    (i.data||[]).filter(x=>x.role!=='rh').forEach(x=>m.set(x.email.toLowerCase(),{email:x.email.toLowerCase(),name:x.full_name||x.email,uid:null,role:x.role}));
    (p.data||[]).filter(x=>x.role!=='rh').forEach(x=>m.set(x.email.toLowerCase(),{email:x.email.toLowerCase(),name:x.full_name||x.email,uid:x.id,role:x.role}));
    people=[...m.values()].sort((a,b)=>a.name.localeCompare(b.name));
    contacts={};(c.data||[]).forEach(x=>contacts[x.email]=x.phone||'');
    drawComp();drawHist();
  };
  const chk=(label,val,on)=>{const i=h('input',{type:'checkbox',checked:val,onchange:e=>on(e.target.checked)});return h('label',{class:'chk'},i,h('span',null,label));};
  const drawComp=()=>{
    const keepT=ti?ti.value:'',keepB=ta?ta.value:'';
    ti=h('input',{type:'text',maxlength:80,placeholder:'Titre (ex. Changement de salle demain)',value:keepT,style:'width:100%'});
    ta=h('textarea',{rows:5,maxlength:600,placeholder:'Votre message…',style:'width:100%'});ta.value=keepB;
    const seg=h('div',{class:'seg'},[['all','Tous les formateurs'],['pick','Choisir des personnes']].map(([v,l])=>h('button',{type:'button',class:mode===v?'on':'',onclick:()=>{mode=v;drawComp();}},l)));
    let pick=null;
    if(mode==='pick'){
      const list=h('div',{class:'pklist'});
      const fill=()=>{const qq=query.trim().toLowerCase();list.replaceChildren(...people.filter(x=>!qq||x.name.toLowerCase().includes(qq)||x.email.includes(qq)).map(x=>
        h('label',{class:'chk pk'},h('input',{type:'checkbox',checked:sel.has(x.email),onchange:e=>{e.target.checked?sel.add(x.email):sel.delete(x.email);cnt.textContent=T(sel.size+' sélectionné(s)');}}),
          h('span',{class:'pkn'},x.name),h('small',{class:'mute'},ROLES[x.role]||''),x.uid?null:h('span',{class:'pill warn'},'accès non créé'))));
        if(!list.children.length)list.append(h('p',{class:'mute',style:'padding:8px'},'Aucun résultat.'));};
      const cnt=h('span',{class:'mute'},sel.size+' sélectionné(s)');
      pick=h('div',null,h('div',{class:'row',style:'margin:8px 0'},h('input',{type:'search',placeholder:'Rechercher une personne…',value:query,oninput:e=>{query=e.target.value;fill();},style:'flex:1;min-width:0'}),
        h('button',{class:'btn ghost sm',type:'button',onclick:()=>{people.filter(x=>x.role==='formateur').forEach(x=>sel.add(x.email));drawComp();}},'Tous les formateurs'),
        h('button',{class:'btn ghost sm',type:'button',onclick:()=>{sel.clear();drawComp();}},'Aucun'),cnt),list);
      fill();
    }
    const send=h('button',{class:'btn',type:'button',onclick:async()=>{
      const title=ti.value.trim(),body=ta.value.trim(),rc=recips();
      if(!title||!body){toast('Titre et message requis.');return;}
      if(!rc.length){toast('Choisissez au moins un destinataire.');return;}
      if(!chPopup&&!chPush&&!chWa){toast('Choisissez au moins un canal.');return;}
      send.disabled=true;
      const msg={title,body,audience:mode==='all'?['*']:rc.map(x=>x.email),sender_name:myName||'RH',created_by:user.id,popup:chPopup};
      const r=await sb.from('ntb_msgs').insert(msg).select().single();
      if(r.error){toast('Envoi impossible.');send.disabled=false;return;}
      if(chPush){const at=new Date(Date.now()-1000).toISOString();
        const jobs=rc.filter(x=>x.uid).map(x=>({user_id:x.uid,fire_at:at,kind:90,title,body:body.length>140?body.slice(0,137)+'…':body,trainer:'',ed_keys:[]}));
        if(jobs.length)await sb.from('ntb_push_jobs').insert(jobs);}
      toast('Message envoyé à '+rc.length+' personne(s).');
      ti.value='';ta.value='';send.disabled=false;
      if(chWa)msgShowWa(r.data,rc,contacts);
      drawHist();
    }},'Envoyer');
    comp.replaceChildren(...[h('h2',null,'Nouveau message'),
      h('label',null,'Titre',ti),h('label',null,'Message',ta),
      h('div',{class:'lbl'},'Destinataires'),seg,pick,
      h('div',{class:'lbl'},'Canaux'),
      h('div',{class:'chks'},chk('Pop-up dans l’application',chPopup,v=>chPopup=v),chk('Notification sur le téléphone',chPush,v=>chPush=v),chk('WhatsApp (ouvre les conversations)',chWa,v=>chWa=v)),
      h('p',{class:'mute',style:'margin:6px 0 0;font-size:12.5px'},'La notification téléphone n’arrive qu’aux personnes qui ont activé les rappels. WhatsApp s’ouvre avec le message prêt : il suffit d’appuyer sur Envoyer.'),
      h('div',{class:'row',style:'margin-top:14px'},send)].filter(Boolean));
  };
  const drawHist=async()=>{
    const [m,rd]=await Promise.all([sb.from('ntb_msgs').select('*').order('created_at',{ascending:false}).limit(30),sb.from('ntb_msg_reads').select('msg_id,user_id')]);
    const reads={};(rd.data||[]).forEach(x=>reads[x.msg_id]=(reads[x.msg_id]||0)+1);
    const rows=(m.data||[]).map(x=>{
      const all=x.audience.includes('*');
      const rc=all?people.filter(p=>p.role==='formateur'):people.filter(p=>x.audience.includes(p.email));
      const withAcc=rc.filter(p=>p.uid).length;
      return h('tr',null,h('td',null,new Date(x.created_at).toLocaleString(LANG==='en'?'en-GB':'fr-FR',{dateStyle:'short',timeStyle:'short'})),
        h('td',null,h('b',null,x.title),h('div',{class:'mute',style:'font-size:12.5px;max-width:420px;white-space:pre-wrap'},x.body.length>120?x.body.slice(0,117)+'…':x.body)),
        h('td',null,all?T('Tous les formateurs'):rc.map(p=>p.name).join(', ')),
        h('td',null,x.popup?h('span',{class:'pill ok'},(reads[x.id]||0)+' / '+withAcc+' lu(s)'):h('span',{class:'pill'},'sans pop-up')),
        h('td',null,h('div',{class:'row'},h('button',{class:'btn ghost sm',type:'button',onclick:()=>msgShowWa(x,rc,contacts)},'WhatsApp'),
          h('button',{class:'btn ghost sm',type:'button',onclick:async()=>{if(!confirm(T('Supprimer ce message ?')))return;await sb.from('ntb_msgs').delete().eq('id',x.id);drawHist();}},'Supprimer'))));});
    hist.replaceChildren(h('h2',null,'Messages envoyés'),rows.length?h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,['Date','Message','Destinataires','Lecture',''].map(t=>h('th',null,t)))),h('tbody',null,rows))):h('p',{class:'mute'},'Aucun message envoyé pour le moment.'));
  };
  load();return box;}
function overlay(content){const o=h('div',{class:'ov',onclick:e=>{if(e.target===o)o.remove();}},h('div',{class:'dlg',role:'dialog','aria-modal':'true'},content));
  const rm=Element.prototype.remove;let closing=false;
  o.remove=()=>{if(closing)return;closing=true;o.classList.add('out');const red=matchMedia('(prefers-reduced-motion:reduce)').matches;setTimeout(()=>rm.call(o),red?0:210);};
  document.body.append(o);return o;}
async function savePng(canvas,name){
  if(!dl){toast('Téléchargement indisponible ici.');return;}
  canvas.toBlob(async b=>{try{await dl.save({filename:name,data:b});toast('Image enregistrée.');}catch(e){if(!e||e.code!=='declined')toast('Téléchargement impossible : '+(e&&e.code||'erreur'));}},'image/png');}
async function saveText(name,txt){if(!dl){toast('Téléchargement indisponible ici.');return;}try{await dl.save({filename:name,data:txt});toast('Fichier enregistré.');}catch(e){if(!e||e.code!=='declined')toast('Téléchargement impossible.');}}
async function copy(t){try{await navigator.clipboard.writeText(t);toast('Copié.');}catch(e){toast('Copie refusée par le navigateur.');}}
function roster(g){const r=cache.ros[GID[g]];return r&&r.names?r.names.split('\n').map(x=>x.trim()).filter(Boolean):[];}

/* ---------- ACCUEIL ---------- */
function dayTable(day,conf){
  return h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,h('th',null,'Groupe'),h('th',null,'Salle'),SLOTS.map(t=>h('th',null,t)))),
    h('tbody',null,GROUPS.map(g=>{const a=day.find(s=>s.group===g&&s.slot===0),b=day.find(s=>s.group===g&&s.slot===1);
      return h('tr',null,h('td',null,h('b',null,g)),h('td',{class:'ttl'},ROOMS[g]),h('td',null,a?slotCell(a,conf.has(a.key)):'—'),SLOTS.length>1?h('td',null,b?slotCell(b,conf.has(b.key)):'—'):null);}))));}

/* ---------- PLANNING ---------- */
function vPlanning(c){
  const list=sessionsOf(c);const conf=conflicts(list);const ds=daysOf(c);
  const trainers=[...new Set(list.map(s=>s.trainer))].sort();if(!S.trainer)S.trainer=trainers[0];
  const bar=h('div',{class:'bar'},
    h('div',{class:'seg',role:'tablist'},['jour','groupe','formateur'].map(v=>h('button',{class:S.pview===v?'on':'',onclick:()=>{S.pview=v;render();}},'Par '+v))),
    S.pview==='jour'?dayPicker(c):null,
    S.pview==='groupe'?sel('Groupe',GROUPS,S.group,v=>{S.group=v;render();}):null,
    S.pview==='formateur'?sel('Formateur',trainers,S.trainer,v=>{S.trainer=v;render();}):null,
    CTX==='NTT'?null:h('button',{class:'btn ghost',onclick:()=>importDlg(c)},'Importer un planning'),
    h('button',{class:'btn ghost',onclick:()=>exportCsv(c,list)},'Exporter en CSV'));
  let body;
  if(S.pview==='jour'){
    const day=list.filter(s=>s.day===S.day);
    body=h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,h('th',null,'Groupe'),h('th',null,'Salle'),SLOTS.map(t=>h('th',null,t)))),
      h('tbody',null,GROUPS.map(g=>h('tr',null,h('td',null,h('b',null,g)),h('td',{class:'ttl'},ROOMS[g]),...SLOTS.map((_,sl)=>{const s=day.find(x=>x.group===g&&x.slot===sl);
        return h('td',null,s?h('div',null,slotCell(s,conf.has(s.key)),h('button',{class:'btn ghost sm',style:'margin-top:4px',onclick:()=>editDlg(c,s)},'Modifier')):'—');}))))));
  }else{
    const rows=list.filter(s=>S.pview==='groupe'?s.group===S.group:s.trainer===S.trainer).sort((a,b)=>a.day-b.day||a.slot-b.slot);
    body=h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,h('th',null,'Date'),h('th',null,'Créneau'),h('th',null,S.pview==='groupe'?'Formateur':'Groupe'),h('th',null,'Module'),h('th',null,''))),
      h('tbody',null,rows.map(s=>h('tr',null,h('td',null,dateLabel(ds[s.day],true)),h('td',{class:'ttl'},SLOTS[s.slot]),h('td',null,S.pview==='groupe'?s.trainer:s.group),h('td',null,slotCell(s,conf.has(s.key))),h('td',null,h('button',{class:'btn ghost sm',onclick:()=>editDlg(c,s)},'Modifier')))))));
  }
  return h('div',null,head('Planning','Un formateur ne peut pas être dans deux salles au même créneau : les conflits sont encadrés en rouge.'),bar,
    conf.size?h('div',{class:'note',style:'margin-bottom:10px'},conf.size+' séances en conflit de formateur. Modifiez l\'une des deux.'):null,body);}
function editDlg(c,s){
  const codes=Object.keys(c.catalog).sort();const trs=[...new Set(c.sessions.map(r=>r[4]))].sort();
  let code=s.code,tr=s.trainer,off=s.off;
  const o=overlay([h('h2',{style:'margin:0'},s.group+' · '+dateLabel(daysOf(c)[s.day],true)+' · '+SLOTS[s.slot]),
    h('label',null,'Module',h('select',{onchange:e=>code=e.target.value},codes.map(x=>h('option',{value:x,selected:x===code},x+' — '+c.catalog[x][1].slice(0,60))))),
    h('label',null,'Formateur',CTX==='NTT'?h('input',{type:'text',value:tr,oninput:e=>tr=e.target.value.trim()||'À confirmer'}):h('select',{onchange:e=>tr=e.target.value},trs.map(x=>h('option',{value:x,selected:x===tr},x)))),
    h('label',{style:'flex-direction:row;gap:8px;align-items:center'},h('input',{type:'checkbox',checked:off,onchange:e=>off=e.target.checked}),'Séance annulée'),
    h('div',{class:'row'},h('button',{class:'btn',onclick:()=>{const orig=c.sessions.find(r=>r[0]===s.day&&r[1]===s.slot&&r[2]===s.group);
      const same=code===orig[3]&&tr===orig[4]&&!off;if(same)del('ed',s.key);else save('ed',s.key,{code,trainer:tr,off});o.remove();toast('Séance mise à jour.');}},'Enregistrer'),
      h('button',{class:'btn ghost',onclick:()=>{del('ed',s.key);o.remove();toast('Séance rétablie.');}},'Rétablir l\'original'),h('button',{class:'btn ghost',onclick:()=>o.remove()},'Fermer'))]);}
function exportCsv(c,list){const ds=daysOf(c);const q=x=>'"'+String(x).replace(/"/g,'""')+'"';
  const rows=[['date','creneau','groupe','salle','code','titre','formateur','statut']].concat(list.sort((a,b)=>a.day-b.day||a.slot-b.slot).map(s=>[ds[s.day],SLOTS[s.slot],s.group,ROOMS[s.group],s.code,s.title,s.trainer,s.off?'annulée':'validée']));
  saveText('planning_'+c.id+'.csv','﻿'+rows.map(r=>r.map(q).join(';')).join('\n'));}
function importDlg(c){
  let name='Décembre 2026',start='2026-12-01',ex='2026-12-25',data=null;
  const msg=h('div',{class:'mute'},'Choisissez le fichier JSON des séances (même format que « Novarea_Seances_Novembre_2026.json »).');
  const o=overlay([h('h2',{style:'margin:0'},'Importer un planning'),
    h('label',null,'Nom du cycle',h('input',{type:'text',value:name,oninput:e=>name=e.target.value})),
    h('label',null,'Premier jour',h('input',{type:'date',value:start,onchange:e=>start=e.target.value})),
    h('label',null,'Jours non travaillés (AAAA-MM-JJ, séparés par des virgules)',h('input',{type:'text',value:ex,oninput:e=>ex=e.target.value})),
    h('label',null,'Fichier des séances',h('input',{type:'file',accept:'.json,application/json',onchange:async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());
      if(!Array.isArray(j)||!j.length||j[0].day==null||!j[0].group||!j[0].code)throw 0;data=j;msg.textContent=T(j.length+' séances lues.');}catch(err){data=null;msg.textContent=T('Fichier illisible : il doit être une liste de séances avec day, slot, group, code, trainer.');}}})),msg,
    h('div',{class:'row'},h('button',{class:'btn',onclick:()=>{if(!data){toast('Choisissez d\'abord le fichier.');return;}
      const catalog={};data.forEach(s=>{catalog[s.code]=[s.track||'',s.title||''];});
      const id=san(name).toLowerCase()||'cycle';
      save('cyc',id,{name,start,exclude:ex.split(',').map(x=>x.trim()).filter(Boolean),sessions:JSON.stringify(data.map(s=>[s.day,s.slot,s.group,s.code,s.trainer,s.kind||'src'])),catalog:JSON.stringify(catalog)});
      S.cyc=id;S.day=null;o.remove();toast('Cycle importé.');}},'Importer'),h('button',{class:'btn ghost',onclick:()=>o.remove()},'Annuler'))]);}

/* ---------- PRÉSENCE ---------- */
function vPresence(c){
  const list=sessionsOf(c);const ds=daysOf(c);
  const s=list.find(x=>x.day===S.day&&x.slot===S.slot&&x.group===S.group);
  const key=s?s.key:null;const att=key&&cache.att[key]||{rows:[]};
  const names=roster(S.group);
  // lignes alignées sur la liste du groupe
  const fresh=()=>names.map(n=>{const a=cache.att[key];return a&&a.rows&&a.rows.find(r=>r.n===n)||{n,p:null,q:null};});
  const rows=fresh();
  const pres=rows.filter(r=>r.p===1).length,abs=rows.filter(r=>r.p===0).length,pass=rows.filter(r=>r.p===1&&r.q!=null&&r.q>=4).length;
  const persist=nr=>save('att',key,{rows:nr,code:s.code,trainer:s.trainer});
  const upd=(n,patch)=>{persist(fresh().map(r=>r.n===n?{...r,...patch}:r));};
  const bar=h('div',{class:'bar'},dayPicker(c),sel('Créneau',SLOTS.map((t,i)=>[i,t]),S.slot,v=>{S.slot=+v;render();}),sel('Groupe',GROUPS,S.group,v=>{S.group=v;render();}));
  let body;
  if(!s)body=h('div',{class:'note'},'Aucune séance pour ce groupe à ce créneau.');
  else body=h('div',null,
    h('div',{class:'panel'},h('div',{class:'row'},h('span',{class:'code'},s.code),h('span',{class:'ttl grow'},s.title),h('span',null,'Formateur : ',h('b',null,s.trainer)),h('span',{class:'pill'},ROOMS[S.group]))),
    h('div',{class:'row',style:'margin:12px 0'},h('span',{class:'pill ok'},pres+' présents'),h('span',{class:'pill bad'},abs+' absents'),h('span',{class:'pill'},(rows.length-pres-abs)+' non pointés'),h('span',{class:'pill lime'},pass+' ≥ 4/5 au quiz'),
      rows.length?h('button',{class:'btn ghost sm',onclick:()=>persist(fresh().map(r=>({...r,p:r.p==null?1:r.p})))},'Pointer tous les non pointés présents'):null),
    names.length?h('div',{class:'tw'},h('table',{class:'who'},h('thead',null,h('tr',null,h('th',null,'N°'),h('th',null,'Nom et prénoms'),h('th',null,'Présence'),h('th',null,'Quiz /5'))),
      h('tbody',null,rows.map((r,i)=>h('tr',null,h('td',{class:'num'},i+1),h('td',null,r.n),
        h('td',null,h('div',{class:'pa'},h('button',{class:'p'+(r.p===1?' on':''),onclick:()=>upd(r.n,{p:1})},'Présent'),h('button',{class:'a'+(r.p===0?' on':''),onclick:()=>upd(r.n,{p:0,q:null})},'Absent'))),
        h('td',null,r.p===1?h('select',{'aria-label':'Note du quiz pour '+r.n,onchange:e=>upd(r.n,{q:e.target.value===''?null:+e.target.value})},[h('option',{value:''},'—'),...[0,1,2,3,4,5].map(v=>h('option',{value:v,selected:r.q===v},v+' / 5'))]):'—'))))))
    :h('div',{class:'note'},'La liste du groupe '+S.group+' est vide. Collez les noms ci-dessous (un par ligne) pour pouvoir pointer.'));
  const ta=h('textarea',{placeholder:'Un nom par ligne',value:cache.ros[GID[S.group]]?cache.ros[GID[S.group]].names:''});
  return h('div',null,head('Présence et quiz oral','Pointez chaque participant et notez le quiz de 5 questions (réussite à 4/5). La feuille signée papier FORM-RH-01 reste la preuve ; ici, on garde le suivi.'),bar,body,
    h('h2',null,'Liste du groupe '+S.group),h('div',{class:'panel'},ta,h('div',{class:'row',style:'margin-top:8px'},h('button',{class:'btn',onclick:()=>{save('ros',GID[S.group],{group:S.group,names:ta.value});toast('Liste enregistrée ('+ta.value.split('\n').filter(x=>x.trim()).length+' noms).');}},'Enregistrer la liste'),
      h('span',{class:'mute'},'Source : le rapport journalier des effectifs (Daily Manpower Report). Aucun nom n\'est préchargé.'))));}

/* ---------- SUPPORTS ET QUIZ ---------- */
function allQuizzes(){const q={};q[Q4.code]=Q4;Object.values(cache.quiz).forEach(x=>{if(x&&x.code)q[x.code]=x;});return q;}
function vSupports(c){
  if(S.quizRun)return vQuizRun();
  const list=sessionsOf(c);const quizzes=allQuizzes();
  const by={};list.forEach(s=>{(by[s.code]=by[s.code]||{code:s.code,title:s.title,track:s.track,groups:new Set(),trainers:new Set(),n:0}).n++;by[s.code].groups.add(s.group);by[s.code].trainers.add(s.trainer);});
  let mods=Object.values(by).filter(m=>m.track!=='EVAL');
  if(S.track)mods=mods.filter(m=>m.track===S.track);
  if(S.q)mods=mods.filter(m=>(m.code+' '+m.title).toLowerCase().includes(S.q.toLowerCase()));
  mods.sort((a,b)=>a.code.localeCompare(b.code,'fr',{numeric:true}));
  const qk=x=>san(x);
  return h('div',null,head('Supports et quiz','Catalogue des modules du cycle. Chaque module peut avoir son quiz oral de 5 questions, que le formateur lance depuis son téléphone.'),
    h('div',{class:'bar'},h('label',null,'Recherche',h('input',{type:'text',value:S.q,placeholder:'code ou titre',oninput:e=>{S.q=e.target.value;}})),
      sel('Thème',[['','Tous'],...Object.entries(TRACKS).filter(([k])=>k!=='EVAL')],S.track,v=>{S.track=v;render();}),
      h('button',{class:'btn',onclick:()=>render()},'Filtrer'),
      h('button',{class:'btn lime',onclick:()=>{S.quizRun={code:Q4.code,i:0,ok:0,show:false,done:false};render();}},'Lancer « Les 4 questions »')),
    h('div',{class:'grid2'},mods.map(m=>{const qz=quizzes[m.code];
      return h('div',{class:'card'},h('div',{class:'row'},h('span',{class:'code grow'},m.code),h('span',{class:'pill'},TRACKS[m.track]||m.track)),h('div',null,m.title),
        h('div',{class:'ttl'},[...m.trainers].join(', ')+' · '+m.n+(m.n>1?' séances · ':' séance · ')+m.groups.size+(m.groups.size>1?' groupes':' groupe')),
        h('div',{class:'row'},h('button',{class:'btn ghost sm',onclick:()=>quizEdit(m.code,m.title)},qz?'Modifier le quiz ('+qz.items.length+')':'Créer le quiz'),
          qz&&qz.items.length?h('button',{class:'btn sm',onclick:()=>{S.quizRun={code:m.code,i:0,ok:0,show:false,done:false};render();}},'Lancer'):null));})),
    mods.length?null:h('div',{class:'note'},'Aucun module ne correspond.'));}
function vQuizRun(){
  const r=S.quizRun;const qz=allQuizzes()[r.code];const n=qz.items.length;const need=Math.ceil(n*0.8);
  const close=()=>{S.quizRun=null;render();};
  if(r.done)return h('div',{class:'qrun'},h('h1',null,qz.title||r.code),h('div',{class:'big'},r.ok+' / '+n),h('span',{class:'pill '+(r.ok>=need?'ok':'bad')},r.ok>=need?'Réussi (seuil '+need+'/'+n+')':'À reprendre (seuil '+need+'/'+n+')'),
    h('div',{class:'row'},h('button',{class:'btn',onclick:()=>{S.quizRun={code:r.code,i:0,ok:0,show:false,done:false};render();}},'Recommencer'),h('button',{class:'btn ghost',onclick:close},'Fermer')));
  const it=qz.items[r.i];
  return h('div',{class:'qrun'},h('div',{class:'mute'},(qz.title||r.code)+' · question '+(r.i+1)+' sur '+n),h('div',{class:'q'},it.q),
    r.show?h('div',{class:'a'},it.a||'(réponse non renseignée)'):h('button',{class:'btn ghost',onclick:()=>{r.show=true;render();}},'Voir la réponse attendue'),
    h('div',{class:'row'},h('button',{class:'btn',onclick:()=>{r.ok++;next();}},'Juste'),h('button',{class:'btn ghost',onclick:next},'À revoir'),h('button',{class:'btn ghost',onclick:close},'Quitter')));
  function next(){r.show=false;r.i++;if(r.i>=n)r.done=true;render();}}
function quizEdit(code,title){
  const ex=allQuizzes()[code];let items=ex?ex.items.map(x=>({...x})):[];
  const box=h('div',{style:'display:flex;flex-direction:column;gap:8px'});
  function draw(){box.replaceChildren(...items.map((it,i)=>h('div',{class:'panel'},h('label',null,'Question '+(i+1),h('input',{type:'text',value:it.q,oninput:e=>it.q=e.target.value})),h('label',null,'Réponse attendue',h('input',{type:'text',value:it.a,oninput:e=>it.a=e.target.value})),h('button',{class:'btn ghost sm',style:'margin-top:6px',onclick:()=>{items.splice(i,1);draw();}},'Retirer'))));}
  draw();
  const o=overlay([h('h2',{style:'margin:0'},code),h('div',{class:'mute'},title),box,
    h('div',{class:'row'},h('button',{class:'btn ghost',onclick:()=>{items.push({q:'',a:''});draw();}},'Ajouter une question'),
      h('button',{class:'btn',onclick:()=>{const clean=items.filter(x=>x.q.trim());if(code===Q4.code){toast('Ce quiz de référence n\'est pas modifiable.');return;}
        if(clean.length)save('quiz',san(code),{code,title,items:clean});else del('quiz',san(code));o.remove();toast('Quiz enregistré.');}},'Enregistrer'),h('button',{class:'btn ghost',onclick:()=>o.remove()},'Fermer')),
    h('div',{class:'mute'},'Écrivez les questions d\'après le support de séance : aucune question n\'est inventée par la plateforme.')]);}

/* ---------- ÉVALUATIONS ---------- */
/* saisie des résultats : le RH saisit tout ; un formateur, seulement le jour même et pour l'épreuve qu'il fait passer */
function evFields(c,day,group){
  if(role==='rh')return ['m','c','e'];
  if(role!=='formateur'||daysOf(c)[day]!==iso(new Date()))return [];
  const mine=myTrainerNames(c),f=new Set();
  sessionsOf(c).filter(s=>s.track==='EVAL'&&!s.off&&s.day===day&&s.group===group&&mine.includes(s.trainer))
    .forEach(s=>(group==='Expatriés'?['m','e']:/COMMUN/.test(s.code)?['c']:/MÉTIER/.test(s.code)?['m']:['m','c']).forEach(x=>f.add(x)));
  return [...f];}
/* la base applique la même règle : le compte RH lui transmet qui évalue quoi, à partir du planning */
const evSent={};let evT=null;
function syncEvalRights(){
  if(role!=='rh')return;clearTimeout(evT);evT=setTimeout(async()=>{
    for(const c of (CTX==='NTT'?[nttCycle()]:cycles())){
      try{const ds=daysOf(c),rows=[];
        sessionsOf(c).forEach(s=>{if(s.track!=='EVAL'||s.off)return;
          const fs=s.group==='Expatriés'?['m','e']:/COMMUN/.test(s.code)?['c']:/MÉTIER/.test(s.code)?['m']:['m','c'];
          parts(s.trainer).forEach(t=>{const n=nrm(t).split(/\s+/)[0];if(n)[n,TR_ASSIST[n]].filter(Boolean).forEach(who=>fs.forEach(f=>rows.push([c.id+'_'+s.day+'_'+GID[s.group],f,ds[s.day],who])));});});
        const sig=JSON.stringify(rows);if(evSent[c.id]===sig)continue;
        const r=await sb.rpc('ntb_set_eval_rights',{p_cycle:c.id,p_rows:rows});if(r.error)throw r.error;evSent[c.id]=sig;
      }catch(e){console.error(e);toast('Droits de saisie des évaluations non mis à jour.');}
    }},1500);}
function vEval(c){
  const list=sessionsOf(c);const ds=daysOf(c);
  const evDays=[...new Set(list.filter(s=>s.track==='EVAL').map(s=>s.day))].sort((a,b)=>a-b);
  if(!evDays.length)return h('div',null,head('Évaluations',''),h('div',{class:'note'},'Ce cycle ne contient pas de séance d\'évaluation.'));
  const now=iso(new Date()),todayEv=evDays.find(d=>ds[d]===now);
  if(S.evday==null||!evDays.includes(S.evday))S.evday=todayEv!=null?todayEv:(evDays.find(d=>ds[d]>now)??evDays[0]);
  if(role==='formateur'&&evFields(c,S.evday,S.group).length===0){const g=GROUPS.find(x=>evFields(c,S.evday,x).length);if(g&&S.evAuto!==S.evday)S.group=g;}
  S.evAuto=S.evday;   // à l'arrivée sur la journée, on ouvre un groupe que l'examinateur évalue
  const can=evFields(c,S.evday,S.group);
  const exam=list.filter(s=>s.track==='EVAL'&&s.day===S.evday&&s.group===S.group);
  const key=c.id+'_'+S.evday+'_'+GID[S.group];const ev=cache.ev[key]||{rows:[]};
  const names=roster(S.group);const exp=S.group==='Expatriés';
  const fresh=()=>names.map(n=>{const e=cache.ev[key];return e&&e.rows&&e.rows.find(r=>r.n===n)||{n,m:null,c:null,e:null};});
  const rows=fresh();
  const upd=(n,patch)=>{if(!Object.keys(patch).every(k=>evFields(c,S.evday,S.group).includes(k))){deny();return;}save('ev',key,{rows:fresh().map(r=>r.n===n?{...r,...patch}:r)});};
  const status=r=>evStatus(r,exp);
  const done=rows.filter(r=>status(r)!==null);const val=rows.filter(r=>status(r)===true),rat=rows.filter(r=>status(r)===false);
  const num=(r,f,lab,max=10)=>h('select',{'aria-label':lab+' '+r.n,disabled:can.includes(f)?null:true,onchange:e=>upd(r.n,{[f]:e.target.value===''?null:+e.target.value})},[h('option',{value:''},'—'),...Array.from({length:max+1},(_,v)=>h('option',{value:v,selected:r[f]===v},v+' / '+max))]);
  const lm=exp?'Quiz compréhension':'Quiz métier',lc='Quiz tronc commun';
  return h('div',null,head('Évaluations',exp?'Quiz de compréhension : 7 sur 10 pour réussir. Entretien noté sur 8 : 5 pour réussir.':'Quiz de 10 questions VRAI ou FAUX, 7 sur 10 pour réussir.'),
    h('div',{class:'bar'},sel('Journée',evDays.map(d=>[d,dateLabel(ds[d],true)]),S.evday,v=>{S.evday=+v;render();}),sel('Groupe',GROUPS,S.group,v=>{S.group=v;render();})),
    h('div',{class:'row',style:'margin-bottom:10px'},h('span',{class:'ttl'},'Examinateurs : '),...[...new Set(exam.map(s=>s.trainer))].map(t=>h('span',{class:'pill'},t)),exam.length?null:h('span',{class:'mute'},'aucune séance d\'évaluation pour ce groupe ce jour-là')),
    role==='rh'?null:h('div',{class:'note evlock',role:'status'},role!=='formateur'?'Consultation seule.':ds[S.evday]!==now?'Saisie fermée : elle ouvre uniquement le jour de l’évaluation.':can.length?'Saisie ouverte aujourd’hui pour votre épreuve uniquement.':'Saisie fermée : vous n’évaluez pas ce groupe aujourd’hui.'),
    names.length?h('div',null,
      h('div',{class:'row',style:'margin-bottom:10px'},h('span',{class:'pill ok'},val.length+' validés'),h('span',{class:'pill bad'},rat.length+' à rattraper'),h('span',{class:'pill'},(rows.length-done.length)+' à saisir'),
        rat.length?h('button',{class:'btn ghost sm',onclick:()=>copy('Rattrapage '+S.group+' — évaluation du '+dateLabel(ds[S.evday])+'\n'+rat.map(r=>'- '+r.n).join('\n'))},'Copier la liste de rattrapage'):null),
      h('div',{class:'tw'},h('table',{class:'who'},h('thead',null,h('tr',null,h('th',null,'Nom'),h('th',null,lm),h('th',null,exp?'Entretien /8':lc),h('th',null,'Résultat'))),
        h('tbody',null,rows.map(r=>{const st=status(r);return h('tr',null,h('td',null,r.n),h('td',null,num(r,'m',lm)),
          h('td',null,exp?num(r,'e','Entretien',8):num(r,'c',lc)),h('td',null,st===null?h('span',{class:'mute'},'—'):h('span',{class:'pill '+(st?'ok':'bad')},st?'Validé':'À rattraper')));})))))
    :h('div',{class:'note'},'La liste du groupe '+S.group+' est vide. Ajoutez-la dans la page Présence.'));}

/* ---------- SIGNALÉTIQUE ---------- */
function signs(){const m={};SEED_SIGNS.forEach(s=>m[s.id]=s);Object.entries(cache.sign).forEach(([id,s])=>{if(s.deleted)delete m[id];else m[id]={...s,id};});return Object.values(m);}
const logoImg=new Image();logoImg.src='logo.png';
function fit(ctx,text,maxW,start,font){let sz=start;do{ctx.font=font(sz);if(ctx.measureText(text).width<=maxW)break;sz-=4;}while(sz>40);return sz;}
function drawSign(cv,s){
  const W=3508,H=2480;cv.width=W;cv.height=H;const x=cv.getContext('2d');
  x.fillStyle='#10305C';x.fillRect(0,0,W,H);
  x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=8;x.strokeRect(70,70,W-140,H-140);
  [[150,150],[W-150,150],[150,H-150],[W-150,H-150]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,26,0,7);x.fillStyle='#0a2142';x.fill();x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=5;x.stroke();});
  // logo blanc
  if(logoImg.complete&&logoImg.naturalWidth){const lw=900,lh=lw*logoImg.naturalHeight/logoImg.naturalWidth;const t=document.createElement('canvas');t.width=logoImg.naturalWidth;t.height=logoImg.naturalHeight;const tc=t.getContext('2d');tc.drawImage(logoImg,0,0);tc.globalCompositeOperation='source-in';tc.fillStyle='#fff';tc.fillRect(0,0,t.width,t.height);x.drawImage(t,(W-lw)/2,200,lw,lh);}
  x.textAlign='center';x.textBaseline='alphabetic';
  x.fillStyle='#96BD08';x.font='bold 96px Arial,Helvetica,sans-serif';x.fillText((s.cat||'').toUpperCase().split('').join(' '),W/2,820);
  const en=(s.en||'').toUpperCase();const sz=fit(x,en,W-600,380,z=>'bold '+z+'px Arial,Helvetica,sans-serif');
  x.fillStyle='#fff';x.font='bold '+sz+'px Arial,Helvetica,sans-serif';x.fillText(en,W/2,1290);
  const fr=s.fr||'';const sz2=fit(x,fr,W-600,230,z=>'italic '+z+'px Arial,Helvetica,sans-serif');
  x.fillStyle='rgba(255,255,255,.92)';x.font='italic '+sz2+'px Arial,Helvetica,sans-serif';x.fillText(fr,W/2,1290+sz2+90);
  if(s.restricted){x.fillStyle='#fff';x.fillRect(70,H-470,W-140,260);x.fillStyle='#10305C';const t1='ACCÈS RÉSERVÉ AU PERSONNEL AUTORISÉ  ·  AUTHORISED PERSONNEL ONLY';const sz3=fit(x,t1,W-360,100,z=>'bold '+z+'px Arial,Helvetica,sans-serif');x.font='bold '+sz3+'px Arial,Helvetica,sans-serif';x.fillText(t1,W/2,H-470+260/2+sz3*0.35);}
}
function vSign(){
  const l=signs();if(!S.sign||!l.find(s=>s.id===S.sign))S.sign=l[0]&&l[0].id;
  const cur=l.find(s=>s.id===S.sign);const cv=h('canvas',{class:'prev','aria-label':'Aperçu de la plaque'});
  const cats=[...new Set(l.map(s=>s.cat))];
  const list=h('div',{class:'panel',style:'max-height:560px;overflow:auto;padding:6px'},cats.map(ct=>h('div',null,h('div',{class:'mute',style:'padding:8px 8px 2px;font-size:12px;text-transform:uppercase'},ct),
    l.filter(s=>s.cat===ct).map(s=>h('button',{class:'btn '+(s.id===S.sign?'':'ghost'),style:'display:flex;width:100%;justify-content:space-between;margin:2px 0;text-align:left',onclick:()=>{S.sign=s.id;render();}},h('span',null,s.en),s.restricted?h('span',{class:'pill'},'accès réservé'):null)))));
  setTimeout(()=>{if(cur)drawSign(cv,cur);logoImg.onload=()=>cur&&drawSign(cv,cur);},0);
  return h('div',null,head('Signalétique','Plaques de porte A3 paysage, bleu marine, anglais en grand et français en italique. Modifiez le texte, l\'image se met à jour.'),
    h('div',{style:'display:grid;grid-template-columns:minmax(220px,300px) minmax(0,1fr);gap:16px;align-items:start'},list,
      h('div',{style:'display:flex;flex-direction:column;gap:10px'},cv,cur?signForm(cur,cv):null,h('div',{class:'note'},'Le logo est celui du dossier Training Materials. À compléter sur site : numéro de salle, pictogrammes de sécurité, traits de coupe et fond perdu pour l\'impression à la taille réelle.'))),
    h('div',{class:'bar',style:'margin-top:14px'},h('button',{class:'btn ghost',onclick:()=>newSign()},'Ajouter une plaque')));}
function signForm(s,cv){
  const d={...s};const f=(k,l)=>h('label',{class:'grow'},l,h('input',{type:'text',value:d[k]||'',oninput:e=>{d[k]=e.target.value;drawSign(cv,d);}}));
  return h('div',{class:'panel'},h('div',{class:'row'},f('en','Anglais (grand)'),f('fr','Français (italique)'),f('cat','Catégorie')),
    h('div',{class:'row',style:'margin-top:8px'},h('label',{class:'row'},h('input',{type:'checkbox',checked:d.restricted,onchange:e=>{d.restricted=e.target.checked;drawSign(cv,d);}}),'Bandeau « accès réservé »'),
      h('button',{class:'btn',onclick:()=>{save('sign',s.id,{en:d.en,fr:d.fr,cat:d.cat,restricted:!!d.restricted});toast('Plaque enregistrée.');}},'Enregistrer'),
      h('button',{class:'btn lime',onclick:()=>savePng(cv,'Plaque_A3_'+san(d.en)+'.png')},'Télécharger l\'image'),
      h('button',{class:'btn ghost',onclick:()=>{save('sign',s.id,{deleted:true});S.sign=null;toast('Plaque retirée.');}},'Retirer')));}
function newSign(){const id='n'+Date.now().toString(36);save('sign',id,{en:'NEW ROOM',fr:'Nouvelle salle',cat:'Personnel',restricted:false});S.sign=id;}

const TEN={"5S - TR (06)":"5S audit","5S - TR (07)":"Visual management","5S - TR (08)":"Sustaining 5S over time","5S-N (01)":"Auditing my area: reading the grid and scoring myself","5S-N (02)":"Seiri-Seiton workshop on my line","5S-N (03)":"Visual management: marking, labelling, boards","5S-N (04)":"Workstation standard: writing it and keeping it","CTPAT - TR (M1)":"Security awareness","CTPAT - TR (M2)":"Access control and visitor management","CTPAT - TR (M3)":"7-point container inspection","CTPAT - TR (M4)":"Seal management","CTPAT - TR (M5)":"Shipping and receiving documents","CTPAT - TR (M6)":"Cybersecurity hygiene","CTPAT - TR (M7)":"Personnel security and records","CTPAT - TR (M8)":"Supervisor briefing and security committee","CUT - TR (01)":"The cutting room: mission, floor flow and key roles","CUT - TR (02)":"The 4 golden rules of cutting and department KPIs","CUT - TR (03)":"The CAD room: mission, flow and roles","CUT - TR (04)":"Marker requisition and creation: PO, width, ratio, grain line","CUT - TR (05)":"Marker verification and release: 1:1 scale, ±1 mm / 100 mm","CUT - TR (06)":"Workshop: checking a marker on the table before spreading","CUT - TR (07)":"Cutting plan and 48 h fabric requisition: ACCEPTED fabric only","CUT - TR (08)":"Relaxation: jersey 12 h, lycra 24 h, bi-stretch 36 to 48 h","CUT - TR (09)":"Workshop: relaxation register and table plan","CUT - TR (10)":"Spreading: lay slip and 3.5 in height limit","CUT - TR (11)":"Lay checks: first 5 plies, every 10th, end of lay","CUT - TR (12)":"First cut and FML check against the hard pattern","CUT - TR (13)":"Workshop: panel inspection and replacement procedure","CUT - TR (14)":"Numbering and bundles: the full card of each bundle","CUT - TR (15)":"Fusing: recipe, hourly temperature, adhesion test","CUT - TR (16)":"Recut and replacement: same lot, same shade, renumbered, QA checked","CUT - TR (17)":"The cutting supermarket: Kanban and the 1.5-day rule","CUT - TR (18)":"Added value: dispatch note, 100% count and bundle replenishment","CUT - TR (19)":"Trolley and 100% audit before feeding the line","CUT - TR (20)":"Workshop: trolley audit and feeding plan update","CUT - TR (21)":"Reading your KPIs from cutting to the supermarket + course review","FR - TR (01)":"Session 14 — First contact and everyday life","FR - TR (02)":"Session 26 — French in the factory","FR - TR (03)":"Session 38 — Understanding and being understood","FR - TR (04)":"French consolidation (expatriates)","HR - TR (02)":"Preventing harassment and respect at work","HR-N (01)":"Reading and understanding your payslip","HR-N (02)":"Absences, leave and permissions: the procedure","HR-N (03)":"Discipline: the fault, the procedure, the sanctions","HR-N (04)":"Talking to your supervisor: raising a problem","HR-N (05)":"The internal rules: what they forbid, what they guarantee","HSE - TR (04)":"Chemical risk prevention and reading safety data sheets","HSE - TR (05)":"Fire safety and evacuation","HSE - TR (06)":"Ergonomics and MSD prevention","HSE-N (01)":"Manual handling and moving around the workshop","HSE-N (02)":"PPE: which, when, why, who provides it","HSE-N (03)":"Electricity and energy: basic rules at the workstation","HSE-N (04)":"Evacuation drill: everyone's role and head count","NURSE - TR (09)":"Malaria and the rainy season","NURSE - TR (10)":"Food hygiene","NURSE - TR (11)":"Life-saving first aid","NURSE-N (01)":"Malaria: prevention, signs, what to do","NURSE-N (02)":"The clinic: when to come, the first-aid kit","NURSE-N (03)":"Women's health at work: pregnancy and adjustments","NURSE-N (04)":"Sleep and lifestyle: getting through your day","POLY (01)":"Multi-skilling: machine training","POLY (02)":"2nd operation","POLY (03)":"Skills assessment","PROD - TR (01)":"The production department: structure and organisation","PROD - TR (02)":"Roles and responsibilities: who does what on the line","PROD - TR (03)":"Workshop: my role and interfaces, workstation mapping","PROD - TR (04)":"Teamwork on the line","PROD - TR (05)":"Line balancing: principles, bottlenecks, pace","PROD - TR (06)":"Workshop: balancing a real line","PROD - TR (07)":"Line discipline: hours, workstation, flow","PROD - TR (08)":"Discipline at work: rules, behaviour, sanctions","PROD - TR (09)":"Workshop: real discipline cases on the line","PROD - TR (10)":"WIP: what it is, where it builds up, what it costs","PROD - TR (11)":"Controlling WIP: target levels and lean flow","PROD - TR (12)":"Workshop: measuring and reducing my line's WIP","PROD - TR (13)":"Sustaining production: standardised work","PROD - TR (14)":"Reading and filling in an SWCS","PROD - TR (15)":"Workshop: building the SWCS for an operation","PROD - TR (16)":"Capacity study: method and time study","PROD - TR (17)":"Allowances: which ones, what rate, why","PROD - TR (18)":"Workshop: capacity study on a real operation","PROD - TR (19)":"Problem solving: define, measure, find the cause","PROD - TR (20)":"The tools: 5 whys, Ishikawa, Pareto","PROD - TR (21)":"Workshop: solving a real problem and course review","QC - TR (01)":"Top 3 defects: the three most frequent defects","QC - TR (05)":"WIP — work in progress","QC - TR (08)":"DHU — defects per hundred units","QC - TR (09)":"Defect code: how defects are coded","QD - TR (07)":"The most costly defects","QD - TR (08)":"Rework","QD - TR (09)":"AQL in practice","RATT - COMMUN":"Make-up session: common core assessment","RATT - MÉTIER":"Make-up session: trade assessment","STORE - PR (01)":"Practice: a real receipt, from ETA to GRN","STORE - PR (02)":"Practice: inspecting and storing a fabric lot","STORE - PR (03)":"Practice: issuing material on a running order","STORE - PR (04)":"Practice: cycle count of an aisle","STORE - PR (05)":"Practice: preparing a container, from entry to seal","STORE - PR (06)":"Practice: mock audit of label and sticker traceability","STORE - PR (07)":"Practice: needle detection, test and register","STORE - PR (08)":"Practice: rebuilding a complete shipping file","STORE - PR (09)":"Store pathway review and progress plan","STORE - TR (06)":"RMWH assessment: written + practical validation","STORE - TR (12)":"FGWH assessment: written + practical validation","WRAP - TR (01)":"The WRAP principles","WRAP - TR (02)":"Child labour and forced labour","WRAP - TR (03)":"Freedom of association","WRAP - TR (04)":"The complaint channel","ÉVAL - COMMUN":"Common core assessment — oral","ÉVAL - MÉTIER":"Trade pathway assessment — oral"};
/* ---------- WHATSAPP ---------- */
function waLines(c,day){const ds=daysOf(c);const list=sessionsOf(c).filter(s=>s.day===day&&!s.off);
  return {date:dateLabel(ds[day]),n:ds.length,rows:GROUPS.map(g=>({g,room:ROOMS[g],a:list.find(s=>s.group===g&&s.slot===0),b:list.find(s=>s.group===g&&s.slot===1)}))};}
function wrap(x,text,maxW){const words=String(text).split(' ');const out=[];let cur='';words.forEach(w=>{const t=cur?cur+' '+w:w;if(x.measureText(t).width>maxW&&cur){out.push(cur);cur=w;}else cur=t;});if(cur)out.push(cur);return out;}
const WA_TXT={
 en:{eyebrow:'TRAINING PROGRAMME',span:'12:00 - 3:30 pm',day:(d,n)=>'Day '+d+'/'+n+' · 10 groups',times:[['12:00','1:30 pm'],['1:45','3:15 pm']],
  foot:'Novarea Textiles Benin · Human Resources · Breaks 1:30-1:45 pm and 3:15-3:30 pm.',
  sub:{Store:'Warehouse RMWH / FGWH',Cutting:'CAD, cutting, supermarket','Expatriés':'Conference Room',line:'Production line'},
  pill:{Store:'Warehouses RMWH / FGWH',Cutting:'Big Canteen',B4:'Small Canteen',B6:'Training Room',line:'On the line'},grp:{'Expatriés':'Expatriates'}},
 fr:{eyebrow:'PROGRAMME DE FORMATION',span:'12h00 - 15h30',day:(d,n)=>'Jour '+d+'/'+n+' · 10 groupes',times:[['12h00','13h30'],['13h45','15h15']],
  foot:'Novarea Textiles Bénin · Ressources Humaines · Pauses 13h30-13h45 et 15h15-15h30.',
  sub:{Store:'Magasins RMWH / FGWH',Cutting:'CAO, coupe, supermarché','Expatriés':'Salle de conférence',line:'Ligne de production'},
  pill:{Store:'Magasins RMWH / FGWH',Cutting:'Grande cantine',B4:'Petite cantine',B6:'Salle de formation',line:'Sur la ligne'},grp:{Store:'Magasin',Cutting:'Coupe'}}};
const WA_COL={QC:'#E3F0C6',QD:'#E3F0C6',QU:'#E3F0C6',STORE:'#DAE8F5',CUT:'#E6DDF3',NURSE:'#DAE7F6',PROD:'#FFEEC0',['5S']:'#FDF5DB',HR:'#D9D1E8',ENG:'#E6DDF3',FR:'#F5DAE6',HSE:'#F8DAD5',CTPAT:'#D9EEE6',WRAP:'#E9E2D4',POLY:'#EBDDC9',RATT:'#DDE3EC','ÉVAL':'#DDE3EC'};
function waTitle(s){return LANG==='en'?TEN[s.code]||T(s.title):s.title;}
function waFam(code){const m=/^[0-9A-ZÉ]+/.exec(code);return m?m[0]:'';}
function drawWa(cv,c,day){
  const {date,n,rows}=waLines(c,day);const L=WA_TXT[LANG==='en'?'en':'fr'];
  const W=1080,pad=24,gap=22,cw=(W-pad*2-gap)/2,ix=18,tw=90,cx0=ix+tw+10,cardW=cw-cx0-ix,FF='Calibri,Carlito,Arial,sans-serif';
  const x0=document.createElement('canvas').getContext('2d');
  const subOf=r=>L.sub[r.g]||L.sub.line,pillOf=r=>r.g==='Expatriés'?'':(L.pill[r.g]||L.pill.line);
  const slotH=s=>{if(!s)return tw;x0.font='bold 21px '+FF;return Math.max(tw,14+22+wrap(x0,waTitle(s),cardW-28).length*26+24+12);};
  const headH=r=>{x0.font='19px '+FF;return 58+wrap(x0,subOf(r),pillOf(r)?cw*0.46:cw-ix*2).length*24+12;};
  const ch=r=>headH(r)+slotH(r.a)+10+slotH(r.b)+ix;
  const hs=[];for(let i=0;i<rows.length;i+=2)hs.push(Math.max(ch(rows[i]),rows[i+1]?ch(rows[i+1]):0));
  const top=316;const H=top+hs.reduce((a,b)=>a+b+gap,0)+34+36;cv.width=W;cv.height=H;const x=cv.getContext('2d');
  x.fillStyle='#F2F5EE';x.fillRect(0,0,W,H);
  x.fillStyle='#046730';x.fillRect(0,0,W,top-22);
  x.save();x.beginPath();x.rect(0,0,W,top-22);x.clip();x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.arc(W-30,10,190,0,7);x.fill();x.restore();
  x.fillStyle='#fff';rr(x,46,38,204,60,10);x.fill();
  if(logoImg.complete&&logoImg.naturalWidth){const lh=40,lw=lh*logoImg.naturalWidth/logoImg.naturalHeight,mw=180,k=Math.min(1,mw/lw);x.drawImage(logoImg,148-lw*k/2,68-lh*k/2,lw*k,lh*k);}
  x.textAlign='left';x.fillStyle='#96BD08';x.font='bold 22px Arial,sans-serif';
  if('letterSpacing' in x)x.letterSpacing='4px';x.fillText(L.eyebrow,46,142);if('letterSpacing' in x)x.letterSpacing='0px';
  x.fillStyle='#fff';x.font='bold 52px Arial,sans-serif';x.fillText(cap(date),46,206);
  x.font='bold 24px Arial,sans-serif';const pw=x.measureText(L.span).width+40;x.fillStyle='#96BD08';rr(x,46,224,pw,40,20);x.fill();
  x.fillStyle='#04401F';x.fillText(L.span,66,252);x.fillStyle='#fff';x.font='24px Arial,sans-serif';x.fillText(L.day(day+1,n),46+pw+14,252);
  let y=top;
  for(let i=0;i<rows.length;i+=2){const rh=hs[i/2];
    [0,1].forEach(k=>{const r=rows[i+k];if(!r)return;const bx=pad+k*(cw+gap);
      x.save();x.shadowColor='rgba(4,103,48,.10)';x.shadowBlur=10;x.shadowOffsetY=2;x.fillStyle='#fff';rr(x,bx,y,cw,rh,20);x.fill();x.restore();
      x.textAlign='left';x.fillStyle='#046730';x.font='bold 34px Arial,sans-serif';x.fillText(L.grp[r.g]||r.g,bx+ix,y+50);
      const pl=pillOf(r);if(pl){x.font='bold 17px Arial,sans-serif';const w=x.measureText(pl).width+26;x.fillStyle='#96BD08';rr(x,bx+cw-ix-w,y+20,w,34,17);x.fill();x.fillStyle='#04401F';x.fillText(pl,bx+cw-ix-w+13,y+43);}
      x.fillStyle='#6b7a70';x.font='19px '+FF;let sy=y+78;wrap(x,subOf(r),pl?cw*0.46:cw-ix*2).forEach(ln=>{x.fillText(ln,bx+ix,sy);sy+=24;});
      let yy=y+headH(r);
      [[r.a,0],[r.b,1]].forEach(([s,si])=>{const hh=s?slotH(s):tw;
        x.fillStyle='#046730';rr(x,bx+ix,yy,tw,hh,12);x.fill();
        x.fillStyle='#fff';x.textAlign='center';x.font='bold 19px Arial,sans-serif';x.fillText(L.times[si][0],bx+ix+tw/2,yy+hh/2-3);x.fillText(L.times[si][1],bx+ix+tw/2,yy+hh/2+24);x.textAlign='left';
        if(s){x.fillStyle=WA_COL[waFam(s.code)]||'#EDF3E7';rr(x,bx+cx0,yy,cardW,hh,12);x.fill();
          let ty=yy+14+16;x.fillStyle='#046730';x.font='bold 17px Arial,sans-serif';x.fillText(s.code,bx+cx0+14,ty);ty+=26;
          x.fillStyle='#1c2a22';x.font='bold 21px '+FF;wrap(x,waTitle(s),cardW-28).forEach(ln=>{x.fillText(ln,bx+cx0+14,ty);ty+=26;});
          x.fillStyle='#5d6b62';x.font='italic 18px '+FF;x.fillText(s.trainer==='À confirmer'&&LANG==='en'?'To be confirmed':s.trainer,bx+cx0+14,ty-2);}
        yy+=hh+10;});});
    y+=rh+gap;}
  x.fillStyle='#5d6b62';x.textAlign='left';x.font='19px '+FF;x.fillText(L.foot,46,H-30);
}
function rr(x,a,b,w,hh,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+hh,r);x.arcTo(a+w,b+hh,a,b+hh,r);x.arcTo(a,b+hh,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
function waText(c,day){const {date,rows}=waLines(c,day);const en=LANG==='en';let t=en?'*Training programme — '+date+'*\n12:00–1:30 pm then 1:45–3:15 pm\n':'*Formation du jour — '+date+'*\n12h00–13h30 puis 13h45–15h15\n';
  rows.forEach(r=>{t+='\n*'+T(r.g)+'* ('+T(r.room)+')\n';if(r.a)t+=(en?'12:00 : ':'12h00 : ')+r.a.code+' — '+waTitle(r.a)+' ('+r.a.trainer+')\n';if(r.b)t+=(en?'1:45 pm : ':'13h45 : ')+r.b.code+' — '+waTitle(r.b)+' ('+r.b.trainer+')\n';});return t;}
function vWa(c){
  const ds=daysOf(c);const day=S.wa!=null?S.wa:S.day;S.wa=day;
  const cv=h('canvas',{class:'prev','aria-label':'Aperçu de l\'image WhatsApp',style:'max-width:540px'});
  setTimeout(()=>{drawWa(cv,c,day);logoImg.onload=()=>drawWa(cv,c,day);},0);
  return h('div',null,head('Images WhatsApp','Une image par jour, au format téléphone, à partager dans les groupes. La langue de l’image suit celle de l’interface (FR ou EN).'),
    h('div',{class:'bar'},h('label',null,'Date',h('select',{onchange:e=>{S.wa=+e.target.value;render();}},ds.map((d,i)=>h('option',{value:i,selected:i===day},dateLabel(d,true))))),
      h('button',{class:'btn ghost',disabled:day<=0,onclick:()=>{S.wa=day-1;render();}},'Jour précédent'),h('button',{class:'btn ghost',disabled:day>=ds.length-1,onclick:()=>{S.wa=day+1;render();}},'Jour suivant'),
      h('button',{class:'btn lime',onclick:()=>savePng(cv,(LANG==='en'?'Training_':'Formation_')+ds[day]+'_'+(LANG==='en'?JOURS_EN:JOURS)[parseISO(ds[day]).getDay()]+'.png')},'Télécharger l\'image'),
      h('button',{class:'btn ghost',onclick:()=>copy(waText(c,day))},'Copier le texte WhatsApp')),
    cv);}


function vEquipe(){
  const box=h('div',null,head('Équipe et accès','Invitez une personne par e-mail et choisissez son rôle. Elle crée son mot de passe à la première connexion.'));
  const body=h('div',{class:'panel'},'Chargement…');box.append(body,effPanel());
  const draw=async()=>{
    const [p,i]=await Promise.all([sb.from('ntb_profiles').select('*').order('created_at'),sb.from('ntb_invites').select('*').order('invited_at')]);
    const act=new Set((p.data||[]).map(x=>x.email.toLowerCase()));
    const em=h('input',{type:'email',placeholder:'e-mail',required:true,class:'grow'}),nm=h('input',{type:'text',placeholder:'Nom (facultatif)'});
    const rs=h('select',null,Object.entries(ROLES).map(([k,v])=>h('option',{value:k},v)));
    body.replaceChildren(
      h('form',{class:'row',onsubmit:async e=>{e.preventDefault();const r=await sb.from('ntb_invites').upsert({email:em.value.trim().toLowerCase(),role:rs.value,full_name:nm.value.trim()||null});if(r.error)toast('Invitation impossible.');else{toast('Invitation enregistrée.');draw();}}},em,nm,rs,h('button',{class:'btn',type:'submit'},'Inviter')),
      h('h2',null,'Accès actifs'),
      h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,['E-mail','Nom','Rôle',''].map(x=>h('th',null,x)))),h('tbody',null,(p.data||[]).map(u=>h('tr',null,h('td',null,u.email),h('td',null,u.full_name||''),
        h('td',null,h('select',{onchange:async e=>{const r=await sb.from('ntb_profiles').update({role:e.target.value}).eq('id',u.id);if(r.error)toast('Changement impossible.');else{await sb.from('ntb_invites').update({role:e.target.value}).eq('email',u.email);toast('Rôle modifié.');}}},Object.entries(ROLES).map(([k,v])=>h('option',{value:k,selected:k===u.role},v)))),
        h('td',null,u.id===user.id?'':h('button',{class:'btn ghost sm',onclick:async()=>{if(!confirm(T('Retirer l’accès de '+u.email+' ?')))return;await sb.from('ntb_profiles').delete().eq('id',u.id);await sb.from('ntb_invites').delete().eq('email',u.email);draw();}},'Retirer'))))))),
      h('h2',null,'Invitations en attente'),
      h('div',{class:'tw'},h('table',null,h('tbody',null,(i.data||[]).filter(x=>!act.has(x.email.toLowerCase())).map(x=>h('tr',null,h('td',null,x.email),h('td',null,ROLES[x.role]),h('td',null,h('button',{class:'btn ghost sm',onclick:async()=>{await sb.from('ntb_invites').delete().eq('email',x.email);draw();}},'Annuler'))))))));
  };
  draw();return box;}

/* ---------- TABLEAU DE BORD, CALENDRIER, PARTICIPANTS, RAPPORTS (design Novarea Training) ---------- */
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
function html(str){const t=document.createElement('template');t.innerHTML=str.trim();return t.content.firstChild;}
let uid=0;
function smooth(pts){let d='M'+pts[0][0].toFixed(1)+' '+pts[0][1].toFixed(1);
  for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
    d+='C'+(p1[0]+(p2[0]-p0[0])/6).toFixed(1)+' '+(p1[1]+(p2[1]-p0[1])/6).toFixed(1)+' '+(p2[0]-(p3[0]-p1[0])/6).toFixed(1)+' '+(p2[1]-(p3[1]-p1[1])/6).toFixed(1)+' '+p2[0].toFixed(1)+' '+p2[1].toFixed(1);}
  return d;}
function lineChart(labels,series,W,H){W=W||640;H=H||230;
  const pl=40,pr=12,pt=12,pb=28,n=labels.length;const max=Math.max(1,...series.flatMap(s=>s.v));
  const step=Math.max(1,Math.ceil(max*1.1/4));const ymax=step*4;
  const x=i=>pl+(W-pl-pr)*(n>1?i/(n-1):.5),y=v=>pt+(H-pt-pb)*(1-v/ymax);
  const id='lc'+(++uid);let g='',defs='';
  for(let i=0;i<=4;i++){const yy=y(step*i);g+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+yy+'" y2="'+yy+'" class="gl"/><text x="'+(pl-8)+'" y="'+(yy+4)+'" class="ax" text-anchor="end">'+step*i+'</text>';}
  const every=Math.ceil(n/8);labels.forEach((l,i)=>{if(i%every===0)g+='<text x="'+x(i)+'" y="'+(H-8)+'" class="ax" text-anchor="middle">'+esc(l)+'</text>';});
  series.forEach((s,k)=>{const pts=s.v.map((v,i)=>[x(i),y(v)]);
    defs+='<linearGradient id="'+id+k+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+s.c+'" stop-opacity=".28"/><stop offset="1" stop-color="'+s.c+'" stop-opacity="0"/></linearGradient>';
    if(n>1){const d=smooth(pts);if(!s.noarea)g+='<path d="'+d+'L'+x(n-1)+' '+(H-pb)+'L'+x(0)+' '+(H-pb)+'Z" fill="url(#'+id+k+')" class="ar"/>';
      g+='<path d="'+d+'" pathLength="1" fill="none" stroke="'+s.c+'" stroke-width="2.4" stroke-linecap="round" class="ln"'+(s.dash?' stroke-dasharray="'+s.dash+'" style="animation:none"':'')+'/>';}
    else g+='<circle cx="'+pts[0][0]+'" cy="'+pts[0][1]+'" r="4" fill="'+s.c+'"/>';});
  const bw=(W-pl-pr)/Math.max(1,n);
  labels.forEach((l,i)=>{g+='<rect x="'+(x(i)-bw/2)+'" y="'+pt+'" width="'+bw+'" height="'+(H-pt-pb)+'" fill="transparent" data-tip="'+esc(l)+'|'+esc(series.map(s=>s.n+' : '+s.v[i]).join(' · '))+'"/>';});
  return html('<svg viewBox="0 0 '+W+' '+H+'" class="lch" role="img" aria-label="Graphique"><defs>'+defs+'</defs>'+g+'</svg>');}
function donut(pct,size,w){size=size||170;w=w||16;const r=(size-w)/2,c=size/2;
  return html('<svg viewBox="0 0 '+size+' '+size+'" width="'+size+'" height="'+size+'" class="dn" role="img"><circle cx="'+c+'" cy="'+c+'" r="'+r+'" fill="none" stroke="var(--wash2)" stroke-width="'+w+'"/><circle cx="'+c+'" cy="'+c+'" r="'+r+'" fill="none" stroke="var(--g)" stroke-width="'+w+'" stroke-linecap="round" pathLength="100" stroke-dasharray="'+Math.max(0,Math.min(100,pct))+' 100" transform="rotate(-90 '+c+' '+c+')" class="arc"/></svg>');}
function hbars(items){ // [{l,v,max,t,tip}]
  if(!items.length)return h('div',{class:'note'},'Pas encore de données.');
  return h('div',{class:'hb'},items.map((it,i)=>h('div',{class:'hbr'},h('span',{class:'hl'},it.l),h('div',{class:'ht'},h('i',{style:'width:'+Math.round(100*(it.max?it.v/it.max:0))+'%;animation-delay:'+i*45+'ms'})),h('b',null,it.t))));}
function countUp(root){$$('[data-n]',root).forEach(e=>{const to=+e.dataset.n,sfx=e.dataset.s||'';const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(red||!isFinite(to)){e.textContent=to+sfx;return;}const t0=performance.now(),D=900;
  const f=t=>{const k=Math.min(1,(t-t0)/D),v=Math.round(to*(1-Math.pow(1-k,4)));e.textContent=v+sfx;if(k<1)requestAnimationFrame(f);};requestAnimationFrame(f);});}
let tipEl=null;
document.addEventListener('mousemove',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');
  if(!t){if(tipEl)tipEl.style.opacity=0;return;}
  if(!tipEl){tipEl=h('div',{class:'ntip'});document.body.append(tipEl);}
  const [a,b]=t.dataset.tip.split('|');tipEl.replaceChildren(h('b',null,a),h('span',null,b||''));tipEl.style.opacity=1;
  tipEl.style.left=Math.min(innerWidth-tipEl.offsetWidth-10,e.clientX+14)+'px';tipEl.style.top=(e.clientY+16)+'px';});
/* ----- statistiques réelles ----- */
function attOf(c){const out=[];const p=c.id+'_';
  Object.entries(cache.att).forEach(([k,a])=>{if(!k.startsWith(p))return;const q=k.slice(p.length).split('_');if(q.length<3)return;out.push({day:+q[0],slot:+q[1],group:GROUPS[+String(q[2]).slice(1)],rows:(a&&a.rows)||[],key:k});});return out;}
function pStats(recs){let pres=0,abs=0,qn=0,qp=0;recs.forEach(r=>r.rows.forEach(x=>{if(x.p===1){pres++;if(x.q!=null){qn++;if(x.q>=4)qp++;}}else if(x.p===0)abs++;}));
  return {pres,abs,tot:pres+abs,rate:pres+abs?Math.round(100*pres/(pres+abs)):null,qn,qp,qrate:qn?Math.round(100*qp/qn):null};}
function evStatus(r,exp){if(r.m==null||(exp?r.e==null:r.c==null))return null;return r.m>=7&&(exp?r.e>=5:r.c>=7);}   // r.m, r.c : quiz de 10 questions ; r.e : entretien des expatriés sur 8
function evStats(c){let val=0,rat=0;const p=c.id+'_';
  Object.entries(cache.ev).forEach(([k,e])=>{if(!k.startsWith(p))return;const gid=k.slice(p.length).split('_')[1];const exp=GROUPS[+String(gid).slice(1)]==='Expatriés';
    ((e&&e.rows)||[]).forEach(r=>{const s=evStatus(r,exp);if(s===true)val++;else if(s===false)rat++;});});
  return {val,rat,tot:val+rat,rate:val+rat?Math.round(100*val/(val+rat)):null};}
function mondayOf(iso_){const d=parseISO(iso_);const w=(d.getDay()+6)%7;return iso(new Date(d.getFullYear(),d.getMonth(),d.getDate()-w));}
const dm=s=>{const d=parseISO(s);return pad(d.getDate())+'/'+pad(d.getMonth()+1);};
function tile(n,l,sfx,dark){const v=(typeof n==='number');
  return h('div',{class:'tile'+(dark?' dk':'')},h('b',v?{'data-n':n,'data-s':sfx||''}:null,v?'0':n),h('span',null,l));}
function card(title,sub,body,cls){return h('section',{class:'card dc '+(cls||'')},h('div',{class:'dch'},h('div',null,h('h3',null,title),sub?h('p',null,sub):null)),body);}
/* ----- accueil ----- */
/* accueil : part des modules du cycle dont le support est sur la plateforme */
function matCoverage(c,list){
  const card_=body=>card('Supports disponibles','Modules de formation du cycle, hors évaluations',body,'c4');
  if(!matReady()){matFetch();return card_(h('div',{class:'note'},'Chargement…'));}
  if(matFail())return card_(h('div',{class:'note'},'Les supports ne sont pas accessibles. ',h('button',{class:'btn sm',type:'button',onclick:matRetry},'Réessayer')));
  const mods=new Map(),livrets=new Map();list.forEach(x=>{const k=matKey(c,x),m=CTX!=='NTT'&&matExam(x)?livrets:mods;if(!m.has(k))m.set(k,x);});   // les livrets d’examen ne sont pas des modules
  const livOk=[...livrets.values()].filter(x=>matHas(c,x)).length;
  const miss=[...mods.values()].filter(x=>!matHas(c,x)).sort((a,b)=>a.code.localeCompare(b.code));
  const have=mods.size-miss.length,pct=mods.size?Math.round(100*have/mods.size):0;
  return card_(h('div',null,h('div',{class:'dnw'},donut(pct,176,18),h('div',{class:'dnm'},h('b',null,pct+'%'),h('small',null,'disponibles'))),
    h('div',{class:'lgd',style:'justify-content:center'},h('span',null,h('i',{style:'background:var(--g)'}),have+' '+T('avec support')),h('span',null,h('i',{style:'background:rgba(128,128,128,.35)'}),miss.length+' '+T('sans support'))),
    livrets.size?h('p',{class:'mute matliv'},T('Livrets d’évaluation et de rattrapage')+' : '+livOk+' / '+livrets.size):null,
    miss.length?h('details',{class:'matmiss'},h('summary',null,'Voir les modules sans support'),h('ul',null,miss.map(x=>h('li',null,h('b',null,x.code),' ',matName(x))))):null));}
/* accueil : les supports des modules enseignés le jour affiché */
function matHome(c,day){
  const card_=body=>card('Supports du jour',CTX==='NTT'?'Les documents des séances du jour':'Les supports des modules du jour, en PDF ou PowerPoint',body,'matday');
  if(!matReady()){matFetch();return card_(h('div',{class:'note'},'Chargement…'));}
  if(matFail())return card_(h('div',{class:'note'},'Les supports ne sont pas accessibles. ',h('button',{class:'btn sm',type:'button',onclick:matRetry},'Réessayer')));
  const mods=new Map();day.filter(x=>!x.off).sort((a,b)=>a.slot-b.slot||a.code.localeCompare(b.code)).forEach(x=>{const k=matKey(c,x);if(!mods.has(k))mods.set(k,x);});
  return card_(h('div',null,!mods.size?h('div',{class:'note'},'Aucune séance ce jour.'):h('ul',{class:'matlist'},[...mods.values()].map(x=>h('li',null,
      h('div',{class:'matn'},h('span',{class:'code'},x.code),h('span',{class:'ttl'},matName(x))),matButtons(c,x)))),
    h('button',{class:'btn ghost sm',type:'button',onclick:()=>go('materiel')},CTX==='NTT'?'Voir par séance':'Voir par formateur')));}
function vAccueil(c){
  const list=sessionsOf(c).filter(s=>!s.off);const ds=daysOf(c);const all=sessionsOf(c);
  const src=list.filter(s=>s.kind==='src').length;const att=attOf(c);const ps=pStats(att);const es=evStats(c);const conf=conflicts(all);
  const day=all.filter(s=>s.day===S.day);
  const hero=head('Programme de formation',CTX==='NTT'?'Novarea Textiles Togo : '+ds.length+' jours, '+list.length+' séances, de '+SLOTS[0].split(/\s*[–-]\s*/)[0].replace(':','h')+' à '+SLOTS[SLOTS.length-1].split(/\s*[–-]\s*/)[1].replace(':','h')+'.':'Cycle '+T(c.name)+' : '+ds.length+' jours, '+list.length+' séances, 10 groupes, de 12h00 à 15h30.');
  hero.append(h('div',{class:'hact'},h('button',{class:'btn lime',onclick:()=>{S.pview='jour';go('planning');}},'Ouvrir le planning'),h('button',{class:'btn ghost',onclick:()=>go('materiel')},'Supports de formation'),h('button',{class:'btn ghost',onclick:()=>{S.wa=S.day;go('whatsapp');}},'Image WhatsApp du jour')));
  const tiles=h('div',{class:'tiles'},tile(list.length,'séances planifiées','',true),tile(list.length?Math.round(100*src/list.length):0,'sourcées sur un document réel','%'),
    tile(conf.size,'conflits de formateur'),tile(all.filter(s=>s.trainer==='À confirmer').length,'séances sans formateur confirmé'),tile(att.length,'feuilles de présence saisies'),
    ps.rate==null?tile('—','taux de présence saisi'):tile(ps.rate,'taux de présence saisi','%'),es.rate==null?tile('—','évaluations validées'):tile(es.rate,'évaluations validées','%'));
  // courbe hebdo
  const wk={};list.forEach(s=>{const m=mondayOf(ds[s.day]);(wk[m]=wk[m]||{p:0,f:0}).p++;});att.forEach(a=>{const m=mondayOf(ds[a.day]||ds[0]);if(wk[m])wk[m].f++;});
  const wl=Object.keys(wk).sort();
  const chart=card('Charge hebdomadaire','Séances planifiées et feuilles de présence saisies par semaine',lineChart(wl.map(dm),[{n:T('Planifiées'),v:wl.map(k=>wk[k].p),c:'#076A34'},{n:T('Feuilles saisies'),v:wl.map(k=>wk[k].f),c:'#96BD08'}]),'c8');
  chart.append(h('div',{class:'lgd'},h('span',null,h('i',{style:'background:#076A34'}),'Planifiées'),h('span',null,h('i',{style:'background:#96BD08'}),'Feuilles saisies')));
  // présence par groupe
  const gp=GROUPS.map(g=>({g,s:pStats(att.filter(a=>a.group===g))}));
  const gb=card('Présence par groupe','Taux de présence saisi',gp.some(x=>x.s.rate!=null)?hbars(gp.filter(x=>x.s.rate!=null).map(x=>({l:x.g,v:x.s.rate,max:100,t:x.s.rate+'%'}))):h('div',{class:'note'},'Aucune présence saisie pour ce cycle. Elle apparaîtra ici dès le premier pointage.'),'c6');
  // heatmap saisie
  const weeks=[...new Set(ds.map(mondayOf))];const cnt={};att.forEach(a=>{cnt[a.day]=(cnt[a.day]||0)+1;});
  const cells=[];weeks.forEach(m=>{for(const k of weekDays()){const d=iso(new Date(parseISO(m).getFullYear(),parseISO(m).getMonth(),parseISO(m).getDate()+k));const i=ds.indexOf(d);
    const v=i<0?-1:Math.min(4,Math.ceil(4*(cnt[i]||0)/(GROUPS.length*SLOTS.length)));cells.push(h('i',{class:'hm hm'+(v<0?'x':v)+(i===S.day?' now':''),'data-tip':v<0?T('Hors cycle')+'|':dateLabel(d,true)+'|'+T((cnt[i]||0)+' / '+GROUPS.length*SLOTS.length+' feuilles saisies')}));}});
  const heat=card('Saisie des présences',CTX==='NTT'?'Feuilles saisies par jour et par créneau':'Feuilles saisies par jour (20 attendues : 10 groupes × 2 créneaux)',h('div',{class:'heat',style:'grid-template-columns:repeat('+weeks.length+',minmax(0,1fr));max-width:'+Math.max(300,weeks.length*26)+'px'},
    weeks.flatMap((m,wi)=>weekDays().map(k=>cells[wi*weekDays().length+k]))),'c6');
  const dayBar=h('div',{class:'bar'},dayPicker(c),h('button',{class:'btn',onclick:()=>{S.pview='jour';go('planning');}},'Ouvrir le planning'));
  return h('div',null,hero,tiles,matHome(c,day),h('div',{class:'dash'},chart,matCoverage(c,list),gb,heat),h('h2',null,dateLabel(ds[S.day])),dayBar,dayTable(day,conf));}
/* ----- calendrier ----- */
function vCal(c){
  const ds=daysOf(c),all=sessionsOf(c).filter(s=>!s.off);const conf=conflicts(sessionsOf(c));
  const idx={};ds.forEach((d,i)=>idx[d]=i);const by={};all.forEach(s=>(by[s.day]=by[s.day]||[]).push(s));
  if(!S.calD||S.calC!==c.id){S.calD=ds[S.day]||ds[0];S.calC=c.id;}
  const mode=S.cal||'mois';const a=parseISO(S.calD);
  const nav=dir=>{if(mode==='mois')S.calD=iso(new Date(a.getFullYear(),a.getMonth()+dir,1));else if(mode==='semaine')S.calD=iso(new Date(a.getFullYear(),a.getMonth(),a.getDate()+7*dir));
    else{const i=Math.max(0,Math.min(ds.length-1,(idx[S.calD]??ds.findIndex(d=>d>=S.calD))+dir));S.calD=ds[i];S.day=i;}render();};
  let title;if(mode==='mois')title=cap((LANG==='en'?MOIS_EN:MOIS)[a.getMonth()])+' '+a.getFullYear();else if(mode==='semaine'){const m=parseISO(mondayOf(S.calD));title=dm(iso(m))+' – '+dm(iso(new Date(m.getFullYear(),m.getMonth(),m.getDate()+4)));}else title=dateLabel(S.calD);
  const top=h('div',{class:'bar'},h('div',{class:'seg'},['jour','semaine','mois'].map(v=>h('button',{class:mode===v?'on':'',onclick:()=>{S.cal=v;render();}},cap(v)))),
    h('button',{class:'btn ghost sm','aria-label':'Précédent',onclick:()=>nav(-1)},'‹'),h('button',{class:'btn ghost sm',onclick:goToday},'Aujourd’hui'),h('button',{class:'btn ghost sm','aria-label':'Suivant',onclick:()=>nav(1)},'›'),h('h2',{class:'ctitle'},title));
  let body;
  if(mode==='jour'){const i=idx[S.calD];body=i==null?h('div',{class:'note'},'Pas de séance ce jour-là (week-end ou jour non travaillé).'):dayTable(sessionsOf(c).filter(s=>s.day===i),conf);}
  else if(mode==='semaine'){const m=parseISO(mondayOf(S.calD));const cols=weekDays().map(k=>iso(new Date(m.getFullYear(),m.getMonth(),m.getDate()+k)));
    body=h('div',{class:'wk'},cols.map(d=>{const i=idx[d];const l=i==null?[]:by[i]||[];
      return h('div',{class:'wcol'+(d===iso(new Date())?' today':'')},h('div',{class:'wh'},dateLabel(d,true)),i==null?h('div',{class:'mute',style:'padding:8px'},'—'):SLOTS.map((_,sl)=>{
        const g={};l.filter(s=>s.slot===sl).forEach(s=>{(g[s.code]=g[s.code]||{s,gr:[]}).gr.push(s.group);});
        return h('div',{class:'wsl'},h('small',null,SLOTS[sl]),Object.values(g).map(x=>h('div',{class:'slot tr-'+x.s.track,tabindex:0,onclick:()=>{S.cal='jour';S.calD=d;S.day=i;render();}},h('span',{class:'code'},x.s.code),h('div',{class:'ttl'},x.gr.join(' · ')))));}));}));}
  else{const first=new Date(a.getFullYear(),a.getMonth(),1);const last=new Date(a.getFullYear(),a.getMonth()+1,0);let m=parseISO(mondayOf(iso(first)));const rows=[];
    while(m<=last){rows.push(weekDays().map(k=>new Date(m.getFullYear(),m.getMonth(),m.getDate()+k)));m=new Date(m.getFullYear(),m.getMonth(),m.getDate()+7);}
    body=h('div',{class:'mg'},['Lun','Mar','Mer','Jeu','Ven','Sam'].slice(0,weekDays().length).map(x=>h('div',{class:'mh'},T(x))),rows.flat().map(d=>{const k=iso(d),i=idx[k],l=i==null?[]:by[i]||[];const tr={};l.forEach(s=>tr[s.track]=(tr[s.track]||0)+1);
      const tops=Object.entries(tr).sort((x,y)=>y[1]-x[1]);
      return h('div',{class:'mc'+(d.getMonth()!==a.getMonth()?' out':'')+(k===iso(new Date())?' today':'')+(l.length?' has':''),tabindex:l.length?0:-1,onclick:()=>{if(i==null)return;S.cal='jour';S.calD=k;S.day=i;render();}},
        h('div',{class:'mn'},d.getDate()),l.length?h('small',{class:'mute'},l.length+' séances'):null,tops.slice(0,2).map(([t])=>h('span',{class:'cchip tr-'+t},TRACKS[t]||t)),tops.length>2?h("small",{class:"mute"},"+"+(tops.length-2)):null);}));}
  return h('div',null,head('Calendrier','Les séances du cycle par jour, semaine ou mois. Cliquez sur un jour pour voir le détail.'),top,body);}
/* ----- participants ----- */
function peopleStats(){const m={};
  cycles().forEach(cy=>{const ds=daysOf(cy);attOf(cy).forEach(a=>a.rows.forEach(r=>{const k=a.group+'|'+r.n;const o=m[k]||(m[k]={pres:0,abs:0,qs:0,qn:0});if(r.p===1){o.pres++;if(r.q!=null){o.qs+=r.q;o.qn++;}}else if(r.p===0)o.abs++;}));});return m;}
function vPeople(){
  const st=peopleStats();const all=GROUPS.flatMap(g=>roster(g).map(n=>({n,g})));
  const q=(S.pq||'').toLowerCase();const rows=all.filter(p=>(!S.pg||p.g===S.pg)&&(!q||p.n.toLowerCase().includes(q)));
  const ini=n=>n.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
  const bar=h('div',{class:'bar'},h('label',null,'Recherche',h('input',{type:'search',placeholder:'nom',value:S.pq||'',oninput:e=>{S.pq=e.target.value;schedule();}})),sel('Groupe',[['','Tous'],...GROUPS],S.pg||'',v=>{S.pg=v;render();}),h('span',{class:'pill'},rows.length+' participants'));
  const body=!all.length?h('div',{class:'note'},'Aucune liste de participants. Ajoutez les noms de chaque groupe dans la page Présence.'):
    h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,h('th',null,'Participant'),h('th',null,'Groupe'),h('th',null,'Présences'),h('th',null,'Taux'),h('th',null,'Quiz moyen'))),
      h('tbody',null,rows.slice(0,300).map(p=>{const o=st[p.g+'|'+p.n]||{pres:0,abs:0,qs:0,qn:0};const t=o.pres+o.abs;const rate=t?Math.round(100*o.pres/t):null;
        return h('tr',{class:'clk',tabindex:0,onclick:()=>{S.person=p;go('profil');},onkeydown:e=>{if(e.key==='Enter'){S.person=p;go('profil');}}},h('td',null,h('div',{class:'who2'},h('span',{class:'av2'},ini(p.n)),p.n)),h('td',null,p.g),h('td',{class:'num'},t?o.pres+' / '+t:'—'),
          h('td',null,rate==null?'—':h('div',{class:'prg'},h('div',{class:'ht'},h('i',{style:'width:'+rate+'%'})),h('b',null,rate+'%'))),h('td',null,o.qn?(o.qs/o.qn).toFixed(1)+' / 5':'—'));}))));
  return h('div',null,head('Participants','Les listes de groupe issues du rapport journalier des effectifs (Daily Manpower Report), avec leur assiduité. Cliquez sur une personne pour sa fiche.'),bar,body,rows.length>300?h('div',{class:'note'},'300 premiers résultats : affinez la recherche.'):null);}
function vProfil(c){
  const P=S.person;if(!P)return h('div',null,head('Fiche participant',''),h('div',{class:'note'},'Choisissez une personne dans la liste des participants.'),h('button',{class:'btn',onclick:()=>go('participants')},'Participants'));
  const hist=[];let pres=0,abs=0,qs=0,qn=0,q5=0,qp=0;const evs=[];
  cycles().forEach(cy=>{const ds=daysOf(cy);const map={};sessionsOf(cy).forEach(s=>map[s.key]=s);
    Object.entries(cache.att).forEach(([k,a])=>{const s=map[k];if(!s||s.group!==P.g)return;const r=((a&&a.rows)||[]).find(x=>x.n===P.n);if(!r||r.p==null)return;
      if(r.p===1){pres++;if(r.q!=null){qn++;qs+=r.q;if(r.q>=4)qp++;if(r.q===5)q5++;}}else abs++;hist.push({d:ds[s.day],slot:s.slot,s,r,cy});});
    Object.entries(cache.ev).forEach(([k,e])=>{if(!k.startsWith(cy.id+'_'))return;const q=k.slice(cy.id.length+1).split('_');if(GROUPS[+String(q[1]).slice(1)]!==P.g)return;const r=((e&&e.rows)||[]).find(x=>x.n===P.n);if(!r)return;const st=evStatus(r,P.g==='Expatriés');if(st!==null)evs.push({d:ds[+q[0]],st,r,cy});});});
  hist.sort((a,b)=>(b.d+b.slot).localeCompare(a.d+a.slot));
  const tot=pres+abs,rate=tot?Math.round(100*pres/tot):null;
  const ini=P.n.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
  const ring=h('div',{class:'dnw sm'},donut(rate||0,120,13),h('div',{class:'dnm'},h('b',null,rate==null?'—':rate+'%'),h('small',null,'présence')));
  const head1=h('section',{class:'card pf'},h('span',{class:'av2 xl'},ini),h('div',{class:'pfi'},h('h1',null,P.n),h('div',{class:'row'},h('span',{class:'pill ok'},'Groupe '+P.g),h('span',{class:'pill'},ROOMS[P.g]))),ring);
  const badges=[['Assidu','90 % de présence minimum, 5 séances pointées au moins',rate!=null&&rate>=90&&tot>=5],['Quiz parfait','Au moins un 5/5 à un quiz oral',q5>0],['Évaluation validée','Quiz d’évaluation réussi',evs.some(e=>e.st)],['Régulier','10 séances suivies',pres>=10]];
  const tl=hist.length?h('div',{class:'tlv'},hist.slice(0,30).map(x=>h('div',{class:'tli '+(x.r.p===1?'ok':'ko')},h('b',null,x.s.code+' · '+x.s.title),h('small',null,dateLabel(x.d,true)+' · '+SLOTS[x.slot]+' · '+(x.r.p===1?T('présent')+(x.r.q!=null?' · quiz '+x.r.q+'/5':''):T('absent')))))):h('div',{class:'note'},'Aucune présence saisie pour cette personne pour le moment.');
  return h('div',null,h('button',{class:'btn ghost sm',style:'margin:4px 0 10px',onclick:()=>go('participants')},'‹ Participants'),head1,
    h('div',{class:'tiles'},tile(pres,'séances suivies'),tile(abs,'absences'),tile(qn?(qs/qn).toFixed(1):'—','quiz moyen /5'),tile(qn?Math.round(100*qp/qn):'—','quiz à 4/5 ou plus','%')),
    h('div',{class:'dash'},card('Historique de formation','30 dernières séances pointées',tl,'c7'),
      h('div',{class:'c5 stack'},card('Évaluations',null,evs.length?h('div',null,evs.map(e=>h('div',{class:'row',style:'margin:6px 0'},h('span',{class:'pill '+(e.st?'ok':'bad')},e.st?'Validé':'À rattraper'),h('span',null,dateLabel(e.d,true)+' · '+'Quiz '+e.r.m+'/10'+(e.r.c!=null?' · '+T('tronc commun')+' '+e.r.c+'/10':'')+(e.r.e!=null?' · '+T('entretien')+' '+e.r.e+'/8':'')))))
        :h('div',{class:'note'},'Pas encore d’évaluation saisie.')),
        card('Badges',null,h('div',{class:'bdg'},badges.map(b=>h('div',{class:'bd'+(b[2]?' on':'')},h('b',null,b[0]),h('small',null,b[1])))))))); }
/* ----- rapports ----- */
function vReports(c){
  const ds=daysOf(c);const t=todayDay(c);const per=S.rp||'30';
  const from=per==='7'?Math.max(0,t-6):per==='30'?Math.max(0,t-21):0,to=per==='cycle'?ds.length-1:t;
  const all=sessionsOf(c).filter(s=>!s.off&&s.day>=from&&s.day<=to);const att=attOf(c).filter(a=>a.day>=from&&a.day<=to);const ps=pStats(att);const es=evStats(c);
  const bucketWeekly=(to-from)>25;const bk=[];
  if(bucketWeekly){const m={};for(let i=from;i<=to;i++){const k=mondayOf(ds[i]);(m[k]=m[k]||[]).push(i);}Object.keys(m).sort().forEach(k=>bk.push({l:dm(k),d:m[k]}));}else for(let i=from;i<=to;i++)bk.push({l:dm(ds[i]),d:[i]});
  const pv=bk.map(b=>pStats(att.filter(a=>b.d.includes(a.day))));
  const line=lineChart(bk.map(b=>b.l),[{n:T('Présents'),v:pv.map(x=>x.pres),c:'#076A34'},{n:T('Absents'),v:pv.map(x=>x.abs),c:'#c0392b'}]);
  const gp=GROUPS.map(g=>({g,s:pStats(att.filter(a=>a.group===g)),n:all.filter(s=>s.group===g).length,f:att.filter(a=>a.group===g).length}));
  const tr={};all.forEach(s=>tr[s.track]=(tr[s.track]||0)+1);const trs=Object.entries(tr).sort((a,b)=>b[1]-a[1]);const trm=trs.length?trs[0][1]:1;
  const tn={};all.forEach(s=>{if(s.trainer&&s.trainer!=='À confirmer')tn[s.trainer]=(tn[s.trainer]||0)+1;});const tns=Object.entries(tn).sort((a,b)=>b[1]-a[1]).slice(0,8);const tnm=tns.length?tns[0][1]:1;
  const cov=all.length?Math.round(100*att.length/all.length):0;
  const exp=()=>saveText('rapport_'+c.id+'_'+per+'.csv',['groupe;seances;feuilles;presents;absents;taux_presence'].concat(gp.map(x=>[x.g,x.n,x.f,x.s.pres,x.s.abs,x.s.rate==null?'':x.s.rate].join(';'))).join('\n'));
  const bar=h('div',{class:'bar'},h('div',{class:'seg'},[['7','7 jours'],['30','30 jours'],['cycle','Tout le cycle']].map(([v,l])=>h('button',{class:per===v?'on':'',onclick:()=>{S.rp=v;render();}},l))),h('span',{class:'mute'},dateLabel(ds[from],true)+' → '+dateLabel(ds[to],true)),h('button',{class:'btn ghost',onclick:exp},'Exporter en CSV'));
  return h('div',null,head('Rapports et analyses','Indicateurs calculés à partir des présences, quiz et évaluations réellement saisis.'),bar,
    h('div',{class:'tiles'},tile(all.length,'séances sur la période','',true),tile(att.length,'feuilles saisies'),tile(cov,'couverture de saisie','%'),ps.rate==null?tile('—','taux de présence'):tile(ps.rate,'taux de présence','%'),ps.qrate==null?tile('—','quiz à 4/5 ou plus'):tile(ps.qrate,'quiz à 4/5 ou plus','%'),es.rate==null?tile('—','évaluations validées'):tile(es.rate,'évaluations validées','%')),
    h('div',{class:'dash'},card('Présents et absents',bucketWeekly?'Par semaine':'Par jour',line,'c8'),
      card('Présence par groupe','Taux de présence saisi',gp.some(x=>x.s.rate!=null)?hbars(gp.filter(x=>x.s.rate!=null).map(x=>({l:x.g,v:x.s.rate,max:100,t:x.s.rate+'%'}))):h('div',{class:'note'},'Aucune présence saisie sur la période.'),'c4'),
      card('Répartition par thème','Séances de la période',hbars(trs.map(([k,v])=>({l:TRACKS[k]||k,v,max:trm,t:String(v)}))),'c6'),
      card('Charge des formateurs','Séances de la période',hbars(tns.map(([k,v])=>({l:k,v,max:tnm,t:String(v)}))),'c6')));}
/* ----- recherche, alertes, détail ----- */
function alerts(c){const out=[];const all=sessionsOf(c);const conf=conflicts(all);const ds=daysOf(c);
  if(conf.size)out.push({t:conf.size+' séances en conflit de formateur',go:'planning'});
  const t=todayDay(c);const next=all.filter(s=>!s.off&&s.day>=t&&s.day<=t+4&&s.trainer==='À confirmer').length;if(next)out.push({t:next+' séances sans formateur confirmé dans les 5 prochains jours',go:'planning'});
  const ti=ds.indexOf(iso(new Date()));if(ti>=0){const today=all.filter(s=>!s.off&&s.day===ti);const done=new Set(attOf(c).filter(a=>a.day===ti).map(a=>a.key));const miss=today.filter(s=>!done.has(s.key)).length;
    if(miss)out.push({t:miss+' feuilles de présence non saisies aujourd’hui',go:'presence',day:ti});}
  return out;}
function updateBell(){const b=$('#bell');if(!b)return;b.classList.toggle('has',alerts(cyc()).length>0);}
function closePanels(){$$('.npanel:not(.out)').forEach(x=>{x.classList.add('out');setTimeout(()=>x.remove(),matchMedia('(prefers-reduced-motion:reduce)').matches?0:180);});}
function openBell(btn){const open=$('.npanel.bellp:not(.out)');closePanels();if(open)return;const a=alerts(cyc());
  const p=h('div',{class:'npanel bellp',role:'dialog'},h('h4',null,'Alertes'),a.length?a.map(x=>h('button',{class:'nit',onclick:()=>{closePanels();if(x.day!=null)S.day=x.day;go(x.go);}},x.t)):h('div',{class:'mute',style:'padding:10px'},'Aucune alerte : tout est en ordre.'));document.body.append(p);}
function runSearch(q,box){q=q.trim().toLowerCase();box.replaceChildren();if(q.length<2){box.classList.remove('on');return;}
  const c=cyc();const res=[];
  Object.entries(c.catalog).filter(([k,v])=>k.toLowerCase().includes(q)||String(v[1]).toLowerCase().includes(q)).slice(0,5).forEach(([k,v])=>res.push({k:'Module',t:k+' · '+v[1],f:()=>{S.q=k;go('supports');}}));
  GROUPS.forEach(g=>roster(g).filter(n=>n.toLowerCase().includes(q)).slice(0,4).forEach(n=>res.push({k:'Participant',t:n+' · '+g,f:()=>{S.person={n,g};go('profil');}})));
  [...new Set(sessionsOf(c).map(s=>s.trainer))].filter(t=>t&&t.toLowerCase().includes(q)).slice(0,4).forEach(t=>res.push({k:'Formateur',t,f:()=>{S.pview='formateur';S.trainer=t;go('planning');}}));
  box.classList.add('on');
  if(!res.length){box.append(h('div',{class:'mute',style:'padding:10px'},'Aucun résultat.'));return;}
  res.slice(0,12).forEach(r=>box.append(h('button',{class:'nit',onclick:()=>{box.classList.remove('on');$('#gs').value='';r.f();}},h('small',null,T(r.k)),r.t)));}
function sessionDrawer(s){const c=cyc();const ds=daysOf(c);const a=cache.att[s.key];const rows=(a&&a.rows)||[];const st=pStats([{rows}]);
  const o=overlay(h('div',null,h('div',{class:'row'},h('span',{class:'code'},s.code),h('span',{class:'pill ok'},'validée')),h('h2',{style:'margin:8px 0 12px'},s.title),
    h('div',{class:'kv'},h('span',null,'Date'),h('b',null,dateLabel(ds[s.day])),h('span',null,'Créneau'),h('b',null,SLOTS[s.slot]),h('span',null,'Groupe'),h('b',null,s.group),h('span',null,'Salle'),h('b',null,ROOMS[s.group]),h('span',null,'Formateur'),h('b',null,s.trainer)),
    h('h3',{style:'margin:16px 0 6px'},'Présence'),st.tot?h('div',{class:'row'},h('span',{class:'pill ok'},st.pres+' présents'),h('span',{class:'pill bad'},st.abs+' absents'),st.qrate!=null?h('span',{class:'pill lime'},st.qp+' ≥ 4/5 au quiz'):null):h('div',{class:'mute'},'Pas encore de feuille saisie.'),
    h('div',{class:'row',style:'margin-top:18px'},h('button',{class:'btn',onclick:()=>{o.remove();S.day=s.day;S.slot=s.slot;S.group=s.group;go('presence');}},'Pointer la présence'),canWrite('ed')?h('button',{class:'btn ghost',onclick:()=>{o.remove();editDlg(c,s);}},'Modifier'):null,h('button',{class:'btn ghost',onclick:()=>o.remove()},'Fermer'))));
  o.classList.add('dr');}
document.addEventListener('click',e=>{if(!e.target.closest('.npanel')&&!e.target.closest('#bell')&&!e.target.closest('.sres')&&!e.target.closest('#gs')){closePanels();const r=$('.sres');if(r)r.classList.remove('on');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$$('.ov').forEach(o=>o.remove());closePanels();const r=$('.sres');if(r)r.classList.remove('on');}
  if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')){const g=$('#gs');if(g){e.preventDefault();g.focus();}}});
function post(){const m=$('main');if(m)countUp(m);updateBell();}

/* ---------- MON PROGRAMME (profil formateur) ---------- */
const TR_ALIAS={amina:'aminat'};
/* suppléants : mêmes séances que le titulaire (formateur principal -> assistant) */
const TR_ASSIST={narendra:'josue',alexy:'sephora'};
function nrm(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();}
function trainerNames(c){const set=new Set();c.sessions.forEach(r=>{const t=r[4];if(t&&t!=='À confirmer'&&t!=='Équipe formation')set.add(t);});
  sessionsOf(c).forEach(x=>{if(x.trainer&&x.trainer!=='À confirmer'&&x.trainer!=='Équipe formation')set.add(x.trainer);});return [...set].sort((a,b)=>a.localeCompare(b));}
function parts(t){return String(t).split(/\s+(?:et|&)\s+/i);}
function myTrainerNames(c){
  const toks=nrm(myName).split(/\s+/).filter(Boolean).map(x=>TR_ALIAS[x]||x);if(!toks.length)return [];
  Object.keys(TR_ASSIST).forEach(p=>{if(toks.includes(TR_ASSIST[p]))toks.push(p);});
  return trainerNames(c).filter(T=>parts(T).some(p=>{const w=nrm(p).split(/\s+/);return toks.includes(w[0])&&(w.length===1||w.every(z=>toks.includes(z)||true));}));}
function attBlock(s){
  const key=s.key,names=roster(s.group);
  const fresh=()=>names.map(n=>{const a=cache.att[key];return a&&a.rows&&a.rows.find(r=>r.n===n)||{n,p:null,q:null};});
  const rows=fresh();
  const pres=rows.filter(r=>r.p===1).length,abs=rows.filter(r=>r.p===0).length;
  const persist=nr=>{if(!canWrite('att')){deny();return;}save('att',key,{rows:nr,code:s.code,trainer:s.trainer});};
  const upd=(n,patch)=>persist(fresh().map(r=>r.n===n?{...r,...patch}:r));
  if(!names.length)return h('div',{class:'note'},'La liste du groupe '+s.group+' est vide. Le service RH doit la renseigner.');
  return h('div',null,
    h('div',{class:'row',style:'margin:10px 0'},h('span',{class:'pill ok'},pres+' présents'),h('span',{class:'pill bad'},abs+' absents'),h('span',{class:'pill'},(rows.length-pres-abs)+' non pointés'),
      h('button',{class:'btn ghost sm',onclick:()=>persist(fresh().map(r=>({...r,p:r.p==null?1:r.p})))},'Tous présents (non pointés)')),
    h('div',{class:'tw'},h('table',{class:'who'},h('thead',null,h('tr',null,h('th',null,'N°'),h('th',null,'Nom et prénoms'),h('th',null,'Présence'),h('th',null,'Quiz /5'))),
      h('tbody',null,rows.map((r,i)=>h('tr',null,h('td',{class:'num'},i+1),h('td',null,r.n),
        h('td',null,h('div',{class:'pa'},h('button',{class:'p'+(r.p===1?' on':''),onclick:()=>upd(r.n,{p:1})},'Présent'),h('button',{class:'a'+(r.p===0?' on':''),onclick:()=>upd(r.n,{p:0,q:null})},'Absent'))),
        h('td',null,r.p===1?h('select',{'aria-label':'Note du quiz pour '+r.n,onchange:e=>upd(r.n,{q:e.target.value===''?null:+e.target.value})},[h('option',{value:''},'—'),...[0,1,2,3,4,5].map(v=>h('option',{value:v,selected:r.q===v},v+' / 5'))]):'—')))))));}
function pushBanner(){
  if(role!=='formateur'||(!NATIVE&&(!PUSH_OK||Notification.permission!=='default')))return null;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);if(ios&&!(matchMedia('(display-mode:standalone)').matches||navigator.standalone))return null;
  const k='ntb_pushask_'+user.id;try{if(localStorage.getItem(k))return null;}catch(e){}
  const b=h('section',{class:'panel pushask'},h('b',null,'Activer les rappels de séance'),h('p',{class:'mute',style:'margin:4px 0 10px'},'Recevez une notification 15 min et 5 min avant chaque training, même application fermée.'),
    h('div',{class:'row'},h('button',{class:'btn sm',type:'button',onclick:async()=>{try{await (NATIVE?nativeEnable():enablePush());toast(T('Rappels activés.'));}catch(e){toast(T('Autorisation refusée.'));}try{localStorage.setItem(k,'1');}catch(e){}b.remove();}},'Activer'),
      h('button',{class:'btn ghost sm',type:'button',onclick:()=>{try{localStorage.setItem(k,'1');}catch(e){}b.remove();}},'Plus tard')));
  if(NATIVE)nativeOk().then(ok=>{if(ok)b.remove();});
  return b;}
function vMon(c){
  if(!matReady())matFetch();
  ensure(c);const ds=daysOf(c);const mine=myTrainerNames(c);const all=trainerNames(c);
  if(S.mt==null||!all.includes(S.mt)&&S.mt!=='__me')S.mt=mine.length?'__me':'';
  const picker=(role!=='formateur'||!mine.length);
  const sel_=S.mt==='__me'?mine:(S.mt?[S.mt]:[]);
  const list=sessionsOf(c).filter(x=>x.day===S.day&&!x.off&&sel_.includes(x.trainer)).sort((a,b)=>a.slot-b.slot);
  const nav=h('div',{class:'row dnav'},
    h('button',{class:'btn ghost sm',type:'button','aria-label':'Jour précédent',disabled:S.day<=0,onclick:()=>moveDay(-1)},'‹'),
    h('b',{class:'grow dlab'},dateLabel(ds[S.day])),
    h('button',{class:'btn ghost sm',type:'button','aria-label':'Jour suivant',disabled:S.day>=ds.length-1,onclick:()=>moveDay(1)},'›'),
    h('button',{class:'btn sm'+(ds[S.day]===iso(new Date())?' ghost':''),type:'button',onclick:goToday},'Aujourd’hui'),
    h('button',{class:'btn lime sm',type:'button',onclick:()=>{S.wa=S.day;go('whatsapp');}},'Image WhatsApp du jour'));
  const who=picker?sel('Formateur',[...(mine.length?[['__me','Moi ('+mine.join(', ')+')']]:[]),['','— choisir —'],...all.map(t=>[t,t])],S.mt,v=>{S.mt=v;S.open=null;render();}):null;
  const body=!sel_.length?h('div',{class:'note'},mine.length?'Choisissez un formateur.':'Votre nom ('+(myName||user.email)+') ne correspond à aucun formateur du plan. Choisissez un formateur dans la liste pour voir son programme.')
    :!list.length?h('div',{class:'note'},'Aucune séance ce jour pour '+sel_.join(', ')+'. Utilisez ‹ › pour changer de jour.')
    :h('div',null,list.map(x=>{
      const a=cache.att[x.key],rows=(a&&a.rows)||[],n=roster(x.group).length,done=rows.filter(r=>r.p===0||r.p===1).length;
      const open=S.open===x.key;
      const st=!n?h('span',{class:'pill warn'},'Liste vide'):done===0?h('span',{class:'pill'},'À pointer'):done<n?h('span',{class:'pill warn'},done+' / '+n+' pointés'):h('span',{class:'pill ok'},'Terminé · '+n+' / '+n);
      return h('section',{class:'panel mcard'},
        h('div',{class:'row'},h('span',{class:'pill lime'},SLOTS[x.slot]),h('span',{class:'code'},x.code),h('span',{class:'ttl grow'},x.title),st),
        h('div',{class:'row mute',style:'margin:6px 0 10px'},h('span',null,'Groupe ',h('b',null,x.group)),h('span',null,'Salle : ',h('b',null,ROOMS[x.group]))),
        h('button',{class:'btn'+(open?' ghost':''),type:'button',onclick:()=>{S.open=open?null:x.key;render();}},open?'Fermer la feuille':'Pointer la présence'),
        matReady()&&matHas(c,x)?matButtons(c,x):null,
        open?attBlock(x):null);}));
  const sl=S.sl;S.sl=null;
  const wrap=h('div',{class:'monv'},head('Mon programme du jour',mine.length?'Vos séances, créneau par créneau. Ouvrez une séance pour pointer les participants.':'Séances du jour par formateur.'),
    pushBanner(),nav,who?h('div',{class:'bar'},who):null,h('div',{class:'mbody'+(sl?' sl-'+sl:'')},body));
  let x0=0,y0=0,ok=false;
  wrap.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY;ok=e.touches.length===1&&!e.target.closest('select,input,textarea,.tw,.nav');},{passive:true});
  wrap.addEventListener('touchend',e=>{if(!ok)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dx)>70&&Math.abs(dx)>1.8*Math.abs(dy))moveDay(dx<0?1:-1);},{passive:true});
  return wrap;}
document.addEventListener('keydown',e=>{if(S.view!=='mon'||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('.ov'))return;const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;
  if(e.key==='ArrowLeft'){moveDay(-1);}else if(e.key==='ArrowRight'){moveDay(1);}else if(e.key==='t'||e.key==='T'){goToday();}});

/* ---------- Training material : le support de chaque séance, en PDF ou PowerPoint (stockage privé) ---------- */
let MATS=null,matErr=false,matBusy=false;
const FR_PARTS=[4,3,4,3,3,4,3,4,3,3,4,3,4,3,3,4,3,4,3,3];   // séances par unité de « Français pour l'usine »
const matSlug=code=>code.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]/g,'');
function matKey(c,x){
  if(matExam(x))return (x.code.startsWith('RATT')?'RATT':'EVAL')+'_'+daysOf(c)[x.day].slice(5).replace('-','')+'_'+matSlug(x.group);   // un livret par date et par groupe
  if(x.code!=='FR - TR (04)')return matSlug(x.code.replace(/^QD - /,'QUALITY DOWNSTREAM - '));   // nom des fichiers importés
  let n=sessionsOf(c).filter(y=>y.code===x.code&&!y.off).sort((a,b)=>a.day-b.day||a.slot-b.slot).findIndex(y=>y.key===x.key);
  const u=FR_PARTS.findIndex(k=>(n-=k)<0);
  return matSlug(x.code)+'_U'+String(u<0?FR_PARTS.length:u+1).padStart(2,'0');}
const matExam=x=>/^(ÉVAL|RATT)/.test(x.code);
const matName=x=>CTX!=='NTT'&&matExam(x)?x.title+' · '+T(x.group):x.title;
async function matLoad(){
  if(matBusy)return;matBusy=true;
  let r;try{r=await sb.storage.from('ntb-supports').list('',{limit:1000});}catch(e){r={error:e};}
  matBusy=false;matErr=!!r.error;MATS=new Set(r.error?[]:r.data.map(f=>f.name));
  if(['materiel','mon','accueil'].includes(S.view))render();}
async function matGet(key,ext,code){
  toast(T('Téléchargement…'));
  const r=await sb.storage.from('ntb-supports').download(key+ext);
  if(r.error){toast('Téléchargement impossible.');return;}
  try{await dl.save({filename:'Novarea_'+(/^(EVAL|RATT)_/.test(key)?key:matSlug(code)+(key.includes('_U')?key.slice(key.indexOf('_U')):key.endsWith('_EN')?'_EN':''))+ext,data:r.data});}catch(e){if(!e||e.code!=='declined')toast('Téléchargement impossible.');}}
/* envoi RH : « key » impose le nom (ajout depuis une séance), sinon le nom du fichier est la clé */
async function matUpload(input,key){
  const files=[...input.files];input.value='';let ok=0,ko=0,bad=0;
  for(const [i,f] of files.entries()){
    const ext=(f.name.match(/\.(pdf|pptx)$/i)||[''])[0].toLowerCase(),name=(key||f.name.slice(0,-ext.length))+ext;
    if(!ext||!/^([A-Z0-9]+(_U\d\d)?|(EVAL|RATT)_\d{4}_[A-Z0-9]+)(_EN)?\.(pdf|pptx)$/.test(name)){bad++;continue;}
    toast(T('Envoi')+' '+(i+1)+' / '+files.length+'…');
    const r=await sb.storage.from('ntb-supports').upload(name,f,{upsert:true,contentType:ext==='.pdf'?'application/pdf':'application/vnd.openxmlformats-officedocument.presentationml.presentation'});
    if(r.error)ko++;else ok++;}
  toast(ok+' '+T('document(s) ajouté(s)')+(ko?' · '+ko+' '+T('échec(s)'):'')+(bad?' · '+bad+' '+T('nom(s) non reconnu(s)'):''));
  MATS=null;matLoad();}
/* NTT : les documents reçus sont rattachés aux séances d'après leur thème */
const NTT_MAT=[[/^test.*objectifs/i,[]],[/travail d.[ée]quipe/i,['Travail_d_equipe_Teamwork.pdf','Travail_d_equipe_Teamwork.pptx']],[/^politique/i,['Novarea_Quality_Policy_FR_EN.pdf']],[/auprès des ouvriers/i,['Quality_Deep_Analysis_20_Slides.pptx']],
  [/anglais.*2.*test$/i,['Level2_French_to_English_Test_Paper.docx','Level2_French_to_English_Words_Training.pptx']],[/anglais.*2/i,['Level2_French_to_English_Words_Training.pptx']],
  [/anglais/i,['French_to_English_Basic_Words_Training_Daywise.pptx','French_to_English_Test_Sheet.pdf']],
  [/^test.*discipline/i,['Worker_Discipline_Quiz_FR.docx','Worker_Discipline_Quiz_EN.docx']],[/discipline/i,['Discipline_Deep_Analysis_20_Slides.pptx','Garment_Worker_Discipline.pptx']]];
function nttFor(x){
  const r=nttDays()[x.day],t=r?r[x.slot+1][0]:'',hit=NTT_MAT.find(m=>m[0].test(t));
  return hit?hit[1].map(n=>(NTTFILES||[]).find(f=>f.name===n)).filter(Boolean):[];}
/* les mêmes écrans servent aux deux sites : état du stockage et présence d'un support */
const matReady=()=>CTX==='NTT'?!!NTTFILES:!!MATS;
const matFail=()=>CTX==='NTT'?nttErr:matErr;
const matFetch=()=>CTX==='NTT'?nttLoad():matLoad();
const matRetry=()=>{if(CTX==='NTT')NTTFILES=null;else MATS=null;render();};
const matHas=(c,x)=>CTX==='NTT'?nttFor(x).length>0:MATS.has(matKey(c,x)+'.pdf')||MATS.has(matKey(c,x)+'.pptx');
function matButtons(c,x){
  if(CTX==='NTT'){const fs=nttFor(x);
    return h('div',{class:'matb'},fs.map(f=>{const ext=f.name.split('.').pop().toLowerCase();
      return h('button',{class:'btn sm'+(ext==='pdf'?' lime':''),type:'button',title:f.name,onclick:()=>nttGet(f)},f.name.replace(/\.\w+$/,'').replace(/_+/g,' ')+' · '+(ext==='pptx'?'PowerPoint':ext==='docx'?'Word':'PDF'));}),
      fs.length?null:h('span',{class:'mute'},'Support non disponible'));}
  const key=matKey(c,x),have=['.pdf','.pptx'].filter(e=>MATS.has(key+e));
  const up=role==='rh'?h('input',{type:'file',multiple:true,accept:'.pdf,.pptx',style:'display:none',onchange:()=>matUpload(up,key)}):null;
  return h('div',{class:'matb'},have.map(e=>h('button',{class:'btn sm'+(e==='.pdf'?' lime':''),type:'button','aria-label':'Télécharger en '+(e==='.pdf'?'PDF':'PowerPoint')+' : '+x.code,onclick:()=>matGet(key,e,x.code)},e==='.pdf'?'PDF':'PowerPoint')),
    ['.pdf','.pptx'].filter(e=>MATS.has(key+'_EN'+e)).map(e=>h('button',{class:'btn ghost sm',type:'button',onclick:()=>matGet(key+'_EN',e,x.code)},(e==='.pdf'?'PDF':'PowerPoint')+' (English)')),
    have.length?null:h('span',{class:'mute'},'Support non disponible'),
    !have.length&&up?h('button',{class:'btn ghost sm',type:'button',onclick:()=>up.click()},'Ajouter le support'):null,up);}
function vMat(c){
  const title='Supports de formation',sub='Le support de chaque séance du jour, à télécharger en PDF ou PowerPoint.';
  if(!matReady()){matFetch();return h('div',null,head(title,sub),h('div',{class:'note'},'Chargement…'));}
  if(matFail())return h('div',null,head(title,sub),h('div',{class:'note'},'Les supports ne sont pas accessibles. ',h('button',{class:'btn sm',type:'button',onclick:matRetry},'Réessayer')));
  const ntt=CTX==='NTT';
  ensure(c);const ds=daysOf(c),mine=myTrainerNames(c),all=trainerNames(c);
  if(S.mt==null||!all.includes(S.mt)&&S.mt!=='__me')S.mt=mine.length?'__me':'';
  const sel_=S.mt==='__me'?mine:(S.mt?[S.mt]:[]);
  const ses=sessionsOf(c).filter(x=>!x.off&&(ntt||sel_.includes(x.trainer)));
  const list=ses.filter(x=>x.day===S.day).sort((a,b)=>a.slot-b.slot);
  const card_=(x,pill)=>h('section',{class:'panel mcard'},
    h('div',{class:'row'},h('span',{class:'pill lime'},pill),h('span',{class:'code'},x.code),h('span',{class:'ttl grow'},matName(x))),
    pill===SLOTS[x.slot]?h('div',{class:'row mute',style:'margin:6px 0 10px'},h('span',null,'Groupe ',h('b',null,x.group)),h('span',null,'Salle : ',h('b',null,ROOMS[x.group]))):null,
    matButtons(c,x));
  const nav=h('div',{class:'row dnav'},
    h('button',{class:'btn ghost sm',type:'button','aria-label':'Jour précédent',disabled:S.day<=0,onclick:()=>moveDay(-1)},'‹'),
    h('b',{class:'grow dlab'},dateLabel(ds[S.day])),
    h('button',{class:'btn ghost sm',type:'button','aria-label':'Jour suivant',disabled:S.day>=ds.length-1,onclick:()=>moveDay(1)},'›'),
    h('button',{class:'btn sm'+(ds[S.day]===iso(new Date())?' ghost':''),type:'button',onclick:goToday},'Aujourd’hui'));
  const who=!ntt&&(role!=='formateur'||!mine.length)?sel('Formateur',[...(mine.length?[['__me','Moi ('+mine.join(', ')+')']]:[]),['','— choisir —'],...all.map(t=>[t,t])],S.mt,v=>{S.mt=v;render();}):null;
  const mods=[];const seen=new Set();ses.slice().sort((a,b)=>a.code.localeCompare(b.code)||a.day-b.day).forEach(x=>{const k=matKey(c,x);if(!seen.has(k)){seen.add(k);mods.push(x);}});
  const up=!ntt&&role==='rh'?h('input',{type:'file',multiple:true,accept:'.pdf,.pptx',style:'display:none',onchange:()=>matUpload(up)}):null;
  const keys=!ntt&&role==='rh'?new Set(sessionsOf(c).filter(x=>!x.off&&!matExam(x)).map(x=>matKey(c,x))):null;
  const rh=up?h('div',{class:'bar'},h('button',{class:'btn',type:'button',onclick:()=>up.click()},'Importer les supports'),
    h('span',{class:'mute'},[...keys].filter(k=>MATS.has(k+'.pdf')||MATS.has(k+'.pptx')).length+' / '+keys.size+' '+T('modules du cycle avec support')),up):null;
  return h('div',{class:'monv'},head(title,sub),nav,who?h('div',{class:'bar'},who):null,rh,
    ntt&&role==='rh'?h('div',{class:'bar'},h('button',{class:'btn ghost sm',type:'button',onclick:()=>go('supports')},'Tous les documents NTT')):null,
    !ntt&&!sel_.length?h('div',{class:'note'},mine.length?'Choisissez un formateur.':'Choisissez un formateur dans la liste pour voir ses supports.')
    :!list.length?h('div',{class:'note'},ntt?'Aucune séance ce jour.':'Aucune séance ce jour pour '+sel_.join(', ')+'. Utilisez ‹ › pour changer de jour.')
    :h('div',null,list.map(x=>card_(x,SLOTS[x.slot]))),
    mods.length?h('details',{class:'matall',open:!!S.matall,ontoggle:e=>{S.matall=e.target.open;}},h('summary',null,ntt?T('Tous les modules du cycle')+' ('+mods.length+')':'Tous mes modules du cycle ('+mods.length+')'),h('div',null,mods.map(x=>card_(x,dateLabel(ds[x.day],true))))):null);}

/* ---------- NTT · Novarea Textiles Togo : planning et documents privés ---------- */
let NTTID='ntt',NTTNAME='NTT';
let NTTPLAN=null,NTTFILES=null,nttErr=false,nttBusy=false;
const NTT_CATS=[[/schedule|planning/i,'Plannings'],[/french|english|level ?\d/i,'Cours d’anglais'],[/disp\d/i,'Affichages des départements'],[/quality|qualit/i,'Qualité'],[/discipline/i,'Discipline'],[/housekeeping|5s/i,'Propreté et 5S'],[/./,'Ressources humaines et autres']];
const nttKey=n=>n.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[\u2013\u2014]/g,'-').replace(/[^A-Za-z0-9._ ()&-]+/g,'-');
async function nttLoad(){
  if(nttBusy)return;nttBusy=true;
  const r=await sb.storage.from('ntt-docs').list('',{limit:200,sortBy:{column:'name',order:'asc'}});
  nttBusy=false;nttErr=!!r.error;NTTFILES=r.error?[]:r.data.filter(f=>f.id);
  if(siteNow()==='NTT')render();
}
async function nttGet(f){
  toast(T('Téléchargement…'));
  const r=await sb.storage.from('ntt-docs').download(f.name);
  if(r.error){toast('Téléchargement impossible.');return;}
  try{await dl.save({filename:f.name,data:r.data});}catch(e){if(!e||e.code!=='declined')toast('Téléchargement impossible.');}
}
async function nttUpload(input){
  const all=[...input.files];input.value='';
  /* les copies « nom (1).pdf » d’un fichier présent dans la sélection sont ignorées */
  const names=new Set(all.map(f=>f.name));
  const files=all.filter(f=>!(/ \(\d+\)(\.\w+)$/.test(f.name)&&names.has(f.name.replace(/ \(\d+\)(\.\w+)$/,'$1'))));
  let ok=0,ko=0;
  for(const [i,f] of files.entries()){
    toast(T('Envoi')+' '+(i+1)+' / '+files.length+'…');
    const r=await sb.storage.from('ntt-docs').upload(nttKey(f.name),f,{upsert:true,contentType:f.type||'application/octet-stream'});
    if(r.error)ko++;else ok++;
  }
  toast(ok+' '+T('document(s) ajouté(s)')+(ko?' · '+ko+' '+T('échec(s)'):''));
  NTTFILES=null;nttLoad();
}
async function nttDelete(f){
  if(!confirm(T('Supprimer ce document ?')+'\n'+f.name))return;
  const r=await sb.storage.from('ntt-docs').remove([f.name]);
  if(r.error){toast('Suppression impossible.');return;}
  NTTFILES=NTTFILES.filter(x=>x.name!==f.name);render();
}
/* les pages NTT reprennent les mêmes titres et les mêmes composants que NTB */
const nttWrap=(t,sub,...k)=>h('div',{class:'nttpage'},head(t,sub),...k);
const nttDays=()=>NTTPLAN?NTTPLAN.weeks.flatMap(w=>w.rows):[];
const nttCat=f=>NTT_CATS.find(x=>x[0].test(f.name))[1];
function nttCards(only){
  if(NTTFILES===null){nttLoad();return h('div',{class:'note'},'Chargement…');}
  if(nttErr)return h('div',{class:'note'},'Chargement impossible.');
  const q=(S.nq||'').toLowerCase();
  const list=NTTFILES.filter(f=>(!only||only.test(f.name))&&(!S.nt||nttCat(f)===S.nt)&&(!q||f.name.toLowerCase().includes(q)));
  if(!list.length)return h('div',{class:'note'},NTTFILES.length?'Aucun document ne correspond.':'Aucun document pour le moment.');
  return h('div',{class:'grid2'},list.map(f=>h('div',{class:'card'},
    h('div',{class:'row'},h('span',{class:'code grow'},f.name.split('.').pop().toUpperCase()),h('span',{class:'pill'},nttCat(f))),
    h('div',{class:'nttn'},f.name.replace(/\.\w+$/,'').replace(/_+/g,' ')),
    h('div',{class:'row'},h('button',{class:'btn sm',type:'button',onclick:()=>nttGet(f)},'Télécharger'),
      role==='rh'?h('button',{class:'btn ghost sm',type:'button','aria-label':T('Supprimer')+' '+f.name,onclick:()=>nttDelete(f)},'Supprimer'):null))));}
function nttDocsPanel(){
  const up=h('input',{type:'file',multiple:true,accept:'.pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg',style:'display:none',onchange:()=>nttUpload(up)});
  const bar=h('div',{class:'bar'},h('label',null,'Recherche',h('input',{type:'text',value:S.nq||'',placeholder:'titre',oninput:e=>{S.nq=e.target.value;}})),
    sel('Thème',[['','Tous'],...NTT_CATS.map(c=>[c[1],c[1]])],S.nt||'',v=>{S.nt=v;render();}),
    h('button',{class:'btn',onclick:()=>render()},'Filtrer'),
    role==='rh'?h('button',{class:'btn lime',type:'button',onclick:()=>up.click()},'Ajouter des documents'):null,up);
  return h('div',null,h('h2',null,'Documents de formation'),bar,nttCards());}
/* image WhatsApp du jour pour le Togo, sur le modèle de NTB (pas de groupes : une carte par créneau) */
function drawWaNtt(cv,i){
  const L=LANG==='en'?1:0,r=nttDays()[i],n=nttDays().length,FF='Calibri,Carlito,Arial,sans-serif';
  const W=1080,pad=24,gap=22,ix=26,tw=130,cx=pad+ix+tw+16,cardW=W-pad-ix-cx,top=316;
  const x0=document.createElement('canvas').getContext('2d');x0.font='bold 36px '+FF;
  const slots=NTTPLAN.slots.map((t,k)=>({t:t.split(/\s*[–-]\s*/).map(h=>L?h:h.replace(':','h')),txt:r[k+1][L],lines:wrap(x0,r[k+1][L],cardW-44),who:r[k+1][2],en:/anglais|english/i.test(r[k+1][0]+r[k+1][1])}));
  const hs=slots.map(s=>Math.max(170,62+s.lines.length*44+52));
  const H=top+hs.reduce((a,h)=>a+h+ix*2+gap,0)+60;cv.width=W;cv.height=H;const x=cv.getContext('2d');
  x.fillStyle='#F2F5EE';x.fillRect(0,0,W,H);x.fillStyle='#046730';x.fillRect(0,0,W,top-22);
  x.save();x.beginPath();x.rect(0,0,W,top-22);x.clip();x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.arc(W-30,10,190,0,7);x.fill();x.restore();
  x.fillStyle='#fff';rr(x,46,34,232,72,10);x.fill();
  if(logoImg.complete&&logoImg.naturalWidth){const sh=Math.round(logoImg.naturalHeight*0.76),lw=188,lh=lw*sh/logoImg.naturalWidth;x.drawImage(logoImg,0,0,logoImg.naturalWidth,sh,68,42,lw,lh);}
  x.textAlign='center';x.fillStyle='#666';x.font='bold 12px Arial,sans-serif';if('letterSpacing' in x)x.letterSpacing='3px';x.fillText('TEXTILES TOGO',163,95);
  x.textAlign='left';x.fillStyle='#96BD08';x.font='bold 22px Arial,sans-serif';if('letterSpacing' in x)x.letterSpacing='4px';x.fillText(L?'TRAINING PROGRAMME':'PROGRAMME DE FORMATION',46,142);if('letterSpacing' in x)x.letterSpacing='0px';
  x.fillStyle='#fff';x.font='bold 52px Arial,sans-serif';x.fillText(cap(dateLabel(r[0])),46,206);
  const span=slots[0].t[0]+' - '+slots[slots.length-1].t[1];
  x.font='bold 24px Arial,sans-serif';const pw=x.measureText(span).width+40;x.fillStyle='#96BD08';rr(x,46,224,pw,40,20);x.fill();
  x.fillStyle='#04401F';x.fillText(span,66,252);x.fillStyle='#fff';x.font='24px Arial,sans-serif';x.fillText((L?'Day ':'Jour ')+(i+1)+'/'+n,46+pw+14,252);
  let y=top;
  slots.forEach((s,k)=>{const h0=hs[k];
    x.save();x.shadowColor='rgba(4,103,48,.10)';x.shadowBlur=10;x.shadowOffsetY=2;x.fillStyle='#fff';rr(x,pad,y,W-pad*2,h0+ix*2,20);x.fill();x.restore();
    x.fillStyle='#046730';rr(x,pad+ix,y+ix,tw,h0,12);x.fill();
    x.fillStyle='#fff';x.textAlign='center';x.font='bold 27px Arial,sans-serif';x.fillText(s.t[0],pad+ix+tw/2,y+ix+h0/2-6);x.fillText(s.t[1],pad+ix+tw/2,y+ix+h0/2+32);x.textAlign='left';
    x.fillStyle=s.en?'#E6DDF3':'#E3F0C6';rr(x,cx,y+ix,cardW,h0,12);x.fill();
    let ty=y+ix+40;x.fillStyle='#046730';x.font='bold 22px Arial,sans-serif';x.fillText((L?'SESSION ':'SÉANCE ')+(k+1),cx+22,ty);ty+=46;
    x.fillStyle='#1c2a22';x.font='bold 36px '+FF;s.lines.forEach(l=>{x.fillText(l,cx+22,ty);ty+=44;});
    x.fillStyle='#5d6b62';x.font='italic 24px '+FF;x.fillText(s.who?(L?'Trainer: ':'Formateur : ')+s.who:L?'Trainer to be confirmed':'Formateur à confirmer',cx+22,ty);
    y+=h0+ix*2+gap;});
  x.fillStyle='#5d6b62';x.font='19px '+FF;x.fillText(L?'Novarea Textiles Togo · Human Resources':'Novarea Textiles Togo · Ressources Humaines',46,H-28);
}
function nttWaText(i){
  const L=LANG==='en'?1:0,r=nttDays()[i];
  return '*'+(L?'Training programme — ':'Formation du jour — ')+cap(dateLabel(r[0]))+'*\nNovarea Textiles Togo\n'+NTTPLAN.slots.map((t,k)=>'• '+t+' : '+r[k+1][L]+(r[k+1][2]?' ('+r[k+1][2]+')':'')).join('\n');}
function nttWa(){
  const days=nttDays();
  if(!days.length)return nttNote('Images WhatsApp','L’image du jour à partager.','Aucun planning NTT enregistré.');
  if(S.wa!=null){S.nwa=S.wa;S.wa=null;}
  if(S.nwa==null){const t=iso(new Date()),k=days.findIndex(d=>d[0]>=t);S.nwa=k<0?0:k;}
  const i=Math.max(0,Math.min(days.length-1,S.nwa)),r=days[i];
  const cv=h('canvas',{class:'prev','aria-label':'Aperçu de l\'image WhatsApp',style:'max-width:540px'});
  setTimeout(()=>{drawWaNtt(cv,i);if(!logoImg.complete)logoImg.onload=()=>drawWaNtt(cv,i);},0);
  return nttWrap('Images WhatsApp','Une image par jour, au format téléphone, à partager dans les groupes. La langue de l’image suit celle de l’interface (FR ou EN).',
    h('div',{class:'bar'},h('label',null,'Date',h('select',{onchange:e=>{S.nwa=+e.target.value;render();}},days.map((d,k)=>h('option',{value:k,selected:k===i},dateLabel(d[0],true))))),
      h('button',{class:'btn ghost',disabled:i<=0,onclick:()=>{S.nwa=i-1;render();}},'Jour précédent'),h('button',{class:'btn ghost',disabled:i>=days.length-1,onclick:()=>{S.nwa=i+1;render();}},'Jour suivant'),
      h('button',{class:'btn lime',onclick:()=>savePng(cv,'NTT_'+(LANG==='en'?'Training_':'Formation_')+r[0]+'.png')},'Télécharger l\'image'),
      h('button',{class:'btn ghost',onclick:()=>copy(nttWaText(i))},'Copier le texte WhatsApp')),
    cv);}
const nttNote=(t,sub,msg,...k)=>nttWrap(t,sub,...k,h('div',{class:'note'},msg));
function vNttPage(v,c){
  if(!NTTPLAN)return nttNote('Formation NTT','Novarea Textiles Togo',role==='formateur'?'Cette section est réservée à l’équipe RH.':'Aucun planning NTT enregistré.');
  if(v==='whatsapp')return nttWa();
  const view=(v==='ntt'?VIEWS.accueil:VIEWS[v]||VIEWS.accueil)(c);
  if(v==='supports'&&!S.quizRun)view.append(nttDocsPanel());
  return view;
}
function vNtt(){return vNttPage('ntt',cyc());}

const VIEWS={messages:vMessages,materiel:vMat,mon:vMon,ntt:vNtt,equipe:()=>vEquipe(),accueil:vAccueil,planning:vPlanning,calendrier:vCal,presence:vPresence,participants:vPeople,profil:vProfil,supports:vSupports,evaluations:vEval,rapports:vReports,whatsapp:vWa};
/* clavier du téléphone : le champ touché remonte dans la partie haute de l’écran */
let kbT=null;const KBF='input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=button]):not([type=submit]),textarea';
document.addEventListener('focusin',e=>{const t=e.target;if(!matchMedia('(pointer:coarse)').matches||!t.matches(KBF)||t.closest('.cs-ov,.snav,header'))return;
  clearTimeout(kbT);document.body.classList.add('kb');
  setTimeout(()=>{if(document.activeElement!==t)return;(t.closest('.ov')||window).scrollBy({top:t.getBoundingClientRect().top-innerHeight*.22,behavior:'smooth'});},350);});
document.addEventListener('focusout',()=>{clearTimeout(kbT);kbT=setTimeout(()=>{const a=document.activeElement;if(!a||!a.matches(KBF))document.body.classList.remove('kb');},400);});
window.addEventListener('hashchange',route);
boot();
})();
