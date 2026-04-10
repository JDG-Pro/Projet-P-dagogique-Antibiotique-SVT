const QUESTIONS = [
  { q: "Qu’est-ce qu’un antibiotique ?", opts: ["Une molécule qui détruit spécifiquement les virus", "Une molécule qui tue ou bloque la multiplication des bactéries", "Une molécule qui stimule le système immunitaire", "Une molécule qui détruit toutes les cellules de l’organisme"], correct: 1, expl: "Les antibiotiques agissent sur les bactéries, pas sur les virus." },
  { q: "Pourquoi les antibiotiques sont-ils inefficaces contre la grippe ?", opts: ["Parce que la grippe est due à un virus", "Parce que la dose d’antibiotique est trop faible", "Parce que les globules blancs les inactivent", "Parce que la grippe touche seulement les enfants"], correct: 0, expl: "La grippe est une infection virale : l’antibiotique ne vise pas la bonne cible." },
  { q: "Les bactéries sont des cellules…", opts: ["eucaryotes avec noyau", "procaryotes sans noyau", "non vivantes", "uniquement présentes dans le sang"], correct: 1, expl: "Les bactéries sont des procaryotes : leur ADN est libre dans le cytoplasme." },
  { q: "Dans une population de bactéries, les mutations…", opts: ["sont toutes provoquées par les antibiotiques", "apparaissent de manière spontanée et aléatoire lors de la réplication de l’ADN", "apparaissent uniquement chez les bactéries pathogènes", "sont toutes défavorables"], correct: 1, expl: "Les mutations sont spontanées et aléatoires ; certaines peuvent conférer une résistance." },
  { q: "La variation génétique dans une population de bactéries correspond au fait que…", opts: ["toutes les bactéries sont identiques", "certaines bactéries possèdent des gènes ou allèles différents des autres", "les bactéries changent de couleur", "il n’y a jamais de mutation"], correct: 1, expl: "La variation génétique vient de mutations ou d’échanges de gènes entre bactéries." },
  { q: "Que se passe-t-il lorsqu’on applique un antibiotique sur une population de bactéries ?", opts: ["Toutes les bactéries disparaissent définitivement", "Seules les bactéries résistantes survivent et se multiplient", "Les bactéries sensibles deviennent toutes résistantes d’un coup", "Les bactéries se transforment en virus"], correct: 1, expl: "L’antibiotique tue les sensibles, les résistantes survivent et sont sélectionnées." },
  { q: "L’antibiotique crée-t-il les bactéries résistantes ?", opts: ["Oui, il provoque la mutation précise qui rend résistante", "Non, il sélectionne des mutants résistants déjà présents", "Oui, en changeant l’ADN de toutes les bactéries", "Non, il rend toutes les bactéries sensibles"], correct: 1, expl: "Les mutants résistants existaient déjà : l’antibiotique exerce une pression de sélection." },
  { q: "On parle de bactérie résistante à un antibiotique lorsque…", opts: ["elle est détruite par une dose très faible", "elle n’est plus détruite par les doses habituelles de cet antibiotique", "elle est visible au microscope", "elle vit uniquement dans l’intestin"], correct: 1, expl: "Une souche résistante n’est plus éliminée par la dose thérapeutique classique." },
  { q: "Une bactérie multirésistante est…", opts: ["résistante à un seul antibiotique", "résistante à plusieurs antibiotiques de familles différentes", "forcément plus grosse au microscope", "forcément non pathogène"], correct: 1, expl: "Les multirésistances compliquent fortement la prise en charge des infections." },
  { q: "Qu’est-ce qu’un plasmide ?", opts: ["Un virus qui infecte les bactéries", "Un petit ADN circulaire pouvant porter des gènes de résistance", "Une protéine de la paroi bactérienne", "Un organite de la cellule eucaryote"], correct: 1, expl: "Les plasmides peuvent être échangés entre bactéries lors du transfert horizontal." },
  { q: "Le transfert horizontal de gènes de résistance signifie que…", opts: ["les gènes se transmettent uniquement de parents à descendants", "les gènes se transmettent entre bactéries d’une même génération", "les gènes passent de l’Homme aux bactéries", "les gènes disparaissent"], correct: 1, expl: "Le transfert horizontal permet à une bactérie d’acquérir rapidement une résistance." },
  { q: "Quel est le rôle d’un antibiogramme ?", opts: ["Mesurer la température d’un patient", "Déterminer la sensibilité d’une souche bactérienne à différents antibiotiques", "Tester l’efficacité des vaccins", "Compter les globules blancs"], correct: 1, expl: "L’antibiogramme guide le choix de l’antibiotique le plus adapté." },
  { q: "Sur un antibiogramme, un halo d’inhibition large autour d’un disque signifie que la bactérie est…", opts: ["résistante à l’antibiotique", "sensible à l’antibiotique", "un virus", "en train de muter"], correct: 1, expl: "Plus le halo est large, plus l’antibiotique est efficace sur cette souche." },
  { q: "Sur un antibiogramme, l’absence de halo signifie que la bactérie est…", opts: ["sensible à l’antibiotique", "résistante à l’antibiotique testé", "forcément non pathogène", "morte avant le test"], correct: 1, expl: "Des colonies jusqu’au disque montrent que l’antibiotique n’empêche pas la croissance." },
  { q: "La CMI (concentration minimale inhibitrice) est…", opts: ["la concentration maximale supportée par le patient", "la plus faible concentration d’antibiotique qui empêche la croissance visible d’une bactérie", "la dose quotidienne d’un médicament", "la concentration en globules blancs"], correct: 1, expl: "La CMI est utilisée pour choisir une dose efficace sans excès." },
  { q: "Pourquoi un traitement antibiotique ne doit-il pas être arrêté trop tôt ?", opts: ["Pour éviter de gaspiller le médicament", "Pour ne pas favoriser la sélection de bactéries résistantes et la rechute", "Parce que l’antibiotique devient toxique", "Pour habituer l’organisme au médicament"], correct: 1, expl: "Arrêter trop tôt laisse survivre les bactéries les plus résistantes, qui se multiplient." },
  { q: "Prendre des antibiotiques en automédication (sans avis médical)…", opts: ["n’a aucune conséquence", "peut favoriser l’antibiorésistance et masquer les vrais symptômes", "renforce à coup sûr le système immunitaire", "protège contre tous les microbes"], correct: 1, expl: "Un mauvais choix d’antibiotique ou une mauvaise durée augmentent le risque de résistances." },
  { q: "Que signifie « antibiotique à large spectre » ?", opts: ["Il agit sur un petit nombre de bactéries", "Il agit sur de nombreux types de bactéries différentes", "Il n’agit que sur les virus", "Il ne présente aucun effet secondaire"], correct: 1, expl: "On privilégie un spectre étroit dès que possible pour moins perturber le microbiote." },
  { q: "L’usage massif d’antibiotiques en élevage…", opts: ["n’a aucun lien avec l’antibiorésistance", "peut sélectionner des bactéries résistantes transmissibles à l’Homme", "protège les animaux sans risque", "détruit tous les microbes du sol"], correct: 1, expl: "Les pratiques vétérinaires influencent la fréquence de bactéries résistantes dans l’environnement." },
  { q: "Quel rôle joue le microbiote intestinal ?", opts: ["Aucun, il est inutile", "Il aide à la digestion, produit certaines vitamines et limite l’installation de pathogènes", "Il provoque systématiquement des maladies", "Il remplace les globules blancs"], correct: 1, expl: "Le microbiote est un partenaire indispensable de la digestion et de l’immunité." },
  { q: "Une dysbiose correspond à…", opts: ["un microbiote équilibré", "un déséquilibre du microbiote, souvent après antibiotiques", "la disparition totale des bactéries", "une infection virale"], correct: 1, expl: "Une dysbiose peut entraîner diarrhées, mycoses, augmentation de pathogènes opportunistes." },
  { q: "Les antibiotiques peuvent favoriser certaines mycoses (champignons) car…", opts: ["ils tuent les champignons", "ils détruisent la flore bactérienne protectrice", "ils stimulent la division des champignons", "ils augmentent la température corporelle"], correct: 1, expl: "En détruisant la flore bactérienne, on laisse plus de place aux champignons." },
  { q: "Le microbiote d’un individu dépend notamment…", opts: ["uniquement de son patrimoine génétique", "de la naissance, de l’alimentation et des traitements antibiotiques reçus", "du groupe sanguin uniquement", "de la quantité d’oxygène dans le sang"], correct: 1, expl: "Naissance, alimentation, hygiène et traitements modifient la composition du microbiote." },
  { q: "Quelle affirmation est correcte à propos des bactéries du microbiote ?", opts: ["Elles sont toutes pathogènes", "Elles sont en général bénéfiques et protègent contre certains pathogènes", "Elles ne vivent que dans le sang", "Elles n’interagissent pas avec le système immunitaire"], correct: 1, expl: "Le microbiote forme une barrière et dialogue avec le système immunitaire." },
  { q: "Lors d’une angine virale, prescrire un antibiotique…", opts: ["est indispensable", "est inutile et favorise l’antibiorésistance", "guérit plus vite la maladie", "empêche toutes les complications"], correct: 1, expl: "Les TDR aident à distinguer angine virale et bactérienne." },
  { q: "Pourquoi l’OMS considère-t-elle l’antibiorésistance comme un enjeu majeur ?", opts: ["Parce qu’elle ne concerne que les animaux", "Parce qu’elle pourrait rendre certaines infections banales à nouveau mortelles", "Parce que les antibiotiques sont trop chers", "Parce qu’il n’existe plus de nouveaux antibiotiques"], correct: 1, expl: "Des bactéries multirésistantes rendent certains traitements très difficiles voire impossibles." },
  { q: "Dans le programme de Première spé SVT, l’antibiorésistance est étudiée comme…", opts: ["un exemple de mutation somatique", "un exemple d’application du raisonnement évolutif à la médecine", "un exemple de digestion", "un exemple de photosynthèse"], correct: 1, expl: "On relie mutations, sélection naturelle et santé publique." },
  { q: "Une mutation qui confère une résistance à un antibiotique est…", opts: ["toujours avantageuse", "avantageuse seulement dans un environnement riche en antibiotique", "désavantageuse dans tous les cas", "sans effet sur la survie"], correct: 1, expl: "Sans antibiotique, cette mutation peut même être coûteuse pour la bactérie." },
  { q: "Quel comportement limite l’apparition de résistances ?", opts: ["Prendre des antibiotiques dès qu’on a de la fièvre", "Respecter la prescription (molécule, dose, durée) et éviter l’automédication", "Partager ses antibiotiques avec un proche", "Arrêter dès la disparition des symptômes sans avis médical"], correct: 1, expl: "Le bon usage des antibiotiques ralentit l’augmentation de la fréquence des résistances." },
  { q: "Dans un milieu sans antibiotique, une bactérie résistante…", opts: ["disparaît forcément", "peut être désavantagée si la résistance a un coût pour la cellule", "se multiplie toujours plus vite", "est invisible au microscope"], correct: 1, expl: "Certaines résistances diminuent légèrement la vitesse de croissance en absence d’antibiotique." },
  { q: "La réalisation d’un antibiogramme en laboratoire permet de…", opts: ["choisir de manière raisonnée un antibiotique adapté à la souche responsable", "éviter toute forme de résistance", "mesurer la masse bactérienne totale", "faire un vaccin"], correct: 0, expl: "On évite d’utiliser des antibiotiques inutiles ou inefficaces." },
  { q: "Microbiote et système immunitaire…", opts: ["n’interagissent jamais", "sont en interaction permanente, notamment au niveau intestinal", "sont indépendants", "ne se rencontrent qu’en cas de maladie"], correct: 1, expl: "Le microbiote participe à l’éducation et à la modulation du système immunitaire." },
  { q: "Une bactérie pathogène peut devenir plus dangereuse lorsqu’elle…", opts: ["perd tout son ADN", "acquiert un plasmide portant des gènes de résistance", "diminue sa vitesse de division", "devient visible à l’œil nu"], correct: 1, expl: "La résistance complique la prise en charge des infections qu’elle provoque." },
  { q: "Le bon usage des antibiotiques en milieu hospitalier implique notamment…", opts: ["aucune analyse de laboratoire", "une surveillance des prescriptions et un référent en antibiothérapie", "de traiter systématiquement par le plus large spectre", "de ne jamais arrêter de traitement"], correct: 1, expl: "On parle d’antibiogouvernance pour encadrer l’usage en établissement de soins." },
  { q: "Dans un schéma de sélection sous antibiotique, la taille des populations sensibles et résistantes…", opts: ["reste identique", "évolue : les sensibles diminuent, les résistantes augmentent", "n’a pas de lien avec le traitement", "reflète seulement le hasard"], correct: 1, expl: "C’est l’illustration de la sélection naturelle appliquée aux bactéries." },
  { q: "Le microbiote peut parfois devenir source de maladie lorsque…", opts: ["il est parfaitement équilibré", "l’hôte est immunodéprimé ou après une dysbiose", "on mange des fibres", "on n’a jamais pris d’antibiotiques"], correct: 1, expl: "Certains micro-organismes du microbiote peuvent devenir opportunistes." },
  { q: "Quel message de prévention est cohérent avec le chapitre ?", opts: ["Les antibiotiques, c’est automatique", "Les antibiotiques, c’est pas automatique", "Les antibiotiques guérissent tous les microbes", "Les antibiotiques remplacent les vaccins"], correct: 1, expl: "Le slogan officiel rappelle que l’usage doit être limité aux situations nécessaires." }
];

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedIndex = null;
let quizSize = 10;

