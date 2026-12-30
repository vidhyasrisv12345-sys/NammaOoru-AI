/* ==========================================
   MEDICAL AI - LANGUAGE SUPPORT
   Tamil and English
   ========================================== */

const MedicalLanguage = {

    currentLanguage: "en",

    translations: {

        en: {
            welcome: "Welcome to Medical AI",
            home: "Home",
            about: "About Us",
            services: "Services",
            assistant: "Medical Assistant",
            emergency: "Emergency Support",
            language: "Choose Language",
            ask: "How can we help you?",
            submit: "Submit",
            clear: "Clear",
            contact: "Contact Us",
            disclaimer: "This website provides general health information, not a medical diagnosis."
        },

        ta: {
            welcome: "மெடிக்கல் AI-க்கு வரவேற்கிறோம்",
            home: "முகப்பு",
            about: "எங்களைப் பற்றி",
            services: "சேவைகள்",
            assistant: "மருத்துவ உதவியாளர்",
            emergency: "அவசர உதவி",
            language: "மொழியைத் தேர்ந்தெடுக்கவும்",
            ask: "நாங்கள் உங்களுக்கு எப்படி உதவலாம்?",
            submit: "சமர்ப்பிக்கவும்",
            clear: "அழிக்கவும்",
            contact: "தொடர்பு கொள்ள",
            disclaimer: "இந்த இணையதளம் பொதுவான சுகாதாரத் தகவல்களை வழங்குகிறது. மருத்துவ நோயறிதலுக்கு மாற்றாகாது."
        }

    },

    setLanguage(language) {

        if (!this.translations[language]) {
            return;
        }

        this.currentLanguage = language;

        localStorage.setItem(
            "medicalLanguage",
            language
        );

        this.updateWebsite();
    },

    translate(key) {

        return this.translations[
            this.currentLanguage
        ][key] || key;

    },

    updateWebsite() {

        document.querySelectorAll(
            "[data-translate]"
        ).forEach(element => {

            const key = element.dataset.translate;

            element.textContent = this.translate(key);

        });

        document.documentElement.lang =
            this.currentLanguage;

    },

    initialize() {

        const savedLanguage =
            localStorage.getItem("medicalLanguage");

        if (savedLanguage &&
            this.translations[savedLanguage]) {

            this.currentLanguage = savedLanguage;

        }

        const selector = document.getElementById(
            "language-selector"
        );

        if (selector) {

            selector.value = this.currentLanguage;

            selector.addEventListener(
                "change",
                event => {
                    this.setLanguage(event.target.value);
                }
            );

        }

        this.updateWebsite();

    }

};

document.addEventListener("DOMContentLoaded", () => {

    MedicalLanguage.initialize();

});
