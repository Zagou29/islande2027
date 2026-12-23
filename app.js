const routes = [
  [
    "Paris → Keflavík → Reykjavík",
    55,
    1,
    "Reykjavík Campsite",
    "Arrivée, prise en main du véhicule et courses. Aucune visite imposée.",
    "Arrivée tardive : dormir près de Keflavík, reporter Reykjavík.",
    "Pause après le vol ; 90 min pour la prise en main.",
    "Facile",
  ],
  [
    "Reykjavík, journée tranquille",
    10,
    0.4,
    "Reykjavík Campsite",
    "Vieux port et centre, promenade de 20–30 min avec bancs.",
    "Musée national ou café ; renoncer à la promenade si vent fort.",
    "Déjeuner assis et après-midi libre.",
    "Facile",
  ],
  [
    "Reykjavík → Þingvellir → Laugarvatn",
    100,
    2,
    "Laugarvatn camping",
    "Þingvellir : belvédère proche du parking ; petite boucle selon énergie.",
    "Centre des visiteurs, puis installation précoce.",
    "Café à Þingvellir ; marche fractionnée de 10–15 min.",
    "Modérée",
  ],
  [
    "Laugarvatn → Geysir → Gullfoss → Selfoss",
    120,
    2.2,
    "Selfoss camping",
    "Geysir puis vue supérieure de Gullfoss ; éviter les escaliers si glissants.",
    "Réduire à Geysir ou rester à Laugarvatn.",
    "Pause déjeuner après Geysir ; repos à Selfoss.",
    "Modérée",
  ],
  [
    "Selfoss → Seljalandsfoss → Skógar",
    100,
    1.7,
    "Skógar camping",
    "Observer les cascades depuis le bas ; musée de Skógar en option.",
    "Musée de Skógar ; ne pas passer derrière la cascade.",
    "Pause à Hvolsvöllur ; marche 10–20 min.",
    "Facile",
  ],
  [
    "Skógar → Vík",
    40,
    0.8,
    "Vík camping",
    "Village, église et vue sur le littoral depuis un point autorisé.",
    "Café et repos ; éviter le bord de mer par mauvais temps.",
    "Long déjeuner, installation tôt.",
    "Facile",
  ],
  [
    "Vík → Kirkjubæjarklaustur",
    75,
    1.3,
    "Kleifar camping",
    "Champs de lave depuis les aires aménagées, village.",
    "Trajet direct seulement si conditions favorables.",
    "Pause à mi-parcours sur aire autorisée.",
    "Facile",
  ],
  [
    "Kirkjubæjarklaustur → Skaftafell",
    75,
    1.3,
    "Skaftafell camping",
    "Centre des visiteurs, courte promenade sur terrain facile. Pas de randonnée sur glacier.",
    "Exposition et repos dans le véhicule.",
    "Marche 15–20 min puis pause ; pas de montée à Svartifoss prévue.",
    "Facile",
  ],
  [
    "Skaftafell → Jökulsárlón → Höfn",
    140,
    2.3,
    "Höfn camping",
    "Vue sur la lagune depuis la rive aménagée ; pas de sortie en bateau imposée.",
    "Reporter la lagune si vent fort ; ne pas s’approcher des vagues.",
    "Déjeuner à la lagune, arrêt repos avant Höfn.",
    "Facile",
  ],
  [
    "Höfn, journée de réserve",
    15,
    0.4,
    "Höfn camping",
    "Port et repos. Journée tampon pour absorber un retard météo.",
    "Rester au camping, musée ou café selon ouverture.",
    "Aucune visite obligatoire.",
    "Facile",
  ],
  [
    "Höfn → Djúpivogur",
    105,
    1.8,
    "Djúpivogur camping",
    "Route côtière et petit port ; points de vue uniquement sur aires.",
    "Reporter le départ si alerte ; utiliser la journée tampon.",
    "Pause après 50–60 km ; marche au port 15 min.",
    "Facile",
  ],
  [
    "Djúpivogur → Reyðarfjörður → Egilsstaðir",
    190,
    3.2,
    "Egilsstaðir camping",
    "Route 1 par les fjords ; exclure le raccourci 939 / Öxi.",
    "Rester sur place si route ou vent défavorables.",
    "Deux pauses de 20 min ; déjeuner à Reyðarfjörður.",
    "Modérée",
  ],
  [
    "Egilsstaðir → Mývatn",
    175,
    2.7,
    "Hlíð camping, Mývatn",
    "Route 1, arrivée et vue sur le lac. Pas de détour à Dettifoss prévu.",
    "Départ différé ; ne pas ajouter de piste pour rattraper le temps.",
    "Pause à mi-chemin sur aire autorisée ; provisions avant départ.",
    "Modérée",
  ],
  [
    "Mývatn, à petite allure",
    35,
    0.8,
    "Hlíð camping, Mývatn",
    "Lac et courte promenade à Dimmuborgir selon état du sol.",
    "Repos ou bain thermal en option, accessibilité à vérifier.",
    "Deux visites maximum ; déjeuner long.",
    "Modérée",
  ],
  [
    "Mývatn → Goðafoss → Akureyri",
    90,
    1.5,
    "Hamrar camping, Akureyri",
    "Belvédère de Goðafoss puis installation ; péage du tunnel à vérifier.",
    "Visite de cascade reportée ; rejoindre Akureyri si route sûre.",
    "Pause à Goðafoss ; promenade courte.",
    "Facile",
  ],
  [
    "Akureyri, pause en ville",
    15,
    0.5,
    "Hamrar camping, Akureyri",
    "Jardin botanique et centre ; choisir les chemins selon les pentes.",
    "Musée ou café ; journée de récupération.",
    "Matinée libre et bancs pendant la visite.",
    "Facile",
  ],
  [
    "Akureyri → Blönduós",
    145,
    2.2,
    "Blönduós camping",
    "Route 1 par les vallées ; arrêt village selon envie.",
    "Attendre de meilleures conditions pour franchir les cols.",
    "Pause à Varmahlíð ; déjeuner assis.",
    "Facile",
  ],
  [
    "Blönduós → Borgarnes",
    175,
    2.7,
    "Borgarnes camping",
    "Route 1 ; installation et promenade au bord de l’eau si calme.",
    "Visite intérieure à Borgarnes ou arrêt anticipé.",
    "Pause à Hvammstangi (détour à ajouter) ou aire sur la route.",
    "Modérée",
  ],
  [
    "Borgarnes → Reykjavík",
    80,
    1.3,
    "Reykjavík Campsite",
    "Retour tranquille, achats et préparation du départ.",
    "Journée tampon supplémentaire ; aucun détour imposé.",
    "Pause café à l’arrivée et rangement.",
    "Facile",
  ],
  [
    "Reykjavík → Reykjanesbær",
    50,
    1,
    "Camping de Reykjanesbær à confirmer",
    "Carburant, vidange autorisée, nettoyage et vérification du retour.",
    "Rejoindre la zone du loueur par route ouverte ; éviter les zones volcaniques fermées.",
    "Après-midi libre ; dormir près du lieu de restitution.",
    "Facile",
  ],
  [
    "Keflavík → Paris",
    10,
    0.3,
    "Aucune nuit — retour",
    "Restitution du véhicule puis vol retour ; horaires à renseigner.",
    "Prévoir marge pour restitution et consignes de la compagnie.",
    "Petit déjeuner et marge confortable avant le vol.",
    "Facile",
  ],
];
const initial = {
  settings: {
    start: "2027-06-08",
    people: 2,
    vehicle: "Weinsberg Carabus 600 MQ",
    gear: "Manuelle",
    consumption: 10,
    fuel: 2.3,
    rate: 150,
    rental: 250,
    food: 60,
    camp: 45,
    flights: 900,
    activities: 500,
    other: 350,
    margin: 10,
    maxdrive: 3,
    notes:
      "Vol Paris–Keflavík, location sur place. Véhicule 2 roues motrices supposé ; dimensions, PTAC, chauffage et assurance à vérifier auprès du loueur. Deux voyageurs de 78 ans ; rythme à adapter à notre forme.",
  },
  days: routes.map((r, i) => ({
    id: i + 1,
    title: r[0],
    km: r[1],
    hours: r[2],
    camp: r[3],
    visit: r[4],
    weather: r[5],
    pause: r[6],
    difficulty: r[7],
    done: false,
    notes: "",
  })),
  reservations: [
    {
      name: "Vols Paris ↔ Keflavík, 2 personnes",
      date: "2027-06-08",
      status: "À rechercher",
      reference: "",
      amount: 0,
      notes: "Retour le 28 juin ; horaires et bagages à vérifier.",
    },
    {
      name: "Weinsberg Carabus 600 MQ",
      date: "2027-06-08",
      status: "À rechercher",
      reference: "",
      amount: 0,
      notes:
        "Confirmer modèle, âge maximal admis, assurance, franchise, boîte manuelle et restitution le 28 juin.",
    },
    {
      name: "Premières et dernières nuits",
      date: "2027-06-08",
      status: "À rechercher",
      reference: "",
      amount: 0,
      notes: "Vérifier les horaires et les services camping-car.",
    },
  ],
  docs: [
    "Pièces d’identité valides — vérifier les conditions d’entrée",
    "Permis de conduire et conditions d’âge du loueur",
    "Contrat de location, assurances et assistance",
    "Billets d’avion et confirmations des campings",
    "Carte européenne d’assurance maladie et couverture voyage à vérifier",
    "Ordonnances, traitements habituels et liste de contacts",
    "Carte bancaire acceptée pour la caution et code PIN",
    "Copies accessibles hors ligne ; ne pas saisir de données sensibles ici",
  ].map((name) => ({ name, done: false })),
  supplies: [
    "Reykjavík",
    "Selfoss",
    "Vík",
    "Kirkjubæjarklaustur",
    "Höfn",
    "Djúpivogur",
    "Egilsstaðir",
    "Mývatn / Reykjahlíð",
    "Akureyri",
    "Blönduós",
    "Borgarnes",
    "Reykjanesbær",
  ].map((name) => ({
    name,
    type: "Courses / carburant à repérer",
    notes:
      "Horaires et station exacte à vérifier. Eau potable et vidange : demander au camping.",
    done: false,
  })),
  expenses: [],
  campNotes: {},
};
let state;
try {
  state =
    JSON.parse(localStorage.getItem("islande2027-v1")) ||
    structuredClone(initial);
} catch {
  state = structuredClone(initial);
}
let page = "Accueil";
const pages = [
  "Accueil",
  "Itinéraire",
  "Budget",
  "Réservations",
  "Documents",
  "Ravitaillement",
  "Campings",
  "Dépenses",
  "Réglages",
];
const icons = ["⌂", "↗", "€", "▤", "☑", "◉", "⌑", "＋", "⚙"];
const $ = (s) => document.querySelector(s);
const esc = (x) =>
  String(x ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const money = (n) =>
  Number(n).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });
