
// Get saved posts
function getAnnouncements() {
    try {
        return JSON.parse(localStorage.getItem("campusConnectAnnouncements")) || [];
    } catch {
        return [];
    }
}

function getEvents() {
    try {
        return JSON.parse(localStorage.getItem("campusConnectEvents")) || [];
    } catch {
        return [];
    }
}

// Save posts
function saveAnnouncements(data) {
    localStorage.setItem("campusConnectAnnouncements", JSON.stringify(data));
}

function saveEvents(data) {
    localStorage.setItem("campusConnectEvents", JSON.stringify(data));
}

// Get elements
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const logoutBtn = document.getElementById("logoutBtn");

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".admin-section");

const announcementForm = document.getElementById("announcementForm");
const eventForm = document.getElementById("eventForm");

const managePostsList = document.getElementById("managePostsList");


// 🍔 MOBILE SIDEBAR MENU
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openSidebar() {
    sidebar.classList.add("show");
    sidebarOverlay.classList.add("show");
    menuToggle.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
    sidebar.classList.remove("show");
    sidebarOverlay.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
    if (sidebar.classList.contains("show")) {
        closeSidebar();
    } else {
        openSidebar();
    }
});

// Close menu when clicking outside
sidebarOverlay.addEventListener("click", closeSidebar);

// Close menu after selecting a page
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        closeSidebar();
    });
});

// Close menu using Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeSidebar();
    }
});


// Navigate sections
navLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const target = link.dataset.section;

        navLinks.forEach(item => item.classList.remove("active"));
        sections.forEach(section => section.classList.remove("active"));

        link.classList.add("active");
        document.getElementById(target).classList.add("active");

        sidebar.classList.remove("show");

        if (target === "manage") {
            displayPosts();
        }

        if (target === "dashboard") {
            updateDashboard();
        }
    });
});

// Logout admin
logoutBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to logout?")) {
        window.location.href = "admin-login.html";
    }
});

// 🆔 Create unique post ID
function createPostId() {
    return Date.now().toString() + Math.random().toString(36).slice(2);
}

// 📅 Validate event schedule
function validateEventSchedule(startDate, endDate, startTime, endTime) {
    if (endDate < startDate) {
        alert("End date cannot be earlier than start date.");
        return false;
    }

    if (startDate === endDate && endTime <= startTime) {
        alert("End time must be later than start time.");
        return false;
    }

    return true;
}


// Publish announcement
announcementForm.addEventListener("submit", event => {
    event.preventDefault();

    const announcement = {
        id: createPostId(),
        title: document.getElementById("announcementTitle").value.trim(),
        office: document.getElementById("announcementOffice").value.trim(),
        category: document.getElementById("announcementCategory").value,
        date: document.getElementById("announcementDate").value,
        description: document.getElementById("announcementDescription").value.trim(),
        postedAt: new Date().toISOString()
    };

    const announcements = getAnnouncements();

    announcements.unshift(announcement);

    saveAnnouncements(announcements);

    announcementForm.reset();

    alert("Announcement published successfully!");

    updateDashboard();
});


 // 📅 PUBLISH EVENT
eventForm.addEventListener("submit", event => {
    event.preventDefault();

    const startDate = document.getElementById("eventStartDate").value;
    const endDate = document.getElementById("eventEndDate").value;
    const startTime = document.getElementById("eventStartTime").value;
    const endTime = document.getElementById("eventEndTime").value;

    // Validate event schedule
    if (!validateEventSchedule(startDate, endDate, startTime, endTime)) {
        return;
    }

    const newEvent = {
        id: createPostId(),
        title: document.getElementById("eventTitle").value.trim(),
        organizer: document.getElementById("eventOrganizer").value.trim(),
        startDate: startDate,
        endDate: endDate,
        startTime: startTime,
        endTime: endTime,
        location: document.getElementById("eventLocation").value.trim(),
        description: document.getElementById("eventDescription").value.trim(),
        postedAt: new Date().toISOString()
    };

    const events = getEvents();

    events.unshift(newEvent);

    saveEvents(events);

    eventForm.reset();

    alert("Event published successfully!");

    updateDashboard();
});


