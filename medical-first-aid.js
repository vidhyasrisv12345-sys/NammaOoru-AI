/* ==========================================
   MEDICAL AI - FIRST AID INFORMATION
   ========================================== */

const MedicalFirstAid = {

    topics: [
        {
            title: "Minor Cuts",
            steps: [
                "Wash your hands before helping.",
                "Apply gentle pressure with clean gauze.",
                "Rinse a minor wound with clean running water.",
                "Cover with a sterile dressing.",
                "Seek medical help for deep or serious wounds."
            ]
        },
        {
            title: "Minor Burns",
            steps: [
                "Cool the burn under cool running water for 20 minutes.",
                "Remove nearby jewellery if it is not stuck.",
                "Cover loosely with a sterile, non-fluffy dressing.",
                "Do not apply ice, butter or toothpaste.",
                "Seek medical attention for serious burns."
            ]
        },
        {
            title: "Nosebleeds",
            steps: [
                "Sit upright and lean forward.",
                "Pinch the soft part of the nose.",
                "Hold continuously for 10 to 15 minutes.",
                "Breathe through your mouth.",
                "Seek medical help if bleeding does not stop."
            ]
        },
        {
            title: "Sprains",
            steps: [
                "Stop the activity and protect the injured area.",
                "Apply a wrapped cold pack.",
                "Use comfortable support if appropriate.",
                "Elevate the injured area when possible.",
                "Seek medical help for severe pain or deformity."
            ]
        }
    ],

    displayTopics() {

        const container =
            document.getElementById("first-aid-container");

        if (!container) return;

        container.innerHTML = "";

        this.topics.forEach(topic => {

            const card = document.createElement("div");
            card.className = "first-aid-card";

            const heading = document.createElement("h3");
            heading.textContent = topic.title;

            const list = document.createElement("ul");

            topic.steps.forEach(step => {
                const item = document.createElement("li");
                item.textContent = step;
                list.appendChild(item);
            });

            card.appendChild(heading);
            card.appendChild(list);

            container.appendChild(card);

        });

    },

    initialize() {

        this.displayTopics();

        console.log("First Aid Module Initialized");

    }

};

document.addEventListener("DOMContentLoaded", () => {
    MedicalFirstAid.initialize();
});