const questionTextEl = document.getElementById("question-text");
const optionsListEl = document.getElementById("options-list");
const feedbackEl = document.getElementById("feedback");
const progressFillEl = document.getElementById("progress-fill");
const statQuestionEl = document.getElementById("stat-question");
const statScoreEl = document.getElementById("stat-score");
const validateBtn = document.getElementById("validate-btn");
const nextBtn = document.getElementById("next-btn");
const resultsSection = document.getElementById("results-section");
const resultsText = document.getElementById("results-text");
const resultsTips = document.getElementById("results-tips");
const restartBtn = document.getElementById("restart-btn");

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleOptions(question) {
  const opts = question.opts.map((text, idx) => ({ text, originalIndex: idx }));
  const shuffled = shuffleArray(opts);
  const correctIndex = shuffled.findIndex(o => o.originalIndex === question.correct);
  return { ...question, opts: shuffled.map(o => o.text), correct: correctIndex };
}

function bindSizeButtons() {
  document.querySelectorAll(".qty-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      quizSize = Number(btn.dataset.size);
      document.querySelectorAll(".qty-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      initQuiz();
    });
  });
}

function updateStats() {
  statQuestionEl.textContent = `Question ${Math.min(currentIndex + 1, quizSize)}/${quizSize}`;
  statScoreEl.textContent = `Score : ${score}`;
  progressFillEl.style.width = `${(currentIndex / quizSize) * 100}%`;
}

