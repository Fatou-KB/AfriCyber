/* CURSEUR PERSONNALISÉ */

// On récupère les deux éléments HTML du curseur
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');

// Position actuelle de la souris
let mx = 0, my = 0;
// Position actuelle de l'anneau (légèrement en retard)
let rx = 0, ry = 0;

// À chaque mouvement de souris, on met à jour la position du point
document.addEventListener('mousemove', function(e) {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

// L'anneau suit la souris avec un léger retard
function animerAnneau() {
  rx += (mx - rx) * 0.12; // se rapproche de 12% de la distance à chaque frame
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animerAnneau); // boucle infinie à 60fps
}
animerAnneau(); // on démarre la boucle


/* ANIMATION DES PARTICULES — SECTION HERO */

const heroCanvas = document.getElementById('hero-canvas');
const ctx        = heroCanvas.getContext('2d'); 

// On adapte la taille du canvas à l'écran
let W, H;
function ajusterTailleHero() {
  W = heroCanvas.width  = window.innerWidth;
  H = heroCanvas.height = heroCanvas.parentElement.clientHeight;
}
ajusterTailleHero();
window.addEventListener('resize', ajusterTailleHero); // re-adapte si on redimensionne

// On crée 90 particules avec des positions et vitesses aléatoires
const particules = [];
for (let i = 0; i < 90; i++) {
  particules.push({
    x:     Math.random() * 1920,          
    y:     Math.random() * 900,          
    vx:    (Math.random() - 0.5) * 0.35, 
    vy:    (Math.random() - 0.5) * 0.35,
    r:     Math.random() * 1.8 + 0.5,   
    color: Math.random() > 0.6 ? 'rgba(201,168,76,' : 'rgba(0,229,255,'
  });
}

function dessinerHero() {
  ctx.clearRect(0, 0, W, H); // efface le canvas avant de redessiner

  // On trace des lignes entre les particules proches
  for (let i = 0; i < particules.length; i++) {
    for (let j = i + 1; j < particules.length; j++) {
      const dx   = particules[i].x - particules[j].x;
      const dy   = particules[i].y - particules[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy); // distance entre les deux points

      if (dist < 160) { // on trace seulement si moins de 160px de distance
        ctx.beginPath();
        ctx.moveTo(particules[i].x, particules[i].y);
        ctx.lineTo(particules[j].x, particules[j].y);
        // La ligne est d'autant plus transparente que les points sont éloignés
        ctx.strokeStyle = `rgba(201,168,76,${0.08 * (1 - dist / 160)})`;
        ctx.lineWidth   = 0.8;
        ctx.stroke();
      }
    }
  }

  // On dessine chaque particule et on la déplace
  particules.forEach(function(p) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); // cercle
    ctx.fillStyle = p.color + '0.7)';
    ctx.fill();

    // Déplacement
    p.x += p.vx;
    p.y += p.vy;

    // Si la particule sort de l'écran, elle réapparaît de l'autre côté
    if (p.x < 0) p.x = W;
    if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H;
    if (p.y > H) p.y = 0;
  });

  requestAnimationFrame(dessinerHero); // on redessine à la prochaine frame
}
dessinerHero(); // on lance la boucle d'animation


/* ANIMATION DU CANVAS 5G */

const canvas5G = document.getElementById('fiveg-canvas');
const ctx5G    = canvas5G.getContext('2d');

function ajusterTaille5G() {
  canvas5G.width  = canvas5G.parentElement.clientWidth;
  canvas5G.height = canvas5G.parentElement.clientHeight;
}
ajusterTaille5G();
window.addEventListener('resize', ajusterTaille5G);

let angle = 0; // angle de rotation des noeuds

