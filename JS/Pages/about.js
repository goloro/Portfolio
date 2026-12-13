// CONSTANTS
const timelineContainer = document.getElementById("timeline-container");
const softSkillsGrid = document.getElementById("softSkills-grid");
const technologiesGrid = document.getElementById("technologies-grid");
const certificatesGrid = document.getElementById("certificates-grid");

// UTILS
/**
 * Returns the SVG icon string based on the type of experience.
 * @param {string} type - "Studies" or "Work"
 * @returns {string} The SVG string.
 */
const getIcon = (type) => {
    if (type === "Studies") {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                    <path fill="currentColor"
                        d="M16 6.28a1.23 1.23 0 0 0-.62-1.07l-6.74-4a1.27 1.27 0 0 0-1.28 0l-6.75 4a1.25 1.25 0 0 0 0 2.15l1.92 1.12v2.81a1.28 1.28 0 0 0 .62 1.09l4.25 2.45a1.28 1.28 0 0 0 1.24 0l4.25-2.45a1.28 1.28 0 0 0 .62-1.09V8.45l1.24-.73v2.72H16zm-3.73 5L8 13.74l-4.22-2.45V9.22l3.58 2.13a1.29 1.29 0 0 0 1.28 0l3.62-2.16zM8 10.27l-6.75-4L8 2.26l6.75 4z" />
                </svg>`;
    } else {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path fill="currentColor" fill-rule="evenodd"
                        d="M14 6V4h-4v2zM4 8v11h16V8zm16-2c1.11 0 2 .89 2 2v11c0 1.11-.89 2-2 2H4c-1.11 0-2-.89-2-2l.01-11c0-1.11.88-2 1.99-2h4V4c0-1.11.89-2 2-2h4c1.11 0 2 .89 2 2v2z" />
                </svg>`;
    }
};

const TROPHY_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
</svg>`;

function ensureDiplomaModal() {
    let modal = document.getElementById("diploma-modal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "diploma-modal";
    modal.className = "diploma-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "diploma-modal-title");
    modal.innerHTML = `
        <div class="diploma-modal-dialog">
            <button type="button" class="diploma-modal-close" aria-label="Close diploma preview">&times;</button>
            <img src="" alt="" class="diploma-modal-image">
            <div class="diploma-modal-caption">
                <h3 id="diploma-modal-title"></h3>
                <p id="diploma-modal-subtitle"></p>
            </div>
        </div>
    `;

    const closeModal = () => {
        modal.classList.remove("open");
        document.body.classList.remove("no-scroll");
    };

    modal.querySelector(".diploma-modal-close").addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });

    document.body.appendChild(modal);
    return modal;
}

function openDiplomaModal(award) {
    const modal = ensureDiplomaModal();
    const img = modal.querySelector(".diploma-modal-image");
    img.src = award.image;
    img.alt = `${award.title} Diploma`;
    modal.querySelector("#diploma-modal-title").textContent = award.title;
    modal.querySelector("#diploma-modal-subtitle").textContent = award.subtitle || "";

    modal.classList.add("open");
    document.body.classList.add("no-scroll");
}

// FUNCTIONS
async function loadTrajectory() {
    const experience = await getExperience(); // from dataLoader.js
    if (!experience) return;

    // Clear existing static content
    timelineContainer.innerHTML = "";

    experience.forEach((item) => {
        const timelineItem = document.createElement("div");
        // Maintain left/right alternation style or use the 'side' property if strict
        // The JSON has a 'side' property, let's use it.
        timelineItem.className = `timeline-item ${item.side}`;

        const awardHtml = item.award
            ? `
                <button type="button" class="timeline-award" aria-label="View ${item.award.title} diploma">
                    <div class="timeline-award-info">
                        <span class="timeline-award-badge">${TROPHY_ICON} Academic Award</span>
                        <strong class="timeline-award-title">${item.award.title}</strong>
                        <span class="timeline-award-subtitle">${item.award.subtitle}</span>
                    </div>
                    <div class="timeline-award-thumb">
                        <img src="${item.award.image}" alt="${item.award.title} Diploma">
                    </div>
                </button>
            `
            : "";

        timelineItem.innerHTML = `
            <div class="timeline-icon">
                ${getIcon(item.type)}
            </div>
            <div class="timeline-content">
                <span class="date">${item.date}</span>
                <img src="${item.logo}" alt="${item.company} Logo" class="timeline-logo">
                <h3>${item.role}</h3>
                <h4>${item.company}</h4>
                <p>${item.description}</p>
                ${awardHtml}
            </div>
        `;

        if (item.award) {
            const awardButton = timelineItem.querySelector(".timeline-award");
            awardButton.addEventListener("click", () => openDiplomaModal(item.award));
        }

        timelineContainer.appendChild(timelineItem);
    });
}

async function loadSkills() {
    const skills = await getSkills();
    if (!skills) return;

    // Helper to render items into a grid container
    const renderItems = (items, container) => {
        container.innerHTML = ""; // Clear existing content
        items.forEach(skill => {
            const card = document.createElement("div");
            card.className = "skill-card";
            card.innerHTML = `
                <div class="skill-icon">${skill.icon}</div>
                <h4>${skill.name}</h4>
                <p>${skill.description}</p>
            `;
            container.appendChild(card);
        });
    };

    if (skills.softSkills && softSkillsGrid) {
        renderItems(skills.softSkills, softSkillsGrid);
    }
    if (skills.technologies && technologiesGrid) {
        renderItems(skills.technologies, technologiesGrid);
    }
}

async function loadCertificates() {
    const certificates = await getCertificates();
    if (!certificates || !certificatesGrid) return;

    certificatesGrid.innerHTML = "";

    certificates.forEach(cert => {
        const card = document.createElement("div");
        card.className = "certificate-card";
        
        // Handle missing images gracefully
        const imageHtml = cert.image 
            ? `<div class="cert-image"><img src="${cert.image}" alt="${cert.title} Logo"></div>`
            : "";

        card.innerHTML = `
            ${imageHtml}
            <div class="cert-content">
                <h3>${cert.title}</h3>
                <h4>${cert.issuer}</h4>
                <span class="cert-date">${cert.date}</span>
                <a href="${cert.url}" target="_blank" class="cert-link">View Credential</a>
            </div>
        `;
        certificatesGrid.appendChild(card);
    });
}

// INIT
loadTrajectory();
loadSkills();
loadCertificates();
