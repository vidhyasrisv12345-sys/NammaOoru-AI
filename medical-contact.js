/* MEDICAL AI - CONTACT */

const MedicalContact = {

    initialize() {
        const form = document.getElementById("contact-form");

        if (!form) return;

        form.addEventListener("submit", event => {
            event.preventDefault();

            const name =
                document.getElementById("contact-name")?.value.trim();

            const email =
                document.getElementById("contact-email")?.value.trim();

            const message =
                document.getElementById("contact-message")?.value.trim();

            const output =
                document.getElementById("contact-status");

            if (!name || !email || !message) {
                alert("Please complete all fields.");
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            if (output) {
                output.textContent =
                    "Your message has been prepared. " +
                    "A secure contact service is required to send it.";
            }

            form.reset();
        });
    }

};

document.addEventListener("DOMContentLoaded", () => {
    MedicalContact.initialize();
});
