/* MEDICAL AI - ACCESSIBILITY */

const MedicalAccessibility = {

    increaseText() {
        const current =
            parseFloat(
                getComputedStyle(document.documentElement).fontSize
            );

        document.documentElement.style.fontSize =
            Math.min(current + 2, 24) + "px";
    },

    decreaseText() {
        const current =
            parseFloat(
                getComputedStyle(document.documentElement).fontSize
            );

        document.documentElement.style.fontSize =
            Math.max(current - 2, 12) + "px";
    },

    resetText() {
        document.documentElement.style.fontSize = "";
    },

    toggleContrast() {
        document.body.classList.toggle("high-contrast");
    },

    initialize() {
        console.log("Accessibility module initialized");
    }

};

document.addEventListener("DOMContentLoaded", () => {
    MedicalAccessibility.initialize();
});
