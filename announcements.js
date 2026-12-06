
// 🟦 GET SAVED ANNOUNCEMENTS FROM ADMIN
function getAnnouncements() {
    try {
        return JSON.parse(
            localStorage.getItem("campusConnectAnnouncements")
        ) || [];
    } catch (error) {
        return [];
    }
}

// 🟨 SAMPLE ANNOUNCEMENTS
const sampleAnnouncements = [
    {
        category: "OFFICE OF THE REGISTRAR",
        title: "Enrollment Schedule for Second Semester",
        description: "Students are advised to check the official enrollment schedule for the upcoming second semester. Please prepare all required documents before enrollment.",
        date: "December 5, 2026"
    },
    {
        category: "ACADEMICS",
        title: "Suspension of Classes",
        description: "Please be informed that classes may be suspended due to unfavorable weather conditions. Kindly wait for official announcements from the college.",
        date: "December 4, 2026"
    },
    {
        category: "STUDENT AFFAIRS",
        title: "Upcoming Campus Intramurals",
        description: "Get ready for our upcoming campus intramurals! Students are encouraged to participate and support their respective teams.",
        date: "December 3, 2026"
    },
    {
        category: "SCHOLARSHIP",
        title: "Scholarship Application",
        description: "Qualified students may visit the scholarship office for information regarding available scholarship opportunities and application requirements.",
        date: "December 2, 2026"
    },
    {
        category: "LIBRARY",
        title: "Library Schedule Advisory",
        description: "Please be guided by the updated library operating schedule. Students are encouraged to observe library rules and regulations.",
        date: "December 1, 2026"
    },
    {
        category: "GENERAL",
        title: "Important Campus Advisory",
        description: "All students are reminded to regularly check CampusConnect for important updates, announcements, and college activities.",
        date: "November 30, 2026"
    }
];

// 🟩 COMBINE ADMIN POSTS AND SAMPLE POSTS
function getAllAnnouncements() {
    const adminAnnouncements = getAnnouncements();

    const formattedAdminPosts = adminAnnouncements.map(function (post) {
        return {
            ...post,
            category: post.office || post.category || "GENERAL"
        };
    });

    return [...formattedAdminPosts, ...sampleAnnouncements];
}

// 🟦 DISPLAY ANNOUNCEMENTS
function displayAnnouncements(list) {
    const announcementList = document.getElementById("announcementList");
    const noAnnouncements = document.getElementById("noAnnouncements");

    announcementList.innerHTML = "";

    if (list.length === 0) {
        noAnnouncements.hidden = false;
        return;
    }

    noAnnouncements.hidden = true;

    list.forEach(function (announcement) {
        const card = document.createElement("article");
        card.className = "announcement-card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");

        const category = document.createElement("span");
        category.className = "announcement-category";
        category.textContent = announcement.category;

        const title = document.createElement("h2");
        title.textContent = announcement.title;

        const description = document.createElement("p");
        description.textContent = announcement.description;

        const date = document.createElement("span");
        date.className = "announcement-date";
        date.textContent = "📅 " + announcement.date;

        // 🟨 OPEN ANNOUNCEMENT DETAILS
        function openDetails() {
            document.getElementById("modalCategory").textContent = announcement.category;
            document.getElementById("modalTitle").textContent = announcement.title;
            document.getElementById("modalDate").textContent = "📅 " + announcement.date;
            document.getElementById("modalDescription").textContent = announcement.description;

            document.getElementById("announcementModal").classList.add("show");
        }

        card.addEventListener("click", openDetails);

        card.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openDetails();
            }
        });

        card.appendChild(category);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(date);

        announcementList.appendChild(card);
    });
}

// 🟥 CLOSE ANNOUNCEMENT MODAL
const announcementModal = document.getElementById("announcementModal");

document.getElementById("closeAnnouncementModal").addEventListener("click", function () {
    announcementModal.classList.remove("show");
});

document.getElementById("closeModalBtn").addEventListener("click", function () {
    announcementModal.classList.remove("show");
});

announcementModal.addEventListener("click", function (event) {
    if (event.target === announcementModal) {
        announcementModal.classList.remove("show");
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        announcementModal.classList.remove("show");
    }
});

// 🟦 SEARCH ANNOUNCEMENTS
const announcementSearch = document.getElementById("announcementSearch");

announcementSearch.addEventListener("input", function () {
    const searchText = announcementSearch.value.toLowerCase().trim();

    const allAnnouncements = getAllAnnouncements();

    const filteredAnnouncements = allAnnouncements.filter(function (announcement) {
        return (
            announcement.title.toLowerCase().includes(searchText) ||
            announcement.description.toLowerCase().includes(searchText) ||
            announcement.category.toLowerCase().includes(searchText)
        );
    });

    displayAnnouncements(filteredAnnouncements);
});

// 🟩 LOAD ANNOUNCEMENTS
displayAnnouncements(getAllAnnouncements());
