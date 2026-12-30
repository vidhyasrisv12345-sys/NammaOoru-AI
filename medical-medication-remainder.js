/* MEDICAL AI - MEDICATION REMINDER */

const MedicalMedicationReminder = {

    initialize() {
        const form = document.getElementById("reminder-form");

        if (form) {
            form.addEventListener("submit", event => {
                event.preventDefault();

                const medicine =
                    document.getElementById("medicine-name")?.value.trim();

                const time =
                    document.getElementById("medicine-time")?.value;

                const output =
                    document.getElementById("reminder-message");

                if (!medicine || !time || !output) {
                    alert("Please enter medicine name and time.");
                    return;
                }

                output.textContent =
                    "Reminder created for " + medicine +
                    " at " + time +
                    ". Please follow your prescribed instructions.";

                form.reset();
            });
        }
    }

};

document.addEventListener("DOMContentLoaded", () => {
    MedicalMedicationReminder.initialize();
});
