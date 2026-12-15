/* =========================================================
   MY BEAUTY — Données du site (prestations, professionnelles, avis)
   ========================================================= */

const CATEGORIES = {
  coiffure: {
    label: "Coiffure",
    baseline: "Coupe, couleur, brushing",
    image:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/3db282fbf73c089870b74fe334f3933c_generated_fae0202a.png",
  },
  maquillage: {
    label: "Maquillage",
    baseline: "Naturel, soirée, mariée",
    image:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/4b80e297a973a77acfd1930c1230a84a_generated_c576d566.png",
  },
  manucure: {
    label: "Manucure",
    baseline: "Vernis, semi-permanent, faux ongles",
    image:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/f7da558f54ae26f1740c707d231fccad_generated_2e1f7fcf.png",
  },
  visage: {
    label: "Soins du visage",
    baseline: "Hydratation, pureté, anti-âge",
    image:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/7a417b7431ea1767c10c6bb79691cec8_generated_1e97ca80.png",
  },
  forfait: {
    label: "Forfaits",
    baseline: "Glow, Beauty, Mariée",
    image:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/001f6f9a8d7a2272dd00b5f6aae692a1_generated_491ef125.png",
  },
};

const RANGES = {
  essentiel: "Essentiel",
  signature: "Signature",
  prestige: "Prestige",
};

const HERO_IMAGE =
  "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/81ded44f9bcc3d5d6f5597d3c3dcb713_generated_c0c2392f.png";