function renderQuestion() {
  const qObj = currentQuestions[currentIndex];
  questionTextEl.textContent = qObj.q;
  optionsListEl.innerHTML = "";
  selectedIndex = null;
  validateBtn.disabled = true;
  nextBtn.disabled = true;
  feedbackEl.style.display = "none";
  feedbackEl.className = "feedback";

  qObj.opts.forEach((opt, idx) => {
    const li = document.createElement("li");
    li.className = "option-item";
    li.innerHTML = `<div class=\"option-inner\"><div class=\"option-bullet\"></div><div class=\"option-text\">${opt}</div></div>`;
    li.addEventListener("click", () => {
      selectedIndex = idx;
      document.querySelectorAll(".option-item").forEach((el, i) => el.classList.toggle("selected", i === idx));
      validateBtn.disabled = false;
    });
    optionsListEl.appendChild(li);
  });

  updateStats();
}

function validateAnswer() {
  if (selectedIndex === null) return;
  const qObj = currentQuestions[currentIndex];
  const items = document.querySelectorAll(".option-item");
  items.forEach((li, i) => {
    li.classList.remove("selected");
    if (i === qObj.correct) li.classList.add("correct");
    else if (i === selectedIndex) li.classList.add("incorrect");
  });

  const isCorrect = selectedIndex === qObj.correct;
  if (isCorrect) score++;
  feedbackEl.style.display = "block";
  feedbackEl.textContent = (isCorrect ? "Bonne réponse ! " : "Réponse incorrecte. ") + qObj.expl;
  feedbackEl.className = "feedback " + (isCorrect ? "correct" : "incorrect");
  validateBtn.disabled = true;
  nextBtn.disabled = false;
  statScoreEl.textContent = `Score : ${score}`;
}

