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
    { href: "index.html",                   label: "Home" },
    { href: "index14page3.html",            label: "Songwriter/Producer Youtube" },
    { href: "index14page4.html",            label: "Netflix" },
    { href: "index14page2.html",            label: "Songwriter/Producer Spotify" },
    { href: "index14page5.html",            label: "Beats" },
    { href: "index14_page6.html",           label: "Servicios/Contacto" },
 /* { href: "index14page7.html",            label: "Clothing" }, */
    { href: "index14page8.html",            label: "Tu Logia" },
    { href: "index15budgetingapphtml.html", label: "Nabu" }
];

// The search bar appears in the top bar only on this page (the
// Songwriter/Producer YouTube page) and filters its videos.
var SEARCH_PAGE = "index14page3.html";

// WhatsApp button shown on every page (bottom right). Change the number here.
var WHATSAPP_URL = "https://wa.me/573183621565";

(function () {
    var BURGER_SVG =
        '<svg class="burguer_icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="42" height="42" fill="none" viewBox="0 0 24 24">' +
        '<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 6H6m12 4H6m12 4H6m12 4H6"/>' +
        '</svg>';

    var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();

    function links(itemClass) {
        return NAV_LINKS.map(function (l) {
            var here = l.href.toLowerCase() === current;
            return '<li class="' + itemClass + (here ? ' is-current' : '') + '">' +
                   '<a href="' + l.href + '"' + (here ? ' aria-current="page"' : '') + '>' + l.label + '</a></li>';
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
        var cells = Array.prototype.slice.call(document.querySelectorAll("#youtube_grid .video_cell"));
        var onSearchPage = current === SEARCH_PAGE && cells.length > 0;
        var none = null, texts = [];

        if (onSearchPage) {
            none = document.createElement("p");
            none.className = "site_no_results";
            none.hidden = true;
            var grid = document.getElementById("youtube_grid");
            grid.parentNode.insertBefore(none, grid);
            texts = cells.map(function (c) {
                var h = c.querySelector("h2");
                return " " + words(h ? h.textContent : c.textContent);
            });
        }

        // only the videos whose title has every word typed stay visible
        function filter() {
            clear.hidden = !input.value;
            if (!onSearchPage) return;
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
        if (q && onSearchPage) { input.value = q; filter(); }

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
            var withSearch = current === SEARCH_PAGE;   // search bar only on the YouTube page
            header.className = "section section_header site_header" + (withSearch ? " has_search" : "");
            header.innerHTML =
                '<a class="site_logo" href="index.html">LODGE</a>' +
                (withSearch ? SEARCH_HTML : '') +
                '<div id="burg_menu_button_div">' +
                    '<button type="button" popovertarget="pop_sidebar" class="burger_btn" aria-label="Open menu">' + BURGER_SVG + '</button>' +
                '</div>' +
                '<div popover id="pop_sidebar">' +
                    '<button type="button" popovertarget="pop_sidebar" popovertargetaction="hide" class="burger_btn" aria-label="Close menu">' + BURGER_SVG + '</button>' +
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
            wa.innerHTML = '<img src="index_14_icons/wp2.png" alt="" width="60" height="60">';
            document.body.appendChild(wa);
        }

        var sidebar = document.getElementById("site-sidebar");
        if (sidebar) {
            sidebar.className = "section section_sidebar";
            sidebar.innerHTML =
                '<div id="sidebar_div_nav"><nav id="sidebar_nav"><ul id="sidebar_nav_ul">' +
                links("nav_list") +
                '</ul></nav></div>';
        }

        setupSearch();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", build);
    } else {
        build();
    }
})();
