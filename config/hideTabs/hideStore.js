// Hides the Store tab by label, without Steam's class names.
(() => {
  const label = (el) => el.textContent.trim().toLowerCase();

  function hide() {
    for (const el of document.querySelectorAll('body div')) {
      if (el.children.length || label(el) !== 'library') continue;

      // text -> Library tab -> tab bar
      const bar = el.parentElement?.parentElement;
      if (!bar) continue;

      const tabs = [...bar.children];
      const community = tabs.findIndex((t) => label(t) === 'community');
      if (community < 0) continue; // not the top tab bar

      const tab = tabs.find((t) => label(t) === 'store');
      if (tab && label(tab) !== 'console') {
        tab.style.setProperty('display', 'none', 'important');
      }
    }
  }

  new MutationObserver(hide).observe(document.body, { childList: true, subtree: true });
  hide();
})();
