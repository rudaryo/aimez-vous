/* ================================================================
   AIMEZ-VOUS : LISTE DES CHANTS (le seul fichier à modifier)
   ----------------------------------------------------------------
   Pour chaque chant, remplissez ce que vous avez :
     url     : lien YouTube (ex. "https://youtu.be/XXXX")
     audio   : votre fichier MP3 original, placé dans le dossier
               "songs" (ex. "songs/magnificat.mp3")
     video   : votre propre fichier vidéo MP4 (ex. "songs/hosanna.mp4")
     img     : votre photo, placée à côté de index.html
               (ex. "magnificat.png")
     paroles : les paroles (facultatif). Écrivez-les entre deux
               accents graves ` ` pour garder les retours à la ligne.

   Ordre de lecture sur la page du chant :
     1. video (votre MP4)  2. audio (votre MP3)  3. url (YouTube)
   Le lien YouTube reste proposé en bouton s'il est rempli.
   Si "img" est vide, la miniature YouTube est utilisée.
   ================================================================ */

const CHAINE_YOUTUBE = "https://www.youtube.com/@pierre_jr1102";

const CATEGORIES = [
  { id:"noel",      nom:"La Nativité",           intro:"Pour célébrer la naissance du Sauveur, Emmanuel, Dieu avec nous." },
  { id:"psaumes",   nom:"Psaumes et cantiques",  intro:"Les psaumes et cantiques de la liturgie, à chanter avec l'Église." },
  { id:"louange",   nom:"Louange",               intro:"Pour acclamer le Seigneur et rendre grâce dans la joie." },
  { id:"adoration", nom:"Adoration",             intro:"Pour la prière silencieuse, l'Eucharistie et le cœur à cœur avec Dieu." },
  { id:"chemin",    nom:"En chemin avec le Christ", intro:"Appel, mission et espérance pour la route." },
  { id:"anglais",   nom:"Chants en anglais",     intro:"Praise and worship songs in English." }
];

/* ----------------------------------------------------------------
   NOUVEAUTÉS : les chants affichés en haut de la page d'accueil.
   Écrivez le titre exact de chaque chant, le plus récent en premier.
   Pour en ajouter un, collez son titre en haut de la liste ;
   pour en retirer un, effacez sa ligne.
   ---------------------------------------------------------------- */
const NOUVEAUTES = [
  "Jésus, lumière dans notre nuit",
  "Ps 123 / 124: Comme un oiseau, nous avons échappé au filet du chasseur",
  "Sanz Nou Regar Segner",
  "Alléluia, c'est Noël !",
  "Psaume-2: Pourquoi ce tumulte parmi les hommes",
  "Psaume 1",
  "Mon berger, c'est le Seigneur, rien ne manque à mon coeur",
  "Qu'il te soit fait selon ta foi",
  "Notre Père"
];

