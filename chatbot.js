// Chatbot Logic for Medical Assistant
document.getElementById("user-input").addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});

function sendMessage() {
    const inputField = document.getElementById("user-input");
    const messageText = inputField.value.trim();

    if (!messageText) return;

    // Add user message
    addMessageToChat(messageText, "user");
    inputField.value = "";

    // Simulate bot response
    setTimeout(() => {
        const reply = getReply(messageText.toLowerCase());
        addMessageToChat(reply, "bot");
    }, 500);
}

function addMessageToChat(text, type) {
    const chatBox = document.getElementById("chat-box");
    const messageDiv = document.createElement("div");
    const contentDiv = document.createElement("div");
    const avatarIcon = document.createElement("i");
    
    messageDiv.className = `message ${type}-message`;
    contentDiv.className = "message-content";
    contentDiv.innerHTML = text; // Using innerHTML to support <br> and bold tags from the user's data
    
    if (type === 'bot') {
        avatarIcon.className = 'bx bxs-bot message-avatar';
    } else {
        avatarIcon.className = 'bx bxs-user-circle message-avatar';
    }

    messageDiv.appendChild(avatarIcon);
    messageDiv.appendChild(contentDiv);
    chatBox.appendChild(messageDiv);
    
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getReply(msg) {
    if (msg.includes("fever") || msg.includes("cold") || msg.includes("cough")) {
        return `
            🤒 <strong>Possible Viral / General Physician Case</strong> <br><br>
            💊 Suggested Medicine:<br>
            • Paracetamol<br>
            • Cetirizine<br><br>
            👨‍⚕️ Recommended Doctor:<br>
            Dr. A.K. MD (General Physician)<br>
            🏥 Near Medanta Hospital, Lucknow<br>
            📞 +91 96484 79766
        `;
    }

    if (msg.includes("headache") || msg.includes("brain") || msg.includes("migraine")) {
        return `
            🧠 <strong>Neurology Related Symptoms</strong> <br><br>
            👨‍⚕️ Recommended Doctor:<br>
            Neurology Team<br>
            🏥 Max Super Speciality Hospital, Gomti Nagar<br>
            📞 +91 5226780001
        `;
    }

    if (msg.includes("bone") || msg.includes("joint") || msg.includes("fracture")) {
        return `
            🦴 <strong>Orthopedic Related Problem</strong> <br><br>
            👨‍⚕️ Recommended Doctor:<br>
            Dr. C.P. Gupta (Orthopedic Specialist)<br>
            🏥 Adya Hospital, Gomti Nagar<br>
            📞 +91 93699 14059
        `;
    }

    if (msg.includes("heart") || msg.includes("chest pain")) {
        return `
            ❤️ <strong>Cardiology Emergency</strong> <br><br>
            👨‍⚕️ Recommended Doctor:<br>
            Cardiac Team<br>
            🏥 Chandan Hospital / Apollo Medics Lucknow<br>
            📞 +91 5226666666 <br>
            📞 +91 8069049763
        `;
    }

    if (msg.includes("kidney") || msg.includes("urine")) {
        return `
            🩺 <strong>Nephrology Case</strong> <br><br>
            👨‍⚕️ Recommended Doctor:<br>
            Kidney Specialist Team<br>
            🏥 Sahara / Medanta Lucknow<br>
            📞 +91 5224505050
        `;
    }

    return `
        🏥 <strong>Top Hospitals in Lucknow:</strong><br><br>
        1. Apollo Medics Hospital<br>
        📞 +91 8069049763<br><br>
        2. Medanta Hospital<br>
        📞 +91 5224505050<br><br>
        3. Max Super Speciality Hospital<br>
        📞 +91 5226780001<br><br>
        4. Shekhar Hospital<br>
        📞 +91 90890 83333<br><br>
        Tell symptoms for best doctor suggestion.
    `;
}

function bookAppointment() {
    let name = prompt("Enter Name");
    let doctor = prompt("Doctor Name");
    let date = prompt("Appointment Date");
    let time = prompt("Time");

    if (name && doctor && date && time) {
        addMessageToChat(`
            ✅ <strong>Appointment Booked</strong><br>
            👤 Patient: ${name}<br>
            👨‍⚕️ Doctor: ${doctor}<br>
            📅 Date: ${date}<br>
            ⏰ Time: ${time}
        `, "bot");
    }
}

function voiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice recognition not supported in this browser.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    
    // Add visual feedback (optional)
    const inputField = document.getElementById("user-input");
    inputField.placeholder = "Listening...";
    
    recognition.start();

    recognition.onresult = function(e) {
        inputField.value = e.results[0][0].transcript;
        inputField.placeholder = "Ask about symptoms, conditions, or care plans...";
        sendMessage();
    }
    
    recognition.onerror = function() {
        inputField.placeholder = "Ask about symptoms, conditions, or care plans...";
    }
}