const SERVICES = [
  {
    id: "brushing-signature",
    name: "Brushing signature",
    category: "coiffure",
    range: "signature",
    price: 35,
    duration_min: 45,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/c4a502358ace9dec24ca5eef97c1158b_generated_23c2c96b.png",
    description:
      "Un brushing souple et lumineux, adapté à la nature de votre cheveu. On travaille le volume, la matière et la brillance pour un résultat qui tient plusieurs jours.",
    highlights: [
      "Shampooing et soin démêlant",
      "Brushing lisse ou volume",
      "Finition brillance et conseils d'entretien",
    ],
  },
  {
    id: "coupe-coiffage",
    name: "Coupe & coiffage",
    category: "coiffure",
    range: "essentiel",
    price: 45,
    duration_min: 60,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/13780c8460c0dd05ae8b94ae3fc5d5a7_generated_2cfad48c.png",
    description:
      "Une coupe pensée pour votre visage et votre quotidien : cinq minutes le matin, pas une heure. Diagnostic capillaire inclus.",
    highlights: ["Diagnostic de la matière", "Shampooing soin", "Coupe sur mesure et coiffage"],
  },
  {
    id: "coloration-balayage",
    name: "Coloration & balayage",
    category: "coiffure",
    range: "prestige",
    price: 95,
    duration_min: 120,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/194674be7277c6b9ee5248e0dba84220_generated_6404f96e.png",
    description:
      "Une couleur sur mesure, dessinée main pour un dégradé naturel. Formule douce sans ammoniaque et soin post-couleur pour préserver la fibre.",
    highlights: ["Diagnostic de couleur", "Balayage ou coloration", "Soin post-couleur et brushing"],
  },
  {
    id: "maquillage-naturel",
    name: "Maquillage naturel",
    category: "maquillage",
    range: "essentiel",
    price: 45,
    duration_min: 45,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/b67dc886a3a3cc74a018935074a94c47_generated_f88571d6.png",
    description:
      "Le teint frais, le regard reposé, la bouche nude : un maquillage qui ne se voit pas mais qui change tout.",
    highlights: ["Préparation de peau", "Teint lumineux", "Regard et bouche naturels"],
  },
  {
    id: "maquillage-soiree",
    name: "Maquillage soirée",
    category: "maquillage",
    range: "signature",
    price: 65,
    duration_min: 60,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/d4884c4a6085de42ae986a100e39effb_generated_605a3d67.png",
    description:
      "Un regard sculpté, un teint lumineux sous les lumières, une tenue longue durée jusqu'au bout de la nuit.",
    highlights: ["Teint longue tenue", "Smoky ou regard graphique", "Faux cils offerts"],
  },
  {
    id: "maquillage-mariee",
    name: "Maquillage mariée",
    category: "maquillage",
    range: "prestige",
    price: 120,
    duration_min: 90,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/3426af3f18cba5bf9df00a15f20870b3_generated_1b3fe14a.png",
    description:
      "Un maquillage romantique et résistant aux larmes, photographié sous tous les angles. Essai possible en amont.",
    highlights: [
      "Préparation de peau longue tenue",
      "Maquillage photo et larmes",
      "Retouches pour la soirée",
    ],
  },
  {
    id: "pose-de-vernis",
    name: "Pose de vernis",
    category: "manucure",
    range: "essentiel",
    price: 25,
    duration_min: 30,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/b28188eafdaba80996da0cf51d52281f_generated_310371a8.png",
    description:
      "Mise en forme, cuticules soignées et vernis classique dans la teinte de votre choix. Le geste simple qui change une journée.",
    highlights: ["Limage et mise en forme", "Soin des cuticules", "Vernis classique au choix"],
  },
  {
    id: "vernis-semi-permanent",
    name: "Vernis semi-permanent",
    category: "manucure",
    range: "signature",
    price: 40,
    duration_min: 60,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/d12eca13d99ee35e0d921d2aa5d4c352_generated_9745b572.png",
    description:
      "Une couleur intense et brillante qui tient jusqu'à trois semaines, sans écailler. Dépose douce incluse au prochain rendez-vous.",
    highlights: ["Préparation de l'ongle", "Tenue 3 semaines", "Plus de 40 teintes"],
  },
  {
    id: "faux-ongles",
    name: "Faux ongles",
    category: "manucure",
    range: "prestige",
    price: 65,
    duration_min: 90,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/51e637ad15dd0d409bb3cbf0142c09e9_generated_7d7fa8e6.png",
    description:
      "Extensions en amande, forme parfaite et nail art minimaliste. Un travail précis, léger, qui respecte l'ongle naturel.",
    highlights: ["Extensions gel ou capsules", "Forme et longueur au choix", "Nail art minimaliste"],
  },
  {
    id: "soin-hydratant",
    name: "Soin hydratant",
    category: "visage",
    range: "essentiel",
    price: 50,
    duration_min: 45,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/280487c205fddf059cbcbf978d44f667_generated_3f6e6cdd.png",
    description:
      "Un soin repulpant pour les peaux déshydratées : nettoyage doux, massage et masque hydratant. La peau est souple, le teint frais.",
    highlights: ["Nettoyage doux", "Massage du visage", "Masque hydratant"],
  },
  {
    id: "nettoyage-profond",
    name: "Nettoyage profond",
    category: "visage",
    range: "signature",
    price: 65,
    duration_min: 60,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/d5ef7675b706af47cd4fbd1f43e77ec1_generated_0c56bdf3.png",
    description:
      "Un protocole complet pour désengorger la peau, resserrer les pores et retrouver un teint net, sans agresser.",
    highlights: ["Vapozone et extraction douce", "Masque purifiant", "Finition matifiante"],
  },
  {
    id: "soin-anti-age",
    name: "Soin anti-âge",
    category: "visage",
    range: "prestige",
    price: 85,
    duration_min: 75,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/34d3b0cd0eb8a80a15388165f2ee0ba2_generated_c60ccaf0.png",
    description:
      "Un soin liftant aux actifs ciblés, associé à un massage kobido pour relancer l'éclat et détendre les traits.",
    highlights: ["Sérum concentré en actifs", "Massage kobido", "Masque liftant et SPF"],
  },
  {
    id: "forfait-glow",
    name: "Forfait Glow",
    category: "forfait",
    range: "signature",
    price: 85,
    duration_min: 90,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/e335277e68dd7f12ca31fc7f6650019f_generated_6c966521.png",
    description:
      "Le rituel express qui réveille l'éclat : un maquillage naturel et une manucure vernis, dans un seul rendez-vous.",
    highlights: ["Maquillage naturel", "Manucure vernis", "Routine éclat offerte"],
    is_package: true,
  },
  {
    id: "forfait-beauty",
    name: "Forfait Beauty",
    category: "forfait",
    range: "signature",
    price: 140,
    duration_min: 150,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/8eab8883f0629657345a26ce9b9a573f_generated_834b7ae9.png",
    description:
      "Le grand classique : brushing signature, soin hydratant du visage et vernis semi-permanent. On ressort en mieux.",
    highlights: ["Brushing signature", "Soin hydratant du visage", "Vernis semi-permanent"],
    is_package: true,
  },
  {
    id: "forfait-mariee",
    name: "Forfait Mariée",
    category: "forfait",
    range: "prestige",
    price: 220,
    duration_min: 210,
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/966f2344f05cccc8bd96fb81288060ee_generated_ff4d2422.png",
    description:
      "L'accompagnement complet, de l'essai au grand jour : maquillage, coiffure et manucure pour un jour sans fausse note.",
    highlights: ["Essai maquillage inclus", "Maquillage et coiffure du jour J", "Manucure et retouches"],
    is_package: true,
  },
];

