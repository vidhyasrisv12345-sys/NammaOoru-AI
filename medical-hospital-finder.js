/* MEDICAL AI - HOSPITAL FINDER */

const MedicalHospitalFinder = {

    search(query) {
        const searchTerm = query.trim() || "Hospitals near me";

        const url =
            "https://www.google.com/maps/search/" +
            encodeURIComponent(searchTerm);

        window.open(url, "_blank", "noopener,noreferrer");
    },

    initialize() {
        const button = document.getElementById("hospital-search");

        const input = document.getElementById("hospital-location");

        if (button && input) {
            button.addEventListener("click", () => {
                this.search(input.value);
            });
        }
    }

};

document.addEventListener("DOMContentLoaded", () => {
    MedicalHospitalFinder.initialize();
});
