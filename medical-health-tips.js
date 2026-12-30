/* ==========================================
   MEDICAL AI - HEALTH TIPS
   ========================================== */

const MedicalHealthTips = {

    tips: [
        {
            title: "Stay Hydrated",
            description:
                "Drink water regularly throughout the day."
        },
        {
            title: "Eat Balanced Meals",
            description:
                "Include fruits, vegetables and nutritious foods."
        },
        {
            title: "Stay Active",
            description:
                "Include regular physical activity in your routine."
        },
        {
            title: "Sleep Well",
            description:
                "Maintain a regular and sufficient sleep schedule."
        },
        {
            title: "Maintain Hygiene",
            description:
                "Wash your hands regularly and maintain cleanliness."
        },
        {
            title: "Regular Checkups",
            description:
                "Visit qualified healthcare professionals for routine checkups."
        }
    ],

    displayTips() {

        const container =
            document.getElementById("health-tips-container");

        if (!container) return;

        container.innerHTML = "";

        this.tips.forEach(tip => {

            const card = document.createElement("div");
            card.className = "health-tip-card";

            const heading = document.createElement("h3");
            heading.textContent = tip.title;

            const description = document.createElement("p");
            description.textContent = tip.description;

            card.appendChild(heading);
            card.appendChild(description);

            container.appendChild(card);

        });

    },

    initialize() {

        this.displayTips();

        console.log("Health Tips Module Initialized");

    }

};

document.addEventListener("DOMContentLoaded", () => {

    MedicalHealthTips.initialize();

});
