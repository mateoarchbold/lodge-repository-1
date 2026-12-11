/*
 * ONE nav bar for the whole music site.
 *
 * To add, remove or rename a menu item, edit NAV_LINKS below.
 * The change shows up on every page (header, burger menu and side menu).
 *
 * Each page only needs these empty placeholders:
 *   <header id="site-header"></header>        -> LODGE title + burger button + burger menu
 *   <div id="site-sidebar"></div>             -> side menu (optional, only on pages that have one)
 * plus, in <head>:
 *   (when you change site-nav.js or site-nav.css, raise the ?v= number in every page
 *    so browsers download the new version instead of an old saved copy)
 *   <link rel="stylesheet" href="site-nav.css?v=5">
 *   <script src="site-nav.js?v=5" defer></script>
 */
var NAV_LINKS = [
    { href: "index.html",                   label: "Home" },
    { href: "index14page2.html",            label: "Songwriter/Producer Spotify" },
    { href: "index14page3.html",            label: "Songwriter/Producer Youtube" },
    { href: "index14page4.html",            label: "Netflix" },
    { href: "index14page5.html",            label: "Beats" },
    { href: "index14_page6.html",           label: "Servicios/Contacto" },
 /* { href: "index14page7.html",            label: "Clothing" }, */
    { href: "index14page8.html",            label: "Tu Logia" },
    { href: "index15budgetingapphtml.html", label: "Nabu" }
];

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

    function build() {
        var header = document.getElementById("site-header");
        if (header) {
            header.className = "section section_header site_header";
            header.innerHTML =
                '<a class="site_logo" href="index.html">LODGE</a>' +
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
            wa.setAttribute("aria-label", "Escríbeme por WhatsApp");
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
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", build);
    } else {
        build();
    }
})();