// 📊 UPDATE DASHBOARD STATISTICS
function updateDashboard() {
    const announcements = getAnnouncements();
    const events = getEvents();

    // 📢 Active Announcements
    document.getElementById("announcementCount").textContent =
        announcements.length;

  
// 📅 Events This Month
const today = new Date();
const currentMonth = today.getMonth();
const currentYear = today.getFullYear();

const eventsThisMonth = events.filter(event => {
    const start = event.startDate || event.date;
    const end = event.endDate || start;

    if (!start || !end) return false;

    const eventStart = new Date(start + "T00:00:00");
    const eventEnd = new Date(end + "T00:00:00");

    if (isNaN(eventStart.getTime()) || isNaN(eventEnd.getTime())) {
        return false;
    }

    const monthStart = new Date(currentYear, currentMonth, 1);
    const monthEnd = new Date(currentYear, currentMonth + 1, 0);

    return eventStart <= monthEnd && eventEnd >= monthStart;
});

document.getElementById("eventCount").textContent =
    eventsThisMonth.length;


    // 🏛️ Offices Listed
    const officeCount =
        Number(localStorage.getItem("campusConnectOfficeCount"));

    document.getElementById("officesListedCount").textContent =
        officeCount || 46;

    // 🤝 Student Services
    const serviceCount =
        Number(localStorage.getItem("campusConnectServiceCount"));

    document.getElementById("servicesCount").textContent =
        serviceCount || 6;
}

// Create post card
function createPostCard(type, post, details) {
    const card = document.createElement("div");
    card.className = "manage-post-card";

    const badge = document.createElement("span");
    badge.textContent = type;

    const title = document.createElement("h3");
    title.textContent = post.title;

    card.appendChild(badge);
    card.appendChild(title);

    details.forEach(detail => {
        const paragraph = document.createElement("p");
        paragraph.textContent = detail;
        card.appendChild(paragraph);
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-post-btn";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.id = post.id;
    deleteButton.dataset.type = type.toLowerCase();

    card.appendChild(deleteButton);

    return card;
}

// Display published posts
function displayPosts() {
    const announcements = getAnnouncements();
    const events = getEvents();

    managePostsList.innerHTML = "";

    if (announcements.length === 0 && events.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No published posts yet.";

        managePostsList.appendChild(message);
        return;
    }

    announcements.forEach(post => {
        const card = createPostCard("Announcement", post, [
            post.category,
            post.date,
            post.description
        ]);

        managePostsList.appendChild(card);
    });

 
events.forEach(post => {
    const formatDate = date => {
        if (!date) return "Not specified";

        return new Date(date + "T00:00:00").toLocaleDateString("en-PH", {
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Manila"
        });
    };

    const formatTime = time => {
        if (!time) return "Not specified";

        const [hour, minute] = time.split(":");

        return new Date(2000, 0, 1, hour, minute)
            .toLocaleTimeString("en-PH", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true
            });
    };

    const postedTime = post.postedAt
        ? new Date(post.postedAt).toLocaleString("en-PH", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Asia/Manila"
        })
        : "Unavailable";

    const card = createPostCard("Event", post, [
        "Organizer: " + post.organizer,
        "Start Date: " + formatDate(post.startDate || post.date),
        "End Date: " + formatDate(post.endDate || post.startDate || post.date),
        "Start Time: " + formatTime(post.startTime || post.time),
        "End Time: " + formatTime(post.endTime),
        "Location: " + post.location,
        "Posted: " + postedTime,
        post.description
    ]);

    managePostsList.appendChild(card);
});

}

// Delete published posts
managePostsList.addEventListener("click", event => {
    const button = event.target.closest(".delete-post-btn");

    if (!button) return;

    if (!confirm("Are you sure you want to delete this post?")) {
        return;
    }

    const id = button.dataset.id;
    const type = button.dataset.type;

    if (type === "announcement") {
        const announcements = getAnnouncements()
            .filter(post => post.id !== id);

        saveAnnouncements(announcements);
    }

    if (type === "event") {
        const events = getEvents()
            .filter(post => post.id !== id);

        saveEvents(events);
    }

    displayPosts();
    updateDashboard();

    alert("Post deleted successfully!");
});

// Load dashboard data
updateDashboard();
