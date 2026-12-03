/* ============================================================
   dsh-ig5-badge-hider — client half.
   Hides the Infinite Gen 5 composer badge with one CSS rule.

   `display: none` rather than `visibility`/`opacity` is deliberate: only
   removing the box frees the row, so other UI that measures the composer
   area stops seeing the badge at all. Nothing else is patched.
   ============================================================ */
window.__ModuleLoader__.load({
  id: 'dsh-ig5-badge-hider',
  factory() {
    /* `!important` wins regardless of which stylesheet the browser parsed last. */
    const CSS = [
      '/* dsh-ig5-badge-hider: take the Infinite Gen 5 composer badge out of the',
      '   layout. display:none (not visibility/opacity) is deliberate: it frees',
      '   the row for anything that measures the composer area. */',
      '.ig5-badge-wrap {',
      '  display: none !important;',
      '}',
    ].join('\n');

    function injectStyle() {
      const style = document.createElement('style');
      style.dataset.plugin = 'dsh-ig5-badge-hider';
      style.textContent = CSS;
      document.head.appendChild(style);
      return style;
    }

    return {
      apply(ctx) {
        ctx.effect(() => {
          const style = injectStyle();
          return () => {
            style.remove();
          };
        });
      },
    };
  },
});
