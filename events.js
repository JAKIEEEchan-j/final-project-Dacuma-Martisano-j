
// 🟦 GET ADMIN AND DEMO EVENTS
function getEvents() {
    return getCampusAllEvents();
}

// 🟨 PAGE ELEMENTS
const eventList = document.getElementById("eventList");
const noEvents = document.getElementById("noEvents");
const eventSearch = document.getElementById("eventSearch");

// 🟪 MODAL ELEMENTS
const eventModal = document.getElementById("eventModal");
const modalTitle = document.getElementById("modalTitle");
const modalOrganizer = document.getElementById("modalOrganizer");
const modalStartDate = document.getElementById("modalStartDate");
const modalEndDate = document.getElementById("modalEndDate");
const modalStartTime = document.getElementById("modalStartTime");
const modalEndTime = document.getElementById("modalEndTime");
const modalPlace = document.getElementById("modalPlace");
const modalPostedAt = document.getElementById("modalPostedAt");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");

// 🟩 GET TODAY'S DATE
const todayStart = new Date();
todayStart.setHours(0, 0, 0, 0);

// 🟦 NORMALIZE EVENT DATA
function formatEvents(list) {
    return list.map(function (event) {
        const startDate = event.startDate || event.date || "";
        const endDate = event.endDate || startDate;

        return {
            ...event,
            startDate,
            endDate,
            startTime: event.startTime || event.time || "",
            endTime: event.endTime || "",
            location: event.location || event.place || "Location to be announced",
            organizer: event.organizer || "Not specified",
            description: event.description || "No description available."
        };
    });
}

// 🟨 CONVERT DATE TEXT INTO DATE OBJECT
function toDate(dateText) {
    if (!dateText) return null;

    const date = new Date(dateText + "T00:00:00");

    return Number.isNaN(date.getTime()) ? null : date;
}

// 🟩 FORMAT DATE
function formatDate(dateText, options = {}) {
    const date = toDate(dateText);

    if (!date) return "Date to be announced";

    return date.toLocaleDateString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Manila",
        ...options
    });
}

// 🟦 FORMAT TIME
function formatTime(timeText) {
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

// 🟪 FORMAT TIME RANGE
function formatTimeRange(event) {
    const start = formatTime(event.startTime);

    if (!event.endTime) return start;

    return start + " – " + formatTime(event.endTime);
}

// 🟨 GET EVENT STATUS
function getEventStatus(event) {
    const start = toDate(event.startDate);
    const end = toDate(event.endDate);

    if (!start || !end) return "upcoming";

    if (todayStart < start) return "upcoming";
    if (todayStart > end) return "past";

    return "ongoing";
}

// 🟩 SORT EVENTS
function sortEvents(list) {
    const priority = {
        ongoing: 1,
        upcoming: 2,
        past: 3
    };

    return [...list].sort(function (a, b) {
        const statusA = getEventStatus(a);
        const statusB = getEventStatus(b);

        if (priority[statusA] !== priority[statusB]) {
            return priority[statusA] - priority[statusB];
        }

        const dateA = toDate(a.startDate);
        const dateB = toDate(b.startDate);

        if (!dateA) return 1;
        if (!dateB) return -1;

        if (statusA === "past") {
            return dateB - dateA;
        }

        return dateA - dateB;
    });
}

// 🟦 CREATE EVENT DATE BOX
function createDateBox(dateText) {
    const box = document.createElement("span");
    box.className = "event-date";

    const date = toDate(dateText);

    if (!date) {
        box.textContent = "TBA";
        return box;
    }

    const month = document.createElement("span");
    month.textContent = date.toLocaleDateString("en-PH", {
        month: "short",
        timeZone: "Asia/Manila"
    }).toUpperCase();

    const day = document.createElement("strong");
    day.textContent = date.getDate();

    box.append(month, day);

    return box;
}

// 🟨 CREATE EVENT CARD
function createEventCard(event) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "event-card";
    card.setAttribute("aria-haspopup", "dialog");

    const status = getEventStatus(event);
    card.classList.add(status);

    const info = document.createElement("span");
    info.className = "event-info";

    const title = document.createElement("strong");
    title.textContent = event.title || "Untitled Event";

    const meta = document.createElement("span");
    meta.className = "event-meta";

    const dateLabel = event.startDate === event.endDate
        ? formatDate(event.startDate)
        : formatDate(event.startDate) + " – " + formatDate(event.endDate);

    meta.textContent =
        dateLabel + " · " +
        formatTimeRange(event) + " · " +
        event.location;

    const organizer = document.createElement("span");
    organizer.className = "event-organizer";
    organizer.textContent = "Organizer: " + event.organizer;

    const description = document.createElement("span");
    description.className = "event-description";
    description.textContent = event.description;

    const statusTag = document.createElement("span");
    statusTag.className = "event-status " + status;
    statusTag.textContent =
        status === "ongoing" ? "Ongoing" :
        status === "past" ? "Past Event" :
        "Upcoming";

    info.append(title, meta, organizer, description, statusTag);

    card.append(createDateBox(event.startDate), info);

    // 🟪 OPEN EVENT DETAILS
    card.addEventListener("click", function () {
        openEventModal(event);
    });

    return card;
}

// 🟩 DISPLAY EVENTS
function renderEvents(list) {
    eventList.replaceChildren();

    const sortedEvents = sortEvents(list);

    sortedEvents.forEach(function (event) {
        eventList.append(createEventCard(event));
    });

    noEvents.hidden = sortedEvents.length > 0;
}

// 🟦 FORMAT POSTED DATE
function formatPostedAt(postedAt) {
    if (!postedAt) return "Unavailable";

    const date = new Date(postedAt);

    if (Number.isNaN(date.getTime())) return "Unavailable";

    return date.toLocaleString("en-PH", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Manila"
    });
}

// 🟪 OPEN EVENT MODAL
function openEventModal(event) {
    modalTitle.textContent = event.title || "Untitled Event";
    modalOrganizer.textContent = event.organizer;

    modalStartDate.textContent = formatDate(event.startDate, {
        weekday: "long"
    });

    modalEndDate.textContent = formatDate(event.endDate, {
        weekday: "long"
    });

    modalStartTime.textContent = formatTime(event.startTime);
    modalEndTime.textContent = event.endTime
        ? formatTime(event.endTime)
        : "Not specified";

    modalPlace.textContent = event.location;
    modalPostedAt.textContent = formatPostedAt(event.postedAt);
    modalDescription.textContent = event.description;

    eventModal.showModal();
}

// 🟥 CLOSE EVENT MODAL
modalClose.addEventListener("click", function () {
    eventModal.close();
});

// 🟥 CLOSE MODAL OUTSIDE
eventModal.addEventListener("click", function (event) {
    const box = eventModal.getBoundingClientRect();

    const clickedOutside =
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom;

    if (clickedOutside) {
        eventModal.close();
    }
});

// 🟨 SEARCH EVENTS
function filterEvents(searchText) {
    const text = searchText.trim().toLowerCase();

    return formatEvents(getEvents()).filter(function (event) {
        const allText = [
            event.title,
            event.organizer,
            event.location,
            event.startDate,
            event.endDate,
            event.startTime,
            event.endTime,
            event.description
        ].join(" ").toLowerCase();

        return allText.includes(text);
    });
}

// 🟦 UPDATE EVENTS WHEN SEARCHING
eventSearch.addEventListener("input", function () {
    renderEvents(filterEvents(eventSearch.value));
});

// 🟩 LOAD EVENTS WHEN PAGE OPENS
renderEvents(formatEvents(getEvents()));
