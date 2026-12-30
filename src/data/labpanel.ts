import type { App } from './types';
import icon from '../assets/apps/labpanel-icon.png?url';
import home from '../assets/apps/labpanel-home.jpg';
import homeFr from '../assets/apps/labpanel-home-fr.jpg';
import map from '../assets/apps/labpanel-map.jpg';
import mapFr from '../assets/apps/labpanel-map-fr.jpg';
import dock from '../assets/apps/labpanel-dock.jpg';
import dockFr from '../assets/apps/labpanel-dock-fr.jpg';
import switcher from '../assets/apps/labpanel-switcher.jpg';
import switcherFr from '../assets/apps/labpanel-switcher-fr.jpg';
import settings from '../assets/apps/labpanel-settings.jpg';
import settingsFr from '../assets/apps/labpanel-settings-fr.jpg';

export const labpanel: App = {
  slug: 'labpanel',
  name: 'LabPanel',
  platform: 'mac',
  version: '0.3.5',
  released: '2026-12-30T18:06:14Z',
  selfUpdating: true,
  tagline: {
    en: 'Your homelab’s web interfaces in one Mac window.',
    fr: 'Les interfaces web de votre homelab dans une seule fenêtre Mac.',
  },
  description: {
    en: 'UniFi, Synology DSM, Proxmox, Home Assistant, AdGuard Home and any other web interface, one tab per service in a single window. Pages stay alive between tabs, each service keeps its own sign-in, and a dot tells you whether it responds.',
    fr: 'UniFi, Synology DSM, Proxmox, Home Assistant, AdGuard Home et toute autre interface web, un onglet par service dans une seule fenêtre. Les pages restent ouvertes d’un onglet à l’autre, chaque service garde sa connexion, et une pastille indique s’il répond.',
  },
  icon,
  screenshot: { en: home, fr: homeFr },
  screenshotAlt: {
    en: 'LabPanel with its tab bar and a service open',
    fr: 'LabPanel avec sa barre d’onglets et un service ouvert',
  },
  accent: ['#5aa9e6', '#2f5e8c'],
  features: [
    { label: { en: 'Tabs or floating dock', fr: 'Onglets ou dock flottant' }, color: '#5aa9e6' },
    { label: { en: 'Quick switcher ⌘K', fr: 'Sélecteur rapide ⌘K' }, color: '#a855f7' },
    { label: { en: 'The Map, side by side', fr: 'Le Plan, côte à côte' }, color: '#6366f1' },
    { label: { en: 'Automatic sign-in', fr: 'Connexion automatique' }, color: '#f59e0b' },
    { label: { en: 'Service status', fr: 'État des services' }, color: '#2dd4bf' },
  ],
  requirements: { en: 'macOS 26+', fr: 'macOS 26+' },
  minMacOS: 'macOS 26',
  repo: 'https://github.com/Aervorn/MacOS_LabPanel',
  facts: [
    { label: { en: 'Version', fr: 'Version' }, value: '0.3.5' },
    { label: { en: 'Requires', fr: 'Requiert' }, value: 'macOS 26' },
    { label: { en: 'Interface', fr: 'Interface' }, value: 'EN · FR' },
    { label: { en: 'Engine', fr: 'Moteur' }, value: 'WebKit' },
    { label: { en: 'License', fr: 'Licence' }, value: 'MIT' },
  ],
  notice: {
    en: 'LabPanel shows the web interfaces of services you already run; it isn’t affiliated with Ubiquiti, Synology, Proxmox, Home Assistant or the other services it opens.',
    fr: 'LabPanel affiche les interfaces web de services que vous faites déjà tourner ; il n’est affilié ni à Ubiquiti, ni à Synology, ni à Proxmox, ni à Home Assistant, ni aux autres services qu’il ouvre.',
  },
  privacy: {
    en: 'LabPanel collects nothing and sends nothing about you. It only opens your services at the addresses you enter, checks that they respond, downloads their official icons and checks for its own updates on GitHub. Saved logins stay in your macOS keychain.',
    fr: 'LabPanel ne collecte rien et n’envoie rien vous concernant. Il ouvre seulement vos services aux adresses que vous saisissez, vérifie qu’ils répondent, télécharge leurs icônes officielles et cherche ses propres mises à jour sur GitHub. Les identifiants enregistrés restent dans votre trousseau macOS.',
  },
  sections: [
    {
      id: 'overview',
      title: { en: 'Tabs', fr: 'Onglets' },
      heading: { en: 'One tab per service', fr: 'Un onglet par service' },
      glyph: 'list',
      color: '#2563eb',
      screenshot: { en: home, fr: homeFr },
      screenshotAlt: { en: 'The tab bar in LabPanel', fr: 'La barre d’onglets de LabPanel' },
      summary: {
        en: 'A tab bar at the top: each service has its official icon, color and status dot. Show the name of the open tab only, or of all of them.',
        fr: 'Une barre d’onglets en haut : chaque service a son icône officielle, sa couleur et sa pastille d’état. Affichez le nom du seul onglet ouvert, ou de tous.',
      },
      points: {
        en: [
          'Nine services ready to go: UniFi, DSM, Proxmox, Dockhand, AdGuard, NPM, NUT, Home Assistant and Zigbee2MQTT, plus your own.',
          '⌘1 … ⌘9 to jump to a tab, ⌃⇥ to switch between recently used services.',
          '⌥-click a tab to show a second service side by side.',
          'Right-click a tab to reload, go home, open in your browser, copy the address or hide it.',
        ],
        fr: [
          'Neuf services prêts à l’emploi : UniFi, DSM, Proxmox, Dockhand, AdGuard, NPM, NUT, Home Assistant et Zigbee2MQTT, plus les vôtres.',
          '⌘1 … ⌘9 pour aller à un onglet, ⌃⇥ pour basculer entre les services récents.',
          '⌥-clic sur un onglet pour afficher un second service à côté.',
          'Clic droit sur un onglet pour recharger, revenir à l’accueil, ouvrir dans le navigateur, copier l’adresse ou le masquer.',
        ],
      },
    },
    {
      id: 'dock',
      title: { en: 'Dock', fr: 'Dock' },
      heading: { en: 'Or a floating dock', fr: 'Ou un dock flottant' },
      glyph: 'grid',
      color: '#7c3aed',
      screenshot: { en: dock, fr: dockFr },
      screenshotAlt: { en: 'The floating dock at the bottom of LabPanel', fr: 'Le dock flottant en bas de LabPanel' },
      summary: {
        en: 'Prefer the tabs at the bottom? A floating glass dock, with icons that grow under the pointer like the macOS Dock and each service’s name and status on hover.',
        fr: 'Vous préférez les onglets en bas ? Un dock flottant en verre, avec des icônes qui grossissent sous le pointeur comme le Dock de macOS, et le nom et l’état de chaque service au survol.',
      },
      points: {
        en: [
          'Hides itself and shows up when the pointer reaches the bottom of the window, or stays visible.',
          'The delay before it hides can be set. Switch between tabs and dock in Settings › General.',
        ],
        fr: [
          'Se masque et réapparaît quand le pointeur atteint le bas de la fenêtre, ou reste visible.',
          'Le délai avant qu’il se masque se règle. Passez des onglets au dock dans Réglages › Général.',
        ],
      },
    },
    {
      id: 'switcher',
      title: { en: 'Quick switcher', fr: 'Sélecteur rapide' },
      heading: { en: 'Anywhere in a few keystrokes', fr: 'Partout en quelques touches' },
      glyph: 'keyboard',
      color: '#a855f7',
      screenshot: { en: switcher, fr: switcherFr },
      screenshotAlt: { en: 'The ⌘K quick switcher in LabPanel', fr: 'Le sélecteur rapide ⌘K de LabPanel' },
      summary: {
        en: 'Press ⌘K, type a few letters (prox, ha for Home Assistant, part of an address), Enter, and you’re there.',
        fr: 'Appuyez sur ⌘K, tapez quelques lettres (prox, ha pour Home Assistant, un bout d’adresse), Entrée, et vous y êtes.',
      },
      points: {
        en: [
          'Also offers the common actions for each service: reload, fill login, open in browser, unload, edit.',
          'Its shortcut can be changed in Settings › General, so ⌘K stays free for pages that use it, like Dockhand.',
        ],
        fr: [
          'Propose aussi les actions courantes de chaque service : recharger, remplir l’identifiant, ouvrir dans le navigateur, décharger, modifier.',
          'Son raccourci se change dans Réglages › Général, pour laisser ⌘K aux pages qui s’en servent, comme Dockhand.',
        ],
      },
    },
    {
      id: 'map',
      title: { en: 'Map', fr: 'Plan' },
      heading: { en: 'Every service at a glance', fr: 'Tous les services d’un coup d’œil' },
      glyph: 'eye',
      color: '#6366f1',
      screenshot: { en: map, fr: mapFr },
      screenshotAlt: { en: 'The Map in LabPanel', fr: 'Le Plan de LabPanel' },
      summary: {
        en: 'Press ⇧⌘K to open the Map: all your services in a grid, with a thumbnail of the pages already open.',
        fr: 'Appuyez sur ⇧⌘K pour ouvrir le Plan : tous vos services en grille, avec la miniature des pages déjà ouvertes.',
      },
      points: {
        en: [
          'Type to filter, Enter to open, ⌥Enter to open side by side.',
          'Drag the cards to reorder your tabs.',
        ],
        fr: [
          'Tapez pour filtrer, Entrée pour ouvrir, ⌥Entrée pour ouvrir à côté.',
          'Glissez les cartes pour ranger vos onglets.',
        ],
      },
    },
    {
      id: 'pages',
      title: { en: 'Pages', fr: 'Pages' },
      heading: { en: 'Pages that stay alive', fr: 'Des pages qui restent ouvertes' },
      glyph: 'sync',
      color: '#0ea5e9',
      summary: {
        en: 'Switching tabs doesn’t reload anything: you find Proxmox, Home Assistant or DSM exactly where you left them, and each service keeps its own cookies, so two services on the same NAS don’t sign each other out.',
        fr: 'Changer d’onglet ne recharge rien : vous retrouvez Proxmox, Home Assistant ou DSM exactement où vous les avez laissés, et chaque service garde ses propres cookies, pour que deux services du même NAS ne se déconnectent pas l’un l’autre.',
      },
      points: {
        en: [
          'Pop-up windows (Proxmox’s noVNC console…), downloads, file uploads and HTTP passwords work as in a browser.',
          'Inactive tabs can be unloaded to free memory and reopen at the same page; Proxmox is exempt by default.',
          'Page zoom per service in 5% steps, and light or dark mode passed on to pages that support it.',
        ],
        fr: [
          'Fenêtres surgissantes (console noVNC de Proxmox…), téléchargements, envoi de fichiers et mots de passe HTTP fonctionnent comme dans un navigateur.',
          'Les onglets inactifs peuvent être déchargés pour libérer la mémoire et rouvrent à la même page ; Proxmox est exempté par défaut.',
          'Zoom par service par pas de 5 %, et mode clair ou sombre transmis aux pages qui le gèrent.',
        ],
      },
    },
    {
      id: 'signin',
      title: { en: 'Sign-in', fr: 'Connexion' },
      heading: { en: 'Signed in, and staying that way', fr: 'Connecté, et ça dure' },
      glyph: 'lock',
      color: '#f59e0b',
      summary: {
        en: 'For services that keep signing you out, LabPanel can fill the login form with credentials stored in your Mac’s keychain, and submit it if you like.',
        fr: 'Pour les services qui vous déconnectent sans cesse, LabPanel peut remplir le formulaire de connexion avec des identifiants gardés dans le trousseau de votre Mac, et le valider si vous le souhaitez.',
      },
      points: {
        en: [
          'Handles Proxmox, DSM’s two-step login and Home Assistant’s Shadow DOM forms.',
          'Logins are only given to the service’s exact address (protocol, host and port), so two services on the same machine never get each other’s; after a failure, nothing is submitted again for two minutes.',
          'Only real sign-in forms are filled: once you’re signed in, a password asked for in a service’s settings is left alone, and so are search fields.',
          'Self-signed certificates (Proxmox, DSM, UniFi) are accepted for that service’s host only and remembered: if one changes, LabPanel shows both fingerprints and asks you first.',
        ],
        fr: [
          'Gère Proxmox, la connexion en deux étapes de DSM et les formulaires en Shadow DOM de Home Assistant.',
          'Les identifiants ne sont donnés qu’à l’adresse exacte du service (protocole, hôte et port) : deux services d’une même machine ne reçoivent jamais ceux de l’autre. Après un échec, rien n’est renvoyé pendant deux minutes.',
          'Seuls les vrais formulaires de connexion sont remplis : une fois connecté, un mot de passe demandé dans les réglages d’un service n’est pas touché, les champs de recherche non plus.',
          'Les certificats auto-signés (Proxmox, DSM, UniFi) sont acceptés pour l’hôte du service uniquement, et retenus : si l’un d’eux change, LabPanel montre les deux empreintes et vous demande votre accord.',
        ],
      },
    },
    {
      id: 'status',
      title: { en: 'Status', fr: 'État' },
      heading: { en: 'Is it up?', fr: 'Ça répond ?' },
      glyph: 'gauge',
      color: '#22c55e',
      summary: {
        en: 'Once a minute, and when you come back to the app, LabPanel checks that each service responds: green dot if it does, orange if its certificate isn’t accepted, red if nothing answers.',
        fr: 'Une fois par minute, et quand vous revenez sur l’app, LabPanel vérifie que chaque service répond : pastille verte s’il répond, orange si son certificat n’est pas accepté, rouge si rien ne répond.',
      },
      points: {
        en: ['The tooltip shows the response time. Can be turned off in Settings.'],
        fr: ['L’infobulle indique le temps de réponse. Désactivable dans les Réglages.'],
      },
    },
    {
      id: 'settings',
      title: { en: 'Settings', fr: 'Réglages' },
      heading: { en: 'Your services, your way', fr: 'Vos services, à votre façon' },
      glyph: 'tag',
      color: '#ec4899',
      screenshot: { en: settings, fr: settingsFr },
      screenshotAlt: { en: 'Service settings in LabPanel', fr: 'Réglages des services dans LabPanel' },
      summary: {
        en: 'Add as many services as you like, hide the ones you don’t need, and give each one a name, an address, a color and an icon.',
        fr: 'Ajoutez autant de services que vous voulez, masquez ceux dont vous n’avez pas besoin, et donnez à chacun un nom, une adresse, une couleur et une icône.',
      },
      points: {
        en: [
          'Official icons from Dashboard Icons (3,000+, with search), any SF Symbol or your own image.',
          'Clear one service’s cookies and data without touching the others.',
          'System, light or dark appearance, English or French interface applied right away.',
          'The top bar shows the installed version, with a green dot when it’s up to date and a red one when an update is available.',
        ],
        fr: [
          'Icônes officielles de Dashboard Icons (plus de 3 000, avec recherche), n’importe quel SF Symbol ou votre propre image.',
          'Effacez les cookies et données d’un service sans toucher aux autres.',
          'Apparence du système, claire ou sombre, interface en français ou en anglais appliquée tout de suite.',
          'La barre du haut affiche la version installée, avec une pastille verte si elle est à jour et rouge si une mise à jour est disponible.',
        ],
      },
    },
  ],
};
