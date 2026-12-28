
// =================================
// 1. MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


// =================================
// 2. CLOSE MENU AFTER CLICK
// =================================

if (navLinks) {

    const links = navLinks.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            if (menuToggle) {
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            }

        });

    });

}


// =================================
// 3. AUTOMATIC COPYRIGHT YEAR
// =================================

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

console.log("Nayan IT Support Portfolio loaded successfully.");




// =================================
// 4. CONTACT FORM - EMAILJS
// =================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const formStatus = document.getElementById("formStatus");
    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !subject || !message) {
            formStatus.textContent = "Please fill in all fields.";
            return;
        }

        if (!emailPattern.test(email)) {
            formStatus.textContent = "Please enter a valid email address.";
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "Sending your message...";

        try {

            await emailjs.send(
                "service_3923wud",
                "template_jp04v4o",
                {
                    name: name,
                    email: email,
                    title: subject,
                    message: message
                }
            );

            formStatus.textContent =
                "Message sent successfully! Thank you for contacting me.";

            contactForm.reset();

        } catch (error) {

            console.error("EmailJS Error:", error);

            formStatus.textContent =
                "Message could not be sent. Please try again.";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message →";

        }

    });

}



// =================================
// 5. CERTIFICATE FILTER
// =================================

const certificateFilters = document.querySelectorAll(".certificate-filter");
const certificateCards = document.querySelectorAll(".certificate-card");
const certificateCount = document.getElementById("certificateCount");

if (certificateFilters.length > 0 && certificateCards.length > 0) {

    certificateFilters.forEach(function (filterButton) {

        filterButton.addEventListener("click", function () {

            const selectedCategory = filterButton.dataset.filter;
            let visibleCount = 0;

            certificateFilters.forEach(function (button) {
                button.classList.remove("active");
                button.setAttribute("aria-pressed", "false");
            });

            filterButton.classList.add("active");
            filterButton.setAttribute("aria-pressed", "true");

            certificateCards.forEach(function (card) {

                const cardCategory = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    selectedCategory === cardCategory;

                card.hidden = !shouldShow;

                if (shouldShow) {
                    visibleCount++;
                }

            });

            if (certificateCount) {
                certificateCount.textContent =
                    visibleCount + " Certificates";
            }

        });

    });

}


// =================================
// 6. CERTIFICATE IMAGE PREVIEW
// =================================

const certificateModal = document.getElementById("certificateModal");
const modalCertificateImage = document.getElementById("modalCertificateImage");
const modalTitle = document.getElementById("modalTitle");
const closeCertificateModal = document.getElementById("closeCertificateModal");

const viewCertificateButtons =
    document.querySelectorAll(".view-certificate");

if (certificateModal && modalCertificateImage && closeCertificateModal) {

    viewCertificateButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const imagePath = button.dataset.image;
            const certificateTitle = button.dataset.title;

            modalCertificateImage.src = imagePath;
            modalCertificateImage.alt = certificateTitle;
            modalTitle.textContent = certificateTitle;

            certificateModal.classList.add("show");
            certificateModal.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";

            closeCertificateModal.focus();

        });

    });


    function closeCertificatePreview() {

        certificateModal.classList.remove("show");
        certificateModal.setAttribute("aria-hidden", "true");

        modalCertificateImage.src = "";

        document.body.style.overflow = "";

    }


    closeCertificateModal.addEventListener("click", closeCertificatePreview);


    certificateModal.addEventListener("click", function (event) {

        if (event.target === certificateModal) {
            closeCertificatePreview();
        }

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            certificateModal.classList.contains("show")) {

            closeCertificatePreview();

        }

    });

}





/* =========================================
   7. KNOWLEDGE BASE SEARCH AND FILTERS
========================================= */

