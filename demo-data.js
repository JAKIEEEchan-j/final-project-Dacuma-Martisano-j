
 // ==========================================
 // 🎓 CAMPUSCONNECT SHARED DEMO DATA
 // ==========================================

// 🟦 SAMPLE ANNOUNCEMENTS
const campusDemoAnnouncements = [
    {
        id: "demo-announcement-1",
        category: "STUDENT AFFAIRS",
        office: "STUDENT AFFAIRS",
        title: "Upcoming NBSC Intramurals",
        description: "Get ready for exciting sports competitions and campus activities! Students are encouraged to participate and support their respective teams.",
        date: "2026-12-10"
    },
    {
        id: "demo-announcement-2",
        category: "OFFICE OF THE REGISTRAR",
        office: "OFFICE OF THE REGISTRAR",
        title: "Enrollment Advisory",
        description: "Students are advised to prepare their required enrollment documents and stay updated with the official enrollment schedule.",
        date: "2026-12-08"
    },
    {
        id: "demo-announcement-3",
        category: "ACADEMICS",
        office: "ACADEMICS",
        title: "Important Academic Reminder",
        description: "Please stay updated with the latest academic schedules, school activities, and important reminders from the college.",
        date: "2026-12-06"
    }
];

// 🟩 SAMPLE EVENTS
const campusDemoEvents = [
    {
        id: "demo-event-1",
        title: "INFOTECH Student Activity",
        organizer: "Institute of Computer Studies (ICS)",
        startDate: "2026-12-15",
        endDate: "2026-12-15",
        startTime: "08:00",
        endTime: "12:00",
        location: "NBSC Campus",
        description: "Join an exciting INFOTECH activity featuring interactive activities, teamwork, and hands-on learning experiences.",
        postedAt: "2026-12-01T08:00:00.000Z",
        icon: "💻"
    },
    {
        id: "demo-event-2",
        title: "Student Organization Fair",
        organizer: "Office of Student Affairs",
        startDate: "2026-12-18",
        endDate: "2026-12-18",
        startTime: "09:00",
        endTime: "16:00",
        location: "NBSC Campus Grounds",
        description: "Discover student organizations, meet fellow students, and explore opportunities to become involved in campus activities.",
        postedAt: "2026-12-02T08:00:00.000Z",
        icon: "🎓"
    },
    {
        id: "demo-event-3",
        title: "Campus Clean-Up Drive",
        organizer: "Student Affairs",
        startDate: "2026-12-21",
        endDate: "2026-12-21",
        startTime: "07:00",
        endTime: "11:00",
        location: "NBSC Campus",
        description: "Join fellow students in promoting a clean and healthy learning environment through teamwork and environmental awareness.",
        postedAt: "2026-12-03T08:00:00.000Z",
        icon: "🌱"
    }
];

// 🟨 GET SAVED LOCAL STORAGE DATA
function getCampusSavedData(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

// 🟪 COMBINE ADMIN AND DEMO ANNOUNCEMENTS
function getCampusAllAnnouncements() {
    const adminPosts = getCampusSavedData("campusConnectAnnouncements");

    const combined = [...adminPosts, ...campusDemoAnnouncements];

    const unique = new Map();

    combined.forEach(function (post) {
        const key = post.id || post.title.toLowerCase().trim();
        unique.set(key, {
            ...post,
            category: post.office || post.category || "GENERAL"
        });
    });

    return [...unique.values()];
}

// 🟦 COMBINE ADMIN AND DEMO EVENTS
function getCampusAllEvents() {
    const adminPosts = getCampusSavedData("campusConnectEvents");

    const combined = [...adminPosts, ...campusDemoEvents];

    const unique = new Map();

    combined.forEach(function (event) {
        const key = event.id || event.title.toLowerCase().trim();

        unique.set(key, {
            ...event,
            startDate: event.startDate || event.date || "",
            endDate: event.endDate || event.startDate || event.date || "",
            startTime: event.startTime || event.time || "",
            endTime: event.endTime || "",
            location: event.location || event.place || "Location to be announced",
            organizer: event.organizer || "Not specified",
            description: event.description || "No description available."
        });
    });

    return [...unique.values()];
}