const km = () => state.days.reduce((s, d) => s + Number(d.km), 0);
const date = (i) => {
  let d = new Date(state.settings.start + "T12:00:00");
  d.setDate(d.getDate() + i);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
};
const link = (url, label) =>
  `<a target="_blank" rel="noopener" href="${url}">${label} ↗</a>`;
const maps = (name) =>
  link(
    "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(name + " Iceland"),
    "Repérer",
  );
function save() {
  try {
    localStorage.setItem("islande2027-v1", JSON.stringify(state));
    $("#saved").textContent = "● Modifications enregistrées";
  } catch {
    $("#saved").textContent = "Échec de sauvegarde : exportez vos données";
  }
}
function go(p) {
  page = p;
  render();
  window.scrollTo(0, 0);
}
function intro(title, sub) {
  return `<div class="pageintro"><span class="eyebrow">NOTRE VOYAGE · JUIN 2027</span><h1>${title}</h1><p>${sub}</p></div>`;
}
function stats(items) {
  return (
    '<div class="stats">' +
    items
      .map(
        ([l, v, s]) =>
          `<div class="stat"><span class="eyebrow">${l}</span><strong>${v}</strong><small>${s}</small></div>`,
      )
      .join("") +
    "</div>"
  );
}
function costs() {
  let s = state.settings,
    n = state.days.length - 1;
  return [
    ["Vols pour tous les voyageurs", s.flights],
    ["Location", n * s.rental],
    ["Campings", n * s.camp],
    ["Alimentation", state.days.length * s.food],
    ["Carburant", (km() / 100) * s.consumption * s.fuel],
    ["Visites et activités", s.activities],
    ["Divers, parkings et péages", s.other],
  ];
}
const total = () =>
  costs().reduce((a, r) => a + Number(r[1]), 0) *
  (1 + state.settings.margin / 100);
