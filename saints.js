/* ================================================================
   AIMEZ-VOUS : LES SAINTS (le seul fichier à modifier pour les saints)
   ----------------------------------------------------------------
   Pour chaque saint :
     nom     : son nom, tel qu'il s'affiche
     cat     : sa famille (voir la liste FAMILLES ci-dessous)
     fete    : jour et mois de sa fête, ex. [19, 3] pour le 19 mars
     dates   : ses dates de vie (facultatif)
     patron  : ce dont il est le patron (facultatif)
     vie     : sa vie en quelques phrases
     refs    : ses références (Bible, écrits, documents de l'Église)
     priere  : une prière. Écrivez-la entre deux accents graves ` `
               pour garder les retours à la ligne.
     img     : sa photo, placée à côté de index.html (facultatif,
               ex. "saint-joseph.png"). Si vide, un médaillon avec
               son nom est affiché.
   ================================================================ */

const FAMILLES = [
  { id:"marie",     nom:"La Vierge Marie",          couleur:"#2C4A86" },
  { id:"apotres",   nom:"Apôtres et témoins",        couleur:"#8B2E2E" },
  { id:"docteurs",  nom:"Docteurs de l'Église",      couleur:"#5B3F8C" },
  { id:"fondateurs",nom:"Fondateurs et religieux",   couleur:"#6B4A1F" },
  { id:"modernes",  nom:"Saints d'aujourd'hui",      couleur:"#1F6B5C" },
  { id:"maurice",   nom:"Maurice et océan Indien",   couleur:"#B8860B" }
];

