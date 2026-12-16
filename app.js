/* Novarea Training Platform — Novarea Textiles Bénin */
(function(){
'use strict';
const GROUPS=['Store','Cutting','B1','B2','B3','B4','B5','B6','B7','Expatriés'];
const GID={};GROUPS.forEach((g,i)=>GID[g]='g'+i);
const ROOMS={Cutting:'Big Canteen',B6:'Training Room',B4:'Small Canteen',Store:'Magasins RMWH / FGWH',Expatriés:'Conference Room',B1:'Sur la ligne',B2:'Sur la ligne',B3:'Sur la ligne',B5:'Sur la ligne',B7:'Sur la ligne'};
const SLOTS=['12h00 – 13h30','13h45 – 15h15'];
const TRACKS={PROD:'Production',CUT:'Cutting',STORE:'Store',QC:'Qualité',HR:'RH',NURSE:'Infirmerie',HSE:'HSE',  '5S':'5S',ENG:'Anglais',FR:'Français',EVAL:'Évaluation'};
const JOURS=['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const NAV=[['accueil','Accueil','M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'],
['planning','Planning','M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z'],
['presence','Présence','M9 12l2 2 4-4M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'],
['supports','Supports et quiz','M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM8 20a3 3 0 0 1-3-3'],
['evaluations','Évaluations','M4 20V10M10 20V4M16 20v-7M22 20H2'],
['signaletique','Signalétique','M4 5h16v10H4zM12 15v6M8 21h8'],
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
const EN={"Connexion":"Sign in","Ressources Humaines":"Human Resources","● PLATEFORME":"● PLATFORM","● BÉNIN":"● BENIN",
"Accueil":"Home","Planning":"Schedule","Présence":"Attendance","Supports et quiz":"Materials and quizzes","Évaluations":"Assessments","Signalétique":"Signage","Images WhatsApp":"WhatsApp images","Équipe":"Team","Quitter":"Sign out",
"Navigation":"Navigation","Cycle":"Cycle","Novembre 2026":"November 2026","Décembre 2026":"December 2026","Année 2027":"Year 2027",
"RH":"HR","Formateur":"Trainer","Head de département":"Department head","Lecture seule":"Read only",
"Adresse e-mail":"E-mail address","Mot de passe (8 caractères minimum)":"Password (8 characters minimum)","Se connecter":"Sign in","Créer mon accès":"Create my access","Première connexion ? Créer mon accès":"First time? Create my access","J’ai déjà un accès":"I already have access",
"Plateforme de formation · Novarea Textiles Bénin":"Training platform · Novarea Textiles Bénin","E-mail ou mot de passe incorrect.":"Incorrect e-mail or password.",
"Compte créé. Confirmez votre adresse via l’e-mail reçu, puis connectez-vous.":"Account created. Confirm your address using the e-mail you received, then sign in.",
"Accès en attente":"Access pending","Se déconnecter":"Sign out",
"Données partagées en ligne":"Shared data online","Connexion…":"Connecting…","Novarea Textiles Bénin · Ressources Humaines":"Novarea Textiles Bénin · Human Resources",
"Programme de formation":"Training programme","séances planifiées":"planned sessions","séances sourcées sur un document réel":"sessions backed by a real document","séances proposées par les RH, à valider":"sessions proposed by HR, to be validated","conflits de formateur":"trainer conflicts","séances sans formateur confirmé":"sessions without a confirmed trainer","feuilles de présence saisies":"attendance sheets entered","taux de présence saisi":"attendance rate recorded","évaluations en cours":"assessments in progress",
"Date":"Date","Ouvrir le planning":"Open the schedule","Image WhatsApp du jour":"Today's WhatsApp image",
"Novembre : plan validé (fichier des 420 séances). Décembre : calendrier du plan détaillé du 8 décembre. 2027 : plan v0.1 du 16 décembre 2026 (5 030 séances, 4 janv.–31 déc., projet soumis à validation) ; les formateurs ne figurent pas dans ce calendrier pour la production, la qualité et les RH (« À confirmer »), à renseigner avec le bouton Modifier du Planning. Les présences, quiz, évaluations et plaques sont enregistrés dans la base partagée de la plateforme.":
"November: validated plan (file of 420 sessions). December: calendar from the detailed plan of 8 December. 2027: plan v0.1 of 16 December 2026 (5,030 sessions, 4 Jan–31 Dec, draft submitted for validation); trainers are not listed in this calendar for production, quality and HR (“To be confirmed”), to be filled in with the Edit button in the Schedule. Attendance, quizzes, assessments and door signs are saved in the platform's shared database.",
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
"N°":"No.","Nom et prénoms":"Full name","Quiz /5":"Quiz /5","Présent":"Present","Absent":"Absent","Un nom par ligne":"One name per line","Enregistrer la liste":"Save the list","Source : le Daily Manpower Report. Aucun nom n'est préchargé.":"Source: the Daily Manpower Report. No name is preloaded.",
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
"Jour précédent":"Previous day","Jour suivant":"Next day","Copier le texte WhatsApp":"Copy the WhatsApp text","Aperçu de l'image WhatsApp":"WhatsApp image preview",
"Équipe et accès":"Team and access","Invitez une personne par e-mail et choisissez son rôle. Elle crée son mot de passe à la première connexion.":"Invite a person by e-mail and choose their role. They create their password at first sign-in.",
"Chargement…":"Loading…","e-mail":"e-mail","Nom (facultatif)":"Name (optional)","Inviter":"Invite","Accès actifs":"Active access","Invitations en attente":"Pending invitations","E-mail":"E-mail","Rôle":"Role",
"Invitation impossible.":"Invitation failed.","Invitation enregistrée.":"Invitation saved.","Changement impossible.":"Change failed.","Rôle modifié.":"Role updated.",
"Votre rôle":"Your role","Mode clair":"Light mode","Mode sombre":"Dark mode","Langue":"Language"
};
const RX=[
[/^Cycle (.+) : (\d+) jours, (\d+) séances, 10 groupes, de 12h00 à 15h30\.$/,'Cycle $1: $2 days, $3 sessions, 10 groups, from 12:00 to 15:30.'],
[/^(\d+) séances en conflit de formateur\. Modifiez l'une des deux\.$/,'$1 sessions with a trainer conflict. Edit one of the two.'],
[/^(\d+) présents$/,'$1 present'],[/^(\d+) absents$/,'$1 absent'],[/^(\d+) non pointés$/,'$1 not marked'],[/^(\d+) ≥ 4\/5 au quiz$/,'$1 ≥ 4/5 on the quiz'],
[/^La liste du groupe (.+) est vide\. Collez les noms ci-dessous \(un par ligne\) pour pouvoir pointer\.$/,'The list for group $1 is empty. Paste the names below (one per line) to mark attendance.'],
[/^La liste du groupe (.+) est vide\. Ajoutez-la dans la page Présence\.$/,'The list for group $1 is empty. Add it on the Attendance page.'],
[/^Liste du groupe (.+)$/,'List of group $1'],[/^Liste enregistrée \((\d+) noms\)\.$/,'List saved ($1 names).'],
[/^Note du quiz pour (.+)$/,'Quiz score for $1'],[/^Modifier le quiz \((\d+)\)$/,'Edit the quiz ($1)'],
[/^(.*) · question (\d+) sur (\d+)$/,'$1 · question $2 of $3'],[/^Réussi \(seuil (\d+)\/(\d+)\)$/,'Passed (threshold $1/$2)'],[/^À reprendre \(seuil (\d+)\/(\d+)\)$/,'To retake (threshold $1/$2)'],
[/^(.*) · (\d+) séances · (\d+) groupes$/,'$1 · $2 sessions · $3 groups'],[/^Question (\d+)$/,'Question $1'],
[/^(\d+) validés$/,'$1 passed'],[/^(\d+) à rattraper$/,'$1 to retake'],[/^(\d+) à saisir$/,'$1 to enter'],
[/^(\d+) séances lues\.$/,'$1 sessions read.'],[/^Téléchargement impossible : (.+)$/,'Download failed: $1'],
[/^Votre rôle \((.+)\) ne permet pas cette modification\.$/,'Your role ($1) does not allow this change.'],
[/^Le compte (.+) n’a pas encore de rôle\. Demandez au service RH de vous inviter, puis reconnectez-vous\.$/,'The account $1 has no role yet. Ask the HR department to invite you, then sign in again.'],
[/^Retirer l’accès de (.+) \?$/,'Remove access for $1?']
];
function T(s){if(LANG!=='en'||typeof s!=='string')return s;if(Object.prototype.hasOwnProperty.call(EN,s))return EN[s];for(const [r,t] of RX)if(r.test(s))return s.replace(r,t);return s;}
function applyTheme(){let t=null;try{t=localStorage.getItem('ntb_theme');}catch(e){}if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);else document.documentElement.removeAttribute('data-theme');}
function effTheme(){return document.documentElement.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');}
function prefsBar(){
  const tb=h('button',{class:'pbtn',type:'button',title:effTheme()==='dark'?'Mode clair':'Mode sombre','aria-label':effTheme()==='dark'?'Mode clair':'Mode sombre',onclick:()=>{const n=effTheme()==='dark'?'light':'dark';try{localStorage.setItem('ntb_theme',n);}catch(e){}applyTheme();const d=n==='dark';tb.textContent=d?'☀':'☾';const l=T(d?'Mode clair':'Mode sombre');tb.title=l;tb.setAttribute('aria-label',l);}},effTheme()==='dark'?'☀':'☾');
  const lb=c=>h('button',{class:'pbtn'+(LANG===c.toLowerCase()?' on':''),type:'button',lang:c.toLowerCase(),onclick:()=>{if(LANG===c.toLowerCase())return;try{localStorage.setItem('ntb_lang',c.toLowerCase());}catch(e){}location.reload();}},c);
  return h('div',{class:'prefs'},h('div',{class:'lang',role:'group','aria-label':'Langue'},lb('FR'),lb('EN')),tb);}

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
const COLS=['ed','att','ros','ev','quiz','sign','cyc'];
const WRITE={rh:COLS,formateur:['att','ev','quiz'],head:[],lecture:[]};
const ROLES={rh:'RH',formateur:'Formateur',head:'Head de département',lecture:'Lecture seule'};
const cache={};COLS.forEach(c=>cache[c]={});
let sb=null,user=null,role=null,online=false;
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
}
const dl={save:async({filename,data})=>{const b=data instanceof Blob?data:new Blob([data],{type:'text/plain;charset=utf-8'});
  const u=URL.createObjectURL(b);const a=h('a',{href:u,download:filename});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);}};
function setStatus(m){const e=$('#status');if(!e)return;e.textContent=T(online?'Données partagées en ligne':'Connexion…');}
/* ---------- connexion ---------- */
function authScreen(msg){
  document.body.className='authpage';
  const app=$('#app');app.replaceChildren();
  let mode='in';
  const em=h('input',{type:'email',placeholder:'Adresse e-mail',autocomplete:'email',required:true});
  const pw=h('input',{type:'password',placeholder:'Mot de passe (8 caractères minimum)',autocomplete:'current-password',required:true});
  const err=h('p',{class:'autherr',role:'alert'},msg||'');
  const btn=h('button',{class:'btn big',type:'submit'},'Se connecter');
  const sw=h('button',{class:'linkbtn',type:'button'},'Première connexion ? Créer mon accès');
  const form=h('form',{class:'authcard',onsubmit:async e=>{e.preventDefault();err.textContent='';btn.disabled=true;
    const f=mode==='in'?await sb.auth.signInWithPassword({email:em.value.trim(),password:pw.value}):await sb.auth.signUp({email:em.value.trim(),password:pw.value});
    btn.disabled=false;
    if(f.error){err.textContent=f.error.message==='Invalid login credentials'?T('E-mail ou mot de passe incorrect.'):f.error.message;return;}
    if(mode==='up'&&!f.data.session){err.className='autherr okmsg';err.textContent=T('Compte créé. Confirmez votre adresse via l’e-mail reçu, puis connectez-vous.');return;}
    start();}},
    brandEl('div'),h('h1',null,'Connexion'),h('p',null,'Novarea Textiles Bénin · Ressources Humaines'),em,pw,err,btn,sw);
  sw.onclick=()=>{mode=mode==='in'?'up':'in';btn.textContent=T(mode==='in'?'Se connecter':'Créer mon accès');sw.textContent=T(mode==='in'?'Première connexion ? Créer mon accès':'J’ai déjà un accès');pw.autocomplete=mode==='in'?'current-password':'new-password';};
  app.append(h('div',{class:'authprefs'},prefsBar()),h('div',{class:'authwrap'},form));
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
  document.body.className='role-'+role;
  try{await loadPlans();}catch(e){console.error(e);}
  buildShell();route();await loadDocs();subscribe();
}
async function boot(){
  applyTheme();await whiteLogo();
  const m=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
  sb=m.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
  const s=await sb.auth.getSession();
  if(s.data.session)start();else authScreen();
}
/* ---------- cycles et séances ---------- */
const NOVCYC={id:'nov2026',name:'Novembre 2026',start:'2026-11-02',exclude:[],sessions:[],catalog:{},builtin:true};
const DECCYC={id:'dec2026',name:'Décembre 2026',start:'2026-12-01',exclude:['2026-12-25'],sessions:[],catalog:{},builtin:true};
const Y27CYC={id:'an2027',name:'Année 2027',start:'2027-01-04',exclude:['2027-01-07','2027-01-08','2027-03-09','2027-03-29','2027-05-06','2027-05-17','2027-11-01'],sessions:[],catalog:{},builtin:true};
async function loadPlans(){
  const {data:rows,error}=await sb.from('ntb_plans').select('*').order('sort');
  if(error||!rows||!rows.length)throw new Error('plans');
  const byId={nov2026:NOVCYC,dec2026:DECCYC,an2027:Y27CYC};
  rows.forEach(row=>{const c=byId[row.id];if(!c)return;
    const o=row.data,g=Uint8Array.from(atob(o.grid),x=>x.charCodeAt(0)),src=new Set(o.src);
    c.name=row.name;c.start=row.start_date;c.exclude=row.exclude||[];
    c.catalog={};o.codes.forEach(x=>{c.catalog[x[0]]=[x[1],x[2]];});
    const out=[];for(let day=0;day<o.nd;day++)for(let sl=0;sl<2;sl++)for(let gi=0;gi<10;gi++){const p=(day*20+sl*10+gi)*2;if(g[p]===255)continue;
      out.push([day,sl,GROUPS[gi],o.codes[g[p]][0],o.trainers[g[p+1]],src.has(g[p])?'src':'prop']);}
    c.sessions=out;});
}
function cycles(){
  const l=[NOVCYC,DECCYC,Y27CYC];
  Object.entries(cache.cyc).forEach(([id,c])=>{try{l.push({id,name:c.name,start:c.start,exclude:c.exclude||[],sessions:JSON.parse(c.sessions),catalog:JSON.parse(c.catalog)});}catch(e){}});
  return l;}
const memoDays={};
function daysOf(cyc){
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

/* ---------- rendu ---------- */
let rt=null;
function schedule(){if(rt)return;rt=setTimeout(()=>{rt=null;const a=document.activeElement;
  if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&$('main').contains(a)&&a.type!=='button'){schedule();return;}render();},120);}
function go(v){location.hash=v;}
function render(){
  const c=cyc();ensure(c);
  const side=$('nav.snav');
  if(side)side.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.v===S.view));
  const m=$('main');const sy=window.scrollY;m.replaceChildren(VIEWS[S.view](c));window.scrollTo(0,sy);
  const sel=$('#cycsel');if(sel){sel.replaceChildren(...cycles().map(x=>h('option',{value:x.id,selected:x.id===S.cyc},x.name)));}
}
const MARK='<svg class="mk" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="npg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2F6B3E"/><stop offset=".6" stop-color="#6FAE3E"/><stop offset="1" stop-color="#D4DC3C"/></linearGradient></defs><circle cx="24" cy="24" r="21" fill="none" stroke="url(#npg)" stroke-width="3.2"/><path d="M15.5 29.5a4.6 4.6 0 0 1-.6-9.1 5.6 5.6 0 0 1 5.6-6.6 6.2 6.2 0 0 1 7 0 5.6 5.6 0 0 1 5.6 6.6 4.6 4.6 0 0 1-.6 9.1" fill="none" stroke="#9CC23A" stroke-width="2" stroke-linecap="round"/><path d="M24 21v17M24 29l-4.5-2.2M24 29l4.5-2.2M24 34l-3-1.5M24 34l3-1.5" fill="none" stroke="#7FB13A" stroke-width="2" stroke-linecap="round"/></svg>';
function brandEl(tag,href){const e=h(tag,{class:'lg',role:'img','aria-label':'Novarea Training Platform'});if(href)e.href=href;e.innerHTML=MARK+'<span><b>Novarea</b><b class="pp">Training</b></span>';return e;}
function buildShell(){
  const app=$('#app');app.replaceChildren();
  const ic=p=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.8');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');const q=document.createElementNS('http://www.w3.org/2000/svg','path');q.setAttribute('d',p);s.append(q);return s;};
  const items=NAV.concat(role==='rh'?[['equipe','Équipe','M16 11a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0']]:[]);
  const top=h('header',{class:'ot'},brandEl('a','#accueil'),h('span',{class:'sp'}),
    h('select',{id:'cycsel','aria-label':'Cycle',onchange:e=>{S.cyc=e.target.value;S.day=null;render();}}),prefsBar(),
    h('div',{class:'usr',title:user.email},h('span',{class:'av'},(user.email||'?').slice(0,1).toUpperCase()),h('div',null,h('b',null,ROLES[role]),h('small',null,(user.email||'').split('@')[0]))),
    h('button',{class:'gout',onclick:async()=>{await sb.auth.signOut();location.reload();}},'Quitter'));
  const nav=h('nav',{class:'snav','aria-label':'Navigation'},...items.map(([v,l,p])=>h('a',{href:'#'+v,'data-v':v,title:l},ic(p),h('span',null,l))));
  const foot=h('footer',{class:'foot'},
      h('div',{class:'fcol'},h('div',{class:'flabel on'},'● BÉNIN'),h('div',{class:'faddr'},'Villa n° 28 — Villas Fadoul, Quartier Haie Vive — Cocotiers, Cotonou, Bénin')),
      h('div',{class:'fcol'},h('div',{class:'flabel'},'● PLATEFORME'),h('div',{class:'faddr'},h('span',{id:'status'},''))),
      h('div',{class:'fcol fcontact'},h('div',{class:'flabel'},'CONTACT'),h('div',{class:'faddr'},'info@novarea-textiles.com'),h('a',{class:'flink',href:'https://www.novarea-textiles.com',target:'_blank',rel:'noopener'},'www.novarea-textiles.com')));
  app.append(top,h('div',{class:'body2'},nav,h('div',{class:'col'},h('main',{id:'main'}),foot)));
  setStatus();
}
function route(){const v=(location.hash||'#accueil').slice(1);S.view=VIEWS[v]?v:'accueil';const m=$('main');if(m){m.classList.add('enter');clearTimeout(route.t);route.t=setTimeout(()=>m.classList.remove('enter'),900);}render();window.scrollTo({top:0});}

