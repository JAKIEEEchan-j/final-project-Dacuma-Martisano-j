
// ==========================================
// 📊 GET SAVED DATA FROM ADMIN DASHBOARD
// ==========================================

function getSavedData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
}

// 🟦 GET ALL ANNOUNCEMENTS AND EVENTS
function getAnnouncements() {
    return getCampusAllAnnouncements();
}

function getEvents() {
    return getCampusAllEvents();
}


// ==========================================
// 📅 COUNT EVENTS THIS MONTH
// ==========================================
function countEventsThisMonth() {
    const today = new Date();
    const month = today.getMonth();
    const year = today.getFullYear();

    return getEvents().filter(function (event) {
        const start = new Date(event.startDate + "T00:00:00");
        const end = new Date(event.endDate + "T00:00:00");

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return false;
        }

        const monthStart = new Date(year, month, 1);
        const monthEnd = new Date(year, month + 1, 0);

        return start <= monthEnd && end >= monthStart;
    }).length;
}


// ==========================================
// 📅 GET NEXT UPCOMING EVENT
// ==========================================
function getNextEvent() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return getEvents()
        .filter(function (event) {
            const endDate = new Date(event.endDate + "T00:00:00");

            return !isNaN(endDate.getTime()) && endDate >= today;
        })
        .sort(function (a, b) {
            return new Date(a.startDate + "T00:00:00") -
                   new Date(b.startDate + "T00:00:00");
        })[0];
}


// ==========================================
// 🎨 DISPLAY NEXT EVENT
// ==========================================

// 🟪 DISPLAY NEXT EVENT
function showNextEvent() {
    const next = getNextEvent();

    const monthElement = document.getElementById("eventMonth");
    const dayElement = document.getElementById("eventDay");
    const titleElement = document.getElementById("eventTitle");
    const placeElement = document.getElementById("eventPlace");

    if (!monthElement || !dayElement || !titleElement || !placeElement) {
        return;
    }

    if (!next) {
        monthElement.textContent = "--";
        dayElement.textContent = "--";
        titleElement.textContent = "No upcoming events";
        placeElement.textContent = "";
        return;
    }

    const date = new Date(next.startDate + "T00:00:00");

    monthElement.textContent = date.toLocaleDateString("en-US", {
        month: "short"
    }).toUpperCase();

    dayElement.textContent = date.getDate();

    titleElement.textContent = next.title;

    let time = next.startTime || "";

    if (time.includes(":")) {
        const [hours, minutes] = time.split(":");
        const formattedTime = new Date();

        formattedTime.setHours(Number(hours), Number(minutes), 0, 0);

        time = formattedTime.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit"
        });
    }

    placeElement.textContent =
        "📍 " + next.location +
        (time ? " · " + time : "");
}


// ==========================================
// 🔢 COUNT-UP ANIMATION
// ==========================================

function countUp(elementId, target) {
    const element = document.getElementById(elementId);

    if (!element) return;

    let current = 0;

    const step = Math.max(1, Math.ceil(target / 25));

    element.textContent = 0;

    const timer = setInterval(() => {
        current += step;

        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        element.textContent = current;
    }, 40);
}


// ==========================================
// 📊 UPDATE STUDENT DASHBOARD
// ==========================================

function updateStudentDashboard() {

    // Active Announcements
    const announcements = getAnnouncements();

    // Events This Month
    const eventsThisMonth = countEventsThisMonth();

    // Offices Listed
    const offices = Number(
        localStorage.getItem("campusConnectOfficeCount")
    ) || 46;

    const services = Number(
    localStorage.getItem("campusConnectServiceCount")
) || 6;

    // Display all four statistics
    countUp("statAnnouncements", announcements.length);
    countUp("statEvents", eventsThisMonth);
    countUp("statOffices", offices);
    countUp("statServices", services);

    // Display next upcoming event
    showNextEvent();
}


// ==========================================
// 🚀 RUN WHEN PAGE LOADS
// ==========================================

updateStudentDashboard();
