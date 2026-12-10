# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

## Entry 6: December 8, 2026
- ** User Story: View the list of NBSC offices.
- ** What I asked: “Help me display the NBSC offices with their contact information on the Directory page.”
- ** What the AI suggested: An array of office objects containing office name, contact number, email, and office hours, then displaying them dynamically using JavaScript.
- ** What I changed or rejected, and why: Kept the office information in an array so adding or updating office records would be easier.
- ** How I tested it: AC1 passed (office records display on the Directory page). AC2 passed (office names and contact information are visible). AC3 passed (multiple offices display correctly).
- ** What I learned: JavaScript arrays can store multiple office records as objects.

## Entry 7: December 8, 2026
- ** User Story: Search for a specific NBSC office.
- ** What I asked:Show me how to search for an office by its name using JavaScript.
- ** What the AI suggested: A search function using filter() and includes() to find offices based on the entered search text.
- ** What I changed or rejected, and why:Used toLowerCase() so the search would work regardless of uppercase or lowercase letters.
- ** How I tested it: AC1 passed (searching by full office name works). AC2 passed (searching by partial office name works). AC3 passed  (searching with different letter cases works). 
- ** What I learned: The filter() method creates a new array containing only the records that match a condition.

## Entry 8: Dec 8, 2026

- ** User story: US1: Filter NBSC offices by category.
- ** What I asked: “Help me organize the Directory offices into categories with filter buttons.”
- ** What the AI suggested: Category buttons and a filtering function that displays offices based on the selected category.
- ** What I changed or rejected, and why: Used categories such as Academic Departments, Student Services, Administrative Offices, and Support Offices to make the directory easier to browse.
- ** How I tested it: AC1 passed (category buttons display correctly). AC2 passed (selecting a category shows matching offices). AC3 passed (switching categories updates the displayed results).
- ** What I learned: JavaScript conditions can be combined to filter records using multiple criteria

## Entry 9: Dec 8, 2026

- ** User story: US1: Clear the search and restore the office list.
- ** What I asked: “Help me add a Clear option that resets the Directory search.”
- ** What the AI suggested: A reset function that clears the search input and restores all offices by resetting the active category.
- ** What I changed or rejected, and why: Styled the Search and Clear controls as plain text instead of boxed buttons to match my preferred design.
- ** How I tested it: AC1 passed (Clear removes the entered search text). AC2 passed (the office list returns after clearing). AC3 passed (all categories become available again).
- ** What I learned: JavaScript can reset input values and update displayed content without reloading the page.

## Entry 10: Dec 8, 2026

- ** User story: US1: View office details and handle unavailable search results.
- ** What I asked: “Help me display office contact details and show a message when no office matches the search.”
- ** What the AI suggested: A dynamic office card layout showing contact number, email, and office hours, with a “No office found” message when the search has no matching result.
- ** What I changed or rejected, and why: Adjusted the Search and Clear styling to keep the Directory interface simple and readable. Also fixed the missing Search button element in the HTML to prevent a JavaScript error.
- ** How I tested it: AC1 passed (office contact details display correctly). AC2 passed (a message appears when no office matches). AC3 passed (the search and Clear controls work without errors).
- ** What I learned: Empty-state messages improve user experience, and HTML element IDs must match the IDs referenced in JavaScript.

## Entry 11:  December 9, 2026 
- **User story:* Admin can post announcements*
- **What I asked:*Help me create an announcement posting feature in the Admin Dashboard.*
- **What the AI suggested:* An announcement form with fields for title, office, category, date, and description.*
- **What I changed or rejected, and why:* Kept the suggested form fields because they provide the necessary information for every announcement*
- **How I tested it:*AC1 – Passed. AC2 – Passed. AC3 – Passed.*
- **What I learned:**

## Entery 12:  December 9, 2026
- **User Story:*Admin can save announcements.*
- **what I asked:*How can I save announcements so they will appear on the public Announcements page*
- **What the AI suggested:Using localStorage to save announcement records and retrieve them on the Announcements page*
- **What I changed or rejected, and why:*Used the existing campusConnectAnnouncements key to keep the data consistent across the pages.*
- **How I tested it:*AC1 – Passed. AC2 – Passed. AC3 – Passed.*
- **What I learned:**

## Entry 13: December 9, 2026
- **User Story:*Admin can post campus events.*
- **what I asked:*Help me create an event posting form in the Admin Dashboard.*
- **What the AI suggested:* An event form containing the event title, organizer, start date, end date, start time, end time, location, and description.*
- **What I changed or rejected, and why:*Kept the start and end date fields to support events that last for multiple days.
*
- **How I tested it:* AC1 – Passed. AC2 – Passed. AC3 – Passed.*
- **What I learned:**

## Entry 14: December 9, 2026
- ** User story: US14: Admin can save and validate events.
- ** What I asked: “How can I save events and prevent invalid event schedules?”
- ** What the AI suggested: Using localStorage to save events and JavaScript validation to check the event dates and times.
- ** What I changed or rejected, and why: Added validation to prevent an end date earlier than the start date and an end time earlier than or equal to the start time on the same day.
- ** How I tested it: AC1 – Passed. AC2 – Passed. AC3 – Passed.

## Entry 15: December 9, 2026

- ** User Story: US15: Admin posts should appear on the public pages and update dashboard statistics.
- ** What I asked: “How can I connect admin announcements and events to the Homepage, Events page, and Student Dashboard statistics?”
- ** What the AI suggested: Creating shared data functions to retrieve saved admin posts and combining them with sample announcements and events.
- ** What I changed or rejected, and why: Used a separate demo-data.js file so sample posts can appear on public pages without being saved as actual admin posts.
- ** How I tested it: AC1 – Passed. AC2 – Passed. AC3 – Passed.

What I learned: I learned how to create posting forms, save records using localStorage, validate event schedules, and display shared data across different pages of the website.