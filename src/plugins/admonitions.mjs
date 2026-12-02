// Encadrés (admonitions) en Markdown, avec la syntaxe de GitHub :
//
//   > [!NOTE]
//   > Texte de l'encadré.
//
//   > [!WARNING] Titre personnalisé
//   > Texte de l'encadré.
//
// Types : NOTE, TIP, IMPORTANT, WARNING, CAUTION. Le titre par défaut suit la langue
// de l'article (dossier fr/ ou en/). Une citation normale reste une citation.
//
// Plugin mdast pour Sätteri, le moteur Markdown d'Astro 7 (les plugins remark ne s'y appliquent pas).

const TITLES = {
  en: { note: 'Note', tip: 'Tip', important: 'Important', warning: 'Warning', caution: 'Caution' },
  fr: { note: 'Note', tip: 'Astuce', important: 'Important', warning: 'Attention', caution: 'Danger' },
};
const MARKER = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*([^\n]*)\n?/i;

export const admonitions = {
  name: 'admonitions',
  blockquote(node, ctx) {
    const paragraph = node.children?.[0];
    const first = paragraph?.type === 'paragraph' ? paragraph.children?.[0] : undefined;
    if (!first || first.type !== 'text') return;
    const match = MARKER.exec(first.value);
    if (!match) return;

    const lang = /[\\/]fr[\\/]/.test(ctx.fileURL?.pathname ?? '') ? 'fr' : 'en';
    const type = match[1].toLowerCase();
    const title = match[2].trim() || TITLES[lang][type];
    const rest = first.value.slice(match[0].length);

    // Ce qui suit le marqueur est le début du texte de l'encadré
    if (rest !== '') ctx.setProperty(first, 'value', rest);
    else if (paragraph.children.length > 1) ctx.removeNode(first);
    else ctx.removeNode(paragraph);

    ctx.setProperty(node, 'data', { hName: 'aside', hProperties: { className: ['admonition', `admonition-${type}`] } });
    ctx.insertChildAt(node, 0, {
      type: 'paragraph',
      data: { hProperties: { className: ['admonition-title'] } },
      children: [{ type: 'text', value: title }],
    });
  },
};
