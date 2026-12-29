import type { App } from './types';
import icon from '../assets/apps/cairn-icon.svg?url';
import home from '../assets/apps/cairn-home.png';
import homeFr from '../assets/apps/cairn-home-fr.png';
import links from '../assets/apps/cairn-links.png';
import linksFr from '../assets/apps/cairn-links-fr.png';
import reader from '../assets/apps/cairn-reader.png';
import readerFr from '../assets/apps/cairn-reader-fr.png';
import pdf from '../assets/apps/cairn-pdf.png';
import pdfFr from '../assets/apps/cairn-pdf-fr.png';
import settings from '../assets/apps/cairn-settings.png';
import settingsFr from '../assets/apps/cairn-settings-fr.png';

export const cairn: App = {
  slug: 'cairn',
  name: 'Cairn',
  platform: 'mac',
  version: '0.2.1',
  released: '2026-12-29T17:22+01:00',
  selfUpdating: true,
  tagline: {
    en: 'Your links, files and readable copies, kept on your Mac.',
    fr: 'Vos liens, vos fichiers et leurs copies lisibles, rangés sur votre Mac.',
  },
  description: {
    en: 'A link manager in the spirit of Raindrop.io, entirely local: save pages, PDFs, images and videos, sort them into folders and tags, keep a readable copy of every page, highlight and annotate, and find dead links and duplicates.',
    fr: 'Un gestionnaire de liens dans l’esprit de Raindrop.io, entièrement local : enregistrez des pages, des PDF, des images et des vidéos, rangez-les dans des dossiers et des tags, gardez une copie lisible de chaque page, surlignez et annotez, et repérez les liens morts et les doublons.',
  },
  icon,
  screenshot: { en: home, fr: homeFr },
  screenshotAlt: { en: 'Cairn home screen with links to read, recent links and statistics', fr: 'Accueil de Cairn avec les liens à lire, les liens récents et les statistiques' },
  accent: ['#5a46f5', '#2e9bff'],
  features: [
    { label: { en: 'Links & files', fr: 'Liens et fichiers' }, color: '#a070ff' },
    { label: { en: 'Readable archives', fr: 'Archives lisibles' }, color: '#2e9bff' },
    { label: { en: 'Highlights', fr: 'Surlignages' }, color: '#facc15' },
    { label: { en: 'Full-text search', fr: 'Recherche plein texte' }, color: '#34e3c9' },
    { label: { en: 'Dead links', fr: 'Liens morts' }, color: '#fb923c' },
  ],
  requirements: { en: 'macOS 14+ · Apple Silicon & Intel', fr: 'macOS 14+ · Apple Silicon et Intel' },
  minMacOS: 'macOS 14',
  repo: 'https://github.com/Aervorn/MacOS_Cairn',
  facts: [
    { label: { en: 'Version', fr: 'Version' }, value: '0.2.1' },
    { label: { en: 'Requires', fr: 'Requiert' }, value: 'macOS 14' },
    { label: { en: 'Data', fr: 'Données' }, value: '100 % local' },
    { label: { en: 'Languages', fr: 'Langues' }, value: 'EN · FR' },
    { label: { en: 'License', fr: 'Licence' }, value: 'MIT' },
  ],
  privacy: {
    en: 'Cairn collects nothing and sends nothing about you: no account, no analytics, no tracking. The only network requests go to the pages you save (title, image, readable version, dead-link checks), to the sites you sign in to inside Cairn, and to GitHub to check for a new version. The browser extension only talks to Cairn, on your own Mac.',
    fr: 'Cairn ne collecte rien et n’envoie rien vous concernant : pas de compte, pas de statistiques d’usage, pas de pistage. Les seules requêtes réseau vont aux pages que vous enregistrez (titre, image, version lisible, vérification des liens morts), aux sites auxquels vous vous connectez dans Cairn, et à GitHub pour vérifier s’il existe une nouvelle version. L’extension de navigateur ne communique qu’avec Cairn, sur votre propre Mac.',
  },
  sections: [
    {
      id: 'overview',
      title: { en: 'Overview', fr: 'Aperçu' },
      heading: { en: 'Everything you save, in one place', fr: 'Tout ce que vous enregistrez, au même endroit' },
      glyph: 'home',
      color: '#0a84ff',
      screenshot: { en: home, fr: homeFr },
      screenshotAlt: { en: 'Cairn home screen', fr: 'Accueil de Cairn' },
      summary: {
        en: 'Cairn opens on a home screen with what’s left to read, your latest links and a few statistics. Links go to an inbox, then into folders and tags; everything is stored on your Mac, with no account and no server.',
        fr: 'Cairn s’ouvre sur un accueil avec ce qui reste à lire, vos derniers liens et quelques statistiques. Les liens arrivent dans une boîte de réception, puis se rangent dans des dossiers et des tags ; tout est stocké sur votre Mac, sans compte ni serveur.',
      },
      points: {
        en: [
          'Folders and subfolders with icons, colored tags and a note on each link.',
          'Four layouts (list, cards, mosaic, titles), sorting and multiple selection.',
          'Import from Raindrop or a browser’s bookmarks, export as HTML or CSV, daily backup to iCloud Drive that you can restore from the app.',
          'Built with Tauri, Rust and React: light or dark, in English and French.',
        ],
        fr: [
          'Dossiers et sous-dossiers avec icône, tags en couleur et une note sur chaque lien.',
          'Quatre affichages (liste, cartes, mosaïque, titres), le tri et la sélection multiple.',
          'Import depuis Raindrop ou les favoris d’un navigateur, export en HTML ou CSV, sauvegarde quotidienne dans iCloud Drive, restaurable depuis l’app.',
          'Construite avec Tauri, Rust et React : claire ou sombre, en français et en anglais.',
        ],
      },
    },
    {
      id: 'save',
      title: { en: 'Save', fr: 'Enregistrer' },
      heading: { en: 'Save pages, files and videos', fr: 'Enregistrer des pages, des fichiers et des vidéos' },
      glyph: 'list',
      color: '#8b5cf6',
      screenshot: { en: links, fr: linksFr },
      screenshotAlt: { en: 'List of saved links', fr: 'Liste des liens enregistrés' },
      summary: {
        en: 'Paste an address and Cairn fetches its title, icon and cover image. A PDF, an image, a video or an audio file is downloaded and kept in the app; files can also be dragged in from the Finder.',
        fr: 'Collez une adresse : Cairn récupère son titre, son icône et une image de couverture. Un PDF, une image, une vidéo ou un fichier audio est téléchargé et conservé dans l’app ; vous pouvez aussi glisser des fichiers depuis le Finder.',
      },
      points: {
        en: [
          'Quick capture: a global shortcut saves the address in the clipboard, from any app.',
          'A browser extension for Chrome, Opera, Vivaldi, Brave, Edge and Arc, and a “+ Cairn” bookmark that works everywhere, Safari included.',
          'With yt-dlp installed, download YouTube, Vimeo or Dailymotion videos in the quality you choose.',
          'A link already saved is pointed out instead of being added twice.',
          'Addresses on your own network work too, like http://nas:5000.',
        ],
        fr: [
          'Capture rapide : un raccourci global enregistre l’adresse copiée, depuis n’importe quelle app.',
          'Une extension pour Chrome, Opera, Vivaldi, Brave, Edge et Arc, et un favori « + Cairn » qui fonctionne partout, Safari compris.',
          'Avec yt-dlp installé, téléchargement des vidéos YouTube, Vimeo ou Dailymotion dans la qualité de votre choix.',
          'Un lien déjà enregistré est signalé au lieu d’être ajouté deux fois.',
          'Les adresses de votre réseau local fonctionnent aussi, comme http://nas:5000.',
        ],
      },
      limits: {
        en: ['The browser extension is loaded by hand (developer mode): it isn’t on the Chrome Web Store.'],
        fr: ['L’extension de navigateur se charge à la main (mode développeur) : elle n’est pas sur le Chrome Web Store.'],
      },
    },
    {
      id: 'archive',
      title: { en: 'Archives', fr: 'Archives' },
      heading: { en: 'A readable copy of every page', fr: 'Une copie lisible de chaque page' },
      glyph: 'article',
      color: '#2e9bff',
      screenshot: { en: reader, fr: readerFr },
      screenshotAlt: { en: 'Archived article with highlights and the highlights panel', fr: 'Article archivé avec des surlignages et le panneau des surlignages' },
      summary: {
        en: 'Cairn keeps a clean version of each page, text and images without menus or ads, that you can read offline even once the site has changed or disappeared. Select text to highlight it in four colors and add an annotation.',
        fr: 'Cairn garde une version propre de chaque page, texte et images sans menus ni publicités, que vous pouvez relire hors connexion même quand le site a changé ou disparu. Sélectionnez du texte pour le surligner en quatre couleurs et y ajouter une annotation.',
      },
      points: {
        en: [
          'Pages that need JavaScript are loaded in a hidden browser before being archived.',
          'A page without an archive opens live inside Cairn, with a built-in ad blocker.',
          'Export an article as Markdown or PDF, highlights included.',
          'Signed-in sites: sign in once to a site (Reddit…) inside Cairn to archive its members-only pages; each site keeps its cookies in its own space, and Cairn never sees your password.',
          'Reddit posts are archived with their text, images and nested comments, without ads or suggestions.',
        ],
        fr: [
          'Les pages qui ont besoin de JavaScript sont chargées dans un navigateur caché avant d’être archivées.',
          'Une page sans archive s’ouvre en direct dans Cairn, avec un bloqueur de publicités intégré.',
          'Export d’un article en Markdown ou en PDF, surlignages compris.',
          'Sites connectés : connectez-vous une fois à un site (Reddit…) dans Cairn pour archiver ses pages réservées aux membres ; chaque site garde ses cookies dans son propre espace, et Cairn ne voit jamais votre mot de passe.',
          'Les posts Reddit sont archivés avec leur texte, leurs images et leurs commentaires imbriqués, sans publicités ni suggestions.',
        ],
      },
      limits: {
        en: ['A site you’re not signed in to is archived as it shows itself to a visitor.'],
        fr: ['Un site auquel vous n’êtes pas connecté est archivé tel qu’il se montre à un visiteur.'],
      },
    },
    {
      id: 'pdf',
      title: { en: 'PDF', fr: 'PDF' },
      heading: { en: 'Read, search and highlight PDFs', fr: 'Lire, chercher et surligner les PDF' },
      glyph: 'eye',
      color: '#facc15',
      screenshot: { en: pdf, fr: pdfFr },
      screenshotAlt: { en: 'PDF with highlights and the highlights panel', fr: 'PDF surligné avec le panneau des surlignages' },
      summary: {
        en: 'PDFs open in Cairn’s own viewer. Their text is added to the search, and you can highlight and annotate them like an article; the panel shows the page of each passage.',
        fr: 'Les PDF s’ouvrent dans la visionneuse de Cairn. Leur texte est ajouté à la recherche, et vous pouvez les surligner et les annoter comme un article ; le panneau indique la page de chaque passage.',
      },
      points: {
        en: [
          'Full-text search in titles, notes, annotations, archived pages and PDFs, accents ignored.',
          'Filters by date, type, origin, read state, archive and dead links.',
        ],
        fr: [
          'Recherche plein texte dans les titres, les notes, les annotations, les pages archivées et les PDF, sans tenir compte des accents.',
          'Filtres par date, type, origine, lecture, archive et liens morts.',
        ],
      },
      limits: {
        en: ['A highlighted passage must fit on one page; scanned PDFs (no text) can’t be searched or highlighted.'],
        fr: ['Un passage surligné doit tenir sur une seule page ; les PDF scannés (sans texte) ne peuvent être ni cherchés ni surlignés.'],
      },
    },
    {
      id: 'health',
      title: { en: 'Dead links', fr: 'Liens morts' },
      heading: { en: 'Dead links and duplicates', fr: 'Liens morts et doublons' },
      glyph: 'twins',
      color: '#fb923c',
      screenshot: { en: settings, fr: settingsFr },
      screenshotAlt: { en: 'Cairn settings', fr: 'Réglages de Cairn' },
      summary: {
        en: 'Cairn checks your links on demand and once a week, and flags the dead ones with the reason. Links that point to the same page are grouped so you can keep one.',
        fr: 'Cairn vérifie vos liens à la demande et une fois par semaine, et signale les liens morts avec la raison. Les liens qui pointent vers la même page sont regroupés pour n’en garder qu’un.',
      },
      points: {
        en: [
          'A link is only declared dead after failing twice, several days apart; an “access denied” doesn’t count.',
          'Duplicates: mobile or AMP version, same page after a redirect, same title on the same site.',
          'Keeping one link moves the others to the trash and carries their tags over.',
        ],
        fr: [
          'Un lien n’est déclaré mort qu’après deux échecs, à plusieurs jours d’intervalle ; un « accès refusé » ne compte pas.',
          'Doublons : version mobile ou AMP, même page après une redirection, même titre sur le même site.',
          'Garder un lien met les autres à la corbeille et reprend leurs tags.',
        ],
      },
    },
  ],
};
