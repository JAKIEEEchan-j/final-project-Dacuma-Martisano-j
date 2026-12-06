
// ==========================================
// 🤝 STUDENT SERVICES DATA
// ==========================================

const services = [
    {
        id: 1,
        name: "Scholarship Assistance",
        icon: "🎓",
        description: "Information and assistance regarding available scholarships, grants, and financial aid programs."
    },
    {
        id: 2,
        name: "Guidance and Counseling",
        icon: "💬",
        description: "Provides personal, academic, and career guidance to help students with their concerns."
    },
    {
        id: 3,
        name: "Student Organization",
        icon: "👥",
        description: "Supports student organizations, leadership development, and campus activities."
    },
    {
        id: 4,
        name: "Health Services",
        icon: "🩺",
        description: "Provides basic health assistance and promotes student health and wellness."
    },
    {
        id: 5,
        name: "Library Services",
        icon: "📚",
        description: "Provides access to learning resources, references, and library facilities."
    },
    {
        id: 6,
        name: "Student Records Assistance",
        icon: "📄",
        description: "Assists students with academic records and related document requests."
    }
];


// ==========================================
// 🔗 GET HTML ELEMENTS
// ==========================================

const servicesList = document.getElementById("servicesList");
const serviceCount = document.getElementById("serviceCount");
const serviceSearch = document.getElementById("serviceSearch");
const clearSearch = document.getElementById("clearSearch");


// ==========================================
// 💾 SAVE SERVICES COUNT
// ==========================================

localStorage.setItem(
    "campusConnectServiceCount",
    services.length
);


// ==========================================
// 🎨 DISPLAY SERVICES
// ==========================================

function displayServices(serviceData) {

    servicesList.innerHTML = "";

    serviceCount.textContent =
        serviceData.length +
        (serviceData.length === 1 ? " Service" : " Services");

    if (serviceData.length === 0) {
        servicesList.innerHTML = `
            <p class="no-services">
                No student services found.
            </p>
        `;
        return;
    }

    serviceData.forEach(service => {

        const card = document.createElement("article");
        card.className = "service-card";

        const icon = document.createElement("div");
        icon.className = "service-icon";
        icon.textContent = service.icon;

        const title = document.createElement("h3");
        title.textContent = service.name;

        const description = document.createElement("p");
        description.textContent = service.description;

        card.appendChild(icon);
        card.appendChild(title);
        card.appendChild(description);

        servicesList.appendChild(card);
    });
}


// ==========================================
// 🔍 SEARCH SERVICES
// ==========================================

function searchServices() {

    const searchValue = serviceSearch.value
        .trim()
        .toLowerCase();

    const filteredServices = services.filter(service => {

        return (
            service.name.toLowerCase().includes(searchValue) ||
            service.description.toLowerCase().includes(searchValue)
        );

    });

    displayServices(filteredServices);
}


// ==========================================
// 🧹 CLEAR SEARCH
// ==========================================

clearSearch.addEventListener("click", () => {

    serviceSearch.value = "";

    displayServices(services);

});


// ==========================================
// ⌨️ SEARCH WHILE TYPING
// ==========================================

serviceSearch.addEventListener("input", searchServices);


// ==========================================
// 🚀 LOAD SERVICES
// ==========================================

displayServices(services);
