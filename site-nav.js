/*
 * ONE nav bar for the whole music site.
 *
 * To add, remove or rename a menu item, edit NAV_LINKS below.
 * The change shows up on every page (header, burger menu and side menu).
 *
 * Each page only needs these empty placeholders:
 *   <header id="site-header"></header>        -> LODGE title + burger button + burger menu
 *   <div id="site-sidebar"></div>             -> side menu (optional, only on pages that have one)
 * plus, in <head> (always exactly these two lines, with no ?v= number, so
 * every page loads the very same nav file and they can never differ):
 *   <link rel="stylesheet" href="site-nav.css">
 *   <script src="site-nav.js" defer></script>
 */
var NAV_LINKS = [
    // title = big white text, sub = small grey text under it, art = colored square with an icon,
    // short = the tiny word under the icon when the menu is narrow (medium screens, like YouTube)
    { href: "index.html",                   title: "Inicio",              sub: "Artista \u2022 Lodge",          art: "home", short: "Inicio" },
    { href: "youtube.html",            title: "Compositor/Productor", sub: "YouTube \u2022 Videos",         art: "youtube", short: "YouTube" },
    { href: "netflix.html",            title: "Netflix",             sub: "Series \u2022 Canciones",       art: "netflix", short: "Netflix" },
    { href: "playlist.html",            title: "Compositor/Productor", sub: "Playlist \u2022 Escuchar todo",       art: "spotify", short: "Playlist" },
/*  Beats is hidden for now (change 71). To bring it back, remove the comment marks around this line:
    { href: "beats.html",            title: "Beats",               sub: "Beats \u2022 A la venta",       art: "beats", short: "Beats" }, */
/*  "En vivo" page (change 73), hidden until it has videos. To show it, remove the comment marks around this line:
    { href: "en-vivo.html",            title: "En vivo",             sub: "Shows \u2022 Freestyles",      art: "live", short: "En vivo" }, */
    { href: "servicios.html",           title: "Servicios/Contacto",  sub: "Composici\u00f3n \u2022 Producci\u00f3n", art: "mic", short: "Servicios" },
 /* { href: "clothing.html",            title: "Clothing",            sub: "Ropa \u2022 Pr\u00f3ximamente",   art: "beats" }, */
    { href: "social.html",           title: "Social",              sub: "Sneak peeks \u2022 En vivo",       art: "social", short: "Social" },
/*  Tu Logia is hidden for now (change 71). To bring it back, remove the comment marks around this line:
    { href: "tu-logia.html",            title: "Tu Logia",            sub: "Servicio \u2022 Artistas",      art: "logia", short: "Tu Logia" } */
/*  Nabu is kept separate from the music site for now. To bring it back, put a comma after the Tu Logia line and remove these comment marks:
    { href: "index15budgetingapphtml.html", title: "Nabu",                sub: "App \u2022 Finanzas",           art: "nabu" } */
];

// The search bar appears in the top bar on the Songwriter/Producer YouTube page
// (filters its videos) and on the Playlist page (filters its songs).
var SEARCH_PAGE = "youtube.html";      // where the search goes from other pages
var SEARCH_PAGES = ["youtube.html", "playlist.html"];

// Social networks (change 75): paste the link to each profile. Empty ones don't show.
// They appear as buttons on any page that has <div class="site_social_slot"></div> (En vivo, Social).
var SOCIAL = {
    instagram: "https://www.instagram.com/mateoarchbold/",
    tiktok:    "",   // e.g. "https://www.tiktok.com/@yourname"
    youtube:   "",   // e.g. "https://www.youtube.com/@yourname"
    spotify:   ""
};

// WhatsApp button shown on every page (bottom right). Change the number here.
var WHATSAPP_URL = "https://wa.me/573183621565";