/* ---------- composants ---------- */
function head(t,s){return h('section',{class:'hero'},h('h1',null,t),h('p',{class:'sub'},s));}
function dayPicker(c,onch){const ds=daysOf(c);
  return h('label',null,'Date',h('select',{onchange:e=>{S.day=+e.target.value;onch&&onch();render();}},ds.map((d,i)=>h('option',{value:i,selected:i===S.day},dateLabel(d,true)))));}
function sel(label,opts,cur,on){return h('label',null,label,h('select',{onchange:e=>on(e.target.value)},opts.map(o=>{const v=Array.isArray(o)?o[0]:o,t=Array.isArray(o)?o[1]:o;return h('option',{value:v,selected:String(v)===String(cur)},t);})));}
function slotCell(s,conf){return h('div',{class:'slot tr-'+s.track+(s.off?' off':'')+(conf?' conf':'')},
  h('div',null,h('span',{class:'code'},s.code),' ',s.kind==='prop'?h('span',{class:'pill warn',title:'Contenu proposé par les RH, en attente de validation'},'à valider'):null,s.edited?h('span',{class:'pill lime'},'modifié'):null),
  h('div',{class:'ttl'},s.title),h('div',null,s.trainer));}
function overlay(content){const o=h('div',{class:'ov',onclick:e=>{if(e.target===o)o.remove();}},h('div',{class:'dlg',role:'dialog','aria-modal':'true'},content));document.body.append(o);return o;}
async function savePng(canvas,name){
  if(!dl){toast('Téléchargement indisponible ici.');return;}
  canvas.toBlob(async b=>{try{await dl.save({filename:name,data:b});toast('Image enregistrée.');}catch(e){if(!e||e.code!=='declined')toast('Téléchargement impossible : '+(e&&e.code||'erreur'));}},'image/png');}
