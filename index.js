const WEBHOOK_URL = "https://discord.com/api/webhooks/1512089592310792315/Zm5k0JQ_Uw4lPdfEiOPghADzL82rF26HCgTED16cJFAQNeoPtkdXOoBgA4eneQewAS6m"

function formSubmit(event) {
    event.preventDefault();

    const properties = ["name", "email", "message"];
    const data = {};

    for (const property of properties) {
        data[property] = event.target[property].value;
    }

    const responseElement = document.getElementById("form-response");

    const embed = {
        title: "New message received",
        fields: [
            { name: "Name", value: data.name || "(none)", inline: true },
            { name: "Email", value: data.email || "(none)", inline: true },
        ],
        description: data.message,
        color: 0x72AEF5,
        timestamp: new Date().toISOString(),
    };

    fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            content: "<@438733159748599813>",
            embeds: [embed],
        }),
    })
        .then((response) => {
            if (!response.ok) {
                console.error("Failed to send message:", response.statusText);
                responseElement.textContent = "Failed to send message. Please try again later.";
                return;
            }
            responseElement.textContent = "Message sent successfully!";
            event.target.reset();
        })
        .catch((error) => {
            console.error("Error sending message:", error);
            responseElement.textContent = "An error occurred. Please try again later.";
        });
}

document
    .getElementById("contact-form")
    .addEventListener("submit", formSubmit);
