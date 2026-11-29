// Tabs: click, arrow keys, and shareable links (e.g. dcharmony.github.io/#portfolio)
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
  var ids = panels.map(function (p) { return p.id; });

  function show(id, focus, push) {
    var i = ids.indexOf(id);
    if (i < 0) i = 0;
    tabs.forEach(function (t, j) {
      var on = j === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
    if (push && history.replaceState) history.replaceState(null, '', '#' + ids[i]);
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(ids[i], false, true); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); show(ids[n], true, true); }
    });
  });

  // Links elsewhere on the page that point to a tab
  document.querySelectorAll('[data-tab-link]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      show(a.getAttribute('data-tab-link'), false, true);
      document.querySelector('.tabbar').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  window.addEventListener('hashchange', function () { show(location.hash.slice(1)); });
  show(location.hash.slice(1));
})();
