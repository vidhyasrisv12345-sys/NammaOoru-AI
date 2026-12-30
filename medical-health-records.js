/* MEDICAL AI - HEALTH RECORDS */

const MedicalHealthRecords = {

    initialize() {
        const form = document.getElementById("record-form");

        if (form) {
            form.addEventListener("submit", event => {
                event.preventDefault();

                const message =
                    document.getElementById("record-message");

                if (message) {
                    message.textContent =
                        "Demo only: Connect a secure patient-record system " +
                        "before saving real medical information.";
                }
            });
        }
    }

};

document.addEventListener("DOMContentLoaded", () => {
    MedicalHealthRecords.initialize();
});