function showResults() {
  const percent = Math.round((score / quizSize) * 100);
  resultsSection.style.display = "block";
  resultsText.textContent = `Tu as obtenu ${score}/${quizSize}, soit ${percent} %.`;
  resultsTips.innerHTML = "";
  const tips = [];
  if (percent < 50) tips.push("Revois surtout les notions de mutation, sélection naturelle et antibiogramme.");
  else if (percent < 75) tips.push("Bon niveau, mais relis les parties sur le microbiote et la sélection des résistances.");
  else tips.push("Très bon score ! Entraîne-toi à expliquer les mécanismes avec tes propres mots.");
  tips.push("Refais le quiz dans quelques jours pour consolider ta mémoire.");
  tips.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t;
    resultsTips.appendChild(li);
  });
}

function initQuiz() {
  currentQuestions = shuffleArray(QUESTIONS).map(shuffleOptions).slice(0, quizSize);
  currentIndex = 0;
  score = 0;
  resultsSection.style.display = "none";
  progressFillEl.style.width = "0%";
  renderQuestion();
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

validateBtn.addEventListener("click", validateAnswer);
nextBtn.addEventListener("click", () => {
  if (currentIndex < quizSize - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    progressFillEl.style.width = "100%";
    showResults();
    nextBtn.disabled = true;
  }
});

restartBtn.addEventListener("click", () => {
  initQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

bindSizeButtons();
initQuiz();