const PROFESSIONALS = [
  {
    id: "camille-rousseau",
    name: "Camille Rousseau",
    title: "Coloriste & coupe sur mesure",
    category: "coiffure",
    city: "Paris 11e",
    bio: "Formée dans les maisons parisiennes, Camille travaille la couleur comme une lumière : des balayages fondus, des coupes qui vivent bien au quotidien. Elle prend toujours le temps du diagnostic avant de toucher aux ciseaux.",
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/1c60e7f3162085078605737b03ce34f0_generated_50366f6c.png",
    rating: 4.9,
    reviews_count: 128,
    specialties: ["Balayage", "Coupe sur mesure", "Brushing"],
    experience_years: 11,
    languages: ["Français", "Anglais"],
    price_from: 35,
    working_days: [2, 3, 4, 5, 6],
    start_hour: 9,
    end_hour: 19,
  },
  {
    id: "ines-bennani",
    name: "Inès Bennani",
    title: "Maquillage naturel & mariée",
    category: "maquillage",
    city: "Paris 3e",
    bio: "Inès croit qu'un beau maquillage doit ressembler à la personne qui le porte. Peaux mates, regards sensibles, mariages : elle adapte chaque texture et chaque teinte à la lumière du jour.",
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/2c08db936b5949ef8bf928298c1e33a6_generated_df639d62.png",
    rating: 4.8,
    reviews_count: 96,
    specialties: ["Peaux mates", "Mariée", "Regard"],
    experience_years: 8,
    languages: ["Français", "Arabe", "Anglais"],
    price_from: 45,
    working_days: [1, 2, 3, 4, 5],
    start_hour: 10,
    end_hour: 19,
  },
  {
    id: "sofia-marchetti",
    name: "Sofia Marchetti",
    title: "Nail art minimaliste",
    category: "manucure",
    city: "Paris 9e",
    bio: "Sofia travaille à la ligne près : formes nettes, teintes douces et finitions impeccables. Sa spécialité, le nail art discret qui se remarque à peine mais se voit tout de suite.",
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/6abb65757df462bae05dfc03ff4bb8fa_generated_7a04aea5.png",
    rating: 5,
    reviews_count: 74,
    specialties: ["Semi-permanent", "Nail art", "Soin des mains"],
    experience_years: 6,
    languages: ["Français", "Italien"],
    price_from: 25,
    working_days: [1, 2, 3, 4, 6],
    start_hour: 9,
    end_hour: 18,
  },
  {
    id: "lea-fontaine",
    name: "Léa Fontaine",
    title: "Soins anti-âge & peaux sensibles",
    category: "visage",
    city: "Paris 16e",
    bio: "Quinze ans de cabine, une spécialité : les peaux qui réagissent à tout. Léa construit chaque protocole selon l'état de votre peau du jour, sans jamais forcer.",
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/3c731b32ba4790821c14baa8d6b8b4a2_generated_b07ba3b9.png",
    rating: 4.9,
    reviews_count: 112,
    specialties: ["Anti-âge", "Peaux sensibles", "Massage kobido"],
    experience_years: 15,
    languages: ["Français", "Anglais"],
    price_from: 50,
    working_days: [2, 3, 4, 5, 6],
    start_hour: 9,
    end_hour: 19,
  },
  {
    id: "amina-diallo",
    name: "Amina Diallo",
    title: "Boucles & textures",
    category: "coiffure",
    city: "Boulogne-Billancourt",
    bio: "Amina accompagne les cheveux texturés avec des méthodes douces : coupes à sec, hydratation profonde, définition des boucles. Elle vous apprend aussi à refaire le geste chez vous.",
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/fd2bd2232cc42b4da9d7e0ac5e76ee0e_generated_9e1f36b1.png",
    rating: 4.7,
    reviews_count: 63,
    specialties: ["Boucles", "Lissage", "Soins capillaires"],
    experience_years: 9,
    languages: ["Français", "Anglais"],
    price_from: 40,
    working_days: [1, 2, 4, 5, 6],
    start_hour: 10,
    end_hour: 19,
  },
  {
    id: "clara-mendes",
    name: "Clara Mendès",
    title: "Regard & lumière",
    category: "forfait",
    city: "Paris 6e",
    bio: "Clara orchestre les forfaits et les grands jours : mariages, cérémonies, shootings. Un seul rendez-vous, plusieurs mains, un résultat cohérent de la tête aux ongles.",
    image_url:
      "https://media.base44.com/images/public/6b1ebd8c75a3ff18c337a9f4/9486448b68b7068b4d4d6bbb7865dd72_generated_a50004fb.png",
    rating: 4.9,
    reviews_count: 88,
    specialties: ["Mariée", "Forfaits", "Maquillage soirée"],
    experience_years: 12,
    languages: ["Français", "Portugais", "Espagnol"],
    price_from: 65,
    working_days: [1, 2, 3, 5, 6],
    start_hour: 9,
    end_hour: 18,
  },
];

