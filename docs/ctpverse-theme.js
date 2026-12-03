/* CTPVerse theme bridge — ties the mdBook docs to the CTP-EOS site themes.
   The site and the docs share one origin (ctp-eos.github.io), so they share
   localStorage. The site saves the picked theme under `ctp-eos-theme`; this
   script reads it and sets data-theme on the book's <html>, and themes.css
   (the site's 65 [data-theme] blocks) + ctpverse.css (mdBook vars mapped
   onto the site's vars) do the rest. Pick a theme on the main site and the
   docs follow it.

   Preview: ?theme=<key> shows the docs in that theme without saving it.
   mdBook's own 5-theme picker is hidden (see ctpverse.css) and its theme is
   pinned to coal, so it never fights the bridge. */
(function () {
    var root = document.documentElement;
    var DEFAULT_THEME = "eos"; // CTP-EOS Cynamic, the site default
    var MD_BOOK_THEMES = ["light", "rust", "coal", "navy", "ayu"];

    function themeIsDefined(name) {
        // A defined theme sets --page on <html> via its [data-theme] block.
        root.setAttribute("data-theme", name);
        var page = getComputedStyle(root).getPropertyValue("--page").trim();
        return page !== "";
    }

    function applyTheme(name) {
        if (!name || !themeIsDefined(name)) {
            name = DEFAULT_THEME;
            root.setAttribute("data-theme", name);
        }
        // Pin mdBook to coal so the ctpverse.css variable mapping stays live.
        try { localStorage.setItem("mdbook-theme", "coal"); } catch (e) {}
        root.classList.remove("light", "rust", "navy", "ayu");
        if (!root.classList.contains("coal")) root.classList.add("coal");
    }

    function savedTheme() {
        try { return localStorage.getItem("ctp-eos-theme"); } catch (e) { return null; }
    }

    function paramTheme() {
        try {
            var m = /[?&]theme=([A-Za-z0-9-]+)/.exec(location.search);
            return m ? decodeURIComponent(m[1]) : null;
        } catch (e) { return null; }
    }

    // ?theme= previews without saving; otherwise follow the site's saved theme.
    var preview = paramTheme();
    applyTheme(preview || savedTheme() || DEFAULT_THEME);

    // Live follow: theme picked on the main site in another tab updates the book.
    window.addEventListener("storage", function (e) {
        if (e.key === "ctp-eos-theme" && !paramTheme()) {
            applyTheme(e.newValue || DEFAULT_THEME);
        }
    });
})();
