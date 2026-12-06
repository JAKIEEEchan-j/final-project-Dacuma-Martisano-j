// ===== SHARED EVENT DATA (used by the Dashboard, Events page and Admin page) =====

// The name (key) we use to save the events list in localStorage
const EVENTS_KEY = "campusconnectEvents";

// Sample events, shown only when nothing has been saved yet
// Date format must be YYYY-MM-DD
const sampleEvents = [
  { title: "Foundation Day Celebration", date: "2026-11-14", place: "University Gym", time: "8:00 AM", description: "Parade, program and cultural showcase." },
  { title: "Midterm Exam Week", date: "2026-12-14", place: "All Classrooms", time: "7:30 AM", description: "Midterm examinations for all programs." },
  { title: "Christmas Program", date: "2026-12-18", place: "University Gym", time: "1:00 PM", description: "Annual Christmas program and parade." },
  { title: "Research Colloquium", date: "2027-01-15", place: "AVR Hall", time: "1:00 PM", description: "Student and faculty research presentations." }
];
// ===== GET EVENTS: returns the saved list, or the samples if nothing is saved =====
function getEvents() {
  try {
    const saved = localStorage.getItem(EVENTS_KEY);   // read the saved text
    if (saved) {
      return JSON.parse(saved);                       // turn the text back into an array
    }
  } catch (error) {
    console.error("Could not read events:", error);   // shows the problem in the Console
  }
  return sampleEvents;                                // nothing saved (or an error): use the samples
}

// ===== SAVE EVENTS: saves the whole list (the Admin page will use this) =====
function saveEvents(list) {
  try {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(list)); // turn the array into text and save it
  } catch (error) {
    console.error("Could not save events:", error);
  }
}