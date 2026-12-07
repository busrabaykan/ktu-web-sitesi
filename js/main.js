document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            mainNav.classList.toggle("open");
        });
    }

    const searchInput = document.getElementById("facultySearch");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const facultyCards = document.querySelectorAll(".faculty-card");
    const resultCount = document.getElementById("resultCount");

    if (searchInput && facultyCards.length > 0) {
        let activeCategory = "all";

        const filterFaculties = () => {
            const query = searchInput.value.toLocaleLowerCase("tr-TR").trim();
            let visibleCount = 0;

            facultyCards.forEach((card) => {
                const category = card.dataset.category;
                const text = card.textContent.toLocaleLowerCase("tr-TR");
                const matchesCategory = activeCategory === "all" || category === activeCategory;
                const matchesSearch = text.includes(query);

                if (matchesCategory && matchesSearch) {
                    card.style.display = "flex";
                    visibleCount++;
                } else {
                    card.style.display = "none";
                }
            });

            if (resultCount) {
                resultCount.textContent = `${visibleCount} fakülte listeleniyor.`;
            }
        };

        searchInput.addEventListener("input", filterFaculties);

        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                activeCategory = btn.dataset.category;
                filterFaculties();
            });
        });
    }

    const faqQuestions = document.querySelectorAll(".faq-question");
    faqQuestions.forEach((question) => {
        question.addEventListener("click", () => {
            const parent = question.parentElement;
            parent.classList.toggle("open");
            const icon = question.querySelector("span");
            if (icon) {
                icon.textContent = parent.classList.contains("open") ? "−" : "+";
            }
        });
    });

    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("fullName").value.trim();
            formFeedback.textContent = `Teşekkürler ${name}, mesajınız ilgili KTÜ birimine iletilmek üzere kaydedildi.`;
            contactForm.reset();
        });
    }
});