(function () {
    const searchInput = document.getElementById("kbSearch");
    const clearButton = document.getElementById("kbClear");
    const filterContainer = document.getElementById("kbFilters");
    const articleContainer = document.getElementById("kbArticles");
    const resultCount = document.getElementById("kbResultCount");
    const emptyMessage = document.getElementById("kbEmpty");
    const searchStatus = document.getElementById("kbSearchStatus");

    // Run only on the Knowledge Base page.
    if (
        !searchInput ||
        !filterContainer ||
        !articleContainer
    ) {
        return;
    }

    const filters = filterContainer.querySelectorAll(".kb-filter");

    const articles = Array.from(
        articleContainer.querySelectorAll(".kb-article")
    );

    const commandCards = Array.from(
        document.querySelectorAll(".kb-command-card")
    );

    let activeCategory = "all";

    function filterKnowledgeBase() {
        const searchTerm = searchInput.value
            .trim()
            .toLowerCase();

        let visibleArticles = 0;
        let visibleCommands = 0;

        // Filter article cards.
        articles.forEach(function (article) {
            const category = article.dataset.category || "";
            const searchableText = (
                article.innerText + " " +
                (article.dataset.search || "")
            ).toLowerCase();

            const categoryMatches =
                activeCategory === "all" ||
                category === activeCategory;

            const searchMatches =
                searchTerm === "" ||
                searchableText.includes(searchTerm);

            const shouldShow =
                categoryMatches && searchMatches;

            article.hidden = !shouldShow;

            if (shouldShow) {
                visibleArticles++;
            }
        });

        // Filter quick command cards.
        commandCards.forEach(function (card) {
            const category = card.dataset.category || "";
            const searchableText = card.innerText.toLowerCase();

            const categoryMatches =
                activeCategory === "all" ||
                category === activeCategory;

            const searchMatches =
                searchTerm === "" ||
                searchableText.includes(searchTerm);

            const shouldShow =
                categoryMatches && searchMatches;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCommands++;
            }
        });

        const totalVisible =
            visibleArticles + visibleCommands;

        if (resultCount) {
            resultCount.textContent =
                "Showing " + visibleArticles +
                " article(s) and " + visibleCommands +
                " command reference card(s).";
        }

        if (emptyMessage) {
            emptyMessage.hidden = totalVisible !== 0;
        }

        if (searchStatus) {
            searchStatus.textContent =
                totalVisible + " matching item(s) found.";
        }
    }

    // Category filter buttons.
    filters.forEach(function (button) {
        button.addEventListener("click", function () {
            activeCategory = button.dataset.filter || "all";

            filters.forEach(function (filter) {
                const isActive = filter === button;

                filter.classList.toggle("active", isActive);

                filter.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            });

            filterKnowledgeBase();
        });
    });

    // Live search.
    searchInput.addEventListener("input", filterKnowledgeBase);

    // Clear search and reset category.
    if (clearButton) {
        clearButton.addEventListener("click", function () {
            searchInput.value = "";
            activeCategory = "all";

            filters.forEach(function (button) {
                const isActive =
                    button.dataset.filter === "all";

                button.classList.toggle("active", isActive);

                button.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            });

            filterKnowledgeBase();
            searchInput.focus();
        });
    }

    // Initial page state.
    filterKnowledgeBase();

})();


/* =========================================
   8. KNOWLEDGE BASE COPY BUTTONS
========================================= */

document.addEventListener("click", async function (event) {
    const copyButton = event.target.closest(".kb-copy");

    if (!copyButton) {
        return;
    }

    const textToCopy = copyButton.dataset.copy;

    if (!textToCopy) {
        return;
    }

    const originalText = copyButton.textContent;

    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(textToCopy);
        } else {
            // Fallback for environments without Clipboard API.
            const temporaryInput = document.createElement("textarea");

            temporaryInput.value = textToCopy;
            temporaryInput.setAttribute("readonly", "");
            temporaryInput.style.position = "fixed";
            temporaryInput.style.opacity = "0";

            document.body.appendChild(temporaryInput);

            temporaryInput.select();

            const copied = document.execCommand("copy");

            temporaryInput.remove();

            if (!copied) {
                throw new Error("Copy command failed.");
            }
        }

        copyButton.textContent = "Copied!";
        copyButton.setAttribute("aria-label", "Command copied");

    } catch (error) {
        console.error("Knowledge Base copy error:", error);

        copyButton.textContent = "Failed";
    }

    window.setTimeout(function () {
        copyButton.textContent = originalText;
        copyButton.setAttribute("aria-label", "Copy command");
    }, 1500);
});