async function saveText(name,txt){if(!dl){toast('Téléchargement indisponible ici.');return;}try{await dl.save({filename:name,data:txt});toast('Fichier enregistré.');}catch(e){if(!e||e.code!=='declined')toast('Téléchargement impossible.');}}
async function copy(t){try{await navigator.clipboard.writeText(t);toast('Copié.');}catch(e){toast('Copie refusée par le navigateur.');}}
function roster(g){const r=cache.ros[GID[g]];return r&&r.names?r.names.split('\n').map(x=>x.trim()).filter(Boolean):[];}

/* ---------- ACCUEIL ---------- */
function vAccueil(c){
  const list=sessionsOf(c);const ds=daysOf(c);
  const src=list.filter(s=>s.kind==='src').length;
  const att=Object.entries(cache.att).filter(([k])=>k.startsWith(c.id+'_'));
  let pres=0,tot=0;att.forEach(([,a])=>(a.rows||[]).forEach(r=>{tot++;if(r.p)pres++;}));
  const ev=Object.entries(cache.ev).filter(([k])=>k.startsWith(c.id+'_'));
  const day=list.filter(s=>s.day===S.day);const conf=conflicts(list);
  return h('div',null,head('Programme de formation','Cycle '+T(c.name)+' : '+ds.length+' jours, '+list.length+' séances, 10 groupes, de 12h00 à 15h30.'),
    h('div',{class:'tiles'},
      tile(list.length,'séances planifiées'),tile(src,'séances sourcées sur un document réel'),tile(list.length-src,'séances proposées par les RH, à valider'),
      tile(conf.size?conf.size:0,'conflits de formateur'),tile(list.filter(s=>s.trainer==='À confirmer').length,'séances sans formateur confirmé'),tile(att.length,'feuilles de présence saisies'),tile(tot?Math.round(100*pres/tot)+' %':'—','taux de présence saisi'),tile(ev.length,'évaluations en cours')),
    h('div',{class:'bar'},dayPicker(c),h('button',{class:'btn',onclick:()=>{S.pview='jour';go('planning');}},'Ouvrir le planning'),h('button',{class:'btn ghost',onclick:()=>{S.wa=S.day;go('whatsapp');}},'Image WhatsApp du jour')),
    h('h2',null,dateLabel(ds[S.day])),
    dayTable(day,conf),
    h('p',{class:'sub',style:'margin-top:18px'},'Novembre : plan validé (fichier des 420 séances). Décembre : calendrier du plan détaillé du 8 décembre. 2027 : plan v0.1 du 16 décembre 2026 (5 030 séances, 4 janv.–31 déc., projet soumis à validation) ; les formateurs ne figurent pas dans ce calendrier pour la production, la qualité et les RH (« À confirmer »), à renseigner avec le bouton Modifier du Planning. Les présences, quiz, évaluations et plaques sont enregistrés dans la base partagée de la plateforme.'));}
