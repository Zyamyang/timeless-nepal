
// Filtering heritage sites based on the selected category
const filterButtons = document.querySelectorAll(".filter-btn");
const heritageCards = document.querySelectorAll(".heritage-card");
const filterStatus = document.getElementById("filter-status");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedCategory = button.dataset.filter;

        // Updating the active button and accessibility state
        filterButtons.forEach(function (item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        let visibleCount = 0;

        // Displaying destinations that match the selected category
        heritageCards.forEach(function (card) {

            const cardCategory = card.dataset.category;

            if (selectedCategory === "all" ||
                cardCategory === selectedCategory) {

                card.hidden = false;
                visibleCount++;

            } else {

                card.hidden = true;

            }

        });

        if (filterStatus) {
            filterStatus.textContent =
                `Showing ${visibleCount} of ${heritageCards.length} heritage sites.`;
        }

    });

});

// Switching between cultural content sections
const cultureTabs = document.querySelectorAll(".culture-tab");
const culturePanels = document.querySelectorAll(".culture-panel");

cultureTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        const selectedTab = tab.dataset.tab;

        // Updating the selected tab and accessibility state
        cultureTabs.forEach(function (item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        tab.classList.add("active");
        tab.setAttribute("aria-pressed", "true");

        // Displaying the selected cultural content
        culturePanels.forEach(function (panel) {
            panel.hidden = panel.id !== selectedTab;
        });

    });

});

// Creating the interactive gallery lightbox
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");

let currentImageIndex = 0;

if (lightbox && galleryItems.length > 0) {

    const closeButton = document.getElementById("lightbox-close");
    const prevButton = document.getElementById("lightbox-prev");
    const nextButton = document.getElementById("lightbox-next");

    // Displaying the selected photograph and caption
    function showGalleryImage(index) {

        currentImageIndex =
            (index + galleryItems.length) % galleryItems.length;

        const selectedItem = galleryItems[currentImageIndex];
        const selectedImage = selectedItem.querySelector("img");

        lightboxImage.src = selectedImage.src;
        lightboxImage.alt = selectedImage.alt;

        lightboxCaption.textContent = selectedItem.dataset.caption;

        lightboxCounter.textContent =
            `${currentImageIndex + 1} / ${galleryItems.length}`;
    }

    galleryItems.forEach(function (item, index) {

        item.addEventListener("click", function () {

            showGalleryImage(index);
            lightbox.showModal();

        });

    });

    // Handling photograph navigation and closing controls
    closeButton.addEventListener("click", function () {
        lightbox.close();
    });

    prevButton.addEventListener("click", function () {
        showGalleryImage(currentImageIndex - 1);
    });

    nextButton.addEventListener("click", function () {
        showGalleryImage(currentImageIndex + 1);
    });

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            const bounds = lightbox.getBoundingClientRect();

            if (
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom
            ) {
                lightbox.close();
            }

        }

    });

    // Supporting keyboard navigation within the gallery
    lightbox.addEventListener("keydown", function (event) {

        if (event.key === "ArrowLeft") {

            event.preventDefault();
            showGalleryImage(currentImageIndex - 1);

        } else if (event.key === "ArrowRight") {

            event.preventDefault();
            showGalleryImage(currentImageIndex + 1);

        }

    });

}

// Creating the interactive FAQ accordion
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        const isExpanded =
            question.getAttribute("aria-expanded") === "true";

        // Closing previously expanded answers
        faqQuestions.forEach(function (item) {

            const answerId = item.getAttribute("aria-controls");
            const answer = document.getElementById(answerId);

            item.setAttribute("aria-expanded", "false");
            item.querySelector(".faq-icon").textContent = "+";

            answer.hidden = true;

        });

        // Expanding the selected answer
        if (!isExpanded) {

            const answerId = question.getAttribute("aria-controls");
            const answer = document.getElementById(answerId);

            question.setAttribute("aria-expanded", "true");
            question.querySelector(".faq-icon").textContent = "−";

            answer.hidden = false;

        }

    });

});

// Validating the contact form
const contactForm = document.getElementById("contact-form");

if (contactForm) {

    const fullName = document.getElementById("full-name");
    const email = document.getElementById("email");
    const enquiry = document.getElementById("enquiry");
    const message = document.getElementById("message");
    const characterCount = document.getElementById("character-count");
    const formSuccess = document.getElementById("form-success");

    // Updating the live message character counter
    message.addEventListener("input", function () {

        characterCount.textContent =
            `${message.value.length} / 500 characters`;

    });

    // Displaying and clearing validation errors
    function showError(field, errorId, errorMessage) {

        field.setAttribute("aria-invalid", "true");

        document.getElementById(errorId).textContent =
            errorMessage;
    }

    function clearError(field, errorId) {

        field.removeAttribute("aria-invalid");

        document.getElementById(errorId).textContent = "";
    }

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let isValid = true;

        formSuccess.hidden = true;

        clearError(fullName, "name-error");
        clearError(email, "email-error");
        clearError(enquiry, "enquiry-error");
        clearError(message, "message-error");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (fullName.value.trim().length < 2) {

            showError(
                fullName,
                "name-error",
                "Please enter your full name."
            );

            isValid = false;
        }

        if (!emailPattern.test(email.value.trim())) {

            showError(
                email,
                "email-error",
                "Please enter a valid email address."
            );

            isValid = false;
        }

        if (enquiry.value === "") {

            showError(
                enquiry,
                "enquiry-error",
                "Please select an enquiry type."
            );

            isValid = false;
        }

        if (message.value.trim().length < 10 ||
            message.value.length > 500) {

            showError(
                message,
                "message-error",
                "Please enter a message between 10 and 500 characters."
            );

            isValid = false;
        }

        // Displaying confirmation after successful validation
        if (isValid) {

            formSuccess.textContent =
                `Thank you, ${fullName.value.trim()}! Your form has been successfully validated. This is a demonstration form, so no message has been sent.`;

            formSuccess.hidden = false;

            contactForm.reset();

            characterCount.textContent = "0 / 500 characters";

        } else {

            const firstInvalidField =
                contactForm.querySelector('[aria-invalid="true"]');

            if (firstInvalidField) {
                firstInvalidField.focus();
            }

        }

    });

}