const REVIEWS = [
  {
    professional_id: "camille-rousseau",
    client_name: "Julie M.",
    rating: 5,
    comment:
      "Camille a compris exactement ce que je voulais : un balayage fondu, lumineux, qui ne fait pas faux. Trois mois plus tard, la repousse est encore jolie.",
    service_name: "Coloration & balayage",
    review_date: "2026-11-18",
  },
  {
    professional_id: "camille-rousseau",
    client_name: "Sarah B.",
    rating: 5,
    comment:
      "Un brushing qui tient trois jours, ce qui ne m'était jamais arrivé. Et la coupe est facile à refaire seule le matin.",
    service_name: "Brushing signature",
    review_date: "2026-10-30",
  },
  {
    professional_id: "camille-rousseau",
    client_name: "Amandine R.",
    rating: 4,
    comment: "Très bon diagnostic, coupe impeccable. J'ai attendu dix minutes, rien de dramatique.",
    service_name: "Coupe & coiffage",
    review_date: "2026-09-22",
  },
  {
    professional_id: "ines-bennani",
    client_name: "Nadia K.",
    rating: 5,
    comment:
      "Le maquillage a tenu du matin jusqu'à 3 h du matin, sans retouche. Inès est rassurante, précise, et elle écoute vraiment.",
    service_name: "Maquillage mariée",
    review_date: "2026-11-02",
  },
  {
    professional_id: "ines-bennani",
    client_name: "Chloé D.",
    rating: 5,
    comment: "Un regard magnifique sans être caricatural. On m'a demandé l'adresse toute la soirée.",
    service_name: "Maquillage soirée",
    review_date: "2026-10-11",
  },
  {
    professional_id: "ines-bennani",
    client_name: "Fatou S.",
    rating: 4,
    comment:
      "Exactement le rendu que je cherchais pour un entretien. Peut-être un peu trop discret à mon goût, mais très bien fait.",
    service_name: "Maquillage naturel",
    review_date: "2026-08-29",
  },
  {
    professional_id: "sofia-marchetti",
    client_name: "Léonie P.",
    rating: 5,
    comment:
      "Trois semaines sans un éclat, et une pose d'une propreté rare. Le studio est calme, on ressort détendue.",
    service_name: "Vernis semi-permanent",
    review_date: "2026-11-24",
  },
  {
    professional_id: "sofia-marchetti",
    client_name: "Manon V.",
    rating: 5,
    comment: "Des ongles fins, naturels, exactement la forme demandée. Sofia prend le temps et explique chaque étape.",
    service_name: "Faux ongles",
    review_date: "2026-10-19",
  },
  {
    professional_id: "lea-fontaine",
    client_name: "Isabelle G.",
    rating: 5,
    comment: "Peau nette, pores resserrés, zéro rougeur. C'est le seul endroit où je laisse toucher mon visage.",
    service_name: "Nettoyage profond",
    review_date: "2026-10-05",
  },
  {
    professional_id: "lea-fontaine",
    client_name: "Nadia K.",
    rating: 5,
    comment:
      "Léa a pris le temps de comprendre ma peau avant de commencer. Je repars avec une routine simple et un vrai résultat.",
    service_name: "Soin anti-âge",
    review_date: "2026-11-09",
  },
  {
    professional_id: "lea-fontaine",
    client_name: "Claire T.",
    rating: 4,
    comment: "Soin très agréable et massage divin. J'aurais aimé un peu plus de conseils produits à la fin.",
    service_name: "Soin hydratant",
    review_date: "2026-09-14",
  },
  {
    professional_id: "amina-diallo",
    client_name: "Mariam C.",
    rating: 5,
    comment:
      "Enfin quelqu'un qui coupe les cheveux texturés à sec, sans les abîmer. Mes boucles sont définies et légères.",
    service_name: "Coupe & coiffage",
    review_date: "2026-11-15",
  },
  {
    professional_id: "amina-diallo",
    client_name: "Aïcha B.",
    rating: 4,
    comment: "Très bon accueil et beaucoup de conseils pour l'entretien. Le rendez-vous a légèrement débordé.",
    service_name: "Brushing signature",
    review_date: "2026-09-30",
  },
  {
    professional_id: "clara-mendes",
    client_name: "Emma L.",
    rating: 5,
    comment:
      "Un seul rendez-vous pour tout : maquillage, coiffure, manucure. Tout était cohérent, photographié sous tous les angles, et j'étais détendue.",
    service_name: "Forfait Mariée",
    review_date: "2026-11-21",
  },
  {
    professional_id: "clara-mendes",
    client_name: "Juliette A.",
    rating: 5,
    comment: "Deux heures trente de pur plaisir. On ressort transformée mais toujours soi-même.",
    service_name: "Forfait Beauty",
    review_date: "2026-10-26",
  },
];

