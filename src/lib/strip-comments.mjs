// @ts-check
/**
 * Plugin hast per Sätteri (processore Markdown di Astro 7) che rimuove i commenti HTML
 * dall'output. Astro li pubblicherebbe così come sono: in questo modo le note interne
 * (es. `<!-- DA VERIFICARE: … -->`) restano solo nei file sorgente.
 *
 * Sätteri lascia l'HTML scritto nel Markdown come nodi `raw` opachi: se ne toglie la parte
 * di commento, e il nodo viene eliminato se resta vuoto. I nodi `comment` strutturati (con
 * `rawHtml: true`) vengono eliminati direttamente.
 */

const COMMENT = /<!--[\s\S]*?-->/g;

/** @type {import('satteri').HastPluginDefinition} */
export const stripComments = {
  name: 'strip-comments',
  comment(node, ctx) {
    ctx.removeNode(node);
  },
  raw(node, ctx) {
    if (!node.value.includes('<!--')) return;
    const value = node.value.replace(COMMENT, '');
    if (value.trim() === '') {
      ctx.removeNode(node);
    } else {
      ctx.setField(node, 'value', value);
    }
  },
};
