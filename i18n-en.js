/*
 * English version of the music site (change 92).
 * The pages are written in Spanish. When a visitor picks "English" in Ajustes (the gear, top right),
 * site-nav.js loads this file and every Spanish text below is swapped for its English version.
 * Picking "Español" puts the Spanish back. Song names, artist names and anything not listed stay as they are.
 *
 * To translate a new text: add a line  "Spanish text exactly as on the page": "English text",
 */
(function () {
    var EN = {
        // ---------- menu, top bar, settings, footer (every page) ----------
        "Ajustes": "Settings",
        "Idioma": "Language",
        "Tema": "Theme",
        "Oscuro": "Dark",
        "Claro": "Light",
        "Cerrar": "Close",
        "Menú": "Menu",
        "Inicio": "Home",
        "Compositor/Productor": "Songwriter/Producer",
        "Artista • Lodge": "Artist • Lodge",
        "Series • Canciones": "Series • Songs",
        "Playlist • Escuchar todo": "Playlist • Listen to it all",
        "Servicios/Contacto": "Services/Contact",
        "Composición • Producción": "Songwriting • Production",
        "Servicios": "Services",
        "Sneak peeks • En vivo": "Sneak peeks • Live",
        "Secciones": "Sections",
        "Achicar menú": "Collapse menu",
        "Agrandar menú": "Expand menu",
        "Abrir menú": "Open menu",
        "Cerrar menú": "Close menu",
        "Buscar canción o artista": "Search song or artist",
        "Buscar en la playlist": "Search the playlist",
        "Borrar búsqueda": "Clear search",
        "Buscar": "Search",
        "Buscar con tu voz": "Search with your voice",
        "Escríbele a Lodge por WhatsApp": "Message Lodge on WhatsApp",
        "© 2026 Lodge | Todos los derechos reservados": "© 2026 Lodge | All rights reserved",

        // ---------- Home ----------
        "Lodge | Artista, Compositor y Productor": "Lodge | Artist, Songwriter and Producer",
        "Artista · Compositor · Productor — San Andrés Islas, Colombia": "Artist · Songwriter · Producer — San Andrés Island, Colombia",
        "Artista · Compositor · Productor": "Artist · Songwriter · Producer",
        "Su música como artista.": "His music as an artist.",
        "Su música como artista": "His music as an artist",
        "Artistas con los que ha trabajado": "Artists he has worked with",
        "Canciones del Caribe para el mundo. Firmado por Warner Chappell, con música en series de Netflix y más de 110 canciones como compositor y productor.":
            "Caribbean songs for the world. Signed to Warner Chappell, with music in Netflix series and more than 110 songs as a songwriter and producer.",
        "Desde San Andrés Islas, Colombia. Firmado por Warner Chappell, con canciones en series de Netflix.":
            "From San Andrés Island, Colombia. Signed to Warner Chappell, with songs in Netflix series.",
        "Nuevo": "New",
        "Escuchar my love": "Listen to my love",
        "Toda la música": "All the music",
        "Música": "Music",
        "Sonando": "Playing",
        "Pequeño": "Small",
        "Teatro": "Theater",
        "Haz tu canción con nosotros": "Make your song with us",
        "Siguiente ›": "Next ›",
        "Siguiente": "Next",
        "Anterior": "Previous",
        "Ver en YouTube": "Watch on YouTube",
        "Nuevo lanzamiento": "New release",
        "Su trabajo para otros artistas": "His work for other artists",
        "Compositor y productor": "Songwriter and producer",
        "110+ canciones con 45+ artistas": "110+ songs with 45+ artists",
        "Sus canciones en series": "His songs in series",
        "Haz tu canción con él": "Make your song with him",
        "De la idea al máster final": "From the idea to the final master",
        "Compositor firmado": "Signed songwriter",
        "Música en sus series": "Music in its series",
        "Canciones como compositor y productor": "Songs as a songwriter and producer",
        "Ver su trabajo como compositor / productor ›": "See his work as a songwriter / producer ›",
        "Caribe colombiano": "Colombian Caribbean",
        "San Andrés Isla": "San Andrés Island",
        "Sobre Lodge · De San Andrés Isla": "About Lodge · From San Andrés Island",
        "Del Caribe colombiano a la voz de otros artistas.": "From the Colombian Caribbean to the voices of other artists.",
        ", nombre artístico de Mateo Archbold, es un compositor, productor musical e intérprete nacido en San Andrés Islas, Colombia, con una trayectoria sólida en la industria musical. Con experiencia en composición, producción, mezcla y masterización, su enfoque artístico combina identidad caribeña, versatilidad de géneros y sensibilidad comercial. Actualmente está firmado como compositor por":
            ", the artist name of Mateo Archbold, is a songwriter, music producer and performer born in San Andrés Island, Colombia, with a solid career in the music industry. With experience in songwriting, production, mixing and mastering, his artistic approach combines Caribbean identity, genre versatility and commercial sensibility. He is currently signed as a songwriter to",
        "Ha trabajado con artistas como Lalo Ebratt, Brokix, Martina La Peligrosa, Lomy, Cabas, Delfina Dib, Tostao, Montano, Ferrillo y Jeronimo Cantillo, participando en canciones que luego integraron colaboraciones con artistas como Jowell y Randy, Hamilton, Rayo y Toby, entre otros. También ha trabajado con productores destacados como Los Rudeboys, Ily Wonder, David Nova, Venom, Mansang The Prod, Soundbwoy, Once, Runa, Phillip Morris, Nelson y Vinazco, entre muchos otros.":
            "He has worked with artists such as Lalo Ebratt, Brokix, Martina La Peligrosa, Lomy, Cabas, Delfina Dib, Tostao, Montano, Ferrillo and Jeronimo Cantillo, on songs that later featured artists such as Jowell & Randy, Hamilton, Rayo & Toby and others. He has also worked with leading producers such as Los Rudeboys, Ily Wonder, David Nova, Venom, Mansang The Prod, Soundbwoy, Once, Runa, Phillip Morris, Nelson and Vinazco, among many others.",
        "Su voz y composición hacen parte de producciones para series originales de Netflix como": "His voice and songwriting are part of productions for Netflix original series such as",
        "—donde interpreta una canción que ha superado el millón de reproducciones—, así como en": "—where he performs a song that has passed one million plays—, as well as",
        "y": "and",
        ", consolidando su presencia tanto en la música como en la televisión internacional.": ", strengthening his presence in both music and international television.",
        "En cuanto a géneros, Lodge se destaca principalmente en el terreno urbano, con propuestas que van desde el afrobeat, regguetón y dancehall, hasta baladas, música tropical, EDM, house, salsa y merengue, demostrando una capacidad creativa adaptable y auténtica. Desde hace un año ha iniciado su proyecto personal como artista bajo el nombre Lodge, presentando sus propias canciones y consolidando su identidad como intérprete. Su misión artística es crear música con propósito, identidad y emoción real, manteniéndose fiel a sus raíces sin dejar de explorar nuevas sonoridades.":
            "In terms of genres, Lodge stands out mainly in urban music, with work ranging from afrobeat, reggaeton and dancehall to ballads, tropical music, EDM, house, salsa and merengue, showing an adaptable and authentic creativity. A year ago he started his own project as an artist under the name Lodge, releasing his own songs and building his identity as a performer. His artistic mission is to make music with purpose, identity and real emotion, staying true to his roots while exploring new sounds.",
        "En cuanto a géneros, Lodge se destaca principalmente en el terreno urbano, con propuestas que van desde el afrobeat, reguetón y dancehall, hasta baladas, música tropical, EDM, house, salsa y merengue, demostrando una capacidad creativa adaptable y auténtica. Desde hace un año ha iniciado su proyecto personal como artista bajo el nombre Lodge, presentando sus propias canciones y consolidando su identidad como intérprete. Su misión artística es crear música con propósito, identidad y emoción real, manteniéndose fiel a sus raíces sin dejar de explorar nuevas sonoridades.":
            "In terms of genres, Lodge stands out mainly in urban music, with work ranging from afrobeat, reggaeton and dancehall to ballads, tropical music, EDM, house, salsa and merengue, showing an adaptable and authentic creativity. A year ago he started his own project as an artist under the name Lodge, releasing his own songs and building his identity as a performer. His artistic mission is to make music with purpose, identity and real emotion, staying true to his roots while exploring new sounds.",
        "Créditos": "Credits",
        "Reproductor de video": "Video player",
        "Tamaño del video": "Video size",
        "Volver al reproductor": "Back to the player",
        "Más de Lodge": "More from Lodge",
        "Mapa de San Andrés Isla": "Map of San Andrés Island",
        "Bandera de San Andrés": "Flag of San Andrés",

        // ---------- Songwriter / Producer (YouTube) ----------
        "Lodge | Compositor y Productor en YouTube": "Lodge | Songwriter and Producer on YouTube",
        "Lodge · Compositor · Productor": "Lodge · Songwriter · Producer",
        "Canciones": "Songs",
        "Las canciones que Lodge ha compuesto y/o producido para otros artistas. Reggaetón, afro, pop y sonidos del Caribe: dale play a cualquiera y suena aquí mismo.":
            "The songs Lodge has written and/or produced for other artists. Reggaeton, afro, pop and Caribbean sounds: press play on any of them and it plays right here.",
        "canciones": "songs",
        "artistas": "artists",
        "Compositor & Productor": "Songwriter & Producer",
        "Firmado por": "Signed to",
        "Canciones en series de": "Songs in series on",
        "Todas las canciones": "All the songs",
        "Busca por canción o artista con el buscador de arriba.": "Search by song or artist with the search bar above.",
        "¿Quieres una canción así? Escríbele a Lodge": "Want a song like this? Message Lodge",
        "\"Si la vida fuera una película, estas canciones serían su banda sonora.\" Lodge vive agradecido con Dios por el regalo de crear música que rompe, vibra y conecta con otros en su propio viaje.":
            "\"If life were a movie, these songs would be its soundtrack.\" Lodge is grateful to God for the gift of making music that hits, vibrates and connects with others on their own journey.",

        // ---------- Playlist ----------
        "Lodge | Playlist: compositor y productor": "Lodge | Playlist: songwriter and producer",
        "Esta es la sección para solo escuchar y vibrar: dale play y deja que suenen, una tras otra, las": "This is the section to just listen and vibe: press play and let them play one after another, the",
        "canciones que Lodge ha compuesto y/o producido para otros artistas.": "songs Lodge has written and/or produced for other artists.",
        "También en": "Also on",
        "Sonando ahora": "Now playing",
        "¿Quieres una canción así?": "Want a song like this?",
        "Mateo compone y produce de la idea al máster final.": "Mateo writes and produces from the idea to the final master.",
        "Escríbele por WhatsApp": "Message him on WhatsApp",
        "Lodge · compositor y/o productor": "Lodge · songwriter and/or producer",
        "Reproducir": "Play",
        "Pausa": "Pause",
        "Aleatorio": "Shuffle",
        "Silenciar": "Mute",
        "Activar sonido": "Unmute",
        "Volumen": "Volume",
        "Toca el video para escuchar: tu celular pide un toque la primera vez.": "Tap the video to listen: your phone needs one tap the first time.",

        // ---------- Netflix ----------
        "Lodge | Canciones en Netflix": "Lodge | Songs on Netflix",
        "Lodge · Música en series": "Lodge · Music in series",
        "Las canciones que Lodge ha compuesto, y en algunos casos interpretado, para series de Netflix.": "The songs Lodge has written, and in some cases performed, for Netflix series.",
        "Netflix · Serie · Temporada 1": "Netflix · Series · Season 1",
        "Destacada": "Featured",
        "Sin sonido": "Muted",
        "La serie": "The series",
        "El tráiler se ve aquí sin sonido mientras suena la canción.": "The trailer plays here without sound while the song plays.",
        "▶ Tráiler con sonido": "▶ Trailer with sound",
        "Tráiler con sonido": "Trailer with sound",
        "Tráiler": "Trailer",
        "Camila conoce a su príncipe azul a través de una aplicación de citas. Tras un idílico romance, planea darle una sorpresa..., pero termina atrapada en un falso paraíso.":
            "Camila meets her Prince Charming through a dating app. After an idyllic romance, she plans to surprise him... but ends up trapped in a false paradise.",
        "Canción de Lodge en la serie": "Lodge's song in the series",
        "Canciones de Lodge en la serie": "Lodge's songs in the series",
        "Lodge: compositor": "Lodge: songwriter",
        "Lodge: compositor e intérprete": "Lodge: songwriter and performer",
        "Autores:": "Writers:",
        "Productores:": "Producers:",
        "Intérprete:": "Performer:",
        "Escúchala aquí": "Listen to it here",
        "▶ Escuchar": "▶ Listen",
        "Caracol TV · Netflix · Serie": "Caracol TV · Netflix · Series",
        "Una competitiva ciclista se hace pasar por su hermana gemela asesinada para cazar a los culpables, hacer justicia y descubrir la verdad detrás de su separación al nacer.":
            "A competitive cyclist poses as her murdered twin sister to hunt down those responsible, get justice and uncover the truth behind their separation at birth.",
        "Romina Poderosa · Canción oficial": "Romina Poderosa · Official song",
        "Netflix · Serie original": "Netflix · Original series",
        "Alguien quiere deshacerse de Bárbara Hidalgo, CEO de Medusa. ¿Podrá hallar al culpable en medio de una despiadada lucha familiar por la sucesión de su imperio empresarial?":
            "Someone wants to get rid of Bárbara Hidalgo, CEO of Medusa. Can she find the culprit in the middle of a ruthless family fight over who inherits her business empire?",

        // ---------- Services ----------
        "Lodge | Servicios y Contacto": "Lodge | Services and Contact",
        "Producción ejecutiva · Composición · Producción": "Executive production · Songwriting · Production",
        "Tu canción, de la idea al máster final.": "Your song, from the idea to the final master.",
        "A veces la producimos nosotros. A veces traemos al especialista perfecto para tu sonido. Siempre somos los responsables de tu resultado, y lo resolvemos todo según tu presupuesto.":
            "Sometimes we produce it ourselves. Sometimes we bring in the perfect specialist for your sound. We are always responsible for the result, and we sort everything out within your budget.",
        "Cuéntanos tu proyecto": "Tell us about your project",
        "Cómo funciona": "How it works",
        "Dirigido por": "Led by",
        "· compositor firmado por": "· songwriter signed to",
        "canciones publicadas · canciones en series de": "released songs · songs in series on",
        "Un solo responsable, tres formas de ayudarte": "One team in charge, three ways to help you",
        "Componemos y producimos": "We write and produce",
        "Cuando tu canción vive en nuestro sonido (urbano, afrobeat, reguetón, sonidos del Caribe), la creamos contigo: letra, melodía y beat.":
            "When your song lives in our sound (urban, afrobeat, reggaeton, Caribbean sounds), we create it with you: lyrics, melody and beat.",
        "Traemos al especialista": "We bring in the specialist",
        "Cuando necesita otro sonido, traemos a la persona indicada de nuestra red: productores, ingenieros y músicos que han trabajado en grandes lanzamientos.":
            "When it needs a different sound, we bring in the right person from our network: producers, engineers and musicians who have worked on major releases.",
        "Dirigimos todo": "We run everything",
        "Estudio, micrófonos, músicos, fechas y presupuesto: lo organizamos y lo resolvemos, para que tú solo te enfoques en ser el artista.":
            "Studio, microphones, musicians, dates and budget: we organize it and sort it out, so you can focus on being the artist.",
        "Cada decisión se toma por tu canción:": "Every decision is made for your song:",
        "tu género, tu voz, tu presupuesto y tu meta.": "your genre, your voice, your budget and your goal.",
        "Conversación": "Conversation",
        "Nos cuentas tu canción, tu meta y tu presupuesto.": "You tell us about your song, your goal and your budget.",
        "Plan": "Plan",
        "Quién produce, qué estudio, cuánto tiempo y cuánto cuesta.": "Who produces, which studio, how long it takes and how much it costs.",
        "Equipo": "Team",
        "La producimos nosotros o traemos al especialista indicado.": "We produce it or bring in the right specialist.",
        "Grabación": "Recording",
        "Coordinamos cada sesión. No persigues a nadie.": "We coordinate every session. You don't chase anyone.",
        "Mezcla y máster": "Mix and master",
        "Recibes tu canción terminada, lista para salir.": "You get your finished song, ready to release.",
        "Un plan para cada presupuesto": "A plan for every budget",
        "El mismo método en los tres niveles. Lo que cambia es el equipo y el estudio.": "The same method at all three levels. What changes is the team and the studio.",
        "Esencial": "Essential",
        "Cotización según tu proyecto": "Quote based on your project",
        "Producción nuestra o de un productor de la red": "Produced by us or by a producer from our network",
        "Grabación en un estudio adecuado a tu presupuesto": "Recording in a studio that fits your budget",
        "Todo lo de Esencial": "Everything in Essential",
        "Estudio y micrófono elegidos para tu voz": "Studio and microphone chosen for your voice",
        "Músicos en vivo si la canción lo pide": "Live musicians if the song needs them",
        "Todo lo de Pro": "Everything in Pro",
        "Productores e ingenieros de primer nivel de la red": "Top-tier producers and engineers from our network",
        "Estudios profesionales de alto nivel": "High-end professional studios",
        "Experiencia": "Experience",
        "Mateo Archbold ha trabajado con artistas como Lalo Ebratt, Brokix, Martina La Peligrosa, Lomy, Cabas, Delfina Dib, Tostao, Montano, Ferrillo y Jeronimo Cantillo, en canciones con Jowell y Randy, Hamilton, Rayo y Toby, entre otros. También con productores como Los Rudeboys, Ily Wonder, David Nova, Venom, Mansang The Prod, Soundbwoy, Once, Runa, Phillip Morris, Nelson y Vinazco.":
            "Mateo Archbold has worked with artists such as Lalo Ebratt, Brokix, Martina La Peligrosa, Lomy, Cabas, Delfina Dib, Tostao, Montano, Ferrillo and Jeronimo Cantillo, on songs with Jowell & Randy, Hamilton, Rayo & Toby and others. Also with producers such as Los Rudeboys, Ily Wonder, David Nova, Venom, Mansang The Prod, Soundbwoy, Once, Runa, Phillip Morris, Nelson and Vinazco.",
        "Ver el catálogo de canciones →": "See the song catalog →",
        "Ver las canciones en Netflix →": "See the songs on Netflix →",
        "Preguntas frecuentes": "Frequently asked questions",
        "¿Necesito tener la canción escrita?": "Do I need to have the song written?",
        "No. Puedes llegar con una canción terminada, con una idea o con nada más que las ganas. También componemos contigo desde cero.":
            "No. You can come with a finished song, an idea or nothing but the desire. We also write with you from scratch.",
        "¿Cuánto cuesta?": "How much does it cost?",
        "Depende de tu canción, de tu meta y de tu presupuesto. Cuéntanos tu proyecto por WhatsApp y te proponemos un plan a tu medida.":
            "It depends on your song, your goal and your budget. Tell us about your project on WhatsApp and we'll propose a plan that fits you.",
        "¿Qué géneros trabajan?": "Which genres do you work in?",
        "Producimos sobre todo música urbana: afrobeat, reguetón, trap, rap, merenguetón y bachata. Para otros géneros, como electrónica, balada o rock, traemos al especialista indicado de nuestra red.":
            "We mostly produce urban music: afrobeat, reggaeton, trap, rap, merenguetón and bachata. For other genres, such as electronic, ballads or rock, we bring in the right specialist from our network.",
        "¿Ustedes producen todo?": "Do you produce everything?",
        "Cuando es lo mejor para tu canción, sí. Cuando otro productor o ingeniero encaja mejor, lo traemos y seguimos dirigiendo todo el proyecto.":
            "When it's best for your song, yes. When another producer or engineer is a better fit, we bring them in and keep running the whole project.",
        "¿Qué recibo al final?": "What do I get at the end?",
        "Tu canción terminada: producida, grabada, mezclada y masterizada, lista para que la publiques.": "Your finished song: produced, recorded, mixed and mastered, ready for you to release.",
        "¿Tienes una canción en mente?": "Have a song in mind?",
        "Cuéntanos qué quieres lograr y cuánto puedes invertir. Te decimos cómo hacerlo realidad.": "Tell us what you want to achieve and how much you can invest. We'll tell you how to make it happen.",
        "Escríbenos por WhatsApp": "Message us on WhatsApp",
        "O por correo:": "Or by email:",

        // ---------- Social ----------
        "Lo que Lodge comparte en sus redes: adelantos de canciones nuevas, el estudio y shows en vivo.": "What Lodge shares on social media: previews of new songs, the studio and live shows.",
        "Adelantos de canciones que todavía no han salido.": "Previews of songs that haven't been released yet.",
        "Ver en Instagram": "Watch on Instagram",
        "En vivo": "Live",
        "Lodge en tarima: shows en vivo.": "Lodge on stage: live shows.",
        "Mira los sneak peeks en Instagram:": "Watch the sneak peeks on Instagram:",
        "Mira los shows en vivo en Instagram:": "Watch the live shows on Instagram:"
    };
    // texts with a changing part
    var RULES = [
        [/^No encontré canciones para "(.*)"\.$/, 'No songs found for "$1".'],
        [/^Escuchar (.+)$/, "Listen to $1"]
    ];

    function key(t) { return t.replace(/\s+/g, " ").trim(); }
    function tr(t) {
        var k = key(t);
        if (!k) return null;
        if (Object.prototype.hasOwnProperty.call(EN, k)) return EN[k];
        for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(k)) return k.replace(RULES[i][0], RULES[i][1]);
        return null;
    }
    var ATTRS = ["placeholder", "aria-label", "title"];
    var lang = "es", busy = false, obs = null;

    function doText(n) {
        if (n.__es === undefined) n.__es = n.nodeValue;
        var out = n.__es;
        if (lang === "en") {
            var e = tr(n.__es);
            if (e !== null) out = n.__es.match(/^\s*/)[0] + e + n.__es.match(/\s*$/)[0];
        }
        if (n.nodeValue !== out) n.nodeValue = out;
    }
    function doEl(el) {
        ATTRS.forEach(function (a) {
            if (!el.hasAttribute(a)) return;
            var store = "data-es-" + a;
            if (!el.hasAttribute(store)) el.setAttribute(store, el.getAttribute(a));
            var es = el.getAttribute(store), e = lang === "en" ? tr(es) : null;
            var out = e !== null ? e : es;
            if (el.getAttribute(a) !== out) el.setAttribute(a, out);
        });
    }
    function walk(root) {
        if (root.nodeType === 3) { doText(root); return; }
        if (root.nodeType !== 1 || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(root.tagName)) return;
        doEl(root);
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
        var n;
        while ((n = w.nextNode())) {
            if (n.nodeType === 3) { if (!/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentNode.tagName)) doText(n); }
            else doEl(n);
        }
    }
    var titleEs = null;
    function apply(l) {
        lang = l;
        busy = true;
        walk(document.body);
        if (titleEs === null) titleEs = document.title;
        var t = l === "en" ? tr(titleEs) : null;
        document.title = t !== null ? t : titleEs;
        busy = false;
        if (obs) obs.takeRecords();
        if (!obs) {
            // text the page adds or changes later (player, search, menus) is translated too
            obs = new MutationObserver(function (list) {
                if (busy) return;
                busy = true;
                list.forEach(function (m) {
                    if (m.type === "childList") m.addedNodes.forEach(walk);
                    else if (m.type === "characterData") { m.target.__es = m.target.nodeValue; doText(m.target); }
                    else if (m.type === "attributes") {
                        // the page itself changed the text: remember it as the new Spanish text
                        var v = m.target.getAttribute(m.attributeName);
                        if (v !== null) m.target.setAttribute("data-es-" + m.attributeName, v);
                        doEl(m.target);
                    }
                });
                obs.takeRecords();   // our own changes are not new Spanish text
                busy = false;
            });
            obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
        }
    }
    window.LODGE_I18N = { apply: apply };
})();
