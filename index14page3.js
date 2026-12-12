/* Songwriter / Producer page extras:
   1. videos play here on the page, in a big player, instead of opening YouTube
   2. a WhatsApp "hire me" button under the playing video
   3. a numbers line at the top
   4. small effects: videos fade in as you scroll, a play icon on hover */
(function () {
    var WHATSAPP = "573183621565";

    var ARTIST_COUNT = "45+";   // different artists on the page (update when it grows)

    function start() {
        var grid = document.getElementById("youtube_grid");
        if (!grid) return;
        var cells = Array.prototype.slice.call(grid.querySelectorAll(".video_cell"));
        var titles = cells.map(function (c) {
            var h = c.querySelector("h2");
            return h ? h.textContent.trim() : "";
        });

        /* ---------- numbers line ---------- */
        var top = document.querySelector(".yt_top");
        if (top) {
            var songs = Math.floor(cells.length / 10) * 10;
            var stats = document.createElement("div");
            stats.className = "yt_stats";
            stats.innerHTML =
                '<span><b>' + songs + '+</b> canciones</span>' +
                '<span><b>' + ARTIST_COUNT + '</b> artistas</span>' +
                '<span>Compositor &amp; Productor</span>';
            top.appendChild(stats);
        }

        /* ---------- play icon on each thumbnail ---------- */
        cells.forEach(function (c) {
            var a = c.querySelector("a");
            if (!a) return;
            var s = document.createElement("span");
            s.className = "yt_play_icon";
            s.setAttribute("aria-hidden", "true");
            a.appendChild(s);
        });

        /* ---------- player on the page ----------
           One player with three sizes, like YouTube:
             "card" - plays inside the video's own card in the grid
             "big"  - large inside the page, across the whole grid (like YouTube's theater mode); the page still scrolls
             "mini" - small window in the corner (a bar on phones), the page can be used meanwhile
           The player always lives inside the card of the song that plays; "big" only widens that card
           and "mini" is position: fixed on top of it, so changing size never restarts the video. */
        var ICON = {
            big: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>',
            small: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>',
            mini: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M19 11h-8v6h8v-6zm4 8V5c0-1.1-.9-2-2-2H3C1.9 3 1 3.9 1 5v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2zm-2 0H3V5h18v14z"/></svg>'
        };
        var box = document.createElement("div");
        box.className = "yt_player";
        box.hidden = true;
        box.setAttribute("aria-label", "Reproductor de video");
        box.innerHTML =
            '<div class="yt_player_box">' +
            '  <div class="yt_player_frame"></div>' +
            '  <div class="yt_player_top">' +
            '    <span class="yt_player_mini_title"></span>' +
            '    <button type="button" class="yt_btn_big" aria-label="Agrandar" title="Agrandar">' + ICON.big + '</button>' +
            '    <button type="button" class="yt_btn_small" aria-label="Más pequeño" title="Más pequeño">' + ICON.small + '</button>' +
            '    <button type="button" class="yt_btn_mini" aria-label="Mini" title="Mini: sigue escuchando mientras navegas">' + ICON.mini + '</button>' +
            '    <button type="button" class="yt_player_mini_next" aria-label="Siguiente" title="Siguiente">&rsaquo;</button>' +
            '    <button type="button" class="yt_player_close" aria-label="Cerrar" title="Cerrar">&times;</button>' +
            '  </div>' +
            '  <div class="yt_player_info">' +
            '    <h3 class="yt_player_title"></h3>' +
            '    <div class="yt_player_actions">' +
            '      <a class="yt_player_hire" target="_blank" rel="noopener">' +
            '        <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.5z"/></svg>' +
            '        <span></span>' +
            '      </a>' +
            '      <button type="button" class="yt_player_next">Siguiente &rsaquo;</button>' +
            '      <a class="yt_player_yt" target="_blank" rel="noopener">Ver en YouTube</a>' +
            '    </div>' +
            '  </div>' +
            '</div>';
        var frame = box.querySelector(".yt_player_frame");
        var titleEl = box.querySelector(".yt_player_title");
        var miniTitle = box.querySelector(".yt_player_mini_title");
        var hire = box.querySelector(".yt_player_hire");
        var ytLink = box.querySelector(".yt_player_yt");
        var closeBtn = box.querySelector(".yt_player_close");
        var bigBtn = box.querySelector(".yt_btn_big");
        var miniBtn = box.querySelector(".yt_btn_mini");
        var smallBtn = box.querySelector(".yt_btn_small");
        // a page can set its own button text and message: data-hire-label / data-hire-msg on #youtube_grid ({title} = song)
        var hireLabel = grid.getAttribute("data-hire-label") || "¿Quieres una canción así? Escríbele a Lodge";
        var hireMsg = grid.getAttribute("data-hire-msg") || "Hola Lodge, vi «{title}» en lalogia.pro y quiero una canción así.";
        hire.querySelector("span").textContent = hireLabel;
        var currentCell = null, mode = "";

        function embedUrl(href, extra) {
            var u;
            try { u = new URL(href); } catch (e) { return null; }
            var v = u.searchParams.get("v");
            var list = u.searchParams.get("list");
            var base = "https://www.youtube-nocookie.com/embed/";
            var opts = "autoplay=1&rel=0&playsinline=1&modestbranding=1" + (extra || "");
            if (v) return base + encodeURIComponent(v) + "?" + opts;
            if (list) return base + "videoseries?list=" + encodeURIComponent(list) + "&" + opts;
            return null;
        }

        function play(cell) {
            var a = cell.querySelector("a");
            var src = a && embedUrl(a.href);
            if (!src) return false;
            var title = titles[cells.indexOf(cell)] || "";
            stopPreview();
            if (currentCell && currentCell !== cell) currentCell.classList.remove("yt_host", "yt_host_float", "yt_host_wide");
            currentCell = cell;
            cell.classList.add("yt_host", "in");    // "in": no fade-in movement, so "fixed" sizes stay on screen
            cell.classList.toggle("yt_host_float", mode === "mini");
            cell.classList.toggle("yt_host_wide", mode === "big");
            frame.innerHTML = "";
            cell.appendChild(box);                  // move first, then load the video (moving reloads it)
            var f = document.createElement("iframe");
            f.src = src;
            f.title = title;
            f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
            f.allowFullscreen = true;
            frame.appendChild(f);
            titleEl.textContent = title;
            miniTitle.textContent = title;
            ytLink.href = a.href;
            hire.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(hireMsg.replace("{title}", title));
            box.hidden = false;
            if (typeof gtag === "function") gtag("event", "play_video", { video_title: title });
            return true;
        }

        function setMode(m) {
            if (m === mode) return;
            var was = mode;
            mode = m;
            box.classList.toggle("yt_player_card", m === "card");
            box.classList.toggle("yt_player_mini", m === "mini");
            box.classList.toggle("yt_player_wide", m === "big");
            document.documentElement.classList.toggle("yt_player_has_mini", m === "mini");
            document.documentElement.classList.toggle("yt_player_has_big", m === "big");
            if (currentCell) {
                currentCell.classList.toggle("yt_host_float", m === "mini");
                currentCell.classList.toggle("yt_host_wide", m === "big");
                // big: bring the video into view (it can move to its own row)
                if (m === "big") reveal(currentCell);
            }
            if (was && (m === "mini" || m === "big") && typeof gtag === "function") gtag("event", "player_" + m);
        }

        // scroll only the box that holds the videos (not the whole page) so the big video is in view
        function reveal(el) {
            var sc = el.parentNode;
            while (sc && sc.nodeType === 1) {
                var oy = getComputedStyle(sc).overflowY;
                if ((oy === "auto" || oy === "scroll") && sc.scrollHeight > sc.clientHeight + 1) break;
                sc = sc.parentNode;
            }
            var r = el.getBoundingClientRect();
            if (sc && sc.nodeType === 1 && sc !== document.documentElement) {
                sc.scrollBy({ top: r.top - sc.getBoundingClientRect().top - 16, behavior: "smooth" });
            } else {
                window.scrollBy({ top: r.top - 16, behavior: "smooth" });
            }
        }

        function open(cell, m) {
            if (!play(cell)) return false;
            setMode(m || "card");
            return true;
        }

        function close() {
            if (box.hidden) return;
            setMode("");
            box.hidden = true;
            frame.innerHTML = "";           // stops the video
            if (currentCell) currentCell.classList.remove("yt_host", "yt_host_float", "yt_host_wide");
            currentCell = null;
        }

        function nextCell() {
            var i = cells.indexOf(currentCell);
            for (var k = 1; k <= cells.length; k++) {
                var c = cells[(i + k) % cells.length];
                if (!c.hidden) return c;
            }
            return null;
        }
        function playNext() {
            var c = nextCell();
            if (c && play(c) && mode === "big") reveal(c);
        }

        grid.addEventListener("click", function (e) {
            if (e.target.closest(".yt_player")) return;      // the player's own links (WhatsApp, YouTube) work as links
            var a = e.target.closest(".video_cell > a");
            if (!a) return;
            if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;  // new tab still works
            var cell = a.closest(".video_cell");
            if (cell === currentCell && !box.hidden) { e.preventDefault(); return; }
            // a song already playing big or in the corner: the new one keeps that size
            if (open(cell, mode === "big" || mode === "mini" ? mode : "card")) e.preventDefault();
        });
        // buttons outside the grid (like Home's "Escuchar") open the song big, with the same link
        document.addEventListener("click", function (e) {
            var b = e.target.closest("a[data-play]");
            if (!b || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
            var c = cells.filter(function (x) { var a = x.querySelector("a"); return a && a.href === b.href; })[0];
            if (c && open(c, "big")) e.preventDefault();
        });
        hire.addEventListener("click", function () {
            if (typeof gtag === "function") gtag("event", "whatsapp_click", { page: location.pathname, button: "reproductor" });
        });
        bigBtn.addEventListener("click", function () { setMode("big"); });
        smallBtn.addEventListener("click", function () { setMode("card"); });
        miniBtn.addEventListener("click", function () { setMode("mini"); });
        closeBtn.addEventListener("click", close);
        box.querySelector(".yt_player_next").addEventListener("click", playNext);
        box.querySelector(".yt_player_mini_next").addEventListener("click", playNext);

        /* ---------- preview on hover (computers only), like YouTube ----------
           Resting the mouse on a video for a moment plays it without sound inside the thumbnail. */
        var preview = null, previewTimer = null;
        function stopPreview() {
            clearTimeout(previewTimer);
            if (preview) { preview.parentNode.classList.remove("yt_previewing"); preview.remove(); preview = null; }
        }
        if (window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            cells.forEach(function (cell) {
                cell.addEventListener("mouseenter", function () {
                    stopPreview();
                    if (cell === currentCell && !box.hidden) return;
                    previewTimer = setTimeout(function () {
                        var a = cell.querySelector("a");
                        var src = a && embedUrl(a.href, "&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3");
                        if (!src) return;
                        preview = document.createElement("div");
                        preview.className = "yt_preview";
                        var f = document.createElement("iframe");
                        f.src = src;
                        f.title = "";
                        f.tabIndex = -1;
                        f.setAttribute("aria-hidden", "true");
                        f.allow = "autoplay; encrypted-media";
                        f.addEventListener("load", function () { setTimeout(function () { if (preview) preview.classList.add("on"); }, 500); });
                        preview.appendChild(f);
                        cell.appendChild(preview);
                        cell.classList.add("yt_previewing");
                    }, 700);
                });
                cell.addEventListener("mouseleave", stopPreview);
            });
        }

        /* ---------- fade in while scrolling ---------- */
        var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!still && "IntersectionObserver" in window) {
            grid.classList.add("yt_fade");
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
                });
            }, { rootMargin: "0px 0px -40px 0px" });
            cells.forEach(function (c) { io.observe(c); });
        }
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
