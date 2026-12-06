
// 🟦 GET SAVED DATA FROM ADMIN DASHBOARD
function getHomeData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        return [];
    }
}


// 🟪 CONVERT DATE INTO DATE OBJECT
function parseHomeDate(dateText) {
    if (!dateText) return new Date(NaN);

    // Handles dates from HTML date inputs
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateText)) {
        return new Date(dateText + "T00:00:00");
    }

    return new Date(dateText);
}

// 🟨 FORMAT DATE FOR HOMEPAGE
function formatHomeDate(dateText) {
    const date = parseHomeDate(dateText);

    if (isNaN(date.getTime())) {
        return "Date to be announced";
    }

    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}

// 🟨 FORMAT EVENT TIME
function formatHomeTime(timeText) {
    if (!timeText) return "Time to be announced";

    const parts = timeText.split(":");

    if (parts.length < 2) return timeText;

    const date = new Date();
    date.setHours(Number(parts[0]), Number(parts[1]), 0, 0);

    return date.toLocaleTimeString("en-PH", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });
}


// 🟦 GET HOMEPAGE ANNOUNCEMENTS
function getHomeAnnouncements() {
    return getCampusAllAnnouncements();
}


// 🟩 GET UPCOMING HOMEPAGE EVENTS
function getHomeEvents() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return getCampusAllEvents()
        .filter(function (event) {
            const endDate = parseHomeDate(event.endDate);

            return !isNaN(endDate.getTime()) && endDate >= today;
        })
        .sort(function (a, b) {
            return parseHomeDate(a.startDate) - parseHomeDate(b.startDate);
        })
        .slice(0, 3);
}


// 🟦 DISPLAY LATEST ANNOUNCEMENTS
function displayHomeAnnouncements() {
    const container = document.getElementById("homeAnnouncements");

    if (!container) return;

    container.innerHTML = "";

    const announcements = getHomeAnnouncements()
        .sort(function (a, b) {
            return parseHomeDate(b.date) - parseHomeDate(a.date);
        })
        .slice(0, 3);

    announcements.forEach(function (announcement) {
        const card = document.createElement("article");
        card.className = "home-announcement-card";

        const category = document.createElement("span");
        category.className = "announcement-category";
        category.textContent = announcement.category;

        const title = document.createElement("h3");
        title.textContent = announcement.title;

        const description = document.createElement("p");
        description.textContent = announcement.description;

        const date = document.createElement("span");
        date.className = "home-announcement-date";
        date.textContent = "📅 " + formatHomeDate(announcement.date);

        card.append(category, title, description, date);
        container.appendChild(card);
    });
}


// 🟪 DISPLAY UPCOMING EVENTS
function displayHomeEvents() {
    const container = document.getElementById("homeEvents");

    if (!container) return;

    container.innerHTML = "";

    const events = getHomeEvents();

    if (events.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "no-home-events";
        emptyMessage.textContent = "No upcoming events at the moment.";

        container.appendChild(emptyMessage);
        return;
    }

    events.forEach(function (event) {
        const card = document.createElement("article");
        card.className = "home-event-card";

        const image = document.createElement("div");
        image.className = "home-event-image";
        image.textContent = event.icon || "📅";

        const info = document.createElement("div");
        info.className = "home-event-info";

        const title = document.createElement("h3");
        title.textContent = event.title || "Untitled Event";

        const description = document.createElement("p");
        description.textContent =
            event.description || "No description available.";

        const date = document.createElement("span");
        date.className = "home-event-date";

        const dateLabel = event.startDate === event.endDate
            ? formatHomeDate(event.startDate)
            : formatHomeDate(event.startDate) +
              " – " +
              formatHomeDate(event.endDate);

        date.textContent = "📅 " + dateLabel;

        const time = document.createElement("span");
        time.className = "home-event-time";

        const startTime = formatHomeTime(event.startTime);

        time.textContent = event.endTime
            ? "🕒 " + startTime + " – " + formatHomeTime(event.endTime)
            : "🕒 " + startTime;

        const location = document.createElement("span");
        location.className = "home-event-location";
        location.textContent = "📍 " + event.location;

        info.append(title, description, date, time, location);
        card.append(image, info);

        container.appendChild(card);
    });
}


// 🟩 LOAD HOMEPAGE CONTENT
function loadHomepageContent() {
    displayHomeAnnouncements();
    displayHomeEvents();
}

loadHomepageContent();
