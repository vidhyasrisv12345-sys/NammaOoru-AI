/* =====================================
   MEDICAL AI ASSISTANT
   ===================================== */

const MedicalAssistant = {

    isReady: true,

    welcomeMessage:
        "Hello! Welcome to Medical AI. How can I help you today?",

    // Display welcome message
    initialize() {
        console.log("Medical Assistant initialized!");

        const welcome = document.getElementById(
            "assistant-welcome"
        );

        if (welcome) {
            welcome.textContent = this.welcomeMessage;
        }
    },

    // Basic health information categories
    getCategories() {
        return [
            "General Health Information",
            "Medication Information",
            "First Aid Guidance",
            "Healthy Lifestyle",
            "Hospital Information",
            "Emergency Support"
        ];
    },

    // Display available categories
    displayCategories() {
        const container = document.getElementById(
            "medical-categories"
        );

        if (!container) return;

        container.innerHTML = "";

        this.getCategories().forEach(category => {
            const button = document.createElement("button");

            button.textContent = category;
            button.className = "medical-category";

            button.addEventListener("click", () => {
                this.showInformation(category);
            });

            container.appendChild(button);
        });
    },

    // Display a safe introductory message
    showInformation(category) {
        const response = document.getElementById(
            "assistant-response"
        );

        if (!response) return;

        response.textContent =
            "You selected " + category +
            ". Please consult a qualified healthcare professional " +
            "for advice specific to your situation.";
    },

    // Clear assistant response
    clearResponse() {
        const response = document.getElementById(
            "assistant-response"
        );

        if (response) {
            response.textContent = "";
        }
    }

};

// Start assistant when page loads
document.addEventListener("DOMContentLoaded", () => {
    MedicalAssistant.initialize();
    MedicalAssistant.displayCategories();
});
