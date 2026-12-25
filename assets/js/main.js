/* drsrao.com — progressive enhancement only.
 *
 * Every feature here degrades to working HTML: filters start visible, search
 * starts empty, the theme falls back to the system preference. No framework,
 * no bundler, roughly 3 KB.
 */
(function () {
  "use strict";

  /* ---- Theme -------------------------------------------------------------
   * The inline snippet in <head> has already applied the stored theme to avoid
   * a flash. This only wires up the toggle and keeps the label in sync.
   */
  var root = document.documentElement;

  function systemPrefersDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function currentTheme() {
    return root.getAttribute("data-theme") || (systemPrefersDark() ? "dark" : "light");
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (e) { /* private mode */ }

    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    applyTheme(currentTheme());
    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  /* ---- Mobile menu ------------------------------------------------------- */
  var menuBtn = document.querySelector(".menu-btn");
  var mobileNav = document.querySelector(".mobile-nav");

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var open = mobileNav.getAttribute("data-open") === "true";
      mobileNav.setAttribute("data-open", open ? "false" : "true");
      menuBtn.setAttribute("aria-expanded", open ? "false" : "true");
    });

    // Escape closes the menu and returns focus to the button.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.getAttribute("data-open") === "true") {
        mobileNav.setAttribute("data-open", "false");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  /* ---- Filtering + search ------------------------------------------------
   * Any container with [data-filterable] gets theme buttons and/or a search
   * box. Items carry data-theme-key and data-search text. A button may name
   * another facet with data-facet="role", matched against data-role-key; facets
   * combine. [data-dot] marks in a chart dim instead of disappearing.
   */
  document.querySelectorAll("[data-filterable]").forEach(function (scope) {
    var items = Array.prototype.slice.call(scope.querySelectorAll("[data-item]"));
    var buttons = Array.prototype.slice.call(scope.querySelectorAll(".filter[data-filter]"));
    var input = scope.querySelector("[data-search-input]");
    var empty = scope.querySelector("[data-empty]");
    var counter = scope.querySelector("[data-count]");
    var dots = Array.prototype.slice.call(scope.querySelectorAll("[data-dot]"));
    var active = {};

    function facetOf(btn) { return btn.getAttribute("data-facet") || "theme"; }

    function matches(el) {
      return Object.keys(active).every(function (facet) {
        return active[facet] === "all" ||
          (el.getAttribute("data-" + facet + "-key") || "").split(" ").indexOf(active[facet]) !== -1;
      });
    }

    function run() {
      var q = input ? input.value.trim().toLowerCase() : "";
      var shown = 0;

      items.forEach(function (item) {
        var textOk = !q || (item.getAttribute("data-search") || "").toLowerCase().indexOf(q) !== -1;
        var visible = matches(item) && textOk;

        item.setAttribute("data-hidden", visible ? "false" : "true");
        if (visible) shown++;
      });

      dots.forEach(function (dot) {
        dot.setAttribute("data-dim", matches(dot) ? "false" : "true");
      });

      if (empty) empty.setAttribute("data-hidden", shown === 0 ? "false" : "true");
      if (counter) counter.textContent = shown;

      // Group headings whose children are all filtered out should disappear too.
      scope.querySelectorAll("[data-group]").forEach(function (group) {
        var any = group.querySelectorAll('[data-item][data-hidden="false"]').length;
        group.setAttribute("data-hidden", any === 0 ? "true" : "false");
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var facet = facetOf(btn);
        active[facet] = btn.getAttribute("data-filter") || "all";
        buttons.forEach(function (b) {
          if (facetOf(b) === facet) b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        run();
      });
    });

    // A chart mark links to a card that may be filtered out or in the other
    // view, so clear the way before the browser follows the anchor.
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        scope.querySelectorAll('.filter[data-filter="all"], [data-view-btn="questions"]')
          .forEach(function (b) { b.click(); });
      });
    });

    if (input) {
      var t;
      input.addEventListener("input", function () {
        clearTimeout(t);
        t = setTimeout(run, 120);
      });
    }

    run();
  });

  /* ---- Research view switch (Theme vs Timeline) -------------------------- */
  document.querySelectorAll("[data-viewswitch]").forEach(function (scope) {
    var tabs = Array.prototype.slice.call(scope.querySelectorAll("[data-view-btn]"));
    var panels = Array.prototype.slice.call(scope.querySelectorAll("[data-view-panel]"));

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-view-btn");
        tabs.forEach(function (t) {
          t.setAttribute("aria-pressed", t === tab ? "true" : "false");
        });
        panels.forEach(function (p) {
          p.setAttribute("data-hidden", p.getAttribute("data-view-panel") === target ? "false" : "true");
        });
      });
    });
  });

  /* ---- Photographs: open large, with previous and next -------------------- */
  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var links = Array.prototype.slice.call(gallery.querySelectorAll("a[data-caption]"));
    var viewer = gallery.querySelector("dialog");
    if (!viewer || !viewer.showModal) return;
    var img = viewer.querySelector("img");
    var at = 0;

    function show(i) {
      at = (i + links.length) % links.length;
      var d = links[at].dataset;
      img.src = links[at].href;
      img.alt = d.caption;
      viewer.querySelector("figcaption b").textContent = d.caption;
      viewer.querySelector("figcaption span").textContent = [d.details, d.when].filter(Boolean).join(" ");
    }

    links.forEach(function (link, i) {
      link.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        show(i);
        viewer.showModal();
      });
    });
    viewer.querySelector("[data-prev]").addEventListener("click", function () { show(at - 1); });
    viewer.querySelector("[data-next]").addEventListener("click", function () { show(at + 1); });
    viewer.querySelector("[data-close]").addEventListener("click", function () { viewer.close(); });
    viewer.addEventListener("click", function (e) { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
    });
    viewer.addEventListener("close", function () { links[at].focus(); });
  });
})();