function dessiner5G() {
  const w  = canvas5G.width;
  const h  = canvas5G.height;
  const cx = w / 2; 
  const cy = h / 2; 

  ctx5G.clearRect(0, 0, w, h);

  // Anneaux qui pulsent autour du centre
  for (let i = 1; i <= 5; i++) {
    const rayon = i * 45 + Math.sin(angle * 0.8 + i) * 12; // rayon qui oscille
    const alpha = 0.05 + 0.03 * Math.sin(angle + i);
    ctx5G.beginPath();
    ctx5G.arc(cx, cy, rayon, 0, Math.PI * 2);
    ctx5G.strokeStyle = `rgba(0,229,255,${alpha * 3})`;
    ctx5G.lineWidth   = 1;
    ctx5G.stroke();
  }

  // 8 noeuds qui tournent en orbite autour du centre
  const nbNoeuds = 8;
  for (let i = 0; i < nbNoeuds; i++) {
    // Angle de chaque noeud (régulièrement espacés + rotation globale)
    const a  = angle * 0.6 + (i / nbNoeuds) * Math.PI * 2;
    const r  = 110; // rayon de l'orbite
    const nx = cx + Math.cos(a) * r; // position X du noeud
    const ny = cy + Math.sin(a) * r; // position Y du noeud

    // Ligne entre le centre et le noeud
    ctx5G.beginPath();
    ctx5G.moveTo(cx, cy);
    ctx5G.lineTo(nx, ny);
    ctx5G.strokeStyle = 'rgba(201,168,76,0.18)';
    ctx5G.lineWidth   = 1;
    ctx5G.stroke();

    // Le noeud (petit cercle cyan)
    ctx5G.beginPath();
    ctx5G.arc(nx, ny, 4, 0, Math.PI * 2);
    ctx5G.fillStyle = 'rgba(0,229,255,0.9)';
    ctx5G.fill();
  }

  // Noeud central (cercle doré avec label "5G")
  ctx5G.beginPath();
  ctx5G.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx5G.fillStyle = 'rgba(201,168,76,0.15)';
  ctx5G.fill();

  ctx5G.beginPath();
  ctx5G.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx5G.strokeStyle = 'rgba(201,168,76,0.8)';
  ctx5G.lineWidth   = 2;
  ctx5G.stroke();

  // Texte "5G" au centre
  ctx5G.fillStyle    = 'rgba(201,168,76,1)';
  ctx5G.font         = 'bold 14px Orbitron,monospace';
  ctx5G.textAlign    = 'center';
  ctx5G.textBaseline = 'middle';
  ctx5G.fillText('5G', cx, cy);

  angle += 0.018; // on incrémente l'angle pour faire tourner
  requestAnimationFrame(dessiner5G);
}
dessiner5G();


/* ANIMATIONS AU SCROLL avec IntersectionObserver */

// On crée un "observateur" qui surveille les éléments
const observateur = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {        // si l'élément est visible
      entry.target.classList.add('visible'); // on ajoute la classe
    }
  });
}, { threshold: 0.15 }); // se déclenche quand 15% de l'élément est visible

// On applique l'observateur à tous ces éléments
document.querySelectorAll('.timeline-item, .mm-card, .threat-card, .sol-card')
  .forEach(function(el) {
    observateur.observe(el);
  });


/* COMPTEURS ANIMÉS  */

const compteurs = document.querySelectorAll('.stat-num[data-target]');

const observateurCompteurs = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      const el     = entry.target;
      const cible  = Number(el.getAttribute('data-target')); // valeur finale
      const suffix = el.querySelector('span') ? el.querySelector('span').textContent : '';
      const prefix = el.textContent.startsWith('~') ? '~' : '';

      let valeur = 0;
      const pas  = cible / 60; // on divise en 60 étapes

      // On incrémente toutes les 20ms
      const timer = setInterval(function() {
        valeur = Math.min(valeur + pas, cible);
        el.innerHTML = prefix + Math.floor(valeur) + '<span>' + suffix + '</span>';
        if (valeur >= cible) clearInterval(timer); // on arrête quand on atteint la cible
      }, 20);

      observateurCompteurs.unobserve(el); // on arrête d'observer cet élément
    }
  });
}, { threshold: 0.5 });

compteurs.forEach(function(c) { observateurCompteurs.observe(c); });


/* QUIZ INTERACTIF */

// Tableau contenant toutes les questions du quiz
const questions = [
  {
    q: "Qu'est-ce que le 'SIM Swapping' ?",
    opts: [
      "Un type de réseau 5G",
      "Usurpation d'un numéro de téléphone pour accéder aux comptes",
      "Un protocole de chiffrement",
      "Une technologie IoT"
    ],
    correct: 1,
    explain: "Le SIM Swapping consiste à transférer frauduleusement un numéro de téléphone vers une nouvelle SIM pour intercepter les codes 2FA et vider des comptes bancaires."
  },
  {
    q: "Quelle organisation gère les incidents de cybersécurité au Sénégal ?",
    opts: ["Interpol Sénégal", "CERT-SN", "Orange Sécurité", "UEMOA Cyber"],
    correct: 1,
    explain: "Le CERT-SN (Computer Emergency Response Team du Sénégal) est l'organisme officiel chargé de surveiller et coordonner les réponses aux cyberincidents au Sénégal."
  },
  {
    q: "Quelle génération de réseau mobile a déclenché la révolution du Mobile Money en Afrique ?",
    opts: ["2G", "3G", "4G LTE", "5G"],
    correct: 2,
    explain: "La 4G LTE a permis une connectivité suffisamment rapide et fiable pour propulser les applications de Mobile Money comme Wave et Orange Money à grande échelle."
  },
  {
    q: "Qu'est-ce que le protocole SS7 ?",
    opts: [
      "Standard de chiffrement 5G",
      "Protocole de signalisation des réseaux téléphoniques, avec des failles de sécurité connues",
      "Un antivirus mobile",
      "Un standard Wi-Fi"
    ],
    correct: 1,
    explain: "SS7 est un protocole télécom des années 70 encore utilisé. Ses failles permettent d'intercepter des SMS, localiser des utilisateurs et détourner des appels."
  },
  {
    q: "Quelle est la première licorne africaine du secteur fintech, basée au Sénégal ?",
    opts: ["Orange Money", "Flutterwave", "Wave", "MTN MoMo"],
    correct: 2,
    explain: "Wave a atteint le statut de licorne (valeur > 1 milliard $) en 2021, devenant la première licorne sénégalaise grâce à son modèle à frais ultra-réduits."
  },
  {
    q: "Quelle est la latence théorique maximale de la 5G ?",
    opts: ["100ms", "50ms", "10ms", "1ms"],
    correct: 3,
    explain: "La 5G promet une latence de seulement 1 milliseconde (contre 30-50ms pour la 4G), ce qui ouvre la voie aux véhicules autonomes et à la chirurgie à distance."
  }
];

