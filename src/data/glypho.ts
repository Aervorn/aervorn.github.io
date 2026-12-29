import type { App } from './types';
import icon from '../assets/apps/glypho-icon.png?url';
import home from '../assets/apps/glypho-home.jpg';
import homeFr from '../assets/apps/glypho-home-fr.jpg';
import preview from '../assets/apps/glypho-preview.jpg';
import previewFr from '../assets/apps/glypho-preview-fr.jpg';
import online from '../assets/apps/glypho-online.jpg';
import onlineFr from '../assets/apps/glypho-online-fr.jpg';
import exportShot from '../assets/apps/glypho-export.jpg';
import exportShotFr from '../assets/apps/glypho-export-fr.jpg';
import stats from '../assets/apps/glypho-stats.jpg';
import statsFr from '../assets/apps/glypho-stats-fr.jpg';

export const glypho: App = {
  slug: 'glypho',
  name: 'Glypho',
  platform: 'mac',
  version: '0.4.1',
  released: '2026-12-29T16:22+01:00',
  selfUpdating: true,
  tagline: {
    en: 'Your icons, tidy, tagged and ready to export.',
    fr: 'Vos icônes, rangées, taguées et prêtes à exporter.',
  },
  description: {
    en: 'Drop your SVG, PNG, ICO or ICNS files into a library that is just a folder you choose, sort them with tags shown as folders, find any of them in a second, preview them on a light, dark or transparent background and export them in the format you need. Your files stay in a plain folder you can browse in the Finder, and the library can live on iCloud Drive.',
    fr: 'Déposez vos fichiers SVG, PNG, ICO ou ICNS dans une bibliothèque qui n’est qu’un dossier de votre choix, rangez-les avec des tags affichés comme des dossiers, retrouvez n’importe lequel en une seconde, prévisualisez-les sur un fond clair, sombre ou transparent et exportez-les dans le format dont vous avez besoin. Vos fichiers restent dans un simple dossier que vous pouvez parcourir dans le Finder, et la bibliothèque peut vivre sur iCloud Drive.',
  },
  icon,
  screenshot: { en: home, fr: homeFr },
  screenshotAlt: {
    en: 'Glypho main window with a grid of icons, the tag sidebar and the inspector',
    fr: 'Fenêtre principale de Glypho avec une grille d’icônes, la barre latérale des tags et l’inspecteur',
  },
  accent: ['#2dd4bf', '#2563eb'],
  onAccent: '#04222b',
  features: [
    { label: { en: 'A plain folder library', fr: 'Une bibliothèque en simple dossier' }, color: '#2dd4bf' },
    { label: { en: 'Tags as folders', fr: 'Tags en dossiers' }, color: '#0ea5e9' },
    { label: { en: 'Quick search panel', fr: 'Recherche rapide' }, color: '#2563eb' },
    { label: { en: 'Online icon search', fr: 'Recherche en ligne' }, color: '#8b5cf6' },
    { label: { en: 'SVG · PNG · ICO · ICNS export', fr: 'Export SVG · PNG · ICO · ICNS' }, color: '#f97316' },
    { label: { en: 'iCloud Drive friendly', fr: 'Compatible iCloud Drive' }, color: '#60a5fa' },
  ],
  requirements: { en: 'macOS 14+ · Apple Silicon & Intel', fr: 'macOS 14+ · Apple Silicon et Intel' },
  minMacOS: 'macOS 14',
  repo: 'https://github.com/Aervorn/MacOS_Glypho',
  facts: [
    { label: { en: 'Version', fr: 'Version' }, value: '0.4.1' },
    { label: { en: 'Requires', fr: 'Requiert' }, value: 'macOS 14' },
    { label: { en: 'Formats', fr: 'Formats' }, value: 'SVG · PNG · ICO · ICNS' },
    { label: { en: 'Languages', fr: 'Langues' }, value: 'EN · FR' },
    { label: { en: 'License', fr: 'Licence' }, value: 'MIT' },
  ],
  privacy: {
    en: 'Glypho collects nothing and sends nothing about you: no account, no analytics, no tracking. Your icons stay in the folder you chose. Its only network requests check for a new version on GitHub (this can be turned off) and the ones you trigger yourself: an online icon search, sent to the service you pick, an import from a web address, or a favicon download from the sites you type.',
    fr: 'Glypho ne collecte rien et n’envoie rien vous concernant : pas de compte, pas de statistiques, pas de pistage. Vos icônes restent dans le dossier que vous avez choisi. Ses seules requêtes réseau vérifient s’il existe une nouvelle version sur GitHub (désactivable) et celles que vous déclenchez vous-même : une recherche d’icônes en ligne, envoyée au service que vous choisissez, un import depuis une adresse web, ou un téléchargement de favicons depuis les sites que vous saisissez.',
  },
  notice: {
    en: 'Glypho’s online search queries macOSicons, selfh.st/icons, Dashboard Icons and Iconify; it isn’t affiliated with these services, and each icon keeps its own author and license.',
    fr: 'La recherche en ligne de Glypho interroge macOSicons, selfh.st/icons, Dashboard Icons et Iconify ; il n’est affilié à aucun de ces services, et chaque icône garde son auteur et sa licence.',
  },
  sections: [
    {
      id: 'library',
      title: { en: 'Library', fr: 'Bibliothèque' },
      heading: { en: 'A library that is just a folder', fr: 'Une bibliothèque qui n’est qu’un dossier' },
      glyph: 'archive',
      color: '#2dd4bf',
      screenshot: { en: home, fr: homeFr },
      screenshotAlt: { en: 'The icon grid in Glypho', fr: 'La grille d’icônes dans Glypho' },
      summary: {
        en: 'Choose a folder on first launch. Your icon files sit in an Icons folder you can browse in the Finder, and the information Glypho adds (names, tags, metadata) is stored in a hidden folder next to it. Files have random names, so several icons can share the same name.',
        fr: 'Choisissez un dossier au premier lancement. Vos fichiers d’icônes sont dans un dossier Icons que vous pouvez parcourir dans le Finder, et les informations ajoutées par Glypho (noms, tags, métadonnées) sont rangées dans un dossier caché à côté. Les fichiers ont des noms aléatoires : plusieurs icônes peuvent donc porter le même nom.',
      },
      points: {
        en: [
          'Drag and drop files, or whole folders with their subfolders, to import SVG, PNG, ICO, ICNS, JPEG, GIF, WebP, BMP and TIFF.',
          'A file whose content is already in the library is never imported twice, whatever its name.',
          'A progress bar with a Cancel button follows every import, so even a folder of 250 icons never looks stuck.',
          'Select icons by dragging a frame on the grid, and edit the author, license, source, date and notes of many icons at once.',
          'Each icon has its own small information file, so two Macs editing different icons never touch the same file: the library can live on iCloud Drive.',
          'Files added or removed from the Finder, and changes made on another Mac, are picked up when you come back to Glypho.',
          'If the folder you choose already contains images, Glypho asks before adding them and renaming their files.',
          'Optimize size: oversized images are shrunk, PNGs recompressed and SVGs cleaned up, and the originals go to the Trash. Animated images are left alone.',
        ],
        fr: [
          'Glissez-déposez des fichiers, ou des dossiers entiers avec leurs sous-dossiers, pour importer SVG, PNG, ICO, ICNS, JPEG, GIF, WebP, BMP et TIFF.',
          'Un fichier dont le contenu est déjà dans la bibliothèque n’est jamais importé deux fois, quel que soit son nom.',
          'Une barre de progression avec un bouton Annuler suit chaque import : même un dossier de 250 icônes ne ressemble jamais à un plantage.',
          'Sélectionnez des icônes en traçant un cadre sur la grille, et modifiez l’auteur, la licence, la source, la date et les notes de plusieurs icônes à la fois.',
          'Chaque icône a son propre petit fichier d’informations : deux Mac qui modifient des icônes différentes ne touchent jamais le même fichier, et la bibliothèque peut vivre sur iCloud Drive.',
          'Les fichiers ajoutés ou retirés depuis le Finder, et les changements faits sur un autre Mac, sont pris en compte quand vous revenez dans Glypho.',
          'Si le dossier choisi contient déjà des images, Glypho demande avant de les ajouter et de renommer leurs fichiers.',
          'Optimiser la taille : les images trop grandes sont réduites, les PNG recompressés et les SVG nettoyés, et les originaux vont à la Corbeille. Les images animées ne sont pas touchées.',
        ],
      },
      limits: {
        en: ['Deleting an icon in Glypho moves its file to the Trash, but its name, tags and information are erased: restoring the file does not bring them back.'],
        fr: ['Supprimer une icône dans Glypho met son fichier à la Corbeille, mais son nom, ses tags et ses informations sont effacés : restaurer le fichier ne les rend pas.'],
      },
    },
    {
      id: 'tags',
      title: { en: 'Tags & search', fr: 'Tags et recherche' },
      heading: { en: 'Tags as folders, found in a keystroke', fr: 'Des tags en dossiers, retrouvés en une touche' },
      glyph: 'tag',
      color: '#0ea5e9',
      screenshot: { en: home, fr: homeFr },
      screenshotAlt: { en: 'The tag sidebar and the search field in Glypho', fr: 'La barre latérale des tags et le champ de recherche dans Glypho' },
      summary: {
        en: 'Tags appear as folders in the sidebar, each with its own color and, if you like, a symbol. An icon can have as many tags as you want and shows up in several folders at once.',
        fr: 'Les tags apparaissent comme des dossiers dans la barre latérale, chacun avec sa couleur et, si vous voulez, un symbole. Une icône peut avoir autant de tags que vous voulez et se retrouve dans plusieurs dossiers à la fois.',
      },
      points: {
        en: [
          'Drag icons onto a tag, reorder tags, and drop a tag on another to make sub-tags.',
          'Instant search in names, tags, author, license, source, notes, format and dimensions.',
          'Smart collections: save a search and it stays in the sidebar and updates by itself.',
          'Favorites, recently added, untagged, and one entry per format.',
        ],
        fr: [
          'Glissez des icônes sur un tag, réorganisez les tags, et glissez un tag sur un autre pour créer des sous-tags.',
          'Recherche instantanée dans les noms, les tags, l’auteur, la licence, la source, les notes, le format et les dimensions.',
          'Collections intelligentes : enregistrez une recherche, elle reste dans la barre latérale et se met à jour toute seule.',
          'Favoris, ajoutées récemment, sans tag, et une entrée par format.',
        ],
      },
    },
    {
      id: 'quick',
      title: { en: 'Quick search', fr: 'Recherche rapide' },
      heading: { en: 'Search and drag from any app', fr: 'Cherchez et glissez depuis n’importe quelle app' },
      glyph: 'keyboard',
      color: '#2563eb',
      summary: {
        en: 'A global shortcut opens a Spotlight-style panel without bringing Glypho to the front. Drag an icon from it straight into Figma, Xcode or the Finder.',
        fr: 'Un raccourci global ouvre un panneau façon Spotlight sans faire passer Glypho devant. Glissez-en une icône directement vers Figma, Xcode ou le Finder.',
      },
      points: {
        en: [
          'The destination gets a copy, in the original format or as SVG, PNG, ICO or ICNS: your library is never moved or changed.',
          'You can also drag icons out of the main grid.',
          'The shortcut can be changed, or the panel turned off, in the settings.',
        ],
        fr: [
          'La destination reçoit une copie, dans le format d’origine ou en SVG, PNG, ICO ou ICNS : votre bibliothèque n’est ni déplacée ni modifiée.',
          'Vous pouvez aussi glisser des icônes hors de la grille principale.',
          'Le raccourci se change, ou le panneau se coupe, dans les réglages.',
        ],
      },
    },
    {
      id: 'preview',
      title: { en: 'Preview', fr: 'Aperçu' },
      heading: { en: 'Check an icon on any background', fr: 'Vérifiez une icône sur n’importe quel fond' },
      glyph: 'eye',
      color: '#22c55e',
      screenshot: { en: preview, fr: previewFr },
      screenshotAlt: { en: 'Quick Look preview of an icon in Glypho', fr: 'Le Coup d’œil d’une icône dans Glypho' },
      summary: {
        en: 'The inspector shows a large preview on a checkerboard, light or dark background, handy to check an icon in both appearances. Quick Look shows it at 16, 32, 64 and 128 px.',
        fr: 'L’inspecteur montre un grand aperçu sur fond damier, clair ou sombre, pratique pour vérifier une icône dans les deux apparences. Le Coup d’œil la montre à 16, 32, 64 et 128 px.',
      },
      points: {
        en: [
          'SVG icons stay sharp at every size; small bitmaps are shown as crisp pixels.',
          'For an ICO or ICNS file, the inspector lists every size it contains.',
          'Each icon keeps its author, license, source, creation date and notes, all searchable.',
        ],
        fr: [
          'Les icônes SVG restent nettes à toutes les tailles ; les petites icônes bitmap sont affichées en pixels nets.',
          'Pour un fichier ICO ou ICNS, l’inspecteur liste toutes les tailles qu’il contient.',
          'Chaque icône garde son auteur, sa licence, sa source, sa date de création et ses notes, le tout cherchable.',
        ],
      },
    },
    {
      id: 'online',
      title: { en: 'Online search', fr: 'Recherche en ligne' },
      heading: { en: 'Find icons online and import them with their credits', fr: 'Trouvez des icônes en ligne et importez-les avec leurs crédits' },
      glyph: 'sparkle',
      color: '#8b5cf6',
      screenshot: { en: online, fr: onlineFr },
      screenshotAlt: { en: 'The online icon search in Glypho', fr: 'La recherche d’icônes en ligne dans Glypho' },
      summary: {
        en: 'Search macOSicons, selfh.st/icons, Dashboard Icons and Iconify, and import several results at once with their author, license and source page.',
        fr: 'Cherchez dans macOSicons, selfh.st/icons, Dashboard Icons et Iconify, et importez plusieurs résultats d’un coup avec leur auteur, leur licence et leur page d’origine.',
      },
      points: {
        en: [
          'macOSicons needs a free personal key, which you enter yourself and can change or delete at any time.',
          'Iconify icons are imported as SVG, in the color you choose.',
          'Download the favicons of one or several websites: type the sites, Glypho finds each one’s icon.',
          'You can also import from a web address, or paste files, an image, SVG code or a link.',
        ],
        fr: [
          'macOSicons demande une clé personnelle gratuite, que vous saisissez vous-même et pouvez changer ou supprimer à tout moment.',
          'Les icônes d’Iconify sont importées en SVG, dans la couleur de votre choix.',
          'Téléchargez les favicons d’un ou plusieurs sites : saisissez les sites, Glypho trouve l’icône de chacun.',
          'Vous pouvez aussi importer depuis une adresse web, ou coller des fichiers, une image, du code SVG ou un lien.',
        ],
      },
    },
    {
      id: 'export',
      title: { en: 'Export', fr: 'Export' },
      heading: { en: 'Convert and export to the format you need', fr: 'Convertissez et exportez dans le format voulu' },
      glyph: 'list',
      color: '#f97316',
      screenshot: { en: exportShot, fr: exportShotFr },
      screenshotAlt: { en: 'The export window in Glypho', fr: 'La fenêtre d’export dans Glypho' },
      summary: {
        en: 'Select one or more icons and export them as SVG, PNG at any size from 16 to 1024 px, a multi-size ICO for Windows or an ICNS for macOS, Retina included.',
        fr: 'Sélectionnez une ou plusieurs icônes et exportez-les en SVG, en PNG à n’importe quelle taille de 16 à 1024 px, en ICO multi-tailles pour Windows ou en ICNS pour macOS, Retina compris.',
      },
      points: {
        en: [
          'Export as a pack: an SVG sprite, an Xcode asset catalog or React components.',
          'SVG icons are drawn directly at each size, never scaled up from a small image.',
          'An export never overwrites an existing file: a number is added to the name.',
          'Copy icons as files named after them, PNG and SVG at once, or copy only the SVG code.',
        ],
        fr: [
          'Exportez en pack : un sprite SVG, un catalogue d’assets Xcode ou des composants React.',
          'Les icônes SVG sont dessinées directement à chaque taille, jamais agrandies depuis une petite image.',
          'Un export n’écrase jamais un fichier existant : un numéro est ajouté au nom.',
          'Copiez des icônes comme fichiers à leur nom, en PNG et en SVG à la fois, ou copiez seulement le code SVG.',
        ],
      },
      limits: {
        en: ['A bitmap exported as SVG is embedded, not traced. An option traces single-color images into real paths, as an approximation.'],
        fr: ['Une image bitmap exportée en SVG est intégrée, pas vectorisée. Une option trace les images d’une seule couleur en vrais chemins, en approximation.'],
      },
    },
    {
      id: 'stats',
      title: { en: 'Statistics', fr: 'Statistiques' },
      heading: { en: 'Your collection at a glance', fr: 'Votre collection d’un coup d’œil' },
      glyph: 'chart',
      color: '#60a5fa',
      screenshot: { en: stats, fr: statsFr },
      screenshotAlt: { en: 'The statistics window in Glypho', fr: 'La fenêtre de statistiques dans Glypho' },
      summary: {
        en: 'Number of icons, total and average size, breakdown by format, share of vector icons, how well they are sorted, the biggest tags and the heaviest files.',
        fr: 'Nombre d’icônes, taille totale et moyenne, répartition par format, part vectorielle, rangement, tags les plus fournis et fichiers les plus lourds.',
      },
      points: {
        en: [
          'A light or dark appearance that can follow macOS, seven color themes and your choice of interface font.',
          'Interface and menus in English and French; the System choice follows macOS.',
        ],
        fr: [
          'Une apparence claire ou sombre, qui peut suivre macOS, sept thèmes de couleur et le choix de la police de l’interface.',
          'Interface et menus en français et en anglais ; le choix Système suit macOS.',
        ],
      },
    },
  ],
};
