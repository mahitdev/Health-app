// Add event listener for the 'Enter' key on the input field
document.getElementById("user-input").addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Prevent form submission
        sendMessage();
    }
});

async function sendMessage() {
    const inputField = document.getElementById("user-input");
    const messageText = inputField.value.trim();

    if (!messageText) return;

    const chatBox = document.getElementById("chat-box");

    // Create and append the user's message
    const userMessageDiv = createMessageElement(messageText, "user");
    chatBox.appendChild(userMessageDiv);
    
    // Clear the input and scroll to the bottom
    inputField.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const res = await fetch("/.netlify/functions/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: messageText })
        });

        if (!res.ok) {
           throw new Error(`Server error: ${res.status}`);
        }

        const data = await res.json();
        
        // Create and append the bot's reply
        const botMessageDiv = createMessageElement(data.reply, "bot");
        chatBox.appendChild(botMessageDiv);

    } catch (err) {
        console.error("Fetch Error:", err);
        const errorMessageDiv = createMessageElement("Sorry, I'm having trouble connecting. Please try again later.", "bot");
        chatBox.appendChild(errorMessageDiv);
    }
    
    // Scroll to the latest message
    chatBox.scrollTop = chatBox.scrollHeight;
}

function createMessageElement(text, type) {
    const messageDiv = document.createElement("div");
    const contentDiv = document.createElement("div");
    const avatarIcon = document.createElement("i");
    
    messageDiv.className = `message ${type}-message`;
    contentDiv.className = "message-content";
    contentDiv.textContent = text;
    
    if (type === 'bot') {
        avatarIcon.className = 'bx bxs-bot message-avatar';
    } else {
        avatarIcon.className = 'bx bxs-user-circle message-avatar';
    }

    messageDiv.appendChild(avatarIcon);
    messageDiv.appendChild(contentDiv);

    return messageDiv;
}