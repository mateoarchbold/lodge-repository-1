/* Servicios page: WhatsApp buttons open with a message already written,
   and each click is counted in Google Analytics (event "whatsapp_click",
   with which button was used), so we know the page brings clients. */
(function () {
    var MSG = "Hola Lodge, vi tu página de servicios y quiero hacer mi canción contigo. Mi proyecto es: ";
    document.querySelectorAll("a[data-wa]").forEach(function (a) {
        a.href = "https://wa.me/573183621565?text=" + encodeURIComponent(MSG);
        a.addEventListener("click", function () {
            if (typeof gtag === "function") gtag("event", "whatsapp_click", { page: "servicios", button: a.dataset.wa });
        });
    });
})();
