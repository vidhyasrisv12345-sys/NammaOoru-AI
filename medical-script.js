document.addEventListener("DOMContentLoaded", () => {

    // Mobile navigation
    const menuButton = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => {
            navigation.classList.toggle("active");
        });
    }

    // Language selection
    const languageSelector = document.getElementById("language-selector");

    if (languageSelector) {
        languageSelector.addEventListener("change", (event) => {
            const selectedLanguage = event.target.value;

            document.documentElement.lang = selectedLanguage;

            localStorage.setItem(
                "medicalLanguage",
                selectedLanguage
            );

            alert(
                selectedLanguage === "ta"
                    ? "மொழி தமிழ் மொழியாகத் தேர்ந்தெடுக்கப்பட்டது."
                    : "Language selected successfully."
            );
        });

        const savedLanguage =
            localStorage.getItem("medicalLanguage");

        if (savedLanguage) {
            languageSelector.value = savedLanguage;
        }
    }

    // Navigation links
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            if (navigation) {
                navigation.classList.remove("active");
            }
        });
    });

    // Back to top button
    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Current year
    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    console.log("Medical AI website initialized successfully!");

});
