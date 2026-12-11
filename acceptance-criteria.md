# Acceptance Criteria
<!--
Acceptance criteria tell you when a user story is DONE. Each one must be testable: pass or fail.
Write 2–3 criteria for every user story using this format:

Given [a situation], when [the user does something], then [this should happen].

Tips:
- Number them under their story: AC1.1 and AC1.2 belong to US1.
- Describe what the user SEES, not how the code works.
- Include at least one "what if it goes wrong" case per story (empty input, no results).
- Avoid vague words like "fast," "nice," or "easy." Could a classmate test it and agree it passed?

Example:
## US1: View today's menu
- AC1.1: Given I open the App page, when it loads, then I see each dish with its name, photo and price.
- AC1.2: Given no dishes are added yet, when I open the menu, then I see "No dishes today yet."

AC - Acceptance Criteria
-->

### Feature: View Lastest Announments
US1: As a student, i want to see the newest announments on the home page with a litle, date, and short description.so that not miss class suspinsion, enrollment dates deadline. 
- AC1.1: The home page show the 5 newest announments. with the most recent data first
- AC1.2: Each announments shows a litle, a date and a short description \
- AC1.3: When i click an announments. i can read its full details.

### Feature: Post Announments
US2: As a teaching personnel member, I want to post an announments for my department or class so that my Student get updates in one place and not in separate group chats.
- AC2.1: The "Post announments" form is shown only when i am logged is as teaching personnel, and it has field for litle, description, and target (department or class).
- AC2.2: If the litle or description is empty, the form shows an error message and done not save.
- AC2.3: After i submit a valid form, the new announments appears at the top of the home page and the older announments stay. 

### Feature: Search Office Contract
US3: As a non-teaching personnel member, i want to search for an office by name and see its contact number, email, and office hours so that i can reach the light person without visiting the office.
- AC3.1: The search box find office by full or parial name, in uppercase or lowercase
- AC3.2: Each result shows the office name, contact number, email, and office hours 
- AC3.3: If no office matches, the page shows a No office found message 

