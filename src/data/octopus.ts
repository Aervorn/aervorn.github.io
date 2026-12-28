import type { App } from './types';
import icon from '../assets/apps/octopus-icon.svg?url';
import home from '../assets/apps/octopus-home.jpg';
import homeFr from '../assets/apps/octopus-home-fr.jpg';
import clean from '../assets/apps/octopus-clean.jpg';
import cleanFr from '../assets/apps/octopus-clean-fr.jpg';
import status from '../assets/apps/octopus-status.jpg';
import statusFr from '../assets/apps/octopus-status-fr.jpg';
import security from '../assets/apps/octopus-security.jpg';
import securityFr from '../assets/apps/octopus-security-fr.jpg';
import homebrew from '../assets/apps/octopus-homebrew.jpg';
import homebrewFr from '../assets/apps/octopus-homebrew-fr.jpg';
import ssh from '../assets/apps/octopus-ssh.jpg';
import sshFr from '../assets/apps/octopus-ssh-fr.jpg';
import notifications from '../assets/apps/octopus-notifications.jpg';
import notificationsFr from '../assets/apps/octopus-notifications-fr.jpg';


export const octopus: App = {
  slug: 'octopus',
  name: 'Octopus',
  platform: 'mac',
  version: '1.6.1',
  released: '2026-12-28T10:35+01:00',
  selfUpdating: true,
  tagline: {
    en: 'Cleanup, apps, security and system tools for your Mac.',
    fr: 'Nettoyage, apps, sécurité et outils système pour votre Mac.',
  },
  description: {
    en: 'An interface for Mole, the command-line cleanup tool, with every command and option one click away, plus its own tools: security checks, SSH keys, network, startup items, Homebrew and hidden settings. From the menu bar, it can also watch your Mac in the background and notify you when something needs doing.',
    fr: 'Une interface pour Mole, l’outil de nettoyage en ligne de commande, avec toutes ses commandes et options à portée de clic, et ses propres outils : vérifications de sécurité, clés SSH, réseau, éléments de démarrage, Homebrew et réglages cachés. Depuis la barre des menus, il peut aussi surveiller votre Mac en arrière-plan et vous prévenir quand il y a quelque chose à faire.',
  },
  icon,
  screenshot: { en: home, fr: homeFr },
  screenshotAlt: {
    en: 'Octopus home with Mac health, security status, recent commands and a card for each section',
    fr: 'Accueil d’Octopus avec la santé du Mac, la sécurité, les dernières commandes et une carte par section',
  },
  accent: ['#3fbed6', '#2563eb'],
  features: [
    { label: { en: 'Cleanup with Mole', fr: 'Nettoyage avec Mole' }, color: '#3fbed6' },
    { label: { en: 'Security checks', fr: 'Vérifications de sécurité' }, color: '#22c55e' },
    { label: { en: 'App management', fr: 'Gestion des apps' }, color: '#f59e0b' },
    { label: { en: 'System tools', fr: 'Outils système' }, color: '#a78bfa' },
    { label: { en: 'Menu bar & notifications', fr: 'Barre des menus et notifications' }, color: '#ec4899' },
  ],
  requirements: { en: 'macOS 14+ · Mole for cleanup', fr: 'macOS 14+ · Mole pour le nettoyage' },
  minMacOS: 'macOS 14',
  repo: 'https://github.com/Aervorn/MacOS_Octopus',
  facts: [
    { label: { en: 'Version', fr: 'Version' }, value: '1.6.1' },
    { label: { en: 'Requires', fr: 'Requiert' }, value: 'macOS 14' },
    { label: { en: 'Interface', fr: 'Interface' }, value: 'EN · FR' },
    { label: { en: 'Engine', fr: 'Moteur' }, value: 'Mole' },
    { label: { en: 'License', fr: 'Licence' }, value: 'MIT' },
  ],
  notice: {
    en: 'Octopus drives Mole, which it can install for you; it isn’t affiliated with Mole or its author.',
    fr: 'Octopus pilote Mole, qu’il peut installer pour vous ; il n’est pas affilié à Mole ni à son auteur.',
  },
  privacy: {
    en: 'Octopus collects nothing and sends nothing about you. It only checks the latest Mole version and its own updates on GitHub, and, when you ask for them, your public IP address, a speed test (Apple’s servers) and the public list of network device makers. Background monitoring, if you turn it on, runs the same checks as Homebrew and softwareupdate would from the Terminal. The VirusTotal tool only sends the fingerprint of the files you check, unless you choose to upload one.',
    fr: 'Octopus ne collecte rien et n’envoie rien vous concernant. Il vérifie seulement la dernière version de Mole et ses propres mises à jour sur GitHub et, quand vous les demandez, votre adresse IP publique, un test de débit (serveurs d’Apple) et la liste publique des fabricants d’appareils réseau. La surveillance en arrière-plan, si vous l’activez, fait les mêmes vérifications que Homebrew et softwareupdate depuis le Terminal. L’outil VirusTotal n’envoie que l’empreinte des fichiers que vous vérifiez, sauf si vous choisissez d’en envoyer un.',
  },
  sections: [
    {
      id: 'overview',
      title: { en: 'Home', fr: 'Accueil' },
      heading: { en: 'Your Mac at a glance', fr: 'Votre Mac en un coup d’œil' },
      glyph: 'home',
      color: '#3fbed6',
      screenshot: { en: home, fr: homeFr },
      screenshotAlt: { en: 'Octopus home', fr: 'Accueil d’Octopus' },
      summary: {
        en: 'Health, disk and memory gauges, the result of the security checks, the things to do and your latest commands, with a card for each section in its color.',
        fr: 'Jauges de santé, de disque et de mémoire, résultat des vérifications de sécurité, choses à faire et dernières commandes, avec une carte par section, à sa couleur.',
      },
      points: {
        en: [
          'Section pages, from the sidebar or with ⌘1 to ⌘6: every tool with its description, live status and a quick action, and an orange dot when one needs you.',
          'Mole updates in one click, with Homebrew or mo update depending on how it was installed; if Mole is missing, Octopus offers to install it.',
          'Light, Black and Abyssal themes, or the macOS appearance, with color-coded sections.',
        ],
        fr: [
          'Des pages de section, depuis la barre latérale ou avec ⌘1 à ⌘6 : chaque outil avec sa description, son état en direct et une action rapide, et un point orange quand l’un d’eux a besoin de vous.',
          'Mise à jour de Mole en un clic, avec Homebrew ou mo update selon la façon dont il a été installé ; si Mole est absent, Octopus propose de l’installer.',
          'Thèmes Clair, Noir et Abyssal, ou l’apparence de macOS, avec des sections colorées.',
        ],
      },
    },
    {
      id: 'cleanup',
      title: { en: 'Cleanup', fr: 'Nettoyage' },
      heading: { en: 'Every Mole command, with its options', fr: 'Toutes les commandes de Mole, avec leurs options' },
      glyph: 'sparkle',
      color: '#0ea5e9',
      screenshot: { en: clean, fr: cleanFr },
      screenshotAlt: { en: 'Disk cleanup with Mole in Octopus', fr: 'Nettoyage du disque avec Mole dans Octopus' },
      summary: {
        en: 'Caches, logs, project artifacts, old toolchains and SDKs, installer files and Time Machine snapshots. Options are checkboxes, and Mole runs in a real embedded terminal, Touch ID and sudo included.',
        fr: 'Caches, logs, artefacts de projets, anciennes toolchains et SDK, fichiers d’installation et instantanés Time Machine. Les options sont des cases à cocher, et Mole s’exécute dans un vrai terminal intégré, Touch ID et sudo compris.',
      },
      points: {
        en: [
          'Preview first: --dry-run is checked by default on every command that deletes, and can be turned off tool by tool in Settings.',
          'Development leftovers: Mole finds the node_modules, target and dist folders of your projects, and Octopus lists old Rust toolchains, Android NDK versions, Xcode archives and simulator runtimes, each with its size.',
          'Every Mole command, even those missing from the mo menu, with the generated command line shown before launch.',
        ],
        fr: [
          'Aperçu d’abord : --dry-run est coché par défaut sur toutes les commandes qui suppriment, et peut être décoché outil par outil dans les Réglages.',
          'Restes de développement : Mole trouve les dossiers node_modules, target et dist de vos projets, et Octopus liste les anciennes toolchains Rust, versions de l’Android NDK, archives Xcode et runtimes des simulateurs, chacun avec sa taille.',
          'Toutes les commandes de Mole, même celles absentes du menu de mo, avec la ligne de commande générée affichée avant le lancement.',
        ],
      },
    },
    {
      id: 'apps',
      title: { en: 'App management', fr: 'Gestion des apps' },
      heading: { en: 'Apps, startup items and Homebrew', fr: 'Apps, éléments de démarrage et Homebrew' },
      glyph: 'grid',
      color: '#f59e0b',
      screenshot: { en: homebrew, fr: homebrewFr },
      screenshotAlt: { en: 'Homebrew in Octopus', fr: 'Homebrew dans Octopus' },
      summary: {
        en: 'Uninstall apps with all their files, slim universal apps, choose default apps, and keep an eye on what starts with your Mac.',
        fr: 'Désinstallez des apps avec tous leurs fichiers, allégez les apps universelles, choisissez les apps par défaut, et surveillez ce qui démarre avec votre Mac.',
      },
      points: {
        en: [
          'Startup items with their signature: enable, disable or reveal them, several at a time, and mark the ones you have checked as OK; apps that open at login are listed too, with leftovers of deleted apps flagged.',
          'Homebrew: one-click upgrades, for everything or for the packages you select, a detailed sheet for each package, formulae and casks, services, cleanup and autoremove; apps that update themselves are flagged and left out of “Update all”.',
          'A Consistency tab finds apps updated outside Homebrew, apps installed by hand that a cask could manage, and duplicate apps.',
        ],
        fr: [
          'Éléments de démarrage avec leur signature : activez, désactivez ou affichez-les, plusieurs à la fois, et marquez OK ceux que vous avez vérifiés ; les apps ouvertes à l’ouverture de session sont aussi listées, avec les restes d’apps supprimées signalés.',
          'Homebrew : mises à jour en un clic, pour tout ou pour les paquets que vous sélectionnez, fiche détaillée de chaque paquet, formules et casks, services, nettoyage et autoremove ; les apps qui se mettent à jour seules sont signalées et laissées de côté par « Tout mettre à jour ».',
          'Un onglet Cohérence repère les apps mises à jour sans Homebrew, les apps installées à la main qu’un cask pourrait gérer, et les apps en double.',
        ],
      },
    },
    {
      id: 'system',
      title: { en: 'System', fr: 'Système' },
      heading: { en: 'Live status and disk explorer', fr: 'État en direct et explorateur de disque' },
      glyph: 'gauge',
      color: '#22c55e',
      screenshot: { en: status, fr: statusFr },
      screenshotAlt: { en: 'System status in Octopus', fr: 'État du système dans Octopus' },
      summary: {
        en: 'CPU, GPU, memory, disks, network, battery and the busiest processes, live, in native views built on Mole’s data.',
        fr: 'CPU, GPU, mémoire, disques, réseau, batterie et processus les plus gourmands, en direct, dans des vues natives construites sur les données de Mole.',
      },
      points: {
        en: [
          'Disk explorer: a fast native scan of your Mac or of a folder, as rings or rectangles, with the biggest files, old large files and development artifacts; your last five folders are one click away.',
          'Optimize: refreshes system caches and services, and runs risk-free maintenance tasks.',
          'History of Mole’s recent operations and deletions.',
        ],
        fr: [
          'Explorateur de disque : une analyse native et rapide du Mac ou d’un dossier, en anneaux ou en rectangles, avec les plus gros fichiers, les fichiers anciens et volumineux, et les artefacts de développement ; vos cinq derniers dossiers se relancent en un clic.',
          'Optimiser : rafraîchit les caches et services système, et lance les tâches d’entretien sans risque.',
          'Historique des opérations et suppressions récentes de Mole.',
        ],
      },
    },
    {
      id: 'security',
      title: { en: 'Security', fr: 'Sécurité' },
      heading: { en: 'Is your Mac protected?', fr: 'Votre Mac est-il protégé ?' },
      glyph: 'shield',
      color: '#ef4444',
      screenshot: { en: security, fr: securityFr },
      screenshotAlt: { en: 'Security checks in Octopus', fr: 'Vérifications de sécurité dans Octopus' },
      summary: {
        en: 'Checks in the spirit of SilentKnight: SIP, signed system volume, boot security, Gatekeeper, FileVault, firewall, XProtect and its last scans, firmware and pending updates.',
        fr: 'Des vérifications dans l’esprit de SilentKnight : SIP, volume système signé, démarrage sécurisé, Gatekeeper, FileVault, coupe-feu, XProtect et ses derniers scans, firmware et mises à jour en attente.',
      },
      points: {
        en: [
          'App inspector: who signed an app, whether it’s from the App Store or notarized, whether it’s sandboxed, its quarantine and entitlements, and quarantine removal.',
          'VirusTotal: drop files or apps to have them checked by over 70 antivirus engines. Only their fingerprint is sent, unless you choose to upload an unknown file.',
          'Live upload and analysis progress, a detailed report for each engine, and your VirusTotal quotas at a glance, with the API key kept in the Keychain.',
        ],
        fr: [
          'Inspecteur d’app : qui l’a signée, si elle vient de l’App Store ou est notarisée, si elle est dans un bac à sable, sa quarantaine et ses droits, et retrait de la quarantaine.',
          'VirusTotal : déposez des fichiers ou des apps pour les faire vérifier par plus de 70 antivirus. Seule leur empreinte est envoyée, sauf si vous choisissez d’envoyer un fichier inconnu.',
          'Progression de l’envoi et de l’analyse en direct, rapport détaillé par antivirus et quotas VirusTotal d’un coup d’œil, avec la clé API gardée dans le Trousseau.',
        ],
      },
    },
    {
      id: 'tools',
      title: { en: 'Tools', fr: 'Outils' },
      heading: { en: 'SSH, ports, network and hidden settings', fr: 'SSH, ports, réseau et réglages cachés' },
      glyph: 'terminal',
      color: '#8b5cf6',
      screenshot: { en: ssh, fr: sshFr },
      screenshotAlt: { en: 'SSH keys in Octopus', fr: 'Clés SSH dans Octopus' },
      summary: {
        en: 'Your SSH keys and the agent’s (1Password included), the hosts of ~/.ssh/config with a form editor, known hosts, connection test and public key upload.',
        fr: 'Vos clés SSH et celles de l’agent (1Password compris), les hôtes de ~/.ssh/config avec un éditeur en formulaire, les hôtes connus, le test de connexion et l’envoi de clé publique.',
      },
      points: {
        en: [
          'Network ports: which process listens on which port, root processes included, with Touch ID.',
          'Network: Wi-Fi signal and channel, live throughput, speed test, devices on your local network with their names and makers, diagnostics and the hosts file editor.',
          'Hidden settings for Finder, screenshots and the Dock, without defaults write, including a free value for the Dock’s appearance delay.',
        ],
        fr: [
          'Ports réseau : quel processus écoute sur quel port, processus root compris, avec Touch ID.',
          'Réseau : signal et canal Wi-Fi, débit en direct, test de débit, appareils du réseau local avec leurs noms et fabricants, diagnostic et éditeur du fichier hosts.',
          'Réglages cachés du Finder, des captures d’écran et du Dock, sans defaults write, avec un délai d’apparition du Dock à saisir librement.',
        ],
      },
    },
    {
      id: 'menubar',
      title: { en: 'Menu bar', fr: 'Barre des menus' },
      heading: { en: 'Watches your Mac in the background', fr: 'Surveille votre Mac en arrière-plan' },
      glyph: 'eye',
      color: '#ec4899',
      screenshot: { en: notifications, fr: notificationsFr },
      screenshotAlt: { en: 'Menu bar and monitoring settings in Octopus', fr: 'Réglages de la barre des menus et de la surveillance dans Octopus' },
      summary: {
        en: 'Octopus can stay in the menu bar, without a Dock icon, and check what you choose at your own pace: Homebrew updates, a new Mole version, low disk space, security checks, suggested cleanup, new startup items and macOS updates.',
        fr: 'Octopus peut rester dans la barre des menus, sans icône dans le Dock, et vérifier ce que vous choisissez à votre rythme : mises à jour Homebrew, nouvelle version de Mole, espace disque faible, vérifications de sécurité, nettoyage conseillé, nouveaux éléments de démarrage et mises à jour de macOS.',
      },
      points: {
        en: [
          'A notification only when something is new; clicking it opens the right tool.',
          'The number of available Homebrew updates shows next to the icon; a click lists them, a double-click opens Octopus.',
          'Opens at login straight into the menu bar, with a do-not-disturb period at night.',
        ],
        fr: [
          'Une notification seulement quand il y a du nouveau ; un clic dessus ouvre le bon outil.',
          'Le nombre de mises à jour Homebrew disponibles s’affiche à côté de l’icône ; un clic les liste, un double-clic ouvre Octopus.',
          'Ouverture à la connexion directement dans la barre des menus, avec une plage « ne pas déranger » la nuit.',
        ],
      },
      limits: {
        en: [
          'Everything is off by default. Without the menu bar option, checks only run while Octopus is open.',
          'An app that automatically quits apps with no open window will also quit Octopus when you close its window: add Octopus to its exceptions.',
        ],
        fr: [
          'Tout est désactivé par défaut. Sans l’option de la barre des menus, les vérifications ne tournent que tant qu’Octopus est ouvert.',
          'Une app qui quitte automatiquement les apps sans fenêtre ouverte fermera aussi Octopus quand vous fermez sa fenêtre : ajoutez Octopus à ses exceptions.',
        ],
      },
    },
  ],
};
