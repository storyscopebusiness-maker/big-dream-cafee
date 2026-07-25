// BIG DREAM CAFE

document.addEventListener("DOMContentLoaded", function () {

    console.log("Website Loaded Successfully");

    // WhatsApp Button
    const whatsapp = document.querySelector(".whatsapp");
    if (whatsapp) {
        whatsapp.href = "https://wa.me/919812732124";
        whatsapp.target = "_blank";
    }

    // Google Maps Button
    const map = document.querySelector(".map");
    if (map) {
        map.href = "https://maps.google.com/?q=BIG+DREAM+CAFE+Faridabad";
        map.target = "_blank";
    }

});