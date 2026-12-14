
document.addEventListener("DOMContentLoaded", function () {

    // WHATSAPP BUSINESS NUMBER
    const whatsappNumber = "919464119117";


    // SMOOTH NAVIGATION
    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();
                targetElement.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    // HEADER SHADOW ON SCROLL
    const header = document.querySelector(".header");

    if (header) {
        window.addEventListener("scroll", function () {
            header.style.boxShadow = window.scrollY > 50
                ? "0 4px 15px rgba(0,0,0,0.2)"
                : "none";
        });
    }


   
// PRODUCT WHATSAPP ENQUIRY WITH SIZE SELECTION

const productButtons = document.querySelectorAll(".product-enquiry");

productButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const productCard = button.closest(".product-card");

        const productName = productCard.dataset.product;

        const sizeSelector = productCard.querySelector(".product-size");

        const selectedSize = sizeSelector.value;

        if (!selectedSize) {
            alert("Please select your shoe size first.");
            sizeSelector.focus();
            return;
        }

        const message = encodeURIComponent(
            "Hello RK Footwear!\n\n" +
            "I am interested in: " + productName + "\n" +
            "My shoe size is: " + selectedSize + "\n\n" +
            "Please share more details."
        );

        const whatsappURL =
            "https://wa.me/" + whatsappNumber + "?text=" + message;

        window.open(whatsappURL, "_blank");

    });

});



    // GENERAL WHATSAPP CONTACT BUTTON
    const contactButtons = document.querySelectorAll(".contact-content a");

    contactButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const message = encodeURIComponent(
                "Hello RK Footwear! I would like to enquire about your shoes."
            );

            window.open(
                "https://wa.me/" + whatsappNumber + "?text=" + message,
                "_blank"
            );

        });

    });

});
