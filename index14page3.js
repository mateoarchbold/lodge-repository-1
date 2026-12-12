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
           Every song plays in ONE place: a player at the top of the grid (the "stage").
           The song's card stays in the grid, marked "Sonando", so you always see which one plays.
           Scroll away and the player moves to the corner by itself (a bar on phones) so the music
           keeps going while you browse; scroll back and it returns to its place. */
        var stage = document.createElement("div");
        stage.className = "yt_stage";
        stage.hidden = true;
        grid.parentNode.insertBefore(stage, grid);

        var box = document.createElement("div");
        box.className = "yt_player";
        box.setAttribute("aria-label", "Reproductor de video");
        box.innerHTML =
            '<div class="yt_player_box">' +
            '  <div class="yt_player_frame"></div>' +
            '  <div class="yt_player_info">' +
            '    <div class="yt_player_head">' +
            '      <span class="yt_player_now">Sonando</span>' +
            '      <h3 class="yt_player_title"></h3>' +
            '      <div class="yt_size" role="group" aria-label="Tamaño del video">' +
            '        <button type="button" data-size="small">Pequeño</button>' +
            '        <button type="button" data-size="theater">Teatro</button>' +
            '      </div>' +
            '      <button type="button" class="yt_player_up" aria-label="Volver al reproductor" title="Volver al reproductor"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 8l-6 6 1.4 1.4L12 10.8l4.6 4.6L18 14z"/></svg></button>' +
            '      <button type="button" class="yt_player_mini_next" aria-label="Siguiente" title="Siguiente">&rsaquo;</button>' +
            '      <button type="button" class="yt_player_close" aria-label="Cerrar" title="Cerrar">&times;</button>' +
            '    </div>' +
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
        stage.appendChild(box);
        var frame = box.querySelector(".yt_player_frame");
        var titleEl = box.querySelector(".yt_player_title");
        var hire = box.querySelector(".yt_player_hire");
        var ytLink = box.querySelector(".yt_player_yt");
        // a page can set its own button text and message: data-hire-label / data-hire-msg on #youtube_grid ({title} = song)
        var hireLabel = grid.getAttribute("data-hire-label") || "¿Quieres una canción así? Escríbele a Lodge";
        var hireMsg = grid.getAttribute("data-hire-msg") || "Hola Lodge, vi «{title}» en lalogia.pro y quiero una canción así.";
        hire.querySelector("span").textContent = hireLabel;
        var currentCell = null, floating = false, place = null, curSrc = "", lastTime = 0, iframe = null;

        /* Two sizes, chosen with the Pequeño / Teatro switch (remembered for next time):
             small   ("Pequeño") - the video plays right where its card is in the grid
             theater ("Teatro")  - the video plays in the big player at the top of the grid
           Switching moves the player and the video goes on from the same second. */
        var size = "theater";
        try { size = localStorage.getItem("lodge_player_size") || "theater"; } catch (e) {}
        // phones: always on the card, so the same video never shows twice
        var phone = window.matchMedia ? window.matchMedia("(max-width: 768px)") : { matches: false };
        function curSize() { return phone.matches ? "small" : size; }
        // the same switch also sits on the playing song's card while it plays in Teatro, so you can change it there
        var cardSwitch = document.createElement("div");
        cardSwitch.className = "yt_size yt_card_switch";
        cardSwitch.setAttribute("role", "group");
        cardSwitch.setAttribute("aria-label", "Tamaño del video");
        cardSwitch.innerHTML = '<button type="button" data-size="small">Pequeño</button><button type="button" data-size="theater">Teatro</button>';
        cardSwitch.addEventListener("click", function (e) {
            var b = e.target.closest("button[data-size]");
            if (b) { e.preventDefault(); setSize(b.getAttribute("data-size")); }
        });
        function markSize() {
            Array.prototype.forEach.call(document.querySelectorAll(".yt_size button"), function (b) {
                b.setAttribute("aria-pressed", b.getAttribute("data-size") === size ? "true" : "false");
            });
        }
        markSize();
        function setSize(sz) {
            sz = sz === "small" ? "small" : "theater";
            if (sz === size) return;
            size = sz;
            markSize();
            try { localStorage.setItem("lodge_player_size", size); } catch (e) {}
            if (typeof gtag === "function") gtag("event", "player_size", { size: size });
            if (currentCell) { mount(lastTime); reveal(); }
        }
        box.querySelector(".yt_size").addEventListener("click", function (e) {
            var b = e.target.closest("button[data-size]");
            if (b) setSize(b.getAttribute("data-size"));
        });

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

        // the video tells us where it is (seconds), so a size change can continue from there
        window.addEventListener("message", function (e) {
            if (!iframe || e.source !== iframe.contentWindow) return;
            var d = e.data;
            if (typeof d === "string") { try { d = JSON.parse(d); } catch (x) { return; } }
            if (d && d.info && typeof d.info.currentTime === "number") lastTime = d.info.currentTime;
        });

        // scroll only the box that holds the videos (not the whole page)
        function scroller(el) {
            var sc = el.parentNode;
            while (sc && sc.nodeType === 1) {
                var oy = getComputedStyle(sc).overflowY;
                if ((oy === "auto" || oy === "scroll") && sc.scrollHeight > sc.clientHeight + 1) return sc;
                sc = sc.parentNode;
            }
            return null;
        }
        function onScreen(el) {
            var r = el.getBoundingClientRect(), sc = scroller(el);
            var top = 0, bottom = window.innerHeight;
            if (sc && sc !== document.documentElement) { var b = sc.getBoundingClientRect(); top = Math.max(top, b.top); bottom = Math.min(bottom, b.bottom); }
            return r.top >= top && r.bottom <= bottom;
        }
        var holdFloatUntil = 0;
        function reveal() {
            if (!place) return;
            holdFloatUntil = Date.now() + 900;          // no corner window while the page is moving to the player
            setTimeout(checkFloat, 950);
            var sc = scroller(place);
            var r = place.getBoundingClientRect();
            var vh = sc && sc !== document.documentElement ? sc.clientHeight : window.innerHeight;
            var top = place === stage ? 16 : Math.max(16, (vh - r.height) / 2);
            if (sc && sc !== document.documentElement) sc.scrollBy({ top: r.top - sc.getBoundingClientRect().top - top, behavior: "smooth" });
            else window.scrollBy({ top: r.top - top, behavior: "smooth" });
        }

        // put the player in its place (the card or the top player) and load the video there
        function mount(t) {
            setFloat(false);
            if (place && place !== stage) place.classList.remove("yt_host");
            place = curSize() === "small" ? currentCell : stage;
            if (box.parentNode !== place) place.appendChild(box);
            stage.hidden = place !== stage;
            if (place !== stage) place.classList.add("yt_host", "in");   // "in": no fade-in movement
            box.classList.toggle("yt_player_card", place !== stage);
            if (place === stage) { currentCell.appendChild(cardSwitch); markSize(); }
            else if (cardSwitch.parentNode) cardSwitch.parentNode.removeChild(cardSwitch);
            frame.innerHTML = "";
            var f = document.createElement("iframe");
            f.src = curSrc + (t >= 1 ? "&start=" + Math.floor(t) : "");
            f.title = titleEl.textContent;
            f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
            f.allowFullscreen = true;
            f.addEventListener("load", function () {
                try { f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*"); } catch (e) {}
            });
            frame.appendChild(f);
            iframe = f;
            lastTime = t || 0;
            watch(place);
        }

        function play(cell, scroll) {
            var a = cell.querySelector("a");
            var src = a && embedUrl(a.href, "&enablejsapi=1&origin=" + encodeURIComponent(location.origin));
            if (!src) return false;
            var title = titles[cells.indexOf(cell)] || "";
            stopPreview();
            if (currentCell) currentCell.classList.remove("yt_now");
            currentCell = cell;
            cell.classList.add("yt_now");
            curSrc = src;
            titleEl.textContent = title;
            ytLink.href = a.href;
            hire.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(hireMsg.replace("{title}", title));
            document.documentElement.classList.add("yt_playing");
            mount(0);
            // theater: go to the player at the top; small: only move if the card is not fully on screen
            if (scroll !== false && (place === stage || !onScreen(place))) reveal();
            if (typeof gtag === "function") gtag("event", "play_video", { video_title: title });
            return true;
        }

        function close() {
            if (!currentCell) return;
            setFloat(false);
            frame.innerHTML = "";           // stops the video
            iframe = null;
            stage.hidden = true;
            document.documentElement.classList.remove("yt_playing");
            currentCell.classList.remove("yt_now", "yt_host");
            if (cardSwitch.parentNode) cardSwitch.parentNode.removeChild(cardSwitch);
            currentCell = null;
            watch(null);
        }

        // corner window (a bar on phones) while the player's place is off screen
        function setFloat(on) {
            if (on === floating) return;
            floating = on;
            if (place === stage) stage.style.height = on ? stage.offsetHeight + "px" : "";   // keep its place, so the page doesn't jump
            box.classList.toggle("yt_player_mini", on);
            box.classList.toggle("yt_player_card", !on && place && place !== stage);
            if (place && place !== stage) place.classList.toggle("yt_host_float", on);
            document.documentElement.classList.toggle("yt_player_has_mini", on);
        }
        var floatIO = null, watched = null, lastEntry = null;
        function checkFloat() {
            if (!currentCell || !lastEntry || lastEntry.target !== watched || Date.now() < holdFloatUntil) return;
            // float once the video has (almost) left the screen
            setFloat(!lastEntry.isIntersecting || lastEntry.intersectionRatio < 0.15);
        }
        function watch(el) {
            if (!("IntersectionObserver" in window)) return;
            if (!floatIO) floatIO = new IntersectionObserver(function (en) {
                en.forEach(function (e) { if (e.target === watched) lastEntry = e; });
                checkFloat();
            }, { threshold: [0, 0.15, 0.5, 1] });
            if (watched) floatIO.unobserve(watched);
            watched = el;
            lastEntry = null;
            if (el) floatIO.observe(el);
        }

        function nextCell() {
            var i = cells.indexOf(currentCell);
            for (var k = 1; k <= cells.length; k++) {
                var c = cells[(i + k) % cells.length];
                if (!c.hidden) return c;
            }
            return null;
        }
        function playNext() { var c = nextCell(); if (c) play(c, false); }

        grid.addEventListener("click", function (e) {
            var a = e.target.closest(".video_cell > a");
            if (!a) return;
            if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;  // new tab still works
            var cell = a.closest(".video_cell");
            e.preventDefault();
            if (cell === currentCell) { reveal(); return; }      // already playing: just show the player
            if (!play(cell)) location.href = a.href;
        });
        // buttons outside the grid (like Home's "Escuchar") play the song with the same link
        document.addEventListener("click", function (e) {
            var b = e.target.closest("a[data-play]");
            if (!b || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
            var c = cells.filter(function (x) { var a = x.querySelector("a"); return a && a.href === b.href; })[0];
            if (c && (c === currentCell ? (reveal(), true) : play(c))) e.preventDefault();
        });
        hire.addEventListener("click", function () {
            if (typeof gtag === "function") gtag("event", "whatsapp_click", { page: location.pathname, button: "reproductor" });
        });
        box.querySelector(".yt_player_close").addEventListener("click", close);
        box.querySelector(".yt_player_up").addEventListener("click", reveal);
        titleEl.addEventListener("click", function () { if (floating) reveal(); });   // corner window: tap the name to go back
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
                    if (cell === currentCell) return;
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