const CHANTS = [
  /* ----- Noël ----- */
  { cat:"noel", titre:"Sanz Nou Regar Segner", ref:"", url:"https://youtu.be/ttYTzXnZeTQ", audio:"", video:"", img:"sanz-nou-regar.png", paroles:"" },
  { cat:"noel", titre:"Alléluia, c'est Noël !", ref:"Luc 2, 1-14", url:"https://youtu.be/hur8obO2Ua0", audio:"", video:"", img:"alleluia-cest-noel.png", paroles:"" },

  /* ----- Psaumes et cantiques ----- */
  { cat:"psaumes", titre:"Le Magnificat", ref:"Luc 1, 46-55", url:"https://youtu.be/qS3Fs3MTTf0", audio:"", video:"", img:"magnificat.png", paroles:"" },
  { cat:"psaumes", titre:"Notre Père", ref:"Matthieu 6, 9-13", url:"https://www.youtube.com/shorts/JeiGFilMls4", audio:"", video:"", img:"notre-pere.png", paroles:"" },
  { cat:"psaumes", titre:"Le Seigneur est tendresse et pitié", ref:"Psaume 102 (103)", url:"https://youtu.be/nLUaLBeH3K8", audio:"", video:"", img:"psaume-103.png", paroles:"" },
  { cat:"psaumes", titre:"Toute la terre, Seigneur, est remplie de ton amour", ref:"Psaume 32 (33)", url:"https://youtu.be/lKlSoJDmROI", audio:"", video:"", img:"psaume-33.png", paroles:"" },
  { cat:"psaumes", titre:"L'homme de bien a pitié, il partage", ref:"Psaume 111 (112)", url:"https://youtu.be/RGOYOtS8IYA", audio:"", video:"", img:"psaume-112.png", paroles:"" },
  { cat:"psaumes", titre:"Jamais tu n'abandonnes, Seigneur, ceux qui te cherchent", ref:"Psaume 9A", url:"https://youtu.be/I1B-2V5SvqM", audio:"", video:"", img:"psaume-9a.png", paroles:"" },
  { cat:"psaumes", titre:"Le Seigneur nous garde, comme un berger son troupeau", ref:"Cantique de Jérémie 31", url:"https://youtu.be/ljRBXmLEyBU", audio:"", video:"", img:"cantique-jeremie.png", paroles:"" },
  { cat:"psaumes", titre:"Mon berger, c'est le Seigneur, rien ne manque à mon coeur", ref:"Psaume 22 (23)", url:"https://youtu.be/qnJrxOj4M3g", audio:"", video:"", img:"mon-berger.png", paroles:"" },
  { cat:"psaumes", titre:"Psaume 1", ref:"", url:"https://youtu.be/E0ga8Ak8RBA", audio:"", video:"", img:"psaume-1.png", paroles:"" },
  { cat:"psaumes", titre:"Psaume-2: Pourquoi ce tumulte parmi les hommes", ref:"", url:"https://youtu.be/SND-1JBhQA0", audio:"", video:"", img:"psaume-2.png", paroles:"" },
  { cat:"psaumes", titre:"Ps 123 / 124: Comme un oiseau, nous avons échappé au filet du chasseur", ref:"", url:"https://youtu.be/xPTmDvG7vzg", audio:"", video:"", img:"psaume-123-124.png", paroles:"" },

  /* ----- Louange ----- */
  { cat:"louange", titre:"Chante alléluia au Seigneur", url:"https://youtu.be/yG0nRneCnKE", audio:"", video:"", img:"chante-alleluia.png", paroles:"" },
  { cat:"louange", titre:"Béni sois-tu, Seigneur notre Dieu", url:"https://youtu.be/_d0OcnemoDk", audio:"", video:"", img:"beni-sois-tu.png", paroles:"" },
  { cat:"louange", titre:"Hosanna", url:"https://youtu.be/CNnvZ6X-uZY", audio:"", video:"", img:"hosanna.png", paroles:"" },
  { cat:"louange", titre:"Louons-le", url:"https://youtu.be/q9nyGEOaAVI", audio:"", video:"", img:"louons-le.png", paroles:"" },
  { cat:"louange", titre:"Hallelu l'Yah", url:"https://youtu.be/9x6n2yV-eyw", audio:"", video:"", img:"hallelu-yah.png", paroles:"" },
  { cat:"louange", titre:"Merci Seigneur", url:"https://youtu.be/y3XU_s-19Xc", audio:"", video:"", img:"merci-seigneur.png", paroles:"" },
  { cat:"louange", titre:"Seigneur, nous arrivons des quatre coins de l'horizon", url:"https://youtu.be/mL9VBkn1PnI", audio:"", video:"", img:"quatre-coins.png", paroles:"" },
  { cat:"louange", titre:"Peuple de feu", url:"https://youtu.be/fTxQHUNkb5A", audio:"", video:"", img:"peuple-de-feu.png", paroles:"" },
  { cat:"louange", titre:"Souffle de Dieu, souffle de vie", url:"https://youtu.be/O5ecdmG6jPc", audio:"", video:"", img:"souffle-de-dieu.png", paroles:"" },
  { cat:"louange", titre:"Qu'il te soit fait selon ta foi", ref:"Matthieu 8, 13 · Marc 9, 24", url:"https://youtu.be/QWuk7vMQz6A", audio:"", video:"", img:"selon-ta-foi.png", paroles:"" },

  /* ----- Adoration ----- */
  { cat:"adoration", titre:"Ta présence divine", url:"https://youtu.be/vb2SqpYWY3w", audio:"", video:"", img:"presence-divine.png", paroles:"" },
  { cat:"adoration", titre:"Comme un feu qui ne s'éteint pas", url:"https://youtu.be/OldPuJFKnVM", audio:"", video:"", img:"feu-qui-ne-s-eteint-pas.png", paroles:"" },
  { cat:"adoration", titre:"L'eau vive", url:"https://youtu.be/BURKDRsBovo", audio:"", video:"", img:"eau-vive.png", paroles:"" },
  { cat:"adoration", titre:"Seigneur, plein d'amour, tendresse pour toujours", url:"https://youtu.be/hEwI8Mznujc", audio:"", video:"", img:"plein-d-amour.png", paroles:"" },
  { cat:"adoration", titre:"Ton amour sans fin", url:"https://youtu.be/OR6QyySoU_g", audio:"", video:"", img:"amour-sans-fin.png", paroles:"" },
  { cat:"adoration", titre:"En tes mains", url:"https://youtu.be/XQ5MZxny1O0", audio:"", video:"", img:"en-tes-mains.png", paroles:"" },
  { cat:"adoration", titre:"Je prie avec foi", url:"https://youtu.be/tSwc_OYuomA", audio:"", video:"", img:"je-prie-avec-foi.png", paroles:"" },

  /* ----- En chemin avec le Christ ----- */
  { cat:"chemin", titre:"Viens, suis-moi, dit le Seigneur", url:"https://youtu.be/riWvNUcZj6A", audio:"", video:"", img:"viens-suis-moi.png", paroles:"" },
  { cat:"chemin", titre:"Sur les routes des hommes", url:"https://youtu.be/vWv2qr6_i5c", audio:"", video:"", img:"routes-des-hommes.png", paroles:"" },
  { cat:"chemin", titre:"Heureux ceux qui marchent", url:"https://youtu.be/UUKbieqXBEc", audio:"", video:"", img:"heureux-ceux-qui-marchent.png", paroles:"" },
  { cat:"chemin", titre:"Il faut marcher de très longues routes", url:"https://youtu.be/KU9U1FRQ9Rk", audio:"", video:"", img:"longues-routes.png", paroles:"" },
  { cat:"chemin", titre:"Le Royaume est là", url:"https://youtu.be/ouVxDLd9g0Q", audio:"", video:"", img:"royaume-est-la.png", paroles:"" },
  { cat:"chemin", titre:"Deviens un", url:"https://youtu.be/6aTdEggPWbY", audio:"", video:"", img:"deviens-un.png", paroles:"" },
  { cat:"chemin", titre:"Sel et lumière pour le monde", url:"https://youtu.be/jGb10HQlbq0", audio:"", video:"", img:"sel-et-lumiere.png", paroles:"" },
  { cat:"chemin", titre:"Encore vivant", url:"https://youtu.be/nikWhYRY5cI", audio:"", video:"", img:"encore-vivant.png", paroles:"" },
  { cat:"chemin", titre:"La nuit est grande", url:"https://youtu.be/ypbhev4HNf8", audio:"", video:"", img:"nuit-est-grande.png", paroles:"" },
  { cat:"chemin", titre:"Où vont nos cœurs ?", url:"https://youtu.be/X4P38RHmRa8", audio:"", video:"", img:"ou-vont-nos-coeurs.png", paroles:"" },
  { cat:"chemin", titre:"Jésus, lumière dans notre nuit", ref:"Jean 8, 12 · 1 Jean 1, 5-7", url:"https://youtu.be/biwCj1GNyTg", audio:"", video:"", img:"marcher-vers-la-lumiere.png", paroles:"" },

  /* ----- Chants en anglais ----- */
  { cat:"anglais", titre:"Through the Bread and Wine", url:"https://youtu.be/4Xhv_io77cs", audio:"", video:"", img:"bread-and-wine.png", paroles:"" },
  { cat:"anglais", titre:"Come to Me", url:"https://youtu.be/H7X20oJEgFU", audio:"", video:"", img:"come-to-me.png", paroles:"" },
  { cat:"anglais", titre:"Look With Love", url:"https://youtu.be/cLhGTqn93AQ", audio:"", video:"", img:"look-with-love.png", paroles:"" },
  { cat:"anglais", titre:"I Still Love You", url:"https://youtu.be/fq6PO4DLUjU", audio:"", video:"", img:"i-still-love-you.png", paroles:"" },
  { cat:"anglais", titre:"I Need You Lord", url:"https://youtu.be/zUg9StIN2HQ", audio:"", video:"", img:"i-need-you-lord.png", paroles:"" },
  { cat:"anglais", titre:"Thank You Lord", url:"https://youtu.be/uXCdiOAqTwE", audio:"", video:"", img:"thank-you-lord.png", paroles:"" },
  { cat:"anglais", titre:"What a Wonderful Gift We've Been Given", url:"https://youtu.be/1zJAlqBY-sY", audio:"", video:"", img:"wonderful-gift.png", paroles:"" },
  { cat:"anglais", titre:"Hold Firm, Hold On… Don't Be Afraid", url:"https://youtu.be/aRLD1lB612E", audio:"", video:"", img:"hold-firm.png", paroles:"" },
  { cat:"anglais", titre:"Gethsemane", url:"https://youtu.be/ACH8Irm3E6c", audio:"", video:"", img:"gethsemane.png", paroles:"" },
  { cat:"anglais", titre:"At the Door", url:"https://youtu.be/8n91OBnBFdU", audio:"", video:"", img:"at-the-door.png", paroles:"" },
  { cat:"anglais", titre:"The Water Is Coming", url:"https://youtu.be/hsMD2UONv38", audio:"", video:"", img:"water-is-coming.png", paroles:"" },
  { cat:"anglais", titre:"All This Time", url:"https://youtu.be/olYlCgkHSW0", audio:"", video:"", img:"all-this-time.png", paroles:"" },
  { cat:"anglais", titre:"Two Minutes More", url:"https://youtu.be/tWKHwlUD4Uc", audio:"", video:"", img:"two-minutes-more.png", paroles:"" },
  { cat:"anglais", titre:"I Turned Him Away", url:"https://youtu.be/STqxK-_FuGA", audio:"", video:"", img:"i-turned-him-away.png", paroles:"" },
  { cat:"anglais", titre:"Don't Turn Me Away", url:"https://youtu.be/EeSAfPXfYEw", audio:"", video:"", img:"dont-turn-me-away.png", paroles:"" }
];

/* ================================================================
   Outils partagés par les pages (rien à modifier ci-dessous)
   ================================================================ */
function echapper(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function sansAccents(s){ return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(); }
function slug(s){ return sansAccents(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
function idYouTube(url){
  if(!url) return "";
  const m = url.match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
  if(m) return m[1];
  return /^[\w-]{11}$/.test(url.trim()) ? url.trim() : "";
}
function imageDe(ch){
  const id = idYouTube(ch.url);
  return ch.img || (id ? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" : "");
}
// Protection contre les petites erreurs de saisie :
// un lien YouTube mis dans "audio" ou "video" est déplacé dans "url",
// et une image mise dans "audio" ou "video" est ignorée.
CHANTS.forEach(ch => {
  ["audio","video"].forEach(k => {
    const v = (ch[k] || "").trim();
    if(/youtu\.?be/i.test(v)){ if(!ch.url) ch.url = v; ch[k] = ""; }
    else if(/\.(png|jpe?g|gif|webp)$/i.test(v)){ ch[k] = ""; }
  });
  ch.slug = slug(ch.titre);
});
