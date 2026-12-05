    function apply(ctx) {
      ctx.effect(() => {
        const style = document.createElement('style');
        style.dataset.plugin = 'dsh-radio';
        style.textContent = css;
        document.head.appendChild(style);
        return () => style.remove();
      }, 'dsh-radio: scoped styles');
      // 2.2.11: ONE AMP button for the whole page, mounted in DSH's overlay layer (drawn on every page in every DSH
      // version, the start page included). Before, it lived in the message-box dock, which DSH only draws inside a chat
      // that already exists: on the start page ("New Session", where every new user lands) there was no AMP at all, and
      // switching chats remounted it. RadioPill itself moves into the bar (top or bottom) whenever one is on screen.
      // Fallback: a DSH without the overlay slot gets the old dock mount. Never let either break the page.
      let mounted = false;
      try {
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({name: 'shell.overlay', id: 'dsh-radio', order: 20}, RadioPill));
        mounted = true;
      } catch (e) { ampReport('dsh changed', 'shell.overlay: ' + (e?.message || e)); }
      if (!mounted) {
        try {
          ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
            name: 'conversation.composer.dock', id: 'dsh-radio', order: 20,
          }, RadioPill));
        } catch (e) {
          console.warn('[dsh-radio] composer dock unavailable, pill not mounted:', e?.message || e);
        }
      }
      // AMP Bar: each piece is optional; a DSH without one of these slots just skips that piece.
      ctx.effect(() => {
        const style = document.createElement('style');
        style.dataset.plugin = 'amp-bar';
        style.textContent = barCss + statsCss + tasksCss + borrowCss;
        document.head.appendChild(style);
        barStyleEl = document.createElement('style');
        barStyleEl.dataset.plugin = 'amp-bar-switches';
        document.head.appendChild(barStyleEl);
        applyBarCss();
        loadBarSettings();
        const stop = startBarController();
        return () => { stop(); style.remove(); barStyleEl?.remove(); barStyleEl = null; };
      }, 'amp-bar: layout and switches');
      const slot = (name, opts, comp) => {
        try { ctx.slots.inject(name, () => ctx.slots.register({name, ...opts}, comp)); }
        catch (e) { console.warn('[amp-bar] ' + name + ' unavailable:', e?.message || e); }
      };
      slot('conversation.session.header.actions', {id: 'amp-bar-anchor', order: 1000}, BarAnchor);
      slot('conversation.composer.dock', {id: 'amp-borrow-banner', order: 5}, BorrowBanner);
      slot('conversation.composer.dock', {id: 'amp-tasks', order: 11}, AmpTasks);
      slot('conversation.composer.dock', {id: 'amp-stats', order: 12}, AmpStats);
      slot('conversation.composer.dock', {id: 'amp-dock-host', order: 30}, AmpDockHost);
      slot('settings.section', {id: 'amp-bar', order: 40, label: 'AMP Bar'}, () => h(BarSettings, null));
      ctx.effect(() => {
        let t = setTimeout(function run() { try { checkDshParts(); } catch (e) { ampReport('dsh check', e); } t = setTimeout(run, 60000); }, 15000);
        return () => clearTimeout(t);
      }, 'amp-bar: DSH parts self-check');
    }

    return {inject: ['slots'], apply, RadioPill, __test: {checkDshParts, getDshMissing: () => dshMissing, ttCompute}};
  },
});
