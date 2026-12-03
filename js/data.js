/* Données PAO — source de vérité des 110 cartes (0-9 et 00-99).
   Chaque carte est un tuple [personnage, liaison, mot2, liaison, mot3] :
   les segments 0, 2 et 4 sont en gras, les segments 1 et 3 sont les mots de liaison. */
(function (global) {
  'use strict';

  var ANCHOR_NAMES = ['noir', 'jaune doré', 'gris', 'bleu foncé', 'marron',
    'blanc glacé', 'rouge martien', 'vert foncé', 'orange', 'bleu ciel'];

  var ANCHOR_COLORS = ['#111111', '#e3ae1c', '#aab3bd', '#1d4f8a', '#8a5327',
    '#f2fbff', '#c0392b', '#2f6b3a', '#ef8214', '#4fb3e8'];

  /* Code phonétique (système majeur) : c'est lui qui fait le lien entre un
     nombre et son objet. Les deux consonnes de l'objet sont les deux chiffres. */
  var PHONEMES = ['S·Z·C', 'T·D', 'N', 'M', 'R', 'L', 'CH·J', 'K·G', 'F·V', 'P·B'];

  var SERIES = [
    {
      tens: 0, label: '0x', env: 'Cimetière', verso: 'assets/verso/Verso00.webp',
      single: ['Squelette', '', 'vide', '', 'un sceau'],
      cards: [
        ['Faucheuse', '', 'coupe', 'avec', 'des ciseaux'],
        ['Scarabée', '', 'grave', '', 'un CD'],
        ['Chat', 'sur', 'une scène', '', 'tire sa révérence'],
        ['Piranha', 'dans', 'le ciment', '', 'se fige'],
        ['Rat', '', 'télécommande', '', 'une souris'],
        ['Élan', '', 'se baisse en avant', 'avec', 'une selle'],
        ['Kobold', '', 'tire à la fronde', 'sur', "une souche d'arbre"],
        ['Panthère', '', 'porte', '', 'un sac à dos'],
        ['Sith', '', 'enclenche son sabre laser', 'sur', 'un savon'],
        ['Corbeau', '', 'plante', '', 'un sapin']
      ]
    },
    {
      tens: 1, label: '1x', env: 'Désert', verso: 'assets/verso/Verso1_.webp',
      single: ['Aladin', '', 'jette', '', 'des dés'],
      cards: [
        ['Anubis', 'dans', 'une tasse', '', 'tourne sur lui-même'],
        ['Chameau', '', 'se cache', 'derrière', 'une tente'],
        ['Kangourou', '', 'compte', 'de', 'la thune'],
        ['Crabe', '', 'soulève', '', 'un diamant'],
        ['Girafe', '', 'monte', 'dans', 'une tour'],
        ['Bison', '', 'charge', '', 'une télé'],
        ['Serpent', '', 'hypnotise', 'sur', 'une tige'],
        ['Pumba', '', 'conduit', '', 'un tank'],
        ['Touareg', '', 'se couvre', 'avec', 'un duvet'],
        ['Vautour', '', 'plane', 'sur', 'un tapis volant']
      ]
    },
    {
      tens: 2, label: '2x', env: 'Lune', verso: 'assets/verso/Verso2_.webp',
      single: ['ET', '', 'éclaire son doigt', 'sur', 'un nid'],
      cards: [
        ['Shrek', '', 'répare', '', 'un satellite de la NASA'],
        ['Coyote', 'avec', 'une natte', '', 'fait du stop'],
        ['Batman', '', 'projette un batarang', 'dans', 'un ananas'],
        ['Leviathan', '', 'divise', '', 'un nem'],
        ['Bip Bip', '', 'court sur place', 'pour alimenter', 'une noria'],
        ['Husky', '', 'tombe au sol', 'emmêlé dans', 'le fil nylon'],
        ['Taz', '', 'gobe', '', 'une niche'],
        ['Hyène', '', 'rit', 'avec', 'un nougat à la main'],
        ['Un cosmonaute', '', 'flotte', 'devant', 'un navet'],
        ['Hibou', '', 'écrit', 'sur', 'une nappe']
      ]
    },
    {
      tens: 3, label: '3x', env: 'Océan', verso: 'assets/verso/Verso3_.webp',
      single: ['Capitaine Crochet', '', 'tire une corde', 'sur', 'un mât'],
      cards: [
        ['Monstre du Loch Ness', '', 'se goinfre', 'de', 'pop-corn'],
        ['Némo', '', 'accélère', 'sur', 'sa moto'],
        ['Étoile de mer', '', 'déclenche', '', 'une mine'],
        ['Dauphin', '', 'se colle', '', 'un post-it'],
        ['Tortue', '', 'escalade', '', 'un mur'],
        ['Orque', '', 'saute', 'dans', 'une malle'],
        ['Requin', '', 'mâche', '', 'une salade'],
        ['Crocodile', '', 'se balance', 'dans', 'un hamac'],
        ['Plongeur', '', 'fait des bulles', 'entouré de', 'muffins'],
        ['Daffy Duck', '', 'lit', '', 'une carte']
      ]
    },
    {
      tens: 4, label: '4x', env: 'Campagne', verso: 'assets/verso/Verso4_.webp',
      single: ['Golem', '', 'saisit du riz', 'avec', 'ses baguettes'],
      cards: [
        ['Cerbère', '', 'mord', '', 'une rose'],
        ['Éléphant', '', 'danse', 'en écoutant', 'la radio'],
        ['Sonic', '', 'se met en boule', 'dans', 'une arène'],
        ['Escargot', '', 'rame', '', ''],
        ['Taupe', '', 'chausse des lunettes', 'pour voir', 'le RER'],
        ['Phoque', '', 'patine', 'avec', 'des rollers'],
        ['Araignée', '', 'pique', '', 'une ruche'],
        ['Bugs Bunny', '', 'bande', '', 'son arc'],
        ['Spiderman', '', 'fait un jet de toile', 'sur', 'une revue'],
        ['Chauve-souris', '', 'se retourne', 'dans', 'une robe']
      ]
    },
    {
      tens: 5, label: '5x', env: 'Banquise', verso: 'assets/verso/Verso5_.webp',
      single: ['Sid', '', 'dort', 'dans', 'un lit'],
      cards: [
        ['Odin', '', 'forge', '', 'une lance'],
        ['Zèbre', '', 'gratte', '', 'son luth'],
        ['Lama', '', 'tricote', '', 'la laine'],
        ['Morse', '', 'lime', '', 'ses défenses'],
        ['Rhinocéros', '', 'gracie', 'avec', 'des lauriers'],
        ['Pingouin', '', 'tète', '', 'un biberon'],
        ['Ours blanc', '', 'glisse', 'sur', 'une luge'],
        ['Manny', '', 'pilote', '', 'un hélico'],
        ['Olaf', '', 'fait de la balançoire', '', ''],
        ['Eurêka', '', 'regarde', '', 'une loupe']
      ]
    },
    {
      tens: 6, label: '6x', env: 'Mars', verso: 'assets/verso/Verso6_.webp',
      single: ['Élémentaire de feu', '', 'enflamme', '', 'une hache'],
      cards: [
        ['Zombie', '', 'déambule', 'vers', 'une chaise'],
        ['Scorpion', '', 'enfile', '', 'une ceinture de judo'],
        ['Loup-Garou', '', 'traîne', '', 'un boulet'],
        ['Kraken', '', 'secoue', 'de', 'la chaume'],
        ['Ankegh', '', 'remonte', 'sur', 'un char'],
        ['Yéti', '', 'proteste', 'avec', 'un gilet jaune'],
        ['Diable', '', 'secoue', '', 'un joujou'],
        ['Dragon', '', 'fait une bulle', 'avec', 'une chique'],
        ['Soldat', '', 'mitraille', '', 'un chiffon'],
        ['Phénix', '', 'pleure', 'avec', 'un chapeau']
      ]
    },
    {
      tens: 7, label: '7x', env: 'Forêt', verso: 'assets/verso/Verso7_.webp',
      single: ['Ent', '', 'creuse', 'avec', 'ses gants'],
      cards: [
        ['T-Rex', '', 'enfile un masque', 'devant', 'une bouteille de gaz'],
        ['Autruche', '', 'se terre', 'avec', 'un couteau'],
        ['Vieux loup', '', 'boite', 'avec', 'une canne'],
        ['Castor', '', 'ronge', '', 'un camion'],
        ['Écureuil', '', 'tape', 'sur', 'une grue'],
        ['Panda', '', "s'orne", "d'", 'un collier'],
        ['Tigre', '', "s'enferme", 'dans', 'une cage'],
        ['Lion', '', 'sirote', '', 'un coca'],
        ['Singe', '', 'boit', '', 'un café'],
        ['Aigle', '', 'disparaît', 'dans', 'une cape']
      ]
    },
    {
      tens: 8, label: '8x', env: 'Villes', verso: 'assets/verso/Verso8_.webp',
      single: ['Homer', '', 'boit', 'du', 'vin'],
      cards: [
        ['Momie', '', 'lâche', '', 'un vase'],
        ['Cléopâtre', '', 'filme', '', 'une vidéo'],
        ['Nain', '', 'téléphone', '', ''],
        ['Sirène', '', 'souffle', 'de', 'la fumée'],
        ['Barbare', '', 'frappe', '', 'son verre'],
        ['Esquimau', '', 'fait du vélo', '', ''],
        ['Vampire', '', 'suce', 'avec', 'ses fiches'],
        ['Elfe', '', 'touche', '', 'une figue'],
        ['Robot', '', 'offre', '', 'une fève'],
        ['Superman', '', 'décolle', 'devant', 'une barrière Vauban']
      ]
    },
    {
      tens: 9, label: '9x', env: 'Ciel', verso: 'assets/verso/Verso9_.webp',
      single: ['Fée', '', 'lance un sort', 'sur', 'une épée'],
      cards: [
        ['Fantôme', '', 'traverse', '', 'une pizza'],
        ['Génie', '', 'frotte sa lampe', 'avec', 'une batte'],
        ['Soucoupe', '', 'joue', 'du', 'piano'],
        ['Poséidon', '', 'harponne', '', 'une pomme'],
        ['Sorcière', '', 'chevauche un balai', 'avec', 'une poire'],
        ['Père Noël', '', 'gonfle', '', 'des ballons'],
        ['Ptérodactyle', '', 'allume une bougie', 'avec', 'une allumette'],
        ['Pégase', '', 'ouvre', '', 'un paquet'],
        ['Pape', '', 'brandit un crucifix', 'avec', 'un pavé'],
        ['Zeus', '', 'fume', '', 'la pipe']
      ]
    }
  ];

  /* Découpe un tuple en segments affichables, sans les vides. */
  function toParts(tuple) {
    var parts = [];
    for (var i = 0; i < tuple.length; i++) {
      if (tuple[i]) parts.push({ text: tuple[i], bold: i % 2 === 0 });
    }
    return parts;
  }

  function phrase(tuple) {
    return toParts(tuple).map(function (p) { return p.text; }).join(' ');
  }

  /* Deck à plat : pour chaque série, le chiffre simple puis les dix nombres. */
  var DECK = [];
  var BY_ID = {};

  SERIES.forEach(function (s) {
    function push(id, tuple, tensDigit, unitDigit, isSingle) {
      var card = {
        id: id,
        tens: s.tens,
        tensDigit: tensDigit,
        unitDigit: unitDigit,
        single: isSingle,
        env: s.env,
        label: s.label,
        parts: toParts(tuple),
        phrase: phrase(tuple),
        img: 'assets/pao/' + id + '.webp',
        verso: s.verso,
        anchor: ANCHOR_COLORS[unitDigit],
        anchorName: ANCHOR_NAMES[unitDigit],
        tensColor: ANCHOR_COLORS[s.tens]
      };
      DECK.push(card);
      BY_ID[id] = card;
    }

    push(String(s.tens), s.single, null, s.tens, true);
    s.cards.forEach(function (tuple, i) {
      push(String(s.tens) + String(i), tuple, s.tens, i, false);
    });
  });

  /* Les 100 cartes à deux chiffres, pour le tirage aléatoire et les dates. */
  var PAIRS = DECK.filter(function (c) { return !c.single; });

  /* Les dates historiques illustrées (dossier Dates/ du projet),
     dans l'ordre chronologique. `value` = chiffres saisis dans le champ,
     `label` = affichage (− pour av. J.-C.), `event` = libellé court de la
     grille, `events` = tous les événements de la scène quand elle en fusionne
     plusieurs (ou précise le libellé court), `place` = le lieu choisi pour
     l'image, `who` = les protagonistes présents dans la scène (colonne
     « Figures historiques » de Dates/prompts_dates.md),
     `img` = nom de fichier quand il diffère de `value`, `desc` = description
     de l'événement en quelques lignes (03.12.2026, rédigée par Claude, à relire ;
     lue par le tableau de bord des projets, pas encore affichée par l'app). */
  var DATES = [
    { value: '753',  label: '−753',  event: 'Fondation de Rome', place: 'Bord du Tibre', img: '0753',
      who: ['Romulus et Rémus', 'la louve'],
      desc: 'Selon la tradition reprise par Tite-Live et Varron, Romulus trace l’enceinte de Rome sur le Palatin le 21 avril 753 av. J.-C. Abandonnés sur le Tibre, les jumeaux auraient été recueillis par une louve. Après une querelle, Romulus tue Rémus et devient le premier roi. Date légendaire, que l’archéologie ne confirme pas.' },
    { value: '604',  label: '−604',  event: 'Naissance de Lao Tseu', place: 'Village de Quren (Chine)', img: '0604',
      who: ['Lao Tseu nouveau-né (cheveux blancs)', 'ses parents'],
      desc: 'Date traditionnelle de la naissance de Laozi (Lao Tseu), à qui l’on attribue le Daodejing, texte fondateur du taoïsme. Selon la légende, il serait né déjà vieux, les cheveux blancs, d’où son nom de « vieux maître ». Son existence historique et ses dates restent incertaines.' },
    { value: '563',  label: '−563',  event: 'Naissance de Bouddha', place: 'Jardin de Lumbini', img: '0563',
      who: ['Māyā', 'Siddhartha nouveau-né'],
      desc: 'Date traditionnelle de la naissance de Siddhartha Gautama, le futur Bouddha, dans le jardin de Lumbini (Népal actuel). Selon la tradition, la reine Māyā le met au monde debout, en se tenant à une branche. Prince du clan des Shakya, il renonce au palais pour chercher la fin de la souffrance. Les historiens placent souvent sa naissance plus tard, vers −480.' },
    { value: '509',  label: '−509',  event: 'République romaine',
      events: ['Expulsion de Tarquin le Superbe', 'Serment de Brutus'], place: 'Forum de Rome', img: '0509',
      who: ['Brutus', 'Tarquin le Superbe'],
      desc: 'Après le viol de Lucrèce par un fils du roi, Lucius Junius Brutus soulève Rome et chasse Tarquin le Superbe, dernier des sept rois. Il fait jurer au peuple qu’aucun roi ne régnera plus sur Rome. La République naît, avec deux consuls élus chaque année, dont Brutus. Récit en partie légendaire, transmis par Tite-Live.' },
    { value: '490',  label: '−490',  event: 'Bataille de Marathon', place: 'Plaine de Marathon', img: '0490',
      who: ['Miltiade', 'Datis'],
      desc: 'Première guerre médique : l’armée perse de Darius Ier, commandée par Datis et Artapherne, débarque près de Marathon. Les hoplites athéniens et platéens, menés par Miltiade, la battent. La victoire sauve Athènes ; la légende du messager courant jusqu’à la ville inspire le marathon moderne.' },
    { value: '333',  label: '−333',  event: 'Bataille d’Issos', place: 'Plaine d’Issos', img: '0333',
      who: ['Alexandre le Grand', 'Darius III'],
      desc: 'Alexandre le Grand affronte Darius III près d’Issos, au fond du golfe d’Alexandrette (Turquie actuelle). Sa cavalerie enfonce les lignes perses et Darius s’enfuit, laissant sur place sa mère, son épouse et ses filles. La victoire ouvre à Alexandre la Syrie, la Phénicie puis l’Égypte.' },
    { value: '52',   label: '−52',   event: 'Alésia',
      events: ['Reddition de Vercingétorix'], place: 'Alésia', img: '052',
      who: ['Vercingétorix', 'Jules César'],
      desc: 'Assiégé dans l’oppidum d’Alésia par les légions de Jules César, Vercingétorix voit échouer l’armée de secours gauloise. Il se rend et dépose ses armes devant César. Emmené à Rome, il est exhibé lors du triomphe de 46 av. J.-C., puis exécuté. La défaite met fin à la résistance gauloise organisée.' },
    { value: '46',   label: '−46',   event: 'Calendrier julien', place: 'Domus Publica, Rome', img: '046',
      who: ['Jules César', 'Sosigène'],
      desc: 'Conseillé par l’astronome Sosigène d’Alexandrie, Jules César réforme le calendrier romain, décalé de plusieurs mois sur les saisons. L’année −46, allongée à 445 jours pour rattraper le retard, est dite « année de confusion ». Dès −45, l’année compte 365 jours, avec un jour bissextile tous les quatre ans.' },
    { value: '27',   label: '−27',   event: 'Octave devient Auguste', place: 'Curie Julia, Rome', img: '027',
      who: ['Octave (Auguste)', 'Munatius Plancus', 'Agrippa'],
      desc: 'Le 16 janvier 27 av. J.-C., sur proposition de Munatius Plancus, le Sénat confère à Octave le titre d’Augustus, quelques jours après qu’il a feint de rendre ses pouvoirs à la République. Avec son fidèle Agrippa, il fonde le Principat : l’Empire romain naît sous des formes républicaines.' },
    { value: '64',   label: '64',    event: 'Incendie de Rome', place: 'Le Palatin, Rome',
      who: ['Néron'],
      desc: 'Dans la nuit du 18 au 19 juillet 64, un incendie part du Circus Maximus et ravage Rome pendant six jours, puis reprend. Sur quatorze quartiers, trois sont rasés et sept gravement touchés. Accusé par la rumeur, Néron rejette la faute sur les chrétiens, qu’il fait persécuter, puis bâtit sa Domus Aurea sur les ruines.' },
    { value: '293',  label: '293',   event: 'Tétrarchie',
      events: ['Fondation de la Tétrarchie'], place: 'Palais de Mediolanum (Milan)',
      who: ['Dioclétien', 'Maximien', 'Constance Chlore', 'Galère'],
      desc: 'Dioclétien, qui partage le titre d’Auguste avec Maximien depuis 286, leur adjoint deux Césars : Galère et Constance Chlore. Les quatre princes se répartissent la défense de l’empire depuis plusieurs capitales, dont Milan. Le groupe de porphyre des Tétrarques, à Venise, les montre enlacés.' },
    { value: '313',  label: '313',   event: 'Édit de Milan', place: 'Palais impérial de Milan',
      who: ['Constantin', 'Licinius'],
      desc: 'Réunis à Milan, Constantin et Licinius s’accordent sur la politique religieuse de l’empire. Les chrétiens obtiennent la liberté de culte et la restitution des biens confisqués lors des persécutions. Le texte, connu par Lactance et Eusèbe, n’est pas un édit au sens strict, mais il met fin aux persécutions.' },
    { value: '392',  label: '392',   event: 'Édit de Théodose',
      events: ['Édit de Théodose contre le paganisme'], place: 'Temple païen, Constantinople',
      who: ['Théodose Ier', 'Rufin'],
      desc: 'Le 8 novembre 392, Théodose Ier, entouré de son préfet du prétoire Rufin, interdit dans tout l’empire les sacrifices et le culte païen, même privé. Le christianisme nicéen, religion officielle depuis l’édit de Thessalonique (380), devient la seule religion tolérée. Beaucoup de temples sont fermés ou détruits.' },
    { value: '410',  label: '410',   event: 'Sac de Rome par Alaric', place: 'Porte Salaria, Rome', img: '0410',
      who: ['Alaric'],
      desc: 'Le 24 août 410, les Wisigoths d’Alaric entrent dans Rome par la porte Salaria et pillent la ville pendant trois jours. C’est la première prise de Rome par un ennemi depuis les Gaulois, huit siècles plus tôt. Le choc est immense ; saint Augustin y répond par La Cité de Dieu.' },
    { value: '451',  label: '451',   event: 'Champs Catalauniques',
      events: ['Bataille des champs Catalauniques'], place: 'Champs Catalauniques',
      who: ['Aetius', 'Attila'],
      desc: 'Aux champs Catalauniques, en Champagne, le général romain Aetius, allié aux Wisigoths du roi Théodoric Ier, arrête Attila et ses Huns. Le combat est très meurtrier et Théodoric y meurt. Attila se retire vers le Rhin : la Gaule est sauvée, mais il envahit l’Italie dès l’année suivante.' },
    { value: '476',  label: '476',   event: 'Fin de l’Empire d’Occident',
      events: ['Abdication de Romulus Augustule'], place: 'Ravenne',
      who: ['Romulus Augustule', 'Odoacre'],
      desc: 'En septembre 476, le chef germain Odoacre dépose à Ravenne le jeune empereur Romulus Augustule, encore adolescent, et l’envoie en Campanie avec une pension. Il renvoie les insignes impériaux à Constantinople et gouverne l’Italie comme roi. Cette date marque par convention la fin de l’Empire romain d’Occident.' },
    { value: '496',  label: '496',   event: 'Baptême de Clovis', place: 'Baptistère de Reims',
      who: ['Clovis', 'saint Remi'],
      desc: 'Après une victoire sur les Alamans, Clovis, roi des Francs, se fait baptiser à Reims par l’évêque Remi, un jour de Noël. Selon Grégoire de Tours, plus de trois mille de ses guerriers sont baptisés avec lui. Clovis s’assure ainsi l’appui de l’Église et de l’aristocratie gallo-romaine. La date exacte, de 496 à 499, reste discutée.' },
    { value: '622',  label: '622',   event: 'Hégire', place: 'Médine',
      who: ['Le Prophète (de dos, voilé)', 'Abou Bakr'],
      desc: 'Menacé à La Mecque, le prophète Mahomet quitte la ville avec son compagnon Abou Bakr et rejoint Yathrib, qui deviendra Médine. Cette émigration, l’Hégire, fonde la première communauté musulmane organisée. Elle sert de point de départ au calendrier musulman, institué quelques années plus tard par le calife Omar.' },
    { value: '732',  label: '732',   event: 'Bataille de Poitiers', place: 'Champ de bataille de Poitiers',
      who: ['Charles Martel', 'Abd al-Rahman al-Ghafiqi'],
      desc: 'Près de Poitiers, Charles Martel, maire du palais franc, arrête l’armée d’Abd al-Rahman al-Ghafiqi, gouverneur d’al-Andalus, qui marchait sur Tours. Le gouverneur est tué et ses troupes se retirent dans la nuit. La victoire renforce le pouvoir de Charles Martel et de sa famille, les futurs Carolingiens.' },
    { value: '751',  label: '751',   event: 'Sacre de Pépin le Bref',
      events: ['Onction de Pépin le Bref', 'Tonsure de Childéric III'], place: 'Abbatiale de Soissons',
      who: ['Pépin le Bref', 'Boniface', 'Childéric III'],
      desc: 'Avec l’accord du pape Zacharie, Pépin le Bref, maire du palais, dépose le dernier roi mérovingien, Childéric III, qui est tonsuré et enfermé dans un monastère. Élu roi par les grands à Soissons, Pépin reçoit l’onction, peut-être des mains de Boniface. C’est le début de la dynastie carolingienne.' },
    { value: '800',  label: '800',   event: 'Couronnement de Charlemagne', place: 'Saint-Pierre de Rome',
      who: ['Charlemagne', 'le pape Léon III'],
      desc: 'Le jour de Noël de l’an 800, dans la basilique Saint-Pierre de Rome, le pape Léon III pose la couronne impériale sur la tête de Charlemagne, roi des Francs et des Lombards. Pour la première fois depuis 476, un empereur règne en Occident. Selon son biographe Éginhard, Charlemagne aurait été surpris par le geste du pape.' },
    { value: '987',  label: '987',   event: 'Sacre d’Hugues Capet', place: 'Cathédrale de Noyon', img: '0987',
      who: ['Hugues Capet', 'Adalbéron de Reims'],
      desc: 'À la mort du dernier Carolingien, Louis V, les grands du royaume élisent Hugues Capet à Senlis, à l’appel de l’archevêque Adalbéron de Reims. Hugues est sacré roi des Francs, probablement à Noyon, le 3 juillet 987. Il fonde la dynastie capétienne, dont les branches régneront sur la France jusqu’en 1848.' },
    { value: '1099', label: '1099',  event: 'Prise de Jérusalem',
      events: ['Prise de Jérusalem', 'Godefroy refuse la couronne'], place: 'Saint-Sépulcre, Jérusalem',
      who: ['Godefroy de Bouillon', 'les croisés'],
      desc: 'Le 15 juillet 1099, au terme de la première croisade, les croisés prennent Jérusalem d’assaut et massacrent une grande partie de ses habitants. Élu pour gouverner la ville, Godefroy de Bouillon refuse de porter une couronne d’or là où le Christ a porté une couronne d’épines. Il prend le titre d’avoué du Saint-Sépulcre.' },
    { value: '1204', label: '1204',  event: 'Sac de Constantinople', place: 'Constantinople',
      who: ['Enrico Dandolo', 'Baudouin de Flandre'],
      desc: 'Détournée de son but, la quatrième croisade s’empare de Constantinople, ville chrétienne, le 13 avril 1204, et la pille pendant trois jours. Le doge de Venise Enrico Dandolo, âgé et presque aveugle, y joue un rôle décisif. Baudouin de Flandre devient le premier empereur latin de Constantinople ; les chevaux de bronze de Saint-Marc partent à Venise.' },
    { value: '1453', label: '1453',  event: 'Chute de Constantinople', place: 'Constantinople',
      who: ['Mehmed II', 'Constantin XI'],
      desc: 'Le 29 mai 1453, après un siège de près de deux mois, le sultan ottoman Mehmed II prend Constantinople. Le dernier empereur byzantin, Constantin XI, meurt en combattant. La ville devient la capitale ottomane et Sainte-Sophie est transformée en mosquée : c’est la fin de l’Empire byzantin.' },
    { value: '1455', label: '1455',  event: 'Bible de Gutenberg', place: 'Atelier de Gutenberg, Mayence',
      who: ['Gutenberg'],
      desc: 'À Mayence, l’atelier de Johannes Gutenberg achève vers 1455 la Bible à quarante-deux lignes, premier grand livre imprimé en Europe avec des caractères mobiles en métal. Environ cent quatre-vingts exemplaires sont tirés, sur papier et sur vélin. L’imprimerie transforme ensuite la diffusion du savoir.' },
    { value: '1492', label: '1492',  event: 'Découverte de l’Amérique', place: 'Plage de Guanahani',
      who: ['Christophe Colomb'],
      desc: 'Le 12 octobre 1492, après dix semaines de traversée, Christophe Colomb, au service des Rois catholiques, débarque sur une île des Bahamas que les Taïnos appellent Guanahani ; il la baptise San Salvador. Il croit avoir atteint les Indes. Son voyage ouvre la colonisation européenne des Amériques.' },
    { value: '1498', label: '1498',  event: 'Vasco de Gama en Inde', place: 'Palais du Zamorin, Calicut',
      who: ['Vasco de Gama', 'le Zamorin de Calicut'],
      desc: 'Parti de Lisbonne en 1497, Vasco de Gama contourne l’Afrique par le cap de Bonne-Espérance et atteint Calicut, sur la côte de Malabar, en mai 1498. Il est reçu par le Zamorin, souverain de la ville, que les présents portugais déçoivent. Il ouvre la route maritime des épices entre l’Europe et l’Inde.' },
    { value: '1515', label: '1515',  event: 'Marignan',
      events: ['Bataille de Marignan', 'François Ier adoubé par Bayard'], place: 'Champ de bataille de Marignan',
      who: ['François Ier', 'Bayard'],
      desc: 'Les 13 et 14 septembre 1515, à Marignan, près de Milan, le jeune François Ier bat les mercenaires suisses alliés du duc de Milan. Selon la tradition, il se fait armer chevalier sur le champ de bataille par Bayard, le « chevalier sans peur et sans reproche ». La défaite conduit les Confédérés à la paix perpétuelle avec la France (1516).' },
    { value: '1517', label: '1517',  event: '95 thèses de Luther', place: 'Schlosskirche, Wittenberg',
      who: ['Luther'],
      desc: 'Le 31 octobre 1517, le moine augustin Martin Luther publie à Wittenberg 95 thèses contre la vente des indulgences. Selon la tradition, il les affiche sur la porte de l’église du château. Diffusé par l’imprimerie, le texte lance la Réforme protestante et la rupture avec Rome.' },
    { value: '1522', label: '1522',  event: 'Premier tour du monde',
      events: ['Retour du premier tour du monde'], place: 'Port de Séville',
      who: ['Elcano'],
      desc: 'Le 6 septembre 1522, la Victoria rentre en Espagne avec dix-huit survivants commandés par Juan Sebastián Elcano, puis remonte le fleuve jusqu’à Séville. Partie en 1519 sous les ordres de Magellan, tué aux Philippines, l’expédition comptait cinq navires et plus de deux cents hommes. C’est le premier tour du monde.' },
    { value: '1530', label: '1530',  event: 'Diète d’Augsbourg',
      events: ['Confession d’Augsbourg', 'Couronnement de Charles Quint à Bologne'], place: 'Augsbourg',
      who: ['Charles Quint', 'Mélanchthon', 'le légat Campeggio'],
      desc: 'Le 24 février 1530, à Bologne, le pape Clément VII couronne Charles Quint empereur : c’est le dernier empereur couronné par un pape. En juin, à la diète d’Augsbourg, les luthériens présentent leur profession de foi, rédigée par Philippe Mélanchthon : la Confession d’Augsbourg. Le légat Campeggio y représente le pape ; la réconciliation échoue.' },
    { value: '1789', label: '1789',  event: 'Prise de la Bastille', place: 'La Bastille, Paris',
      who: ['Le peuple de Paris'],
      desc: 'Le 14 juillet 1789, des Parisiens en armes, à la recherche de poudre, prennent d’assaut la Bastille, forteresse et prison royale devenue le symbole de l’arbitraire. Le gouverneur de Launay est tué. L’événement marque le début de la Révolution française ; le 14 juillet devient fête nationale en 1880.' },
    { value: '1804', label: '1804',  event: 'Sacre de Napoléon',
      events: ['Sacre de Napoléon', 'Code civil'], place: 'Notre-Dame de Paris',
      who: ['Napoléon', 'Joséphine', 'Pie VII', 'Cambacérès'],
      desc: 'Le 2 décembre 1804, à Notre-Dame de Paris, Napoléon se couronne lui-même empereur des Français en présence du pape Pie VII, puis couronne Joséphine. Le 21 mars de la même année, le Code civil, préparé sous l’impulsion de Cambacérès, avait été promulgué. Il fonde encore aujourd’hui le droit civil français.' },
    { value: '1805', label: '1805',  event: 'Austerlitz · Trafalgar',
      events: ['Bataille d’Austerlitz', 'Bataille de Trafalgar'], place: 'Champ de bataille d’Austerlitz',
      who: ['Napoléon', 'Berthier', 'Murat', 'Nelson'],
      desc: 'Le 21 octobre 1805, au large du cap Trafalgar, la flotte britannique de Nelson détruit la flotte franco-espagnole ; Nelson est tué pendant le combat. Le 2 décembre, à Austerlitz, en Moravie, Napoléon, avec Berthier et Murat, écrase les armées russe et autrichienne lors de la « bataille des Trois Empereurs ».' },
    { value: '1885', label: '1885',  event: 'Vaccin contre la rage',
      events: ['Premier vaccin contre la rage'], place: 'Laboratoire de la rue d’Ulm, Paris',
      who: ['Pasteur', 'Grancher', 'Joseph Meister'],
      desc: 'Le 6 juillet 1885, Joseph Meister, neuf ans, mordu par un chien enragé, reçoit à Paris la première injection du vaccin de Louis Pasteur. Le médecin Jacques-Joseph Grancher pratique les injections, Pasteur n’étant pas médecin. L’enfant survit : c’est le premier traitement réussi contre la rage chez l’humain.' },
    { value: '1933', label: '1933',  event: 'Hitler chancelier',
      events: ['Hitler chancelier', 'Incendie du Reichstag', 'Investiture de Roosevelt'], place: 'Le Reichstag, Berlin',
      who: ['Hindenburg', 'Hitler', 'Roosevelt'],
      desc: 'Le 30 janvier 1933, le président Hindenburg nomme Adolf Hitler chancelier d’Allemagne. Le 27 février, l’incendie du Reichstag sert de prétexte pour suspendre les libertés fondamentales. Le 4 mars, Franklin D. Roosevelt devient président des États-Unis et lance le New Deal face à la crise.' },
    { value: '1957', label: '1957',  event: 'Traité de Rome',
      events: ['Traité de Rome', 'Laïka dans l’espace'], place: 'Piazza del Campidoglio, Rome',
      who: ['Adenauer', 'Spaak', 'Pineau', 'Segni', 'Bech', 'Luns', 'Laïka'],
      desc: 'Le 25 mars 1957, au Capitole à Rome, la France, l’Allemagne de l’Ouest, l’Italie, la Belgique, les Pays-Bas et le Luxembourg signent les traités instituant la Communauté économique européenne et Euratom. Le 3 novembre, l’URSS lance Spoutnik 2 avec la chienne Laïka, premier animal mis en orbite, qui meurt quelques heures plus tard.' },
    { value: '1961', label: '1961',  event: 'Mur de Berlin · Gagarine',
      events: ['Construction du mur de Berlin', 'Vol de Gagarine'], place: 'Bernauer Straße, Berlin',
      who: ['Gagarine', 'Ulbricht', 'les Vopos'],
      desc: 'Le 12 avril 1961, Youri Gagarine devient le premier homme dans l’espace, à bord de Vostok 1. Dans la nuit du 12 au 13 août, le régime est-allemand de Walter Ulbricht ferme la frontière à Berlin et commence la construction d’un mur. Dans la Bernauer Straße, des habitants sautent par les fenêtres pour passer à l’Ouest.' },
    { value: '1962', label: '1962',  event: 'Crise de Cuba · Évian',
      events: ['Crise des missiles de Cuba', 'Accords d’Évian'], place: 'Bureau ovale, Maison-Blanche',
      who: ['Kennedy', 'Khrouchtchev', 'de Gaulle', 'Krim Belkacem'],
      desc: 'En octobre 1962, la découverte de missiles nucléaires soviétiques à Cuba oppose Kennedy et Khrouchtchev pendant treize jours ; le monde frôle la guerre nucléaire, avant le retrait des missiles. En mars, les accords d’Évian, conclus entre le gouvernement du général de Gaulle et le FLN, représenté par Krim Belkacem, avaient mis fin à la guerre d’Algérie.' },
    { value: '1963', label: '1963',  event: 'Assassinat de Kennedy',
      events: ['Assassinat de Kennedy', 'Discours « I have a dream »'], place: 'Dealey Plaza, Dallas',
      who: ['Kennedy', 'Jackie', 'le gouverneur Connally', 'Martin Luther King'],
      desc: 'Le 28 août 1963, lors de la marche sur Washington, Martin Luther King prononce son discours « I have a dream » devant le Lincoln Memorial. Le 22 novembre, à Dallas, John F. Kennedy est assassiné dans sa voiture décapotable, aux côtés de son épouse Jackie, sur Dealey Plaza ; le gouverneur John Connally est blessé.' },
    { value: '1969', label: '1969',  event: 'Premiers pas sur la Lune', place: 'Mer de la Tranquillité, Lune',
      who: ['Armstrong', 'Aldrin'],
      desc: 'Le 20 juillet 1969, la mission Apollo 11 pose le module lunaire Eagle sur la mer de la Tranquillité. Neil Armstrong, puis Buzz Aldrin, marchent sur la Lune, tandis que Michael Collins reste en orbite. Armstrong : « Un petit pas pour l’homme, un bond de géant pour l’humanité. »' },
    { value: '1982', label: '1982',  event: 'Lancement du Minitel', place: 'Agence Télécom, Rennes',
      who: ['Louis Mexandeau'],
      desc: 'Après des expérimentations à Vélizy et en Ille-et-Vilaine, la France lance en 1982 le Minitel, terminal prêté gratuitement aux abonnés du téléphone pour consulter l’annuaire et des services en ligne. Le ministre des PTT Louis Mexandeau en accompagne le déploiement. Le service fonctionne jusqu’en 2012.' },
    { value: '1989', label: '1989',  event: 'Chute du mur de Berlin',
      events: ['Chute du mur de Berlin', 'Concert de Rostropovitch'], place: 'Checkpoint Charlie, Berlin',
      who: ['Rostropovitch'],
      desc: 'Le 9 novembre 1989, après des semaines de manifestations en RDA, l’annonce confuse d’une ouverture des frontières pousse les Berlinois de l’Est vers les postes-frontières, qui finissent par s’ouvrir : le mur de Berlin tombe. Le 11 novembre, le violoncelliste Mstislav Rostropovitch joue Bach au pied du mur, près de Checkpoint Charlie.' },
    { value: '1990', label: '1990',  event: 'Naissance du Web', place: 'Bureau de Tim Berners-Lee, CERN',
      who: ['Tim Berners-Lee', 'Robert Cailliau'],
      desc: 'Au CERN, à Genève, Tim Berners-Lee, aidé de Robert Cailliau, met au point le World Wide Web : adresses URL, langage HTML, protocole HTTP. Fin 1990, le premier serveur et le premier navigateur fonctionnent sur un ordinateur NeXT. Le CERN verse le Web dans le domaine public en 1993.' },
    { value: '1991', label: '1991',  event: 'Fin de l’URSS',
      events: ['Démission de Gorbatchev', 'Fin de l’URSS'], place: 'Le Kremlin, Moscou',
      who: ['Gorbatchev'],
      desc: 'Le 25 décembre 1991, Mikhaïl Gorbatchev annonce à la télévision sa démission de la présidence de l’URSS. Le soir même, le drapeau soviétique est descendu du Kremlin et remplacé par le drapeau russe. L’Union soviétique, déjà quittée par ses républiques, est dissoute le lendemain.' },
    { value: '1992', label: '1992',  event: 'Traité de Maastricht', place: 'Maastricht',
      who: ['Mitterrand', 'Kohl', 'Delors', 'Major', 'Lubbers'],
      desc: 'Négocié à Maastricht en décembre 1991 par les chefs d’État et de gouvernement, dont Mitterrand, Kohl et Major, sous la présidence néerlandaise de Ruud Lubbers et avec Jacques Delors, le traité sur l’Union européenne est signé le 7 février 1992. Il crée l’Union européenne et la citoyenneté européenne, et prévoit la monnaie unique, l’euro.' }
  ];

  global.PAO = {
    ANCHOR_NAMES: ANCHOR_NAMES,
    ANCHOR_COLORS: ANCHOR_COLORS,
    PHONEMES: PHONEMES,
    SERIES: SERIES,
    DECK: DECK,
    PAIRS: PAIRS,
    DATES: DATES,
    byId: function (id) { return BY_ID[id] || null; }
  };
})(window);