const spent = () =>
  state.expenses.reduce(
    (a, r) =>
      a +
      (r.currency === "ISK"
        ? r.amount / state.settings.rate
        : Number(r.amount)),
    0,
  );
function render() {
  $("#nav").innerHTML = pages
    .map(
      (p, i) =>
        `<button class="${page === p ? "active" : ""}" onclick="go('${p}')">${icons[i]} &nbsp; ${p}</button>`,
    )
    .join("");
  const app = $("#app");
  if (page === "Accueil") {
    app.innerHTML = `<section class="hero"><div class="copy"><span class="eyebrow">LE GRAND VOYAGE · ${date(0)} — ${date(state.days.length - 1)} 2027</span><h1>L’Islande,<br>à notre rythme.</h1><p>Des cascades, de grands horizons et le temps de s’arrêter. Notre carnet pour explorer l’île en douceur.</p><div class="tags"><span class="tag">${state.settings.people} voyageurs</span><span class="tag">${state.days.length} jours</span><span class="tag">${esc(state.settings.vehicle)}</span></div></div><svg class="landscape" viewBox="0 0 600 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="480" cy="80" r="45" fill="#f3edcc"/><path d="M0 300 170 90 280 240 400 45 600 270V360H0" fill="#94afa1"/><path d="m334 141 66-96 77 109-57-26-25 15-24-26Z" fill="#f1f3e6"/><path d="M0 330 160 226 300 300 470 180 600 256V360H0" fill="#658779"/><path d="M0 360Q250 240 600 330V360" fill="#355e51"/><path d="M360 360q-60-35 35-69t-10-37" fill="none" stroke="#d8d6b9" stroke-width="13"/></svg></section>${stats(
      [
        [
          "Au programme",
          state.days.length + " jours",
          "Du " + date(0) + " au " + date(state.days.length - 1),
        ],
        ["La boucle", "≈ " + km() + " km", "Distances à affiner"],
        [
          "Budget estimé",
          money(total()),
          "Pour " + state.settings.people + " voyageurs, marge incluse",
        ],
        [
          "Notre progression",
          state.days.filter((d) => d.done).length + " / " + state.days.length,
          "Étapes réalisées",
        ],
      ],
    )}<div class="grid"><section class="panel"><div class="sectionhead" style="margin-top:0"><h2>Les premiers horizons</h2><button onclick="go('Itinéraire')">Tout l’itinéraire →</button></div>${state.days
      .slice(0, 4)
      .map(
        (d, i) =>
          `<div class="row"><span class="daynum">${i + 1}</span><div class="grow"><b>${esc(d.title)}</b><p>${date(i)} · ${d.km} km · ${d.hours} h de conduite</p></div><span class="badge">${d.difficulty}</span></div>`,
      )
      .join(
        "",
      )}</section><section class="panel"><span class="eyebrow">AVANT DE PARTIR</span><h2 style="margin-top:14px">L’esprit du voyage</h2><p>Une pause toutes les 60 à 90 minutes, des marches courtes et des journées de réserve à Höfn et Reykjavík.</p><p>Routes principales, sans pistes F ni gués. Aucune randonnée engagée prévue.</p><button onclick="go('Réglages')">Adapter nos hypothèses →</button></section></div><div class="notice"><b>Notre point de départ :</b> vol depuis Paris et location sur place, à confirmer. Aucune réservation effectuée. Les conditions, ouvertures et prix de juin 2027 restent à vérifier.</div><section class="panel"><h2>Avant de prendre la route</h2><div class="tags">${link("https://en.vedur.is", "Météo officielle")}${link("https://umferdin.is/en", "État des routes")}${link("https://safetravel.is", "Alertes SafeTravel")}</div><p>Consulter ces services chaque jour ; ce carnet n’affiche pas de météo en direct. En cas d’alerte, reporter l’étape et joindre le camping suivant.</p></section>`;
  }
  if (page === "Itinéraire") {
    app.innerHTML =
      intro(
        "Un jour, un horizon.",
        "Une boucle par le sud, les fjords de l’est et le nord. Temps de conduite hors pauses et visites ; kilomètres estimés, à vérifier avec votre navigation.",
      ) +
      `<div class="toolbar"><input id="search" aria-label="Rechercher une étape" placeholder="Rechercher un lieu…" oninput="drawDays()"><select id="filter" aria-label="Filtrer les étapes" onchange="drawDays()"><option>Toutes les étapes</option><option>À venir</option><option>Réalisées</option><option>Modérée</option></select><button onclick="editDay(-1)">+ Ajouter une étape</button></div><div class="notice">Facile : courtes promenades avec pauses. Modérée : sol irrégulier, pente possible ou journée plus longue. Ce classement est indicatif, sans garantie d’accessibilité. Vent fort : reporter la conduite, suivre les autorités et le loueur.</div><div class="cards" id="days"></div>`;
    drawDays();
  }
  if (page === "Budget") {
    app.innerHTML =
      intro(
        "Prévoir sereinement.",
        "Hypothèses de travail en euros, pour l’ensemble des voyageurs. Ce ne sont pas des devis disponibles pour 2027.",
      ) +
      stats([
        [
          "Prévision",
          money(total()),
          "Marge de " + state.settings.margin + " % incluse",
        ],
        ["Dépensé", money(spent()), "Dépenses saisies uniquement"],
        [
          "Solde prévisionnel",
          money(total() - spent()),
          "Prévision moins dépenses",
        ],
        [
          "Change indicatif",
          state.settings.rate + " ISK",
          "Pour 1 € · modifiable",
        ],
      ]) +
      `<button onclick="go('Réglages')">Modifier les hypothèses</button><div class="tablewrap" style="margin-top:20px"><table><thead><tr><th>Poste</th><th>Calcul</th><th>Estimation</th></tr></thead><tbody>${costs()
        .map(
          (r, i) =>
            `<tr><td>${r[0]}</td><td>${["Forfait global", state.days.length - 1 + " jours × " + money(state.settings.rental), state.days.length - 1 + " nuits × " + money(state.settings.camp), state.days.length + " jours × " + money(state.settings.food), km() + " km × " + state.settings.consumption + " L/100 × " + state.settings.fuel + " €/L", "Forfait global", "Forfait global"][i]}</td><td>${money(r[1])}</td></tr>`,
        )
        .join(
          "",
        )}<tr><td>Marge imprévus</td><td>${state.settings.margin} %</td><td>${money(total() - costs().reduce((a, r) => a + Number(r[1]), 0))}</td></tr></tbody></table></div><div class="notice">20 périodes de 24 h de location et 20 nuits pour 21 jours : à ajuster selon les horaires du vol et le contrat. Caution exclue du budget ; montant et plafond bancaire à vérifier. Modifier le nombre de voyageurs ne modifie pas les forfaits automatiquement.</div>`;
  }
  if (page === "Réservations") {
    app.innerHTML =
      intro(
        "Tout au même endroit.",
        "Suivez vos démarches et vos confirmations. Modifier un statut ici ne réserve rien auprès d’un prestataire.",
      ) +
      `<div class="toolbar"><button class="primary" onclick="editRecord('reservations',-1)">+ Ajouter une réservation</button></div>` +
      table(
        ["Prestation", "Date", "Statut", "Montant prévu", "Actions"],
        state.reservations.map((r, i) => [
          esc(r.name) +
            "<br><small>" +
            esc(r.reference) +
            " " +
            esc(r.notes) +
            "</small>",
          esc(r.date),
          esc(r.status),
          money(r.amount),
          `<button onclick="editRecord('reservations',${i})">Modifier</button>`,
        ]),
      );
  }
  if (page === "Documents") {
    app.innerHTML =
      intro(
        "L’essentiel, à portée de main.",
        "Une liste à cocher et à compléter. Conservez les documents réels dans un espace sécurisé et accessible hors ligne.",
      ) +
      `<div class="toolbar"><button onclick="editRecord('docs',-1)">+ Ajouter un document</button></div><section class="panel">${state.docs.map((d, i) => `<div class="check"><input type="checkbox" aria-label="${esc(d.name)}" ${d.done ? "checked" : ""} onchange="state.docs[${i}].done=this.checked;save()"><span style="flex:1">${esc(d.name)}</span><button onclick="editRecord('docs',${i})">Modifier</button></div>`).join("")}</section>`;
  }
  if (page === "Ravitaillement") {
    app.innerHTML =
      intro(
        "Faire le plein, faire une pause.",
        "Villes repères pour préparer courses et carburant, sans garantie de station ni d’horaires. Les services d’eau et de vidange sont à confirmer auprès des campings.",
      ) +
      `<div class="toolbar"><button onclick="editRecord('supplies',-1)">+ Ajouter un point</button></div><div class="cards">${state.supplies.map((r, i) => `<div class="card"><h3>${esc(r.name)}</h3><span class="badge">${esc(r.type)}</span><p>${esc(r.notes)}</p><div class="toolbar">${maps(r.name)}<button onclick="editRecord('supplies',${i})">Modifier</button></div></div>`).join("")}</div>`;
  }
  if (page === "Campings") {
    const camps = [
      ...new Set(
        state.days.map((d) => d.camp).filter((c) => !c.startsWith("Aucune")),
      ),
    ];
    app.innerHTML =
      intro(
        "Nos haltes pour la nuit.",
        "Sélection indicative liée aux étapes. Ouverture 2027, accès au véhicule, sanitaires, électricité, eau, vidange et tarifs restent à confirmer pour chaque camping.",
      ) +
      `<div class="notice">Prévoir les nuits en camping aménagé. Les règles de séjour en camping-car sont expliquées par ${link("https://www.visiticeland.com/article/camping-in-iceland/", "Visit Iceland")}. Les liens « Repérer » ouvrent une recherche cartographique, pas une réservation.</div><div class="cards">${camps
        .map(
          (c) =>
            `<div class="card"><div class="top"><h3>${esc(c)}</h3><span class="badge warn">À confirmer</span></div><p>${state.days
              .map((d, i) => (d.camp === c ? date(i) : null))
              .filter(Boolean)
              .join(
                " · ",
              )}</p><p>Enveloppe : ${money(state.settings.camp)} / nuit, pour tous les voyageurs.</p><label>Contact, services et tarif vérifiés<textarea onchange="state.campNotes[${JSON.stringify(c).replace(/"/g, "&quot;")}]=this.value;save()">${esc(state.campNotes[c] || "")}</textarea></label>${maps(c)}</div>`,
        )
        .join("")}</div>`;
  }
  if (page === "Dépenses") {
    app.innerHTML =
      intro(
        "Le voyage, au fil des dépenses.",
        "Saisissez chaque paiement une seule fois. Les montants des réservations ne sont pas automatiquement comptabilisés ici.",
      ) +
      stats([
        ["Total payé", money(spent()), state.expenses.length + " paiements"],
        ["Budget restant", money(total() - spent()), "Selon nos hypothèses"],
        [
          "Change",
          state.settings.rate + " ISK",
          "1 € ; taux commun aux dépenses",
        ],
        ["Voyageurs", state.settings.people, "Montants pour le groupe"],
      ]) +
      `<div class="toolbar"><button class="primary" onclick="editRecord('expenses',-1)">+ Ajouter une dépense</button></div>` +
      table(
        ["Date", "Libellé / catégorie", "Montant", "En euros", "Actions"],
        state.expenses.map((r, i) => [
          esc(r.date),
          esc(r.name) + "<br><small>" + esc(r.category) + "</small>",
          esc(r.amount) + " " + esc(r.currency),
          money(
            r.currency === "ISK" ? r.amount / state.settings.rate : r.amount,
          ),
          `<button onclick="editRecord('expenses',${i})">Modifier</button>`,
        ]),
      );
  }
  if (page === "Réglages") {
    app.innerHTML =
      intro(
        "Un carnet qui nous ressemble.",
        "Les dates, le véhicule et les hypothèses se modifient ici. Les totaux suivent les distances et le nombre d’étapes ; les trajets ne sont pas recalculés automatiquement.",
      ) +
      `<section class="panel"><h2>Nos paramètres</h2><form id="settings"><div class="fields">${Object.entries(
        settingLabels,
      )
        .map(([k, l]) =>
          field(
            k,
            l,
            state.settings[k],
            k === "notes"
              ? "textarea"
              : k === "start"
                ? "date"
                : ["vehicle", "gear"].includes(k)
                  ? "text"
                  : "number",
          ),
        )
        .join(
          "",
        )}</div><button class="primary">Enregistrer les paramètres</button></form></section><section class="panel" style="margin-top:24px"><h2>Sauvegarder et emporter</h2><p>Les données sont conservées dans ce navigateur, sans synchronisation entre appareils. Exportez régulièrement votre carnet ; importez le fichier sur un autre appareil pour le retrouver. Le fichier contient les notes et les références saisies.</p><div class="toolbar"><button onclick="exportData()">Exporter le carnet (JSON)</button><label class="button" style="margin:0">Importer un carnet<input type="file" accept="application/json,.json" hidden onchange="importData(this.files[0])"></label><button onclick="printAll()">Imprimer toutes les étapes</button></div><p id="importmsg" role="status"></p></section><section class="panel" style="margin-top:24px"><h2>Sources et préparation</h2><p>Informations pratiques consultées le 11 novembre 2026. Aucune prévision météo pour juin 2027, aucun prix ni disponibilité garanti.</p><p>${link("https://safetravel.is/driving/", "Conduite · SafeTravel")} · ${link("https://en.vedur.is", "Météo · Vedur")} · ${link("https://umferdin.is/en", "Routes · Vegagerðin")} · ${link("https://www.visiticeland.com/article/camping-in-iceland/", "Camping · Visit Iceland")}</p></section>`;
    $("#settings").onsubmit = (e) => {
      e.preventDefault();
      const data = new FormData(e.target);
      for (let k in settingLabels)
        state.settings[k] =
          typeof initial.settings[k] === "number"
            ? Number(data.get(k))
            : data.get(k);
      save();
      render();
    };
  }
}
const settingLabels = {
  start: "Date de départ",
  people: "Nombre de voyageurs",
  vehicle: "Véhicule",
  gear: "Boîte de vitesses",
  consumption: "Consommation estimée (L / 100 km)",
  fuel: "Prix carburant (€/L)",
  rate: "Change : ISK pour 1 €",
  rental: "Location par période de 24 h (€)",
  food: "Alimentation par jour, pour tous (€)",
  camp: "Camping par nuit, pour tous (€)",
  flights: "Vols aller-retour, total (€)",
  activities: "Activités, total (€)",
  other: "Divers, total (€)",
  margin: "Marge imprévus (%)",
  maxdrive: "Seuil de conduite par jour (heures)",
  notes: "Hypothèses et points à confirmer",
};
function table(head, rows) {
  return `<div class="tablewrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.length ? rows.map((r) => "<tr>" + r.map((v) => "<td>" + v + "</td>").join("") + "</tr>").join("") : `<tr><td colspan="${head.length}" class="empty">Rien de saisi pour le moment.</td></tr>`}</tbody></table></div>`;
}
function drawDays() {
  let q = $("#search").value.toLowerCase(),
    f = $("#filter").value;
  $("#days").innerHTML =
    state.days
      .map((d, i) => ({ d, i }))
      .filter(
        ({ d }) =>
          (d.title + " " + d.camp).toLowerCase().includes(q) &&
          (f === "À venir"
            ? !d.done
            : f === "Réalisées"
              ? d.done
              : f === "Modérée"
                ? d.difficulty === "Modérée"
                : true),
      )
      .map(
        ({ d, i }) =>
          `<article class="card"><div class="top"><span class="eyebrow">JOUR ${i + 1} · ${date(i)}</span><span class="badge ${d.difficulty === "Modérée" ? "warn" : ""}">${esc(d.difficulty)}</span></div><h3>${esc(d.title)}</h3><div class="meta"><span>≈ ${d.km} km</span><span>≈ ${d.hours} h au volant</span>${d.hours > state.settings.maxdrive ? '<span class="badge warn">Au-dessus de notre seuil</span>' : ""}</div><p>${esc(d.visit)}</p><p><b>Pause & rythme</b><br>${esc(d.pause)}</p><p><b>Nuit</b> · ${esc(d.camp)}</p><details><summary>Variante météo & notes</summary><p>${esc(d.weather)}</p><p>${esc(d.notes) || "Aucune note personnelle."}</p></details><div class="toolbar"><button onclick="editDay(${i})">Modifier</button><button onclick="state.days[${i}].done=!state.days[${i}].done;save();drawDays()">${d.done ? "✓ Réalisée" : "Marquer réalisée"}</button><button aria-label="Monter cette étape" onclick="moveDay(${i},-1)" ${i === 0 ? "disabled" : ""}>↑</button><button aria-label="Descendre cette étape" onclick="moveDay(${i},1)" ${i === state.days.length - 1 ? "disabled" : ""}>↓</button></div></article>`,
      )
      .join("") || "<p>Aucune étape ne correspond.</p>";
}
function field(k, l, v, type = "text", opts) {
  return `<label>${l}${type === "textarea" ? `<textarea name="${k}">${esc(v)}</textarea>` : type === "select" ? `<select name="${k}">${opts.map((o) => `<option ${o === v ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>` : `<input name="${k}" type="${type}" value="${esc(v)}" ${type === "number" ? `min="${["rate", "people", "maxdrive"].includes(k) ? "0.01" : "0"}" step="any"` : ""} required>`}</label>`;
}
function modal(title, body, onSubmit, onDelete) {
  $("#form").innerHTML =
    `<h2>${title}</h2>${body}<div class="toolbar"><button class="primary" type="submit">Enregistrer</button><button type="button" onclick="$('#modal').close()">Annuler</button>${onDelete ? '<button type="button" id="delete">Supprimer</button>' : ""}</div>`;
  $("#form").onsubmit = (e) => {
    e.preventDefault();
    onSubmit(new FormData(e.target));
    save();
    $("#modal").close();
    render();
  };
  if (onDelete)
    $("#delete").onclick = () => {
      if (confirm("Supprimer cet élément ?")) {
        onDelete();
        save();
        $("#modal").close();
        render();
      }
    };
  $("#modal").showModal();
}
function editDay(i) {
  let d =
    i < 0
      ? {
          id: Date.now(),
          title: "Nouvelle étape",
          km: 0,
          hours: 0,
          camp: "À choisir",
          visit: "À définir",
          weather: "Reporter si conditions défavorables",
          pause: "Pause toutes les 60 à 90 min",
          difficulty: "Facile",
          notes: "",
          done: false,
        }
      : state.days[i];
  modal(
    i < 0 ? "Ajouter une étape" : "Modifier le jour " + (i + 1),
    field("title", "Trajet / étape", d.title) +
      `<div class="fields">${field("km", "Distance estimée (km)", d.km, "number")}${field("hours", "Conduite hors pauses (h)", d.hours, "number")}</div>` +
      field("camp", "Camping / nuit", d.camp) +
      field("visit", "Visites", d.visit, "textarea") +
      field("weather", "Variante météo", d.weather, "textarea") +
      field("pause", "Pauses et rythme", d.pause, "textarea") +
      field("difficulty", "Difficulté", d.difficulty, "select", [
        "Facile",
        "Modérée",
        "Soutenue",
      ]) +
      field("notes", "Notes personnelles", d.notes, "textarea"),
    (data) => {
      let r = { ...d, ...Object.fromEntries(data) };
      r.km = Number(r.km);
      r.hours = Number(r.hours);
      i < 0 ? state.days.push(r) : (state.days[i] = r);
    },
    i >= 0 && state.days.length > 1 ? () => state.days.splice(i, 1) : null,
  );
}
function moveDay(i, delta) {
  let j = i + delta;
  if (j < 0 || j >= state.days.length) return;
  [state.days[i], state.days[j]] = [state.days[j], state.days[i]];
  save();
  drawDays();
}
function editRecord(type, i) {
  let defaults = {
    reservations: {
      name: "",
      date: state.settings.start,
      status: "À rechercher",
      reference: "",
      amount: 0,
      notes: "",
    },
    docs: { name: "", done: false },
    supplies: { name: "", type: "Courses / carburant", notes: "", done: false },
    expenses: {
      name: "",
      date: state.settings.start,
      category: "Alimentation",
      amount: 0,
      currency: "EUR",
    },
  };
  let r = i < 0 ? defaults[type] : state[type][i];
  let body = field("name", "Libellé", r.name);
  if (type === "reservations")
    body +=
      field("date", "Date", r.date, "date") +
      field("status", "Statut", r.status, "select", [
        "À rechercher",
        "À contacter",
        "En attente",
        "Confirmée",
        "Annulée",
      ]) +
      field("reference", "Référence (facultatif)", r.reference, "textarea") +
      field("amount", "Montant prévu (€)", r.amount, "number") +
      field("notes", "Notes", r.notes, "textarea");
  if (type === "supplies")
    body +=
      field("type", "Services recherchés", r.type) +
      field("notes", "Notes / horaires / adresse", r.notes, "textarea");
  if (type === "expenses")
    body +=
      field("date", "Date du paiement", r.date, "date") +
      field("category", "Catégorie", r.category, "select", [
        "Alimentation",
        "Camping",
        "Carburant",
        "Location",
        "Vols",
        "Activités",
        "Divers",
      ]) +
      field("amount", "Montant payé", r.amount, "number") +
      field("currency", "Devise", r.currency, "select", ["EUR", "ISK"]);
  modal(
    i < 0 ? "Ajouter un élément" : "Modifier un élément",
    body,
    (data) => {
      let item = { ...r, ...Object.fromEntries(data) };
      if ("amount" in item) item.amount = Number(item.amount);
      i < 0 ? state[type].push(item) : (state[type][i] = item);
    },
    i >= 0 ? () => state[type].splice(i, 1) : null,
  );
}
async function exportData() {
  const contents = JSON.stringify({ version: 1, data: state }, null, 2);
  if ("showSaveFilePicker" in window) {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: "notre-islande-2027.json",
        types: [
          {
            description: "Fichier JSON",
            accept: { "application/json": [".json"] },
          },
        ],
      });
      const file = await handle.createWritable();
      await file.write(contents);
      await file.close();
      $("#importmsg").textContent = "Carnet exporté avec succès.";
    } catch (error) {
      if (error.name !== "AbortError") {
        $("#importmsg").textContent = "Export impossible : " + error.message;
      }
    }
    return;
  }

  const url = URL.createObjectURL(
    new Blob([contents], { type: "application/json" }),
  );
  let a = document.createElement("a");
  a.href = url;
  a.download = "notre-islande-2027.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function importData(file) {
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text()),
      d = parsed.data;
    if (
      parsed.version !== 1 ||
      !d ||
      !d.settings ||
      !Array.isArray(d.days) ||
      !d.days.length ||
      !["reservations", "docs", "supplies", "expenses"].every((k) =>
        Array.isArray(d[k]),
      ) ||
      !d.campNotes
    )
      throw Error("Format non reconnu");
    for (const [k, v] of Object.entries(initial.settings)) {
      if (
        typeof d.settings[k] !== typeof v ||
        (typeof v === "number" &&
          (!Number.isFinite(d.settings[k]) || d.settings[k] < 0))
      )
        throw Error("Paramètres invalides");
    }
    if (
      d.settings.rate <= 0 ||
      d.settings.people <= 0 ||
      !/^\d{4}-\d{2}-\d{2}$/.test(d.settings.start)
    )
      throw Error("Date ou taux invalide");
    for (let day of d.days)
      if (
        typeof day.title !== "string" ||
        typeof day.camp !== "string" ||
        !Number.isFinite(day.km) ||
        day.km < 0 ||
        !Number.isFinite(day.hours) ||
        day.hours < 0
      )
        throw Error("Étape invalide");
    for (let e of d.expenses)
      if (
        !Number.isFinite(e.amount) ||
        e.amount < 0 ||
        !["EUR", "ISK"].includes(e.currency)
      )
        throw Error("Dépense invalide");
    if (
      confirm("Remplacer le carnet de cet appareil par le fichier importé ?")
    ) {
      state = d;
      save();
      render();
      $("#importmsg").textContent = "Carnet importé avec succès.";
    }
  } catch (e) {
    $("#importmsg").textContent = "Import impossible : " + e.message;
  }
}
function printAll() {
  go("Itinéraire");
  document.querySelectorAll("details").forEach((d) => (d.open = true));
  window.print();
}
render();
