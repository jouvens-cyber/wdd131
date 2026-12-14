const incidents = [
    {
        id: "phishing",
        title: "Phishing Email",
        category: "email",
        categoryName: "Email",
        description:
            "A phishing email tries to make you click a link, open a file, or give away private information.",
        image: "images/incident-guide-logo.png",
        imageAlt: "Cybersecurity shield representing a phishing email",
        warningSigns: [
            "The sender's email address looks unfamiliar.",
            "The message asks you to act immediately.",
            "The email contains an unexpected link or attachment.",
            "The sender asks for a password or private information."
        ],
        steps: [
            "Do not click any links or open attachments.",
            "Check the sender's email address carefully.",
            "Report the email as phishing.",
            "Delete the email after reporting it.",
            "Change your password if you entered information."
        ]
    },
    {
        id: "malware",
        title: "Possible Malware",
        category: "device",
        categoryName: "Device",
        description:
            "Malware is harmful software that may damage your device or steal information.",
        image: "images/incident-guide-logo.png",
        imageAlt: "Cybersecurity shield representing malware protection",
        warningSigns: [
            "The device suddenly becomes very slow.",
            "Unexpected pop-ups appear on the screen.",
            "Programs open without your permission.",
            "The device crashes more than usual."
        ],
        steps: [
            "Disconnect the device from the internet.",
            "Stop entering passwords on the device.",
            "Run a scan with trusted security software.",
            "Remove anything identified as harmful.",
            "Contact IT support if it is a school or work device."
        ]
    },
    {
        id: "suspicious-login",
        title: "Suspicious Login",
        category: "account",
        categoryName: "Account",
        description:
            "A suspicious login happens when someone may have accessed your account without permission.",
        image: "images/incident-guide-logo.png",
        imageAlt: "Cybersecurity shield representing account protection",
        warningSigns: [
            "You receive a login alert you do not recognize.",
            "Your password was changed without your permission.",
            "Messages were sent from your account without you.",
            "Your account settings were changed."
        ],
        steps: [
            "Open the official website or app directly.",
            "Change your password immediately.",
            "Sign out of devices you do not recognize.",
            "Check your recovery email and phone number.",
            "Turn on multi-factor authentication."
        ]
    },
    {
        id: "lost-device",
        title: "Lost Device",
        category: "device",
        categoryName: "Device",
        description:
            "A lost phone, tablet, or computer may give someone access to your accounts and information.",
        image: "images/incident-guide-logo.png",
        imageAlt: "Cybersecurity shield representing a protected device",
        warningSigns: [
            "The device is not in its expected location.",
            "The device location shows unfamiliar movement.",
            "You receive account alerts after losing the device.",
            "The device contains school or work information."
        ],
        steps: [
            "Use the device's location service to find it.",
            "Lock the device remotely if possible.",
            "Change important account passwords.",
            "Contact your phone carrier, school, or workplace.",
            "Erase the device remotely if it cannot be recovered."
        ]
    }
];

const incidentGrid = document.querySelector("#incident-grid");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const resultsMessage = document.querySelector("#results-message");

const incidentModal = document.querySelector("#incident-modal");
const closeModalButton = document.querySelector("#close-modal");
const modalImage = document.querySelector("#modal-image");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const modalWarnings = document.querySelector("#modal-warnings");
const modalSteps = document.querySelector("#modal-steps");

const currentYear = document.querySelector("#current-year");

function createIncidentCard(incident) {
    const card = document.createElement("article");

    card.classList.add("incident-card");

    card.innerHTML = `
        <p class="category">${incident.categoryName}</p>
        <h3>${incident.title}</h3>
        <p>${incident.description}</p>
        <button
            class="incident-button"
            type="button"
            data-id="${incident.id}"
        >
            View Response Steps
        </button>
    `;

    const button = card.querySelector(".incident-button");

    button.addEventListener("click", () => {
        openIncidentModal(incident.id);
    });

    return card;
}

function displayIncidents(incidentList) {
    incidentGrid.innerHTML = ``;

    if (incidentList.length === 0) {
        resultsMessage.textContent =
            "No incidents match your search.";

        return;
    }

    const incidentWord =
        incidentList.length === 1 ? "incident" : "incidents";

    resultsMessage.textContent =
        `${incidentList.length} ${incidentWord} found.`;

    incidentList.forEach((incident) => {
        const card = createIncidentCard(incident);
        incidentGrid.appendChild(card);
    });
}

function filterIncidents() {
    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categorySelect.value;

    const filteredIncidents = incidents.filter((incident) => {
        const titleMatches = incident.title
            .toLowerCase()
            .includes(searchText);

        const descriptionMatches = incident.description
            .toLowerCase()
            .includes(searchText);

        const categoryMatches =
            selectedCategory === "all" ||
            incident.category === selectedCategory;

        return (
            (titleMatches || descriptionMatches) &&
            categoryMatches
        );
    });

    displayIncidents(filteredIncidents);
}

function createListItems(items) {
    return items
        .map((item) => `<li>${item}</li>`)
        .join(``);
}

function openIncidentModal(incidentId) {
    const selectedIncident = incidents.find(
        (incident) => incident.id === incidentId
    );

    if (!selectedIncident) {
        return;
    }

    modalImage.src = selectedIncident.image;
    modalImage.alt = selectedIncident.imageAlt;
    modalCategory.textContent = selectedIncident.categoryName;
    modalTitle.textContent = selectedIncident.title;
    modalDescription.textContent =
        selectedIncident.description;

    modalWarnings.innerHTML =
        createListItems(selectedIncident.warningSigns);

    modalSteps.innerHTML =
        createListItems(selectedIncident.steps);

    localStorage.setItem(
        "lastViewedIncident",
        selectedIncident.id
    );

    incidentModal.showModal();
}

function closeIncidentModal() {
    incidentModal.close();
}

searchInput.addEventListener("input", filterIncidents);

categorySelect.addEventListener(
    "change",
    filterIncidents
);

closeModalButton.addEventListener(
    "click",
    closeIncidentModal
);

incidentModal.addEventListener("click", (event) => {
    if (event.target === incidentModal) {
        closeIncidentModal();
    }
});

currentYear.textContent =
    `${new Date().getFullYear()}`;

displayIncidents(incidents);