function tile(n,l){return h('div',{class:'tile'},h('b',null,n),h('span',null,l));}
function dayTable(day,conf){
  return h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,h('th',null,'Groupe'),h('th',null,'Salle'),h('th',null,SLOTS[0]),h('th',null,SLOTS[1]))),
    h('tbody',null,GROUPS.map(g=>{const a=day.find(s=>s.group===g&&s.slot===0),b=day.find(s=>s.group===g&&s.slot===1);
      return h('tr',null,h('td',null,h('b',null,g)),h('td',{class:'ttl'},ROOMS[g]),h('td',null,a?slotCell(a,conf.has(a.key)):'—'),h('td',null,b?slotCell(b,conf.has(b.key)):'—'));}))));}

/* ---------- PLANNING ---------- */
function vPlanning(c){
  const list=sessionsOf(c);const conf=conflicts(list);const ds=daysOf(c);
  const trainers=[...new Set(list.map(s=>s.trainer))].sort();if(!S.trainer)S.trainer=trainers[0];
  const bar=h('div',{class:'bar'},
    h('div',{class:'seg',role:'tablist'},['jour','groupe','formateur'].map(v=>h('button',{class:S.pview===v?'on':'',onclick:()=>{S.pview=v;render();}},'Par '+v))),
    S.pview==='jour'?dayPicker(c):null,
    S.pview==='groupe'?sel('Groupe',GROUPS,S.group,v=>{S.group=v;render();}):null,
    S.pview==='formateur'?sel('Formateur',trainers,S.trainer,v=>{S.trainer=v;render();}):null,
    h('button',{class:'btn ghost',onclick:()=>importDlg(c)},'Importer un planning'),
    h('button',{class:'btn ghost',onclick:()=>exportCsv(c,list)},'Exporter en CSV'));
  let body;
  if(S.pview==='jour'){
    const day=list.filter(s=>s.day===S.day);
    body=h('div',{class:'tw'},h('table',null,h('thead',null,h('tr',null,h('th',null,'Groupe'),h('th',null,'Salle'),h('th',null,SLOTS[0]),h('th',null,SLOTS[1]))),
      h('tbody',null,GROUPS.map(g=>h('tr',null,h('td',null,h('b',null,g)),h('td',{class:'ttl'},ROOMS[g]),...[0,1].map(sl=>{const s=day.find(x=>x.group===g&&x.slot===sl);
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
    h('label',null,'Formateur',h('select',{onchange:e=>tr=e.target.value},trs.map(x=>h('option',{value:x,selected:x===tr},x)))),
    h('label',{style:'flex-direction:row;gap:8px;align-items:center'},h('input',{type:'checkbox',checked:off,onchange:e=>off=e.target.checked}),'Séance annulée'),
    h('div',{class:'row'},h('button',{class:'btn',onclick:()=>{const orig=c.sessions.find(r=>r[0]===s.day&&r[1]===s.slot&&r[2]===s.group);
      const same=code===orig[3]&&tr===orig[4]&&!off;if(same)del('ed',s.key);else save('ed',s.key,{code,trainer:tr,off});o.remove();toast('Séance mise à jour.');}},'Enregistrer'),
      h('button',{class:'btn ghost',onclick:()=>{del('ed',s.key);o.remove();toast('Séance rétablie.');}},'Rétablir l\'original'),h('button',{class:'btn ghost',onclick:()=>o.remove()},'Fermer'))]);}
function exportCsv(c,list){const ds=daysOf(c);const q=x=>'"'+String(x).replace(/"/g,'""')+'"';
  const rows=[['date','creneau','groupe','salle','code','titre','formateur','statut']].concat(list.sort((a,b)=>a.day-b.day||a.slot-b.slot).map(s=>[ds[s.day],SLOTS[s.slot],s.group,ROOMS[s.group],s.code,s.title,s.trainer,s.off?'annulée':(s.kind==='prop'?'à valider':'validée')]));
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
      h('span',{class:'mute'},'Source : le Daily Manpower Report. Aucun nom n\'est préchargé.'))));}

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
        h('div',{class:'ttl'},[...m.trainers].join(', ')+' · '+m.n+' séances · '+[...m.groups].length+' groupes'),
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
function vEval(c){
  const list=sessionsOf(c);const ds=daysOf(c);
  const evDays=[...new Set(list.filter(s=>s.track==='EVAL').map(s=>s.day))].sort((a,b)=>a-b);
  if(!evDays.length)return h('div',null,head('Évaluations',''),h('div',{class:'note'},'Ce cycle ne contient pas de séance d\'évaluation.'));
  if(S.evday==null||!evDays.includes(S.evday))S.evday=evDays[0];
  const exam=list.filter(s=>s.track==='EVAL'&&s.day===S.evday&&s.group===S.group);
  const key=c.id+'_'+S.evday+'_'+GID[S.group];const ev=cache.ev[key]||{rows:[]};
  const names=roster(S.group);const exp=S.group==='Expatriés';
  const fresh=()=>names.map(n=>{const e=cache.ev[key];return e&&e.rows&&e.rows.find(r=>r.n===n)||{n,m:null,g:null,c:null};});
  const rows=fresh();
  const upd=(n,patch)=>save('ev',key,{rows:fresh().map(r=>r.n===n?{...r,...patch}:r)});
  const status=r=>{if(r.m==null||(!exp&&r.c==null)||(!exp&&r.g==null)||(exp&&r.g==null))return null;
    const okM=r.m>=7&&r.g==='ok';const okC=exp?true:r.c>=7;return okM&&okC;};
  const done=rows.filter(r=>status(r)!==null);const val=rows.filter(r=>status(r)===true),rat=rows.filter(r=>status(r)===false);
  const num=(r,f,lab)=>h('select',{'aria-label':lab+' '+r.n,onchange:e=>upd(r.n,{[f]:e.target.value===''?null:+e.target.value})},[h('option',{value:''},'—'),...Array.from({length:11},(_,v)=>h('option',{value:v,selected:r[f]===v},v+' / 10'))]);
  const lm=exp?'Compréhension':'Métier',lg=exp?'Entretien':'Geste au poste',lc='Tronc commun';
  return h('div',null,head('Évaluations orales','Dix énoncés VRAI ou FAUX, 7 sur 10 pour réussir. Pour le métier, 7/10 avec un geste « à revoir » ne vaut pas validation.'),
    h('div',{class:'bar'},sel('Journée',evDays.map(d=>[d,dateLabel(ds[d],true)]),S.evday,v=>{S.evday=+v;render();}),sel('Groupe',GROUPS,S.group,v=>{S.group=v;render();})),
    h('div',{class:'row',style:'margin-bottom:10px'},h('span',{class:'ttl'},'Examinateurs : '),...[...new Set(exam.map(s=>s.trainer))].map(t=>h('span',{class:'pill'},t)),exam.length?null:h('span',{class:'mute'},'aucune séance d\'évaluation pour ce groupe ce jour-là')),
    names.length?h('div',null,
      h('div',{class:'row',style:'margin-bottom:10px'},h('span',{class:'pill ok'},val.length+' validés'),h('span',{class:'pill bad'},rat.length+' à rattraper'),h('span',{class:'pill'},(rows.length-done.length)+' à saisir'),
        rat.length?h('button',{class:'btn ghost sm',onclick:()=>copy('Rattrapage '+S.group+' — évaluation du '+dateLabel(ds[S.evday])+'\n'+rat.map(r=>'- '+r.n).join('\n'))},'Copier la liste de rattrapage'):null),
      h('div',{class:'tw'},h('table',{class:'who'},h('thead',null,h('tr',null,h('th',null,'Nom'),h('th',null,lm),h('th',null,lg),exp?null:h('th',null,lc),h('th',null,'Résultat'))),
        h('tbody',null,rows.map(r=>{const st=status(r);return h('tr',null,h('td',null,r.n),h('td',null,num(r,'m',lm)),
          h('td',null,h('select',{'aria-label':lg+' '+r.n,onchange:e=>upd(r.n,{g:e.target.value||null})},[h('option',{value:''},'—'),h('option',{value:'ok',selected:r.g==='ok'},'Acquis'),h('option',{value:'rev',selected:r.g==='rev'},'À revoir')])),
          exp?null:h('td',null,num(r,'c',lc)),h('td',null,st===null?h('span',{class:'mute'},'—'):h('span',{class:'pill '+(st?'ok':'bad')},st?'Validé':'À rattraper')));})))))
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
  pill:{Store:'Magasins RMWH / FGWH',Cutting:'Big Canteen',B4:'Small Canteen',B6:'Training Room',line:'Sur la ligne'},grp:{}}};
const WA_COL={QC:'#E3F0C6',QD:'#E3F0C6',QU:'#E3F0C6',STORE:'#DAE8F5',CUT:'#E6DDF3',NURSE:'#DAE7F6',PROD:'#FFEEC0',['5S']:'#FDF5DB',HR:'#D9D1E8',ENG:'#E6DDF3',FR:'#F5DAE6',HSE:'#F8DAD5',CTPAT:'#D9EEE6',WRAP:'#E9E2D4',POLY:'#EBDDC9',RATT:'#DDE3EC','ÉVAL':'#DDE3EC'};
function waTitle(s){return (LANG==='en'&&TEN[s.code])||s.title;}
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
  rows.forEach(r=>{t+='\n*'+r.g+'* ('+r.room+')\n';if(r.a)t+=(en?'12:00 : ':'12h00 : ')+r.a.code+' — '+waTitle(r.a)+' ('+r.a.trainer+')\n';if(r.b)t+=(en?'1:45 pm : ':'13h45 : ')+r.b.code+' — '+waTitle(r.b)+' ('+r.b.trainer+')\n';});return t;}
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
  const body=h('div',{class:'panel'},'Chargement…');box.append(body);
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

const VIEWS={equipe:()=>vEquipe(),accueil:vAccueil,planning:vPlanning,presence:vPresence,supports:vSupports,evaluations:vEval,signaletique:vSign,whatsapp:vWa};
window.addEventListener('hashchange',route);
boot();
})();
