/* ==========================================
   MEDICAL AI - APPOINTMENT BOOKING
   ========================================== */

const MedicalAppointment = {

    initialize() {
        const form = document.getElementById(
            "appointment-form"
        );

        if (form) {
            form.addEventListener("submit", event => {
                event.preventDefault();
                this.bookAppointment(form);
            });
        }

        console.log("Appointment module initialized");
    },

    bookAppointment(form) {

        const patientName =
            document.getElementById("patient-name")?.value.trim();

        const patientPhone =
            document.getElementById("patient-phone")?.value.trim();

        const appointmentDate =
            document.getElementById("appointment-date")?.value;

        const appointmentType =
            document.getElementById("appointment-type")?.value;

        const confirmation =
            document.getElementById("appointment-confirmation");

        if (!patientName || !patientPhone ||
            !appointmentDate || !appointmentType) {

            alert("Please complete all appointment details.");
            return;
        }

        if (!/^[0-9]{10}$/.test(patientPhone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        const selectedDate = new Date(
            appointmentDate + "T00:00:00"
        );

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            alert("Please select a future date.");
            return;
        }

        if (confirmation) {
            confirmation.textContent =
                "Thank you, " + patientName +
                ". Your appointment request has been prepared. " +
                "Please contact the healthcare provider to confirm.";
        }

        form.reset();
    }

};

document.addEventListener("DOMContentLoaded", () => {
    MedicalAppointment.initialize();
});
