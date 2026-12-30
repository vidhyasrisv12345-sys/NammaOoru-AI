/* =====================================
   MEDICAL AI - EMERGENCY SUPPORT
   ===================================== */

const MedicalEmergency = {

    // Emergency contact information
    emergencyNumber: "112",

    // Display emergency warning
    showEmergencyAlert() {

        alert(
            "If someone is in immediate danger, " +
            "call India's emergency number 112. " +
            "Do not wait for an online response."
        );

    },

    // Call emergency services
    callEmergency() {

        window.location.href = "tel:112";

    },

    // Display emergency information
    showEmergencyInformation() {

        const container = document.getElementById(
            "emergency-information"
        );

        if (!container) return;

        container.innerHTML = `
            <h3>Emergency Assistance</h3>

            <p>
                For immediate emergencies in India,
                call 112.
            </p>

            <p>
                Seek help from a nearby hospital
                or qualified healthcare professional.
            </p>

            <button id="emergency-call-button">
                Call Emergency 112
            </button>
        `;

        document.getElementById(
            "emergency-call-button"
        ).addEventListener("click", () => {
            this.callEmergency();
        });

    },

    // Initialize emergency support
    initialize() {

        console.log(
            "Medical Emergency Support Initialized"
        );

        this.showEmergencyInformation();

    }

};

// Start emergency support
document.addEventListener("DOMContentLoaded", () => {

    MedicalEmergency.initialize();

});
