/* =====================================
   MEDICAL AI - CHATBOT
   ===================================== */

const MedicalChatbot = {

    messages: [],

    initialize() {
        const sendButton =
            document.getElementById("chat-send");

        const input =
            document.getElementById("chat-input");

        if (sendButton && input) {
            sendButton.addEventListener("click", () => {
                this.sendMessage(input);
            });

            input.addEventListener("keydown", event => {
                if (event.key === "Enter") {
                    this.sendMessage(input);
                }
            });
        }

        console.log("Medical Chatbot initialized");
    },

    sendMessage(input) {
        const message = input.value.trim();

        if (!message) return;

        this.addMessage("You", message);

        input.value = "";

        this.getResponse(message);
    },

    addMessage(sender, message) {
        const chatBox =
            document.getElementById("chat-messages");

        if (!chatBox) return;

        const messageElement =
            document.createElement("div");

        const senderElement =
            document.createElement("strong");

        senderElement.textContent = sender + ": ";

        const contentElement =
            document.createElement("span");

        contentElement.textContent = message;

        messageElement.appendChild(senderElement);
        messageElement.appendChild(contentElement);

        chatBox.appendChild(messageElement);

        chatBox.scrollTop = chatBox.scrollHeight;
    },

    getResponse(message) {
        const response =
            "Thank you for your question. " +
            "I am a basic demonstration chatbot. " +
            "I cannot diagnose conditions or recommend treatment. " +
            "Please consult a qualified healthcare professional. " +
            "For an immediate emergency in India, call 112.";

        this.addMessage("Medical AI", response);
    }

};

document.addEventListener("DOMContentLoaded", () => {
    MedicalChatbot.initialize();
});