const SAINTS = [
  /* ----- La Vierge Marie ----- */
  { nom:"Sainte Marie, Mère de Dieu", cat:"marie", fete:[1,1], dates:"", patron:"Mère de l'Église et de tous les croyants", refs:"Luc 1, 26-38 ; Jean 19, 25-27 ; Actes 1, 14", img:"",
    vie:"Jeune fille de Nazareth, Marie dit « oui » à l'ange Gabriel et devient la mère de Jésus. Elle le suit jusqu'à la croix et prie avec les apôtres au matin de la Pentecôte. L'Église la fête le 1er janvier comme Mère de Dieu, et aussi le 15 août pour son Assomption et le 8 décembre pour l'Immaculée Conception.",
    priere:`Sainte Marie, Mère de Dieu,
vous avez dit oui sans tout comprendre,
apprenez-moi à faire confiance comme vous.
Gardez ma famille sous votre manteau,
et conduisez-nous tous vers votre Fils Jésus.
Amen.` },

  { nom:"Notre-Dame de Lourdes", cat:"marie", fete:[11,2], dates:"Apparitions en 1858", patron:"Les malades", refs:"Récit des apparitions de 1858 (Sanctuaire Notre-Dame de Lourdes) ; Journée mondiale du malade instituée par Jean-Paul II (1992)", img:"",
    vie:"Le 11 février 1858, la Vierge Marie apparaît à Bernadette Soubirous dans la grotte de Massabielle, à Lourdes. Elle lui apparaît dix-huit fois et se présente comme « l'Immaculée Conception ». Une source jaillit dans la grotte, et des millions de pèlerins et de malades y viennent chaque année. Le 11 février est aussi la Journée mondiale du malade.",
    priere:`Notre-Dame de Lourdes,
à la grotte de Massabielle vous avez souri à Bernadette.
Regardez aujourd'hui tous ceux qui souffrent :
les malades, les personnes seules, ceux qui ont perdu l'espérance.
Donnez-nous un cœur simple et pur,
et conduisez-nous à la source de la vie, Jésus.
Amen.` },

  /* ----- Apôtres et témoins ----- */
  { nom:"Saint Joseph", cat:"apotres", fete:[19,3], dates:"Ier siècle", patron:"L'Église universelle, les pères de famille, les travailleurs", refs:"Matthieu 1, 18-25 ; Matthieu 2, 13-23 ; Luc 2, 41-52", img:"",
    vie:"Charpentier de Nazareth, Joseph est l'époux de Marie et le père nourricier de Jésus. Homme juste et silencieux, il écoute Dieu dans ses rêves et protège la Sainte Famille, jusqu'à la fuite en Égypte. Il est aussi fêté le 1er mai comme saint Joseph travailleur.",
    priere:`Saint Joseph, homme juste et fidèle,
vous avez veillé sur Jésus et Marie.
Veillez aussi sur nos familles et sur notre travail.
Donnez aux pères la force et la tendresse,
et soyez près de nous à l'heure de notre mort.
Amen.` },

  { nom:"Saints Joachim et Anne", cat:"apotres", fete:[26,7], dates:"Ier siècle avant J.-C.", patron:"Les grands-parents", refs:"Tradition de l'Église, rapportée par le Protévangile de Jacques (IIe siècle, texte non biblique)", img:"",
    vie:"Selon la tradition de l'Église, Joachim et Anne sont les parents de la Vierge Marie, donc les grands-parents de Jésus. Ils l'ont élevée dans la foi et la prière. L'Église les fête ensemble, et ils sont les patrons des grands-parents.",
    priere:`Saints Joachim et Anne,
vous avez élevé Marie dans l'amour de Dieu.
Bénissez nos grands-parents et nos anciens,
et aidez-nous à transmettre la foi
à nos enfants et à nos petits-enfants.
Amen.` },

  { nom:"Saint Jean-Baptiste", cat:"apotres", fete:[24,6], dates:"Ier siècle", patron:"Les baptisés", refs:"Luc 1, 57-80 ; Jean 1, 29 ; Marc 6, 17-29", img:"",
    vie:"Fils d'Élisabeth et de Zacharie, Jean prépare le chemin du Seigneur dans le désert et baptise dans le Jourdain. C'est lui qui montre Jésus en disant : « Voici l'Agneau de Dieu ». Il meurt martyr pour avoir dit la vérité au roi Hérode. L'Église fête sa naissance le 24 juin.",
    priere:`Saint Jean-Baptiste,
vous avez montré Jésus à tous ceux qui cherchaient Dieu.
Aidez-moi à préparer le chemin du Seigneur dans ma vie,
à dire la vérité avec courage,
et à laisser grandir Jésus en moi.
Amen.` },

  { nom:"Saints Pierre et Paul", cat:"apotres", fete:[29,6], dates:"Morts martyrs à Rome vers 64-67", patron:"L'Église de Rome, les pêcheurs (Pierre), les missionnaires (Paul)", refs:"Matthieu 16, 13-19 ; Jean 21, 15-19 ; Actes 9, 1-19", img:"",
    vie:"Pierre, le pêcheur de Galilée, reçoit de Jésus la charge de conduire l'Église : il est le premier pape. Paul, d'abord persécuteur des chrétiens, est retourné sur le chemin de Damas et devient l'apôtre des nations. Tous deux donnent leur vie pour le Christ à Rome, et l'Église les fête le même jour.",
    priere:`Saints Pierre et Paul, colonnes de l'Église,
vous avez suivi Jésus malgré vos faiblesses.
Donnez-nous votre foi solide et votre zèle,
pour annoncer l'Évangile autour de nous.
Priez pour notre pape et pour toute l'Église.
Amen.` },

  { nom:"Sainte Marie-Madeleine", cat:"apotres", fete:[22,7], dates:"Ier siècle", patron:"Les convertis, les femmes qui annoncent la foi", refs:"Luc 8, 1-3 ; Jean 19, 25 ; Jean 20, 1-18 ; décret de la Congrégation pour le culte divin élevant sa mémoire en fête (2016)", img:"",
    vie:"Disciple fidèle de Jésus, Marie de Magdala le suit jusqu'au pied de la croix. Au matin de Pâques, elle est la première à voir le Seigneur ressuscité, qui l'envoie annoncer la nouvelle aux disciples. C'est pourquoi on l'appelle « l'apôtre des apôtres ».",
    priere:`Sainte Marie-Madeleine,
au matin de Pâques, Jésus vous a appelée par votre nom.
Apprenez-moi à le chercher avec amour,
à le reconnaître quand il m'appelle,
et à annoncer avec joie qu'il est vivant.
Amen.` },

  { nom:"Saint Étienne", cat:"apotres", fete:[26,12], dates:"Mort vers l'an 36", patron:"Les diacres", refs:"Actes 6, 1 – 8, 2", img:"",
    vie:"Choisi par les apôtres pour servir les pauvres, Étienne est l'un des sept premiers diacres. Plein de foi et d'Esprit Saint, il annonce le Christ avec force. Il est lapidé à Jérusalem en pardonnant à ceux qui le tuent : c'est le premier martyr chrétien.",
    priere:`Saint Étienne, premier martyr,
vous avez pardonné à ceux qui vous faisaient du mal.
Donnez-moi un cœur capable de pardonner,
la force de témoigner de ma foi,
et l'amour pour servir les plus pauvres.
Amen.` },

  { nom:"Saint Jean, apôtre", cat:"apotres", fete:[27,12], dates:"Ier siècle", patron:"Les écrivains et les théologiens", refs:"Jean 13, 23 ; Jean 19, 26-27 ; 1 Jean 4, 8", img:"",
    vie:"Pêcheur de Galilée et frère de Jacques, Jean est « le disciple que Jésus aimait ». Au pied de la croix, Jésus lui confie sa mère. On lui attribue un évangile, trois lettres et l'Apocalypse. C'est lui qui écrit : « Dieu est amour ».",
    priere:`Saint Jean, disciple bien-aimé,
vous avez reposé sur le cœur de Jésus.
Apprenez-moi à aimer comme lui,
à accueillir Marie dans ma maison,
et à vivre ce commandement : « Aimez-vous les uns les autres ».
Amen.` },

  { nom:"Saint Michel Archange", cat:"apotres", fete:[29,9], dates:"", patron:"La protection contre le mal", refs:"Daniel 10, 13 ; Jude 9 ; Apocalypse 12, 7-9 ; Luc 1, 26 (Gabriel) ; Tobie 12, 15 (Raphaël) ; prière composée par le pape Léon XIII (1886)", img:"",
    vie:"Michel, dont le nom veut dire « Qui est comme Dieu ? », est le chef des anges dans la Bible. Il combat le mal et protège le peuple de Dieu. L'Église le fête le 29 septembre avec les archanges Gabriel, qui annonce la naissance de Jésus, et Raphaël, qui guide et guérit.",
    priere:`Saint Michel Archange,
défendez-nous dans le combat ;
soyez notre secours contre la méchanceté
et les embûches du démon.
Que Dieu lui commande, nous vous en supplions ;
et vous, Prince de la milice céleste,
par la force divine, repoussez en enfer Satan
et les autres esprits mauvais
qui rôdent dans le monde pour la perte des âmes.
Amen.` },

  { nom:"Sainte Cécile", cat:"apotres", fete:[22,11], dates:"IIIe siècle", patron:"Les musiciens et les chanteurs", refs:"Tradition rapportée par la Passion de sainte Cécile (Ve siècle)", img:"",
    vie:"Jeune chrétienne de Rome, Cécile donne sa vie pour le Christ au temps des persécutions. Selon la tradition, elle chantait Dieu dans son cœur pendant les fêtes de ses noces. C'est pourquoi elle est la patronne des musiciens, des chanteurs et des chorales.",
    priere:`Sainte Cécile,
vous chantiez Dieu dans votre cœur.
Bénissez les musiciens, les chanteurs et nos chorales.
Que nos voix et nos instruments
soient une prière d'amour et de louange,
pour la gloire de Dieu.
Amen.` },

  /* ----- Docteurs de l'Église ----- */
  { nom:"Saint Augustin", cat:"docteurs", fete:[28,8], dates:"354-430", patron:"Les théologiens, ceux qui cherchent Dieu", refs:"Les Confessions, livre I, 1 (« notre cœur est sans repos… ») et livre VIII (sa conversion)", img:"",
    vie:"Né en Afrique du Nord, Augustin cherche longtemps la vérité loin de Dieu. Grâce aux prières de sa mère Monique et à la Parole de Dieu, il se convertit à 32 ans. Devenu évêque d'Hippone, il écrit les « Confessions », où il dit à Dieu : « Notre cœur est sans repos tant qu'il ne repose pas en toi ».",
    priere:`Saint Augustin,
vous avez cherché Dieu longtemps avant de le trouver.
Priez pour tous ceux qui cherchent leur chemin,
pour ceux qui se sont éloignés de la foi,
et aidez-nous à trouver notre repos en Dieu.
Amen.` },

  { nom:"Saint Thomas d'Aquin", cat:"docteurs", fete:[28,1], dates:"1225-1274", patron:"Les étudiants, les écoles et les universités catholiques", refs:"Somme théologique", img:"",
    vie:"Moine dominicain né en Italie, Thomas est l'un des plus grands penseurs de l'Église. Dans la « Somme théologique », il montre que la foi et la raison vont ensemble. Malgré son immense savoir, il restait humble et priait beaucoup devant le Saint-Sacrement.",
    priere:`Saint Thomas d'Aquin,
vous avez uni la prière et l'étude.
Bénissez les élèves, les enseignants et nos écoles.
Donnez-nous l'amour de la vérité,
une intelligence ouverte et un cœur humble.
Amen.` },

  { nom:"Saint Antoine de Padoue", cat:"docteurs", fete:[13,6], dates:"1195-1231", patron:"Les pauvres, les objets perdus", refs:"Proclamé docteur de l'Église par Pie XII (1946)", img:"",
    vie:"Né à Lisbonne, Antoine devient franciscain et un grand prédicateur en Italie et en France. Ses sermons touchaient les foules et convertissaient les cœurs. On le prie pour retrouver les objets perdus, mais surtout pour retrouver le chemin de Dieu.",
    priere:`Saint Antoine de Padoue,
ami des pauvres et des petits,
aidez-moi à retrouver ce que j'ai perdu,
et surtout à ne jamais perdre la foi.
Apprenez-moi à partager avec ceux qui manquent de tout.
Amen.` },

  { nom:"Sainte Catherine de Sienne", cat:"docteurs", fete:[29,4], dates:"1347-1380", patron:"L'Europe, l'Italie", refs:"Le Dialogue ; ses Lettres ; docteur de l'Église (Paul VI, 1970) ; patronne de l'Europe (Jean-Paul II, 1999)", img:"",
    vie:"Jeune femme de Sienne, Catherine vit une vie de prière et de service des malades. Sans avoir fait d'études, elle conseille les princes et écrit au pape pour l'encourager à revenir à Rome. Elle est docteur de l'Église et patronne de l'Europe.",
    priere:`Sainte Catherine de Sienne,
vous avez aimé l'Église de tout votre cœur.
Donnez-nous votre courage pour dire la vérité avec amour,
et votre tendresse pour servir les malades.
Priez pour l'unité et la paix dans l'Église.
Amen.` },

  { nom:"Sainte Thérèse d'Avila", cat:"docteurs", fete:[15,10], dates:"1515-1582", patron:"Les personnes de prière", refs:"Le Livre de la vie ; Le Château intérieur ; poème « Que rien ne te trouble » ; docteur de l'Église (Paul VI, 1970)", img:"",
    vie:"Religieuse carmélite en Espagne, Thérèse réforme son ordre et fonde de nombreux monastères. Elle enseigne que la prière est une conversation d'amitié avec Dieu. Ses livres, comme « Le Château intérieur », guident encore ceux qui veulent prier.",
    priere:`Sainte Thérèse d'Avila,
pour vous, prier c'était parler avec un ami.
Apprenez-moi à prier avec simplicité,
à rester près de Jésus dans les joies et les épreuves.
« Que rien ne te trouble : Dieu seul suffit. »
Amen.` },

  { nom:"Sainte Thérèse de l'Enfant-Jésus", cat:"docteurs", fete:[1,10], dates:"1873-1897", patron:"Les missions, les missionnaires", refs:"Histoire d'une âme ; patronne des missions (Pie XI, 1927) ; docteur de l'Église (Jean-Paul II, 1997)", img:"",
    vie:"Entrée au carmel de Lisieux à 15 ans, Thérèse meurt à 24 ans. Elle découvre la « petite voie » : faire les petites choses de chaque jour avec beaucoup d'amour et une confiance d'enfant en Dieu. Son livre « Histoire d'une âme » a touché le monde entier.",
    priere:`Petite Thérèse,
vous avez promis de passer votre ciel à faire du bien sur la terre.
Apprenez-moi la petite voie de la confiance,
à faire chaque petite chose avec amour,
et à m'abandonner comme un enfant dans les bras de Dieu.
Amen.` },

  /* ----- Fondateurs et religieux ----- */
  { nom:"Saint Benoît", cat:"fondateurs", fete:[11,7], dates:"vers 480-547", patron:"L'Europe, les moines", refs:"Règle de saint Benoît ; Grégoire le Grand, Dialogues, livre II ; patron de l'Europe (Paul VI, 1964)", img:"",
    vie:"Né en Italie, Benoît quitte la ville pour vivre dans la prière. Il fonde le monastère du Mont-Cassin et écrit une Règle de vie pour les moines, résumée par « Prie et travaille ». Ses monastères ont gardé la foi et la culture en Europe pendant des siècles.",
    priere:`Saint Benoît,
vous avez uni la prière et le travail.
Aidez-moi à donner à Dieu la première place dans ma journée,
à faire mon travail avec soin,
et à vivre en paix avec ceux qui m'entourent.
Amen.` },

  { nom:"Saint Dominique", cat:"fondateurs", fete:[8,8], dates:"1170-1221", patron:"Les prédicateurs", refs:"Fondation de l'ordre des Prêcheurs, approuvé en 1216", img:"",
    vie:"Prêtre espagnol, Dominique parcourt le sud de la France pour annoncer l'Évangile avec douceur et pauvreté. Il fonde l'ordre des Frères prêcheurs, les Dominicains. La tradition le relie à la prière du Rosaire.",
    priere:`Saint Dominique,
vous avez annoncé l'Évangile avec douceur et pauvreté.
Apprenez-moi à aimer la Parole de Dieu
et à prier le Rosaire avec Marie,
pour que le Christ soit connu et aimé.
Amen.` },

  { nom:"Saint François d'Assise", cat:"fondateurs", fete:[4,10], dates:"1182-1226", patron:"L'écologie, les animaux, la paix", refs:"Cantique des créatures ; patron de l'écologie (Jean-Paul II, 1979)", img:"",
    vie:"Fils d'un riche marchand d'Assise, François quitte tout pour vivre pauvre comme Jésus. Il fonde les Frères mineurs, les Franciscains, et chante la création dans le « Cantique des créatures ». Il est le saint de la paix, de la joie et de l'amour de la nature.",
    priere:`Saint François d'Assise,
vous avez tout quitté pour suivre Jésus pauvre.
Faites de moi un artisan de paix,
apprenez-moi à respecter la création,
et à trouver ma joie dans la simplicité.
Amen.` },

  { nom:"Sainte Claire d'Assise", cat:"fondateurs", fete:[11,8], dates:"1194-1253", patron:"La télévision", refs:"Règle de sainte Claire ; patronne de la télévision (Pie XII, 1958)", img:"",
    vie:"Jeune fille noble d'Assise, Claire suit l'exemple de saint François et choisit une vie pauvre et cachée. Elle fonde l'ordre des Clarisses, des sœurs qui vivent dans la prière. Malade, elle aurait vu la messe de Noël à distance : c'est pourquoi elle est la patronne de la télévision.",
    priere:`Sainte Claire,
vous avez trouvé tout votre bonheur en Jésus.
Apprenez-moi à me contenter de peu,
à garder les yeux fixés sur le Christ,
et à être une lumière pour les autres.
Amen.` },

  { nom:"Sainte Rita de Cascia", cat:"fondateurs", fete:[22,5], dates:"1381-1457", patron:"Les causes difficiles et désespérées", refs:"Canonisée par Léon XIII (1900)", img:"",
    vie:"Épouse et mère en Italie, Rita vit un mariage difficile et pardonne à ceux qui ont tué son mari. Devenue veuve, elle entre chez les sœurs augustines de Cascia. On la prie pour les situations qui semblent sans issue.",
    priere:`Sainte Rita,
vous avez gardé la foi dans les épreuves les plus lourdes.
Je vous confie cette intention qui me semble impossible.
Aidez-moi à pardonner, à espérer,
et à remettre toute ma vie entre les mains de Dieu.
Amen.` },

  { nom:"Sainte Jeanne d'Arc", cat:"fondateurs", fete:[30,5], dates:"1412-1431", patron:"La France (patronne secondaire)", refs:"Canonisée par Benoît XV (1920) ; patronne secondaire de la France (Pie XI, 1922)", img:"",
    vie:"Jeune paysanne de Lorraine, Jeanne entend l'appel de Dieu pour sauver son pays. À 17 ans, elle conduit l'armée française et fait sacrer le roi à Reims. Capturée et jugée injustement, elle meurt sur le bûcher à 19 ans en invoquant le nom de Jésus.",
    priere:`Sainte Jeanne d'Arc,
vous avez dit oui à l'appel de Dieu avec courage.
Donnez aux jeunes la force de suivre leur vocation,
et à nous tous la confiance de remettre notre vie à Dieu,
même dans les combats difficiles.
Amen.` },

  { nom:"Saint Ignace de Loyola", cat:"fondateurs", fete:[31,7], dates:"1491-1556", patron:"Les retraites spirituelles", refs:"Exercices spirituels ; Récit du pèlerin (son autobiographie)", img:"",
    vie:"Chevalier espagnol, Ignace est gravement blessé à la guerre. Pendant sa convalescence, il lit la vie du Christ et des saints, et se convertit. Il écrit les « Exercices spirituels » et fonde la Compagnie de Jésus, les Jésuites.",
    priere:`Saint Ignace,
vous avez cherché Dieu en toutes choses.
Apprenez-moi à discerner sa volonté dans ma vie,
à tout faire pour sa plus grande gloire,
et à lui offrir ma liberté, mon cœur et ma volonté.
Amen.` },

  { nom:"Saint François Xavier", cat:"fondateurs", fete:[3,12], dates:"1506-1552", patron:"Les missions", refs:"Patron des missions (Pie XI, 1927)", img:"",
    vie:"Compagnon de saint Ignace, ce jésuite espagnol part annoncer l'Évangile en Inde, en Indonésie et au Japon. Il baptise des milliers de personnes et meurt aux portes de la Chine. Il est, avec sainte Thérèse de Lisieux, patron des missions.",
    priere:`Saint François Xavier,
vous avez porté l'Évangile jusqu'au bout du monde.
Bénissez les missionnaires et tous ceux qui annoncent Jésus.
Donnez-moi le désir de faire connaître son amour
là où je vis.
Amen.` },

  { nom:"Saint Vincent de Paul", cat:"fondateurs", fete:[27,9], dates:"1581-1660", patron:"Les œuvres de charité", refs:"Fondation des Prêtres de la Mission (1625) et des Filles de la Charité (1633)", img:"",
    vie:"Prêtre français, Vincent découvre la misère des pauvres de son temps. Avec sainte Louise de Marillac, il fonde les Filles de la Charité, et il crée aussi les Prêtres de la Mission. Il disait que les pauvres sont « nos maîtres ».",
    priere:`Saint Vincent de Paul,
vous avez vu le visage du Christ dans les pauvres.
Ouvrez mes yeux et mon cœur à ceux qui souffrent,
et donnez-moi d'agir avec bonté,
sans juger et sans compter.
Amen.` },

  { nom:"Saint Louis-Marie Grignion de Montfort", cat:"fondateurs", fete:[28,4], dates:"1673-1716", patron:"La consécration à Marie", refs:"Traité de la vraie dévotion à la Sainte Vierge", img:"",
    vie:"Prêtre breton, Louis-Marie parcourt l'ouest de la France pour annoncer l'Évangile aux plus simples. Il écrit le « Traité de la vraie dévotion à la Sainte Vierge », qui invite à se donner entièrement à Jésus par Marie. Saint Jean-Paul II en a tiré sa devise « Totus tuus ».",
    priere:`Saint Louis-Marie,
vous vous êtes donné tout entier à Jésus par Marie.
Apprenez-moi à aimer la Vierge Marie comme une mère,
et à lui confier ma vie
pour qu'elle me conduise à son Fils.
Amen.` },

  { nom:"Saint Jean-Marie Vianney, curé d'Ars", cat:"fondateurs", fete:[4,8], dates:"1786-1859", patron:"Les curés et les prêtres", refs:"Patron des curés (Pie XI, 1929) ; citation reprise dans le Catéchisme de l'Église catholique, n° 1589", img:"",
    vie:"Curé du petit village d'Ars, en France, Jean-Marie passe ses journées à prier et à confesser. Des foules viennent de partout pour le rencontrer. Il disait : « Le sacerdoce, c'est l'amour du cœur de Jésus ».",
    priere:`Saint curé d'Ars,
vous avez passé votre vie à accueillir les pécheurs.
Bénissez nos prêtres et nos paroisses.
Donnez-moi la grâce d'une bonne confession,
et la joie de me savoir pardonné.
Amen.` },

  { nom:"Saint Jean Bosco", cat:"fondateurs", fete:[31,1], dates:"1815-1888", patron:"Les jeunes, les éducateurs, les apprentis", refs:"Son « système préventif » d'éducation : raison, religion, affection", img:"",
    vie:"Prêtre à Turin, en Italie, Don Bosco accueille les garçons pauvres et abandonnés de la ville. Il leur offre une école, un métier, des jeux et la foi. Il fonde les Salésiens et éduque avec la raison, la religion et la tendresse.",
    priere:`Saint Jean Bosco,
ami et père des jeunes,
bénissez nos enfants, nos élèves et nos écoles.
Donnez aux parents et aux enseignants
la patience, la joie et la tendresse
pour éduquer dans l'amour de Dieu.
Amen.` },

  { nom:"Sainte Bernadette Soubirous", cat:"fondateurs", fete:[16,4], dates:"1844-1879", patron:"Les malades, les pèlerins de Lourdes", refs:"Canonisée par Pie XI (1933)", img:"",
    vie:"Fille de meuniers pauvres de Lourdes, Bernadette voit la Vierge Marie dix-huit fois à la grotte de Massabielle en 1858. Elle devient ensuite sœur de la Charité à Nevers, où elle vit humblement malgré la maladie. Son corps repose à Nevers.",
    priere:`Sainte Bernadette,
la Vierge Marie vous a choisie parce que vous étiez simple.
Apprenez-moi l'humilité et la confiance,
aidez-moi à porter mes souffrances avec patience,
et à prier Marie comme vous l'avez priée.
Amen.` },

  { nom:"Saint Charbel", cat:"fondateurs", fete:[24,7], dates:"1828-1898", patron:"Les malades, le Liban", refs:"Canonisé par Paul VI (1977)", img:"",
    vie:"Moine maronite du Liban, Charbel Makhlouf vit les dernières années de sa vie comme ermite, dans la prière et le silence. Il célébrait la messe dans la liturgie syriaque, proche de l'araméen que parlait Jésus. De nombreuses guérisons sont attribuées à sa prière.",
    priere:`Saint Charbel,
vous avez cherché Dieu dans le silence et la prière.
Donnez-moi la paix du cœur,
priez pour les malades et pour ceux qui souffrent,
et pour la paix au Liban et dans le monde.
Amen.` },

  /* ----- Saints d'aujourd'hui ----- */
  { nom:"Saint Padre Pio", cat:"modernes", fete:[23,9], dates:"1887-1968", patron:"Les confesseurs, les personnes qui souffrent", refs:"Canonisé par Jean-Paul II (2002)", img:"",
    vie:"Frère capucin à San Giovanni Rotondo, en Italie, Padre Pio porte les plaies du Christ pendant cinquante ans. Il passe de longues heures au confessionnal et fonde un grand hôpital, la « Maison du soulagement de la souffrance ». Il disait : « Prie, espère et ne t'inquiète pas ».",
    priere:`Saint Padre Pio,
vous avez porté les souffrances du Christ avec amour.
Priez pour les malades et pour ceux qui ont peur.
Apprenez-moi à prier, à espérer
et à ne pas m'inquiéter.
Amen.` },

  { nom:"Sainte Faustine", cat:"modernes", fete:[5,10], dates:"1905-1938", patron:"La Divine Miséricorde", refs:"Le Petit Journal de sainte Faustine ; canonisée par Jean-Paul II (2000)", img:"",
    vie:"Religieuse polonaise, sœur Faustine reçoit de Jésus le message de la Divine Miséricorde. Elle fait peindre l'image de Jésus miséricordieux avec la prière « Jésus, j'ai confiance en toi ». Le dimanche après Pâques est devenu le dimanche de la Divine Miséricorde.",
    priere:`Sainte Faustine,
vous avez fait connaître la miséricorde de Jésus.
Apprenez-moi à lui faire confiance en toutes choses,
et à être miséricordieux envers les autres.
Jésus, j'ai confiance en toi.
Amen.` },

  { nom:"Sainte Teresa de Calcutta", cat:"modernes", fete:[5,9], dates:"1910-1997", patron:"Les plus pauvres", refs:"Canonisée par le pape François (2016) ; prix Nobel de la paix (1979)", img:"",
    vie:"Née à Skopje dans une famille albanaise, Mère Teresa sert les plus pauvres des pauvres dans les rues de Calcutta, en Inde. Elle fonde les Missionnaires de la Charité, qui accueillent les mourants, les malades et les abandonnés dans le monde entier. Elle reçoit le prix Nobel de la paix en 1979.",
    priere:`Sainte Mère Teresa,
vous avez servi Jésus dans les plus pauvres.
Apprenez-moi à faire de petites choses avec un grand amour,
à voir ceux que personne ne regarde,
et à offrir un sourire à chacun.
Amen.` },

  { nom:"Saint Jean-Paul II", cat:"modernes", fete:[22,10], dates:"1920-2005", patron:"Les familles, les jeunes (JMJ)", refs:"Homélie du début de son pontificat, 22 octobre 1978 ; canonisé par le pape François (2014)", img:"",
    vie:"Karol Wojtyła, né en Pologne, est pape de 1978 à 2005. Il voyage dans le monde entier, crée les Journées mondiales de la jeunesse et défend la dignité de chaque personne. Dès le début de son pontificat, il lance : « N'ayez pas peur ! Ouvrez les portes au Christ ! »",
    priere:`Saint Jean-Paul II,
vous avez dit au monde : « N'ayez pas peur ! »
Donnez-nous le courage d'ouvrir notre cœur au Christ.
Bénissez les familles et les jeunes,
et apprenez-nous à tout confier à Marie.
Amen.` },

  { nom:"Saint Carlo Acutis", cat:"modernes", fete:[12,10], dates:"1991-2006", patron:"Les jeunes ; on l'invoque aussi pour ceux qui travaillent avec internet", refs:"Béatifié à Assise le 10 octobre 2020 ; canonisé par le pape Léon XIV le 7 septembre 2025, avec saint Pier Giorgio Frassati ; mémoire liturgique fixée au 12 octobre, jour de sa mort", img:"",
    vie:"Né à Londres en 1991 et élevé à Milan, Carlo aime Jésus dès son enfance : après sa première communion, il va à la messe chaque jour, se confesse souvent et prie le chapelet. Passionné d'informatique, il crée une exposition sur les miracles eucharistiques qui fait le tour du monde. Il meurt d'une leucémie foudroyante le 12 octobre 2006, à 15 ans, et repose à Assise. Il disait : « La tristesse, c'est se regarder soi-même ; le bonheur, c'est regarder Dieu. » Il est le premier saint de la génération des « millennials ».",
    priere:`Saint Carlo Acutis,
vous qui avez fait de l'Eucharistie votre chemin vers le ciel,
aidez les jeunes à rencontrer Jésus vivant.
Apprenez-nous à bien utiliser internet et nos écrans
pour faire le bien et annoncer l'Évangile.
Gardez nos cœurs tournés vers Dieu, et non vers nous-mêmes.
Amen.` },

  { nom:"Saint Pier Giorgio Frassati", cat:"modernes", fete:[4,7], dates:"1901-1925", patron:"Les étudiants, les jeunes, les sportifs et les alpinistes", refs:"Béatifié par Jean-Paul II le 20 mai 1990, qui l'appelait « l'homme des huit béatitudes » (Matthieu 5, 3-12) ; canonisé par le pape Léon XIV le 7 septembre 2025, avec saint Carlo Acutis ; mémoire liturgique le 4 juillet", img:"",
    vie:"Né à Turin dans une famille aisée (son père dirige le journal La Stampa), Pier Giorgio est un étudiant joyeux, sportif et passionné de montagne. Nourri par l'Eucharistie et le chapelet, il donne son temps, son argent et même ses chaussures aux pauvres, souvent en secret. Il meurt à 24 ans d'une poliomyélite foudroyante, probablement contractée au chevet des malades. À son enterrement, les pauvres de Turin viennent en foule. Sa devise était « Verso l'alto » : vers les hauteurs !",
    priere:`Saint Pier Giorgio Frassati,
vous avez aimé Dieu, la montagne, vos amis et les pauvres.
Donnez aux jeunes votre joie et votre courage,
apprenez-nous à servir en secret ceux qui souffrent,
et à toujours monter « vers les hauteurs »,
vers Jésus, notre vrai sommet.
Amen.` },

  { nom:"Saint Patrick", cat:"apotres", fete:[17,3], dates:"Ve siècle", patron:"L'Irlande", refs:"La Confession de saint Patrick ; la « Cuirasse de saint Patrick » (prière traditionnelle)", img:"",
    vie:"Enlevé par des pirates dans sa jeunesse, Patrick devient esclave en Irlande, où il apprend à prier. Libéré, il devient prêtre puis évêque, et revient annoncer l'Évangile au peuple irlandais. La tradition dit qu'il expliquait la Trinité avec une feuille de trèfle.",
    priere:`Saint Patrick,
vous êtes revenu annoncer Jésus à ceux qui vous avaient fait souffrir.
Apprenez-moi à pardonner et à témoigner de ma foi.
Que le Christ soit avec moi, devant moi, derrière moi,
en moi et autour de moi.
Amen.` },

  /* ----- Maurice et océan Indien ----- */
  { nom:"Bienheureux Jacques-Désiré Laval", cat:"maurice", fete:[9,9], dates:"1803-1864", patron:"L'île Maurice, l'apôtre des Mauriciens", refs:"Homélie de Jean-Paul II pour sa béatification, 29 avril 1979", lien:"https://www.vatican.va/content/john-paul-ii/fr/homilies/1979/documents/hf_jp-ii_hom_19790429_beat-laval-coll.pdf", img:"",
    vie:"Médecin en Normandie, Jacques-Désiré Laval devient prêtre spiritain et arrive à Maurice en 1841. Il consacre sa vie aux anciens esclaves et aux plus pauvres, à qui il annonce l'Évangile avec simplicité. Il meurt le 9 septembre 1864, et son tombeau à Sainte-Croix attire chaque année des milliers de pèlerins. Il est béatifié par Jean-Paul II en 1979.",
    priere:`Bienheureux Père Laval,
apôtre de l'île Maurice,
vous avez aimé les plus pauvres de notre pays.
Bénissez notre île et tous ses habitants.
Donnez-nous l'unité, la paix et la foi,
et aidez-nous à vivre en frères et sœurs.
Amen.` }
];

/* ================================================================
   Outils (rien à modifier ci-dessous)
   ================================================================ */
SAINTS.forEach(s => { s.slug = slug(s.nom); });