(function () {
    var BURGER_SVG =
        '<svg class="burguer_icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="42" height="42" fill="none" viewBox="0 0 24 24">' +
        '<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 6H6m12 4H6m12 4H6m12 4H6"/>' +
        '</svg>';

    var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();

    // side menu wide or thin (like YouTube). The visitor's choice is remembered;
    // if they never chose, it's thin on medium screens (up to 1312px) and wide on big ones.
    var NAV_KEY = "lodge_nav_size";
    var medium = window.matchMedia("(max-width: 1312px)");
    function savedSize() { try { return localStorage.getItem(NAV_KEY); } catch (e) { return null; } }
    function applySize() {
        var s = savedSize();
        var mini = s ? s === "mini" : medium.matches;
        document.documentElement.classList.toggle("nav-mini", mini);
        var btn = document.getElementById("nav_toggle");
        if (btn) {
            btn.setAttribute("aria-expanded", mini ? "false" : "true");
            btn.setAttribute("aria-label", mini ? "Agrandar menú" : "Achicar menú");
            btn.title = mini ? "Agrandar menú" : "Achicar menú";
        }
    }
    applySize();
    if (medium.addEventListener) medium.addEventListener("change", applySize);
    var TOGGLE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2v16H3zm15.6 2.4L17.2 5 10.2 12l7 7 1.4-1.4L13 12z"/></svg>';


    // white icons drawn inside each colored square
    var ART = {
        home:    '<path d="M12 3 2.5 11h2.8v9h5.2v-6h3v6h5.2v-9h2.8z"/>',
        youtube: '<path d="M8 5.5v13l11-6.5z"/>',
        netflix: '<path d="M6 3h3.6l4.8 11.5V3H18v18h-3.5L9.6 9.3V21H6z"/>',
        spotify: '<path d="M4 9.2c5.2-1.6 11-1.1 15.6 1.4l-1 1.8c-4.1-2.2-9.2-2.6-14-1.2zm1 4c4.2-1.2 8.8-.8 12.5 1.2l-.9 1.6c-3.2-1.7-7.2-2.1-11-1zm1 3.8c3.2-.8 6.5-.4 9.3 1.1l-.8 1.4c-2.4-1.3-5.3-1.6-8.1-1z"/>',
        beats:   '<path d="M3 10h2v4H3zm4-4h2v12H7zm4 2h2v8h-2zm4-5h2v18h-2zm4 6h2v6h-2z"/>',
        mic:     '<path d="M12 2.5a3.5 3.5 0 0 0-3.5 3.5v6a3.5 3.5 0 0 0 7 0V6A3.5 3.5 0 0 0 12 2.5zM6 11h1.6a4.4 4.4 0 0 0 8.8 0H18a6 6 0 0 1-5.2 5.9V20H16v1.5H8V20h3.2v-3.1A6 6 0 0 1 6 11z"/>',
        logia:   '<path d="M12 2 3 7v2h18V7zM5 10h2.5v8H5zm5.75 0h2.5v8h-2.5zM16.5 10H19v8h-2.5zM3 19h18v2.5H3z"/>',
        social:  '<path d="M17 14.5a3 3 0 0 0-2.3 1.1l-5.3-2.7a3 3 0 0 0 0-1.8l5.3-2.7a3 3 0 1 0-.7-1.9l.1.6-5.3 2.7a3 3 0 1 0 0 4.4l5.3 2.7-.1.6a3 3 0 1 0 3-3z"/>',
        live:    '<path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM7.8 7.8l-1.4-1.4a8 8 0 0 0 0 11.2l1.4-1.4a6 6 0 0 1 0-8.4zm8.4 0a6 6 0 0 1 0 8.4l1.4 1.4a8 8 0 0 0 0-11.2zM5 5 3.6 3.6a12 12 0 0 0 0 16.8L5 19A10 10 0 0 1 5 5zm14 0a10 10 0 0 1 0 14l1.4 1.4a12 12 0 0 0 0-16.8z"/>',
        nabu:    '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H18v3h1.5A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-13A2.5 2.5 0 0 1 4 17.5zM6.5 6a.5.5 0 0 0 0 1H16V6zM15 12a1.5 1.5 0 1 0 0 3h4v-3z"/>'
    };

    var SOCIAL_ICON = {
        instagram: '<path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 4.6c2.4 0 2.7 0 3.6.1 2.4.1 3.6 1.3 3.7 3.7.1 1 .1 1.2.1 3.6s0 2.7-.1 3.6c-.1 2.4-1.3 3.6-3.7 3.7-1 .1-1.2.1-3.6.1s-2.7 0-3.6-.1c-2.4-.1-3.6-1.3-3.7-3.7-.1-1-.1-1.2-.1-3.6s0-2.7.1-3.6C4.8 6 6 4.8 8.4 4.7c1-.1 1.2-.1 3.6-.1zM12 3c-2.4 0-2.8 0-3.7.1C5 3.2 3.2 5 3.1 8.3 3 9.2 3 9.6 3 12s0 2.8.1 3.7c.1 3.3 1.9 5.1 5.2 5.2.9.1 1.3.1 3.7.1s2.8 0 3.7-.1c3.3-.1 5.1-1.9 5.2-5.2.1-.9.1-1.3.1-3.7s0-2.8-.1-3.7c-.1-3.3-1.9-5.1-5.2-5.2C14.8 3 14.4 3 12 3z"/>',
        tiktok:    '<path d="M16.6 3h-3.1v12.2a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.4a5.8 5.8 0 1 0 5 5.8V9.1a7.5 7.5 0 0 0 4.4 1.4V7.4a4.4 4.4 0 0 1-4.4-4.4z"/>',
        youtube:   '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/>',
        spotify:   '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.6.6 0 0 1-.9.2c-2.4-1.5-5.4-1.8-8.9-1a.6.6 0 1 1-.3-1.2c3.9-.9 7.2-.5 9.9 1.1.3.2.4.6.2.9zm1.2-2.7a.8.8 0 0 1-1.1.3c-2.7-1.7-6.9-2.2-10.2-1.2a.8.8 0 1 1-.5-1.5c3.7-1.1 8.4-.6 11.5 1.3.4.3.5.8.3 1.1zm.1-2.8C14.7 9 9.4 8.8 6.3 9.7a1 1 0 1 1-.5-1.8c3.5-1.1 9.4-.9 13.1 1.3a1 1 0 0 1-1 1.7z"/>'
    };
    var SOCIAL_NAME = { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", spotify: "Spotify" };
    // withNames: pill buttons with the network's name (En vivo page); otherwise icons only
    function socialLinks(cls, withNames) {
        return Object.keys(SOCIAL).filter(function (k) { return SOCIAL[k]; }).map(function (k) {
            return '<a class="' + cls + ' ' + cls + '_' + k + '" href="' + SOCIAL[k] + '" target="_blank" rel="noopener"' +
                   (withNames ? '' : ' aria-label="Lodge en ' + SOCIAL_NAME[k] + '" title="' + SOCIAL_NAME[k] + '"') + '>' +
                   '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' + SOCIAL_ICON[k] + '</svg>' +
                   (withNames ? SOCIAL_NAME[k] : '') + '</a>';
        }).join("");
    }

    function links(itemClass) {
        return NAV_LINKS.map(function (l) {
            var here = l.href.toLowerCase() === current;
            return '<li class="' + itemClass + ' nav_item' + (here ? ' is-current' : '') + '">' +
                   '<a href="' + l.href + '" title="' + l.title + '"' + (here ? ' aria-current="page"' : '') + '>' +
                       '<span class="nav_art nav_art_' + l.art + '" aria-hidden="true">' +
                           '<svg viewBox="0 0 24 24" width="24" height="24">' + (ART[l.art] || '') + '</svg>' +
                       '</span>' +
                       '<span class="nav_txt">' +
                           '<span class="nav_title">' + l.title + '</span>' +
                           '<span class="nav_sub">' + l.sub + '</span>' +
                       '</span>' +
                       '<span class="nav_short" aria-hidden="true">' + (l.short || l.title) + '</span>' +
                   '</a></li>';
        }).join("");
    }

    var SEARCH_SVG = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M16.296 16.996a8 8 0 11.707-.708l3.909 3.91-.707.707-3.909-3.909zM18 11a7 7 0 00-14 0 7 7 0 1014 0z"/></svg>';
    var MIC_SVG = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 3c-1.66 0-3 1.37-3 3.07v5.86c0 1.7 1.34 3.07 3 3.07s3-1.37 3-3.07V6.07C15 4.37 13.66 3 12 3zm6.5 9h-1c0 3.03-2.47 5.5-5.5 5.5S6.5 15.03 6.5 12h-1c0 3.24 2.39 5.93 5.5 6.41V21h2v-2.59c3.11-.48 5.5-3.17 5.5-6.41z"/></svg>';

    var SEARCH_HTML =
        '<form class="site_search" role="search" action="' + SEARCH_PAGE + '">' +
            '<div class="site_search_box">' +
                '<input id="site_search_input" name="q" type="search" placeholder="Buscar canción o artista" autocomplete="off" aria-label="Buscar canción o artista">' +
                '<button type="button" id="site_search_clear" class="site_search_clear" aria-label="Borrar búsqueda" hidden>&#x2715;</button>' +
            '</div>' +
            '<button type="submit" class="site_search_btn" aria-label="Buscar">' + SEARCH_SVG + '</button>' +
            '<button type="button" id="site_search_mic" class="site_search_mic" aria-label="Buscar con tu voz" hidden>' + MIC_SVG + '</button>' +
        '</form>';

    // ---------- Settings (change 92): language and light/dark theme, remembered on every page ----------
    var GEAR_SVG = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.8 1.7 1l.4 2.6h4l.4-2.6c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/></svg>';
    function getPref(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
    function setPref(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    var SETTINGS_HTML =
        '<div class="set_head"><p class="set_title">Ajustes</p>' +
        '<button type="button" class="set_close" popovertarget="site_settings" popovertargetaction="hide" aria-label="Cerrar">&#x2715;</button></div>' +
        '<p class="set_label">Idioma</p>' +
        '<div class="set_seg" data-set="lang">' +
            '<button type="button" data-v="es">Espa\u00f1ol</button><button type="button" data-v="en">English</button></div>' +
        '<p class="set_label">Tema</p>' +
        '<div class="set_seg" data-set="theme">' +
            '<button type="button" data-v="dark">Oscuro</button><button type="button" data-v="light">Claro</button></div>';
    function applyTheme(t) { document.documentElement.classList.toggle("theme-light", t === "light"); }
    function paintSettings() {
        var vals = { lang: getPref("lodge_lang", "es"), theme: getPref("lodge_theme", "dark") };
        document.querySelectorAll(".set_seg").forEach(function (seg) {
            seg.querySelectorAll("button").forEach(function (b) {
                b.setAttribute("aria-pressed", b.getAttribute("data-v") === vals[seg.getAttribute("data-set")] ? "true" : "false");
            });
        });
    }
    function setupSettings() {
        paintSettings();
        document.querySelectorAll(".set_seg").forEach(function (seg) {
            seg.addEventListener("click", function (e) {
                var b = e.target.closest("button"); if (!b) return;
                var k = seg.getAttribute("data-set"), v = b.getAttribute("data-v");
                setPref("lodge_" + k, v);
                if (k === "theme") applyTheme(v);
                if (k === "lang") applyLang(v);
                paintSettings();
                if (typeof gtag === "function") gtag("event", "settings_" + k, { value: v });
            });
        });
    }
    // language: Spanish is written in the pages; English comes from i18n-en.js (loaded only when chosen)
    function applyLang(v) {
        document.documentElement.lang = v;
        if (v === "en") {
            if (window.LODGE_I18N) { window.LODGE_I18N.apply("en"); return; }
            var sc = document.createElement("script");
            sc.src = "i18n-en.js?v=2";
            sc.onload = function () { if (window.LODGE_I18N) window.LODGE_I18N.apply("en"); };
            document.head.appendChild(sc);
        } else if (window.LODGE_I18N) {
            window.LODGE_I18N.apply("es");
        }
    }
    applyTheme(getPref("lodge_theme", "dark"));

    function norm(t) {
        return (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u00a5/g, "y").replace(/\s+/g, " ").trim();
    }

    // letters and numbers only, so "antisocial" doesn't match "iso"
    function words(t) {
        return norm(t).replace(/[^a-z0-9]+/g, " ").trim();
    }

    function setupSearch() {
        var form = document.querySelector(".site_search");
        if (!form) return;
        var input = document.getElementById("site_search_input");
        var clear = document.getElementById("site_search_clear");
        var mic = document.getElementById("site_search_mic");
        // the YouTube page filters its video cards, the Playlist page its songs
        // (the playlist builds its rows after this runs, so they are read when searching)
        var grid = document.getElementById("youtube_grid") || document.getElementById("pl_list");
        var onSearchPage = SEARCH_PAGES.indexOf(current) !== -1 && !!grid;
        var none = null, cells = [], texts = [];
        if (grid && grid.id === "pl_list") input.placeholder = "Buscar en la playlist";

        function readItems() {
            cells = Array.prototype.slice.call(grid.querySelectorAll(grid.id === "pl_list" ? "li" : ".video_cell"));
            texts = cells.map(function (c) {
                var h = c.querySelector("h2, .pl_name");
                return " " + words(h ? h.textContent : c.textContent);
            });
        }

        if (onSearchPage) {
            none = document.createElement("p");
            none.className = "site_no_results";
            none.hidden = true;
            grid.parentNode.insertBefore(none, grid);
        }

        // only the videos whose title has every word typed stay visible
        function filter() {
            clear.hidden = !input.value;
            if (!onSearchPage) return;
            if (cells.length !== grid.children.length) readItems();
            var typed = words(input.value).split(" ").filter(Boolean);
            var shown = 0;
            cells.forEach(function (c, i) {
                // each typed word must be the start of a word in the title
                var ok = typed.every(function (w) { return texts[i].indexOf(" " + w) !== -1; });
                c.hidden = !ok;
                if (ok) shown++;
            });
            none.hidden = shown > 0;
            none.textContent = 'No encontré canciones para "' + input.value + '".';
            var url = input.value ? "?q=" + encodeURIComponent(input.value) : location.pathname.split("/").pop();
            history.replaceState(null, "", url);
        }

        input.addEventListener("input", filter);
        clear.addEventListener("click", function () { input.value = ""; filter(); input.focus(); });
        form.addEventListener("submit", function (e) {
            if (onSearchPage) { e.preventDefault(); filter(); input.blur(); }
            // on other pages the form opens the YouTube page with ?q=...
        });

        var q = new URLSearchParams(location.search).get("q");
        if (q && onSearchPage) {
            input.value = q;
            filter();
            // the playlist adds its songs a moment later: filter again then
            document.addEventListener("site:items", filter);
        }

        var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (Rec) {
            mic.hidden = false;
            mic.addEventListener("click", function () {
                var r = new Rec();
                r.lang = "es-CO";
                r.interimResults = false;
                mic.classList.add("listening");
                r.onresult = function (e) {
                    input.value = e.results[0][0].transcript;
                    if (onSearchPage) filter(); else form.submit();
                };
                r.onend = function () { mic.classList.remove("listening"); };
                r.start();
            });
        }
    }

    function build() {
        var header = document.getElementById("site-header");
        if (header) {
            var withSearch = SEARCH_PAGES.indexOf(current) !== -1;   // YouTube page and Playlist page
            header.className = "section section_header site_header" + (withSearch ? " has_search" : "");
            header.innerHTML =
                '<a class="site_logo" href="index.html">LODGE</a>' +
                (withSearch ? SEARCH_HTML : '') +
                '<div id="burg_menu_button_div">' +
                    '<button type="button" popovertarget="site_settings" class="settings_btn" aria-label="Ajustes" title="Ajustes">' + GEAR_SVG + '</button>' +
                    '<button type="button" popovertarget="pop_sidebar" class="burger_btn" aria-label="Abrir men\u00fa">' + BURGER_SVG + '</button>' +
                '</div>' +
                '<div popover id="site_settings" class="settings_panel lodge_font" role="dialog" aria-label="Ajustes">' + SETTINGS_HTML + '</div>' +
                '<div popover id="pop_sidebar">' +
                    '<button type="button" popovertarget="pop_sidebar" popovertargetaction="hide" class="burger_btn" aria-label="Cerrar men\u00fa">' + BURGER_SVG + '</button>' +
                    '<p class="nav_heading">Men\u00fa</p>' +
                    '<nav id="bur_ul_nav"><ul id="bur_ul">' + links("bur_nav_list") + '</ul></nav>' +
                '</div>';
        }

        if (!document.getElementById("site-whatsapp")) {
            var wa = document.createElement("a");
            wa.id = "site-whatsapp";
            wa.href = WHATSAPP_URL;
            wa.target = "_blank";
            wa.rel = "noopener";
            wa.setAttribute("aria-label", "Escríbele a Lodge por WhatsApp");
            wa.innerHTML = '<img src="index_14_icons/wp2-120.png" alt="" width="60" height="60">';
            // count every click in Google Analytics, with the page it came from
            wa.addEventListener("click", function () {
                if (typeof gtag === "function") gtag("event", "whatsapp_click", { page: current, button: "flotante" });
            });
            document.body.appendChild(wa);
        }

        // phones: a bar at the bottom with every section, like YouTube's app (change 74)
        if (!document.getElementById("site-tabbar")) {
            var bar = document.createElement("nav");
            bar.id = "site-tabbar";
            bar.setAttribute("aria-label", "Secciones");
            bar.innerHTML = NAV_LINKS.map(function (l) {
                var here = l.href.toLowerCase() === current;
                return '<a href="' + l.href + '" class="tab_item' + (here ? ' is-current' : '') + '"' + (here ? ' aria-current="page"' : '') + '>' +
                       '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">' + (ART[l.art] || '') + '</svg>' +
                       '<span>' + (l.short || l.title) + '</span></a>';
            }).join("");
            document.body.appendChild(bar);
            document.documentElement.classList.add("has-tabbar");
        }

        var sidebar = document.getElementById("site-sidebar");
        if (sidebar) {
            sidebar.className = "section section_sidebar";
            sidebar.innerHTML =
                '<div id="sidebar_div_nav"><div class="nav_top"><p class="nav_heading">Men\u00fa</p>' +
                '<button type="button" id="nav_toggle" class="nav_toggle">' + TOGGLE_SVG + '</button></div><nav id="sidebar_nav" aria-label="Men\u00fa"><ul id="sidebar_nav_ul">' +
                links("nav_list") +
                '</ul></nav>' +
                '</div>';
            applySize();
            document.getElementById("nav_toggle").addEventListener("click", function () {
                var mini = !document.documentElement.classList.contains("nav-mini");
                try { localStorage.setItem(NAV_KEY, mini ? "mini" : "full"); } catch (e) {}
                applySize();
            });
        }

        document.querySelectorAll(".site_social_slot").forEach(function (el) { el.innerHTML = socialLinks("ev_net", true); });

        setupSearch();
        setupHideOnScroll(header);
        setupLogoSwap(header);
        setupSettings();
        if (getPref("lodge_lang", "es") === "en") applyLang("en");
    }

    // phones: the LODGE bar hides when you scroll down and comes back when you scroll up,
    // like YouTube (change 80)
    function setupHideOnScroll(header) {
        if (!header) return;
        var phone = window.matchMedia("(max-width: 768px)");
        var lastY = window.scrollY, ticking = false;
        function update() {
            ticking = false;
            var y = window.scrollY;
            var typing = document.activeElement && document.activeElement.id === "site_search_input";
            if (!phone.matches || typing || y <= header.offsetHeight) {
                header.classList.remove("hdr_hidden");
            } else if (y > lastY + 6) {
                header.classList.add("hdr_hidden");
            } else if (y < lastY - 6) {
                header.classList.remove("hdr_hidden");
            }
            if (Math.abs(y - lastY) > 6) lastY = y;
        }
        window.addEventListener("scroll", function () {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
        }, { passive: true });
    }

    // Home (change 97): the big LODGE of the cover already says the name, so the small
    // LODGE at the top waits, and fades in once the big one has scrolled away
    function setupLogoSwap(header) {
        var big = document.querySelector(".home_hero h1");
        if (!header || !big || !("IntersectionObserver" in window)) return;
        header.classList.add("logo_off");
        new IntersectionObserver(function (entries) {
            header.classList.toggle("logo_off", entries[entries.length - 1].isIntersecting);
        }, { rootMargin: "-90px 0px 0px 0px" }).observe(big);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", build);
    } else {
        build();
    }
})();