// Variables d'état du quiz
let questionActuelle = 0;   
let score            = 0; 
let aRepondu         = false; 

// Affiche la question courante
function afficherQuestion() {
  const q = questions[questionActuelle];

  // Met à jour le numéro de question
  document.getElementById('quizNum').textContent = 'QUESTION ' + (questionActuelle + 1) + ' / ' + questions.length;

  // Affiche le texte de la question
  document.getElementById('quizQ').textContent = q.q;

  // Réinitialise le feedback et cache le bouton "suivant"
  document.getElementById('quizFeedback').textContent = '';
  document.getElementById('quizNext').style.display   = 'none';

  // Met à jour la barre de progression
  const progression = (questionActuelle / questions.length) * 100;
  document.getElementById('quizProgress').style.width = progression + '%';

  aRepondu = false;

  // Crée les boutons de réponse dynamiquement
  const zoneOptions = document.getElementById('quizOpts');
  zoneOptions.innerHTML = ''; // on vide la zone

  q.opts.forEach(function(option, index) {
    const bouton       = document.createElement('button');
    bouton.className   = 'quiz-opt';
    bouton.textContent = option;
    bouton.onclick     = function() { verifierReponse(index, bouton); };
    zoneOptions.appendChild(bouton);
  });
}

// Vérifie si la réponse choisie est correcte
function verifierReponse(indexChoisi, boutonChoisi) {
  if (aRepondu) return;
  aRepondu = true;

  const q         = questions[questionActuelle];
  const allBtns   = document.querySelectorAll('.quiz-opt');
  const feedback  = document.getElementById('quizFeedback');

  // On désactive tous les boutons
  allBtns.forEach(function(b) { b.style.pointerEvents = 'none'; });

  if (indexChoisi === q.correct) {
    // Bonne réponse
    boutonChoisi.classList.add('correct');
    feedback.textContent = '✅ Correct ! ' + q.explain;
    feedback.style.color = 'var(--green)';
    score++;
  } else {
    // Mauvaise réponse
    boutonChoisi.classList.add('wrong');
    allBtns[q.correct].classList.add('correct');
    feedback.textContent = '❌ ' + q.explain;
    feedback.style.color = 'var(--red)';
  }

  // On affiche le bouton "Question suivante"
  document.getElementById('quizNext').style.display = 'inline-block';
}

// Passe à la question suivante 
function nextQuestion() {
  questionActuelle++;
  if (questionActuelle < questions.length) {
    afficherQuestion(); 
  } else {
    afficherResultat();
  }
}

// Affiche le résultat final
function afficherResultat() {
  document.getElementById('quizProgress').style.width = '100%';
  document.getElementById('quizMain').style.display   = 'none';

  const zoneResultat = document.getElementById('quizResult');
  zoneResultat.style.display = 'block';

  // Affiche le score
  document.getElementById('resultScore').textContent = score + '/' + questions.length;

  const messages = [
    "Continue à apprendre, la cybersécurité n'a pas de secret devant la persévérance ! 💪",
    "Bonne base ! Explore encore les protocoles réseaux et les menaces africaines. 📡",
    "Très bien ! Tu maîtrises les fondamentaux de la cybersécurité africaine. 🔐",
    "Excellent ! Tu as l'étoffe d'un expert en cybersécurité africaine ! 🏆"
  ];

  let niveau = 0;
  if (score <= 1) niveau = 0;
  else if (score <= 3) niveau = 1;
  else if (score <= 5) niveau = 2;
  else niveau = 3;

  document.getElementById('resultMsg').textContent = messages[niveau];
}

function restartQuiz() {
  questionActuelle = 0;
  score            = 0;
  document.getElementById('quizMain').style.display   = 'block';
  document.getElementById('quizResult').style.display = 'none';
  afficherQuestion();
}

afficherQuestion();
