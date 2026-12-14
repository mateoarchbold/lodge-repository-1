/* Playlist page (changes 56 and 58, laid out like Spotify): every song Lodge wrote or produced for other artists,
   played one after another in a small YouTube player, like a music app.
   The player stays visible (YouTube does not allow hidden players), and the next
   song loads inside the same player so it keeps playing on its own. */
(function () {
    var SONGS = [
  ["t0U317Ow8QY", "Lalo Ebratt, Jowell & Randy - Mala Costumbre"], ["efZwrxFNGSI", "BAJA PA CALI - BrokiX"], ["gGY2FPfBvTU", "Sofi Mata - Solteras"], ["SjRgiVDS4lc", "L'oMy - Ojalá"], ["I6abKhuVI4Q", "Diego Val, Cabas - Más de Ti"], ["ADrE9e5cxHM", "Vuelve - Brokix x Hamilton x Moffa"], ["FBbIXZjiSU4", "BROKIX, Rudeboyz - Pa que ya no estés triste"], ["DST5Lc7qDfk", "BrokiX - DEADPOOL"], ["06b9h30rJ-U", "BrokiX - ANTISOCIAL (Versión Punk)"], ["LZL_XnhU_hg", "BrokiX - ANTISOCIAL"], ["DJ_99BHzl3A", "Fuck Love - BrokiX"], ["UZkSesP5Y64", "Quédate - Brokix"], ["YAxpMfNliw8", "MACONDO -TOSTAO"], ["5-b2TLiSl0M", "Alejandro Saavedra - ROMA"], ["sarYJbn42L4", "Alejandro Saavedra - Madrid"], ["0pxKHTmXGtc", "Alejandro Saavedra, Jhosy, DEEIKEL - PA MI"], ["oziz7jDmIE0", "Alejandro Saavedra - Tape"], ["Eaz8EHiKNvQ", "Alejandro Saavedra - Tus Besos"], ["8HjUfhjZTpc", "Alejandro Saavedra - No Es Parla"], ["-suC76DbpTA", "Alejandro Saavedra - Todavía Conectamos"], ["64lqr4PPvrE", "Alejandro Saavedra - Lo Que Siento x Vos (Acoustic Session)"], ["1cAIR2tyhdo", "TAMARINDO - Alejandro Saavedra"], ["Ixfh3MFh4wE", "pa' que mentirnos? - ENZO x Alejandro Saavedra"], ["j6O32CO_ifw", "el secreto de victoria (11:05PM) - ENZO x Alejandro Saavedra"], ["mOi0siJAdkI", "quién te hizo así? - ENZO x Alejandro Saavedra"], ["uv9nbEctN0c", "contigo me caso - ENZO x Alejandro Saavedra"], ["wO18DTVMbtQ", "lo que me has dolido - ENZO x Alejandro Saavedra"], ["nR_-YGySVMw", "Ferrillo - BeBe"], ["cz3K0Y_RNkM", "Ferrillo - Sol y AreNa"], ["twuQgsLyrmY", "Ferrillo - Perdono"], ["GdLlJ2hv824", "Ferrillo"], ["WyItzQB_1qk", "Ferrillo - TREMENDO FLOW"], ["Ngiu78ijfyE", "Ren Kai - Feeling"], ["9xTdZUuDum4", "Hoy Salí, Ren Kai"], ["X_vgMXHEggs", "ISO - Luz De Bengala"], ["r4_N3B6Rvo0", "ISO feat. Laureano - Aurora"], ["tcRaki0cItc", "ISO - Mi Error"], ["udgor2LZLjM", "ISO - Madrid"], ["GnmYgmzfyrI", "ISO - Animal Ego"], ["3YvqRu5pjg8", "MARIANA - Fuego"], ["8cmYVlSTOoI", "MARIANA - Tempura"], ["P54t-qXC8r8", "MARIANA - No Fue Igual"], ["cxJA42x8KP0", "De Cabeza - Bonfante, Martina La Peligrosa"], ["FJaoNnK12eE", "Bonfante - Canción Bonita"], ["LhlEpHxB6p0", "Bonfante"], ["fooGFX4UF28", "Bonfante"], ["7TOusWNbPIY", "Fifty - Sello o Cara"], ["8pvxc-jKqP4", "Sebas Gómez - Te Agradezco"], ["DlJ9AUIySSE", "TIVGO Cruz - Por Amor"], ["4hA8-a7phbg", "Ander Key - 15 tragos"], ["EhYzRA3cyo0", "Chica de la U - Ander Key"], ["QjW1qlAKOyM", "Carita Linda - Ander Key"], ["Jl2j5d-lniE", "Ander Key - Sin Luz"], ["JiRTcdj3hMs", "Polo & Teban - Loop En Madrid"], ["rb7khRVlm_M", "Polo y Teban - Nos Dejamos De Hablar"], ["hcVEs7JJH6I", "TODOS QUIEREN SER - Polo & Teban"], ["Tl-hh05KB70", "Lalo Ebratt ft Rayo y Toby - El party es hoy"], ["euQ350dUf6o", "ELU - Popstar"], ["KWG6cUdjQrU", "Edi Romero - Parcerito Mio"], ["O1Ul_ZCi4o4", "Edi Romero - La Clave"], ["ovWkk64VgXI", "Teo - Neptuno"], ["KT4EYmuwPHk", "CAIPIRINHA - Jeronimo Cantillo"], ["pvATxPJcqqw", "KOOKY - Antes"], ["jFQE5WR6rco", "Kooky x difmusic_ - Escenas Graficas"], ["1IP9WavfCkc", "Delfina Dib - SHORA"], ["Qh1qq53nA_4", "Charlied -Montano -Vuelve"], ["I110p23qzjE", "Montano x Zaider x dfzm - TOCO TOCO 2.0"], ["WIEO7StcYiM", "Montano x kalidotime - DE MÁS"], ["afHEb3cnnx0", "Soy Emilia - High"], ["U-klBrDq1HI", "AMANECER EN PARÍS - RYOKER & Sergio Acosta"], ["I9R6BCHCoMs", "Skinny Man - Una de Bob"], ["hIZQCe6rFOk", "La Pulserita - Alejotao"], ["p6BSDv1q3Bs", "YE¥O Ft. DavidNova - TULUM"], ["rCg2sj9-ZVU", "YE¥O - UN PLAN"], ["uqqU4ND_wvI", "YE¥O - MINDFREAK"], ["yUo4LUC7cmw", "Yeyo FT Xclusive BBY GYAL"], ["JO8LRvW5cS8", "JIAPSI - NADA PERSONAL"], ["WMwsyEiXuYw", "David Nova, Laura Sofia - Cómo Tú"], ["gkY3c8gSPVQ", "Rayo Trip - En Las Botellas"], ["tH68UvBaHR8", "Alejandro Saavedra - Tus Besos (Acoustic Session)"], ["Qqf44FoBz4I", "ALIX, Bobby Sierra - AGUA"], ["-GNNAh7CQts", "ALIX - ONCE"], ["t0qnu2SdeKY", "Noe - No Te Imaginas"], ["T5qMSRuWYSM", "A La Suerte - Pamela"], ["EpKkotujjhA", "Tu Partida - Pamela"], ["ot5RTf-0gLI", "Hasta Te Quería - Pamela"], ["-UE_R17ERY8", "Papo - Insomnio"], ["XG_SkkE9dKg", "Papo - San Andres"], ["MDwBbUz8PUY", "Problema - Kendai"], ["yxaTgcOZj9I", "Orlando - Kendai"], ["2RLoPrS-JYM", "XXX18 - Kendai"], ["LoqpdLL3zhA", "Fabian Galx - No le Bajes"], ["7XC_uDZFDgQ", "CASI ALGO Fabian GALX Ft WASTED."], ["U9P9c9dIzm0", "Barbie de Ghetto - Fabian Galx"], ["AACba0vAGKg", "Qn Tú Quieres - Fabian Galx"], ["mkR1MWJnDcE", "MALICIOSA -VENEF"], ["YdOKyJEaZ1A", "Camila Mancipe - Papi, ¿qué pasó?"], ["4k6K-Xyz4WA", "Basti - Me Gusta Verte"], ["PYR77dZJD2E", "Basti - Pesubato"], ["zCbPznYPIiw", "Laura Buitrago - Tu Necesidad"], ["9Nw20arz3sI", "CHAIZE NAVEGANDO POR TU CUERPO"], ["htwbECk07mE", "Kexxy Pardo - Gintonic"], ["6nUOYviYMiw", "Kexxy Pardo, Trapical - Perreo"], ["NnOK3uKmnJ8", "Kexxy Pardo - Rampapapam"], ["T8ZN9DcnUFE", "Daga One - Tuve Que Llamarte"], ["xLSsveG2S1w", "Daga One - Hablemos Claro"], ["MBxoufo76CY", "Daga One - Por Verte"], ["X4o_TlviAf0", "Daga One"], ["p7qWkDBRK6o", "LA NUEVA Dante 4E"], ["hgkC0a9NcyI", "LOY4L Dante 4E"], ["8r1YluJugUw", "No se siente Igual"], ["AFYzK1M369A", "Mansang Ft Lodge - Golden Hour"], ["XxNRDI9-dh0", "TEKA -David Nova x Mantti"], ["m3LFionDkuY", "David Nova Ft Lodge - Tukutu"], ["otkwrNwZzp8", "Querer Pero No Amar I Farid Abauat"], ["a-Ip7_SD4E4", "Farid Abauat - Barco de Papel"], ["L4O9e2VnI8g", "Sálvame, Farid Abauat"]
    ];
    var WA = "https://wa.me/573183621565?text=" + encodeURIComponent("Hola Mateo, escuché la playlist en lalogia.pro y quiero hacer una canción contigo.");

    var list = document.getElementById("pl_list");
    var screen = document.getElementById("pl_screen");
    var titleEl = document.getElementById("pl_title");
    var numEl = document.getElementById("pl_num");
    var bar = document.getElementById("pl_bar");
    var fill = document.getElementById("pl_fill");
    var tNow = document.getElementById("pl_t_now");
    var tEnd = document.getElementById("pl_t_end");
    var dockTitle = document.getElementById("pl_dock_title");
    var dockImg = document.getElementById("pl_dock_img");
    var vol = document.getElementById("pl_vol");
    var muteBtn = document.getElementById("pl_mute");
    var volume = 100, muted = false;
    if (!list || !screen) return;

    var order = SONGS.map(function (_, i) { return i; });
    var pos = 0;            // place in `order`
    var shuffle = false;
    var started = false;
    var state = -1;         // YouTube player state: 1 playing, 2 paused, 0 ended
    var cur = 0, dur = 0;
    var frame = null;
    var endedFor = -1;      // stop one "ended" message from skipping two songs
    var sawPlay = false;    // only count "ended" once the new song really played
    var origin = location.origin && location.origin !== "null" ? location.origin : "";

    function thumb(id) { return "https://img.youtube.com/vi/" + id + "/mqdefault.jpg"; }
    function fmt(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
    function track(name, extra) { if (typeof gtag === "function") gtag("event", name, extra || {}); }

    // the song list
    var rows = SONGS.map(function (s, i) {
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.type = "button";
        b.className = "pl_row";
        b.setAttribute("data-i", i);
        b.innerHTML = '<span class="pl_n">' + (i + 1) + '</span><span class="pl_eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
            '<img loading="lazy" decoding="async" alt="" src="https://img.youtube.com/vi/' + s[0] + '/default.jpg"><span class="pl_name"></span>';
        b.querySelector(".pl_name").textContent = s[1];
        b.addEventListener("click", function () {
            if (shuffle) { pos = order.indexOf(i); } else { pos = i; }
            playAt(pos, true);
        });
        li.appendChild(b);
        list.appendChild(li);
        return b;
    });
    document.dispatchEvent(new Event("site:items"));   // tells the search bar the songs are here
    var count = document.getElementById("pl_count");
    if (count) count.textContent = SONGS.length;

    // cover before the first play
    function cover(i) {
        screen.innerHTML = '<button type="button" class="pl_cover" aria-label="Reproducir"><img alt="" src="https://img.youtube.com/vi/' +
            SONGS[i][0] + '/hqdefault.jpg"><span class="pl_big_play" aria-hidden="true"></span></button>';
        screen.querySelector(".pl_cover").addEventListener("click", function () { playAt(pos, true); });
    }

    function send(func, args) {
        if (!frame || !frame.contentWindow) return;
        frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: func, args: args || [] }), "*");
    }

    function src(id) {
        return "https://www.youtube-nocookie.com/embed/" + id +
            "?autoplay=1&playsinline=1&rel=0&modestbranding=1&enablejsapi=1" + (origin ? "&origin=" + encodeURIComponent(origin) : "");
    }

    function show(i) {
        rows.forEach(function (r) { r.classList.remove("pl_now"); r.removeAttribute("aria-current"); });
        rows[i].classList.add("pl_now");
        rows[i].setAttribute("aria-current", "true");
        titleEl.textContent = SONGS[i][1];
        numEl.textContent = (i + 1) + " / " + SONGS.length;
        if (dockTitle) dockTitle.textContent = SONGS[i][1];
        if (dockImg) dockImg.src = thumb(SONGS[i][0]);
        cur = 0; dur = 0; paint();
    }

    function playAt(p, user) {
        pos = (p + order.length) % order.length;
        var i = order[pos];
        var id = SONGS[i][0];
        show(i);
        endedFor = -1;
        sawPlay = false;
        if (!frame) {
            screen.innerHTML = "";
            frame = document.createElement("iframe");
            frame.title = "Reproductor";
            frame.allow = "autoplay; encrypted-media; picture-in-picture";
            frame.setAttribute("allowfullscreen", "");
            frame.addEventListener("load", function () {
                frame.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*");
                if (volume !== 100) send("setVolume", [volume]);
                if (muted) send("mute");
            });
            frame.src = src(id);
            screen.appendChild(frame);
            // Phones (iPhone above all) don't let a page start sound by itself: the very first
            // time, the person has to touch the video. If it hasn't started in a moment, say so.
            setTimeout(function () {
                if (!everPlayed) { state = 2; paintPlay(); needTap(true); }
            }, 2500);
        } else {
            send("loadVideoById", [id, 0]);
        }
        started = true;
        state = 1;
        document.body.classList.add("pl_started");
        paintPlay();
        track(user ? "playlist_play" : "playlist_next", { song: SONGS[i][1] });
    }

    var everPlayed = false;
    var side = document.getElementById("pl_side");
    function needTap(on) {
        if (!side) return;
        var hint = document.getElementById("pl_tap");
        if (on && !hint) {
            hint = document.createElement("p");
            hint.id = "pl_tap";
            hint.className = "pl_tap";
            hint.textContent = "Toca el video para escuchar: tu celular pide un toque la primera vez.";
            screen.parentNode.insertBefore(hint, screen);
            side.classList.add("pl_need_tap");
            side.scrollIntoView({ behavior: "smooth", block: "center" });
        } else if (!on && hint) {
            hint.remove();
            side.classList.remove("pl_need_tap");
        }
    }

    function next(user) { playAt(pos + 1, user); }
    function prev() {
        if (cur > 3) { send("seekTo", [0, true]); return; }
        playAt(pos - 1, true);
    }
    function toggle() {
        if (!started) { playAt(pos, true); return; }
        if (state === 1) { send("pauseVideo"); state = 2; } else { send("playVideo"); state = 1; }
        paintPlay();
    }

    function paint() {
        fill.style.width = dur ? Math.min(100, cur / dur * 100) + "%" : "0";
        tNow.textContent = fmt(cur);
        tEnd.textContent = dur ? fmt(dur) : "0:00";
    }
    function paintPlay() {
        var on = state === 1;
        document.querySelectorAll("[data-pl=toggle]").forEach(function (b) {
            b.classList.toggle("pl_is_playing", on);
            b.setAttribute("aria-label", on ? "Pausa" : "Reproducir");
        });
    }

    // messages from the YouTube player: time, length, playing / paused / ended, errors
    window.addEventListener("message", function (e) {
        if (!frame || e.source !== frame.contentWindow) return;
        var d;
        try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (err) { return; }
        if (!d || !d.event) return;
        var st = null;
        if (d.event === "infoDelivery" && d.info) {
            if (typeof d.info.currentTime === "number" && !dragging) cur = d.info.currentTime;
            if (typeof d.info.duration === "number" && d.info.duration > 0) dur = d.info.duration;
            if (typeof d.info.playerState === "number") st = d.info.playerState;
            paint();
        } else if (d.event === "onStateChange") {
            st = typeof d.info === "number" ? d.info : null;
        } else if (d.event === "onError") {
            // this video can't play here (blocked by its owner): skip it
            rows[order[pos]].classList.add("pl_err");
            var at = pos;
            setTimeout(function () { if (pos === at) next(false); }, 1200);
            return;
        }
        if (st === null) return;
        if (st === 1) { sawPlay = true; everPlayed = true; needTap(false); }
        if (st === 0) {
            if (sawPlay && endedFor !== pos) { endedFor = pos; next(false); }   // song ended: next one starts on its own
            return;
        }
        if (st === 1 || st === 2) { state = st; paintPlay(); }
    });

    // seek: click the bar, or drag along it (mouse or finger) (change 78)
    var dragging = false;
    function seekAt(x, commit) {
        var r = bar.getBoundingClientRect();
        cur = Math.max(0, Math.min(1, (x - r.left) / r.width)) * dur;
        paint();
        if (commit) send("seekTo", [cur, true]);
    }
    bar.addEventListener("pointerdown", function (e) {
        if (!started || !dur) return;
        dragging = true;
        bar.classList.add("pl_dragging");
        try { bar.setPointerCapture(e.pointerId); } catch (err) {}
        seekAt(e.clientX, false);
        e.preventDefault();
    });
    bar.addEventListener("pointermove", function (e) { if (dragging) seekAt(e.clientX, false); });
    function endDrag(e, commit) {
        if (!dragging) return;
        dragging = false;
        bar.classList.remove("pl_dragging");
        if (commit) seekAt(e.clientX, true);
    }
    bar.addEventListener("pointerup", function (e) { endDrag(e, true); });
    bar.addEventListener("pointercancel", function (e) { endDrag(e, false); });

    // buttons (main controls, the bar at the bottom and the top buttons share data-pl)
    document.addEventListener("click", function (e) {
        var b = e.target.closest("[data-pl]");
        if (!b) return;
        var a = b.getAttribute("data-pl");
        if (a === "toggle") toggle();
        else if (a === "next") next(true);
        else if (a === "prev") prev();
        else if (a === "all") { if (shuffle) setShuffle(false); playAt(0, true); }
        else if (a === "shuffle") {
            setShuffle(!shuffle);
            if (!started) playAt(0, true);
        }
    });

    function setShuffle(on) {
        var curIdx = order[pos];
        shuffle = on;
        if (on) {
            order = SONGS.map(function (_, i) { return i; });
            for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = order[k]; order[k] = order[j]; order[j] = t; }
            if (started) { order.splice(order.indexOf(curIdx), 1); order.unshift(curIdx); }
            pos = 0;
        } else {
            order = SONGS.map(function (_, i) { return i; });
            pos = curIdx;
        }
        document.querySelectorAll("[data-pl=shuffle]").forEach(function (x) { x.setAttribute("aria-pressed", on ? "true" : "false"); });
    }

    // volume (like the slider on the right of Spotify's bar)
    function paintVol() {
        if (vol) { vol.value = muted ? 0 : volume; vol.style.setProperty("--v", (muted ? 0 : volume) + "%"); }
        if (muteBtn) { muteBtn.classList.toggle("pl_is_muted", muted || volume === 0); muteBtn.setAttribute("aria-label", muted ? "Activar sonido" : "Silenciar"); }
    }
    if (vol) vol.addEventListener("input", function () {
        volume = +vol.value;
        if (muted && volume > 0) { muted = false; send("unMute"); }
        send("setVolume", [volume]);
        paintVol();
    });
    if (muteBtn) muteBtn.addEventListener("click", function () {
        muted = !muted;
        send(muted ? "mute" : "unMute");
        if (!muted && volume === 0) { volume = 60; send("setVolume", [volume]); }
        paintVol();
    });
    paintVol();

    var hire = document.getElementById("pl_hire");
    if (hire) {
        hire.href = WA;
        hire.addEventListener("click", function () { track("whatsapp_click", { page: "playlist", button: "playlist" }); });
    }

    // Change 91: start on a random song from the top of the list (not always song 1),
    // and never the same one as last visit. RANDOM_TOP = how many songs at the top to pick from.
    var RANDOM_TOP = 20;
    var pick = Math.floor(Math.random() * Math.min(RANDOM_TOP, SONGS.length));
    try {
        var last = +localStorage.getItem("lodge_pl_first");
        if (pick === last && SONGS.length > 1) pick = (pick + 1) % Math.min(RANDOM_TOP, SONGS.length);
        localStorage.setItem("lodge_pl_first", pick);
    } catch (e) {}
    pos = pick;
    show(pick);
    cover(pick);
})();