const FAQ = [
  {
    q: "Comment se déroule une réservation sur MY BEAUTY ?",
    a: "La réservation se fait en trois étapes : vous choisissez la prestation, puis la professionnelle, puis le créneau. Un récapitulatif s'affiche avant la confirmation, avec le prix, la durée et le mode de règlement.",
  },
  {
    q: "Dois-je payer un acompte en ligne ?",
    a: "Un acompte de 20 % peut être demandé pour bloquer le créneau. Vous pouvez aussi choisir le règlement sur place, à la fin de la prestation. Le montant de l'acompte est toujours affiché avant validation.",
  },
  {
    q: "Puis-je annuler ou décaler mon rendez-vous ?",
    a: "Oui, sans frais jusqu'à 24 heures avant. Entre 24 et 12 heures, l'acompte reste acquis au studio. En dessous de 12 heures, le rendez-vous est considéré comme dû.",
  },
  {
    q: "Que se passe-t-il si j'arrive en retard ?",
    a: "Nous gardons le créneau 15 minutes. Au-delà, la prestation peut être raccourcie ou reportée selon les disponibilités du jour, afin de ne pas pénaliser la personne suivante.",
  },
  {
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Carte bancaire, espèces et virement pour les forfaits. L'acompte en ligne se règle par carte, en toute sécurité, au moment de la réservation.",
  },
  {
    q: "Puis-je venir avec une inspiration ou des photos ?",
    a: "C'est même recommandé. Chaque rendez-vous commence par un échange de quelques minutes : photos, envies, contraintes de votre quotidien. La professionnelle adapte ensuite le geste à votre visage et à votre matière.",
  },
  {
    q: "Les produits utilisés sont-ils adaptés aux peaux sensibles ?",
    a: "Oui. Les protocoles visage sont construits avec des formules douces, sans parfum agressif, et testées sur les peaux réactives. Signalez toute allergie connue au moment de la réservation.",
  },
  {
    q: "Comment modifier mes informations personnelles ?",
    a: "Depuis votre espace client, vous retrouvez l'ensemble de vos rendez-vous. Pour toute modification de vos coordonnées, écrivez-nous depuis la page contact : nous mettons à jour votre fiche sous 48 heures.",
  },
];
