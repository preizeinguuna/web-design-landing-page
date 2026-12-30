document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll("nav a.navbar-item");
    const sections = document.querySelectorAll("section[id]");
    const contactForm = document.getElementById("contact-form");
    const statusText = contactForm ? contactForm.querySelector(".form-status") : null;

    // Aktīvās navigācijas sadaļas atzīmēšana ritinot lapu
    const updateActiveNav = () => {
        const scrollPosition = window.scrollY + 120;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach((link) => {
                    const parentLi = link.parentElement;
                    if (parentLi) {
                        parentLi.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                    }
                });
            }
        });
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    // Kontaktformas iesniegšanas apstrāde (demo līmenī bez backend)
    if (contactForm && statusText) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nameInput = contactForm.querySelector('input[name="name"]');
            const emailInput = contactForm.querySelector('input[name="email"]');
            const messageInput = contactForm.querySelector('input[name="message"], textarea[name="message"]');

            const nameValue = nameInput ? nameInput.value.trim() : "";
            const emailValue = emailInput ? emailInput.value.trim() : "";
            const messageValue = messageInput ? messageInput.value.trim() : "";

            if (!nameValue || !emailValue || !messageValue) {
                statusText.style.color = "#ff6b6b";
                statusText.textContent = "Please fill in your name, email, and message.";
                return;
            }

            statusText.style.color = "#39B54A";
            statusText.textContent = `Thank you, ${nameValue}! Your message has been prepared.`;
            contactForm.reset();
        });
    }
});