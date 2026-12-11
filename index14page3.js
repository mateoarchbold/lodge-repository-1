/* Songwriter / Producer page extras:
   1. videos play here on the page, in a big player, instead of opening YouTube
   2. a WhatsApp "hire me" button under the playing video
   3. artist buttons under the search bar
   4. a numbers line at the top
   5. small effects: videos fade in as you scroll, a play icon on hover */
(function () {
    var WHATSAPP = "573183621565";

    // artist buttons: label shown, and the words typed into the search box
    var ARTISTS = [
        ["Alejandro Saavedra", "alejandro saavedra"],
        ["BrokiX", "brokix"],
        ["Bonfante", "bonfante"],
        ["Ferrillo", "ferrillo"],
        ["ISO", "iso"],
        ["ENZO", "enzo"],
        ["Ander Key", "ander key"],
        ["Daga One", "daga one"],
        ["Fabian Galx", "fabian galx"],
        ["David Nova", "david nova"],
        ["Yeyo", "yeyo"],
        ["Kexxy Pardo", "kexxy pardo"],
        ["Pamela", "pamela"],
        ["Kendai", "kendai"],
        ["Mariana", "mariana"],
        ["Polo & Teban", "polo teban"],
        ["Montano", "montano"],
        ["Farid Abauat", "farid abauat"],
        ["Lalo Ebratt", "lalo ebratt"],
        ["Ren Kai", "ren kai"],
        ["Edi Romero", "edi romero"],
        ["Kooky", "kooky"],
        ["ALIX", "alix"],
        ["Papo", "papo"],
        ["Basti", "basti"],
        ["Dante 4E", "dante 4e"]
    ];
    var ARTIST_COUNT = "45+";   // different artists on the page (update when it grows)

    function norm(t) {
        return (t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
            .replace(/¥/g, "y").replace(/\s+/g, " ").trim();
    }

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

        /* ---------- artist buttons ---------- */
        var texts = titles.map(function (t) { return " " + norm(t).replace(/[^a-z0-9]+/g, " ").trim(); });
        function count(q) {
            var words = q.split(" ");
            return texts.filter(function (t) {
                return words.every(function (w) { return t.indexOf(" " + w) !== -1; });
            }).length;
        }
        var chips = document.createElement("div");
        chips.className = "yt_chips";
        chips.setAttribute("role", "toolbar");
        chips.setAttribute("aria-label", "Filtrar por artista");
        var list = [["Todos", ""]].concat(ARTISTS.filter(function (a) { return count(a[1]) > 0; }));
        list.forEach(function (a) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "yt_chip";
            b.textContent = a[0];
            b.dataset.q = a[1];
            chips.appendChild(b);
        });
        grid.parentNode.insertBefore(chips, grid);

        function input() { return document.getElementById("site_search_input"); }
        function markChip() {
            var i = input();
            var v = i ? norm(i.value) : "";
            Array.prototype.forEach.call(chips.children, function (b) {
                b.classList.toggle("active", b.dataset.q === v);
                b.setAttribute("aria-pressed", b.dataset.q === v ? "true" : "false");
            });
        }
        chips.addEventListener("click", function (e) {
            var b = e.target.closest(".yt_chip");
            var i = input();
            if (!b || !i) return;
            i.value = b.classList.contains("active") ? "" : b.dataset.q;
            i.dispatchEvent(new Event("input", { bubbles: true }));
            markChip();
            b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
        });
        document.addEventListener("input", function (e) {
            if (e.target && e.target.id === "site_search_input") markChip();
        });
        document.addEventListener("click", function (e) {
            if (e.target.closest && e.target.closest("#site_search_clear")) setTimeout(markChip, 0);
        });
        markChip();
        setTimeout(markChip, 300);   // after ?q= from the address is filled in

        /* ---------- play icon on each thumbnail ---------- */
        cells.forEach(function (c) {
            var a = c.querySelector("a");
            if (!a) return;
            var s = document.createElement("span");
            s.className = "yt_play_icon";
            s.setAttribute("aria-hidden", "true");
            a.appendChild(s);
        });

        /* ---------- player on the page ---------- */
        var box = document.createElement("div");
        box.className = "yt_player";
        box.hidden = true;
        box.setAttribute("role", "dialog");
        box.setAttribute("aria-modal", "true");
        box.setAttribute("aria-label", "Reproductor de video");
        box.innerHTML =
            '<div class="yt_player_box">' +
            '  <button type="button" class="yt_player_close" aria-label="Cerrar">&times;</button>' +
            '  <div class="yt_player_frame"></div>' +
            '  <div class="yt_player_info">' +
            '    <h3 class="yt_player_title"></h3>' +
            '    <div class="yt_player_actions">' +
            '      <a class="yt_player_hire" target="_blank" rel="noopener">' +
            '        <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.5z"/></svg>' +
            '        <span>¿Quieres una canción así? Escríbeme</span>' +
            '      </a>' +
            '      <button type="button" class="yt_player_next">Siguiente &rsaquo;</button>' +
            '      <a class="yt_player_yt" target="_blank" rel="noopener">Ver en YouTube</a>' +
            '    </div>' +
            '  </div>' +
            '</div>';
        document.body.appendChild(box);
        var frame = box.querySelector(".yt_player_frame");
        var titleEl = box.querySelector(".yt_player_title");
        var hire = box.querySelector(".yt_player_hire");
        var ytLink = box.querySelector(".yt_player_yt");
        var closeBtn = box.querySelector(".yt_player_close");
        var nextBtn = box.querySelector(".yt_player_next");
        var currentCell = null, lastFocus = null, pushed = false;

        function embedUrl(href) {
            var u;
            try { u = new URL(href); } catch (e) { return null; }
            var v = u.searchParams.get("v");
            var list = u.searchParams.get("list");
            var base = "https://www.youtube-nocookie.com/embed/";
            var opts = "autoplay=1&rel=0&playsinline=1&modestbranding=1";
            if (v) return base + encodeURIComponent(v) + "?" + opts;
            if (list) return base + "videoseries?list=" + encodeURIComponent(list) + "&" + opts;
            return null;
        }

        function play(cell) {
            var a = cell.querySelector("a");
            var src = a && embedUrl(a.href);
            if (!src) return false;
            var title = titles[cells.indexOf(cell)] || "";
            currentCell = cell;
            frame.innerHTML = "";
            var f = document.createElement("iframe");
            f.src = src;
            f.title = title;
            f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
            f.allowFullscreen = true;
            frame.appendChild(f);
            titleEl.textContent = title;
            ytLink.href = a.href;
            hire.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(
                "Hola Lodge, vi «" + title + "» en lalogia.pro y quiero una canción así.");
            if (typeof gtag === "function") gtag("event", "play_video", { video_title: title });
            return true;
        }

        function open(cell) {
            if (!play(cell)) return false;
            if (box.hidden) {
                lastFocus = document.activeElement;
                box.hidden = false;
                document.documentElement.classList.add("yt_player_open");
                history.pushState({ ytPlayer: 1 }, "");
                pushed = true;
                closeBtn.focus();
            }
            return true;
        }

        function close(fromHistory) {
            if (box.hidden) return;
            box.hidden = true;
            frame.innerHTML = "";           // stops the video
            document.documentElement.classList.remove("yt_player_open");
            if (pushed && !fromHistory) { pushed = false; history.back(); }
            pushed = false;
            if (lastFocus && lastFocus.focus) lastFocus.focus();
        }

        function nextCell() {
            var i = cells.indexOf(currentCell);
            for (var k = 1; k <= cells.length; k++) {
                var c = cells[(i + k) % cells.length];
                if (!c.hidden) return c;
            }
            return null;
        }

        grid.addEventListener("click", function (e) {
            var a = e.target.closest(".video_cell a");
            if (!a) return;
            if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;  // new tab still works
            if (open(a.closest(".video_cell"))) e.preventDefault();
        });
        closeBtn.addEventListener("click", function () { close(false); });
        box.addEventListener("click", function (e) { if (e.target === box) close(false); });
        nextBtn.addEventListener("click", function () { var c = nextCell(); if (c) play(c); });
        document.addEventListener("keydown", function (e) {
            if (box.hidden) return;
            if (e.key === "Escape") close(false);
            if (e.key === "Tab") {           // keep the keyboard inside the player
                var f = box.querySelectorAll("button, a[href]");
                var first = f[0], last = f[f.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        });
        window.addEventListener("popstate", function () { if (!box.hidden) close(true); });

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
