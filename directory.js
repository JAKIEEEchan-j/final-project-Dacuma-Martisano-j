

const offices = [
    // Academic Departments
    {
        name: "Institute for Computer Studies (ICS)",
        contact: "Not publicly listed",
        email: "smmorozco@nbsc.edu.ph",
        hours:  "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Institute for Business Management (IBM)",
        contact: "Not publicly listed",
        email: "mcaragandang@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Institute for Teacher Education (ITE)",
        contact: "Not publicly listed",
        email: "ccroyo@nbsc.edu.ph",
        hours:  "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Department of General Education Curricula (DGEC)",
        contact: "Not publicly listed",
        email: "gmebolanio@nbsc.edu.ph",
        hours:  "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "PATHFIT / Sports and Athletics Office",
        contact: "Not publicly listed",
        email: "gpquiblat@nbsc.edu.ph",
        hours:  "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "National Service Training Program (NSTP)",
        contact: "Not publicly listed",
        email: "jmboyonas@nbsc.edu.ph",
        hours:  "Monday - Thursday, 8:00 AM - 7:00 PM"
    },

    // Student Affairs and Services
    {
        name: "Student Affairs, Services and Development Division (SASDD)",
        contact: "Not publicly listed",
        email: "sasdd@nbsc.edu.ph",
        hours:  "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Appraisal, Testing and Admission Office (ATAO)",
        contact: "+63 905 204 8911",
        email: "atao@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Student Accounts, Scholarship Aides and Financial Assistance Office (SASAFAO)",
        contact: "+63 905 204 8911",
        email: "fcmagbalog@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Guidance and Counseling Office (GCO)",
        contact: "+63 917 620 3340",
        email: "jacorpuz@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Student Discipline Office",
        contact: "Not publicly listed",
        email: "ajonahon@nbsc.edu.ph",
        hours:  "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Culture and Arts Development Office",
        contact: "Not publicly listed",
        email: "adsanchez@nbsc.edu.ph",
        hours:  "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Alumni Affairs Office",
        contact: "Not publicly listed",
        email: "rblontian@nbsc.edu.ph",
        hours:  "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Career and Job Placement Office",
        contact: "Not publicly listed",
        email: "Not publicly listed",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Student Publication Office",
        contact: "Not publicly listed",
        email: "Not publicly listed",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },

    // Administrative Offices
    {
        name: "Office of the College President (OCP)",
        contact: "Not publicly listed",
        email: "cjganiera@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Office of the Vice President for Academic Affairs (OVPAA)",
        contact: "Not publicly listed",
        email: "jgdelosa@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Office of the Chief Administrative Officer (CAO)",
        contact: "Not publicly listed",
        email: "jkaartuz@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Human Resource Management and Development Office (HRMDO)",
        contact: "Not publicly listed",
        email: "rbadaptar@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "General Services Office (GSO)",
        contact: "Not publicly listed",
        email: "fhgevero@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Records and Archival Office (RAO)",
        contact: "Not publicly listed",
        email: "amhbontuyan@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Supply and Property Management Office (SPMO)",
        contact: "Not publicly listed",
        email: "Not publicly listed",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Procurement Management Office (PMO)",
        contact: "Not publicly listed",
        email: "elnavales@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Campus Safety and Security Office",
        contact: "Not publicly listed",
        email: "jmboyonas@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Gender and Development Office (GAD)",
        contact: "Not publicly listed",
        email: "hjsnasara@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Project Management and Monitoring Office (PMMO)",
        contact: "Not publicly listed",
        email: "jgtortola@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Information and Communications Technology Management Office (ICTMO)",
        contact: "Not publicly listed",
        email: "almmartinez@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },

    // Finance and Support Offices
    {
        name: "Accounting Office",
        contact: "Not publicly listed",
        email: "kpgubaton@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Budget Office",
        contact: "Not publicly listed",
        email: "mdmbago@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Cashiering Office",
        contact: "Not publicly listed",
        email: "nlfmalinao@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Finance Division",
        contact: "0951 223 9687",
        email: "finance@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Health Services Office / Clinic",
        contact: "Not publicly listed",
        email: "kcscacosta@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Learning Resource Center (LRC)",
        contact: "Not publicly listed",
        email: "ecbardilas@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Quality Assurance Office (QAO)",
        contact: "Not publicly listed",
        email: "dslerongan@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Internal Audit Office (IAO)",
        contact: "Not publicly listed",
        email: "jscoquilla@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Research, Development and Innovation Division (RDID)",
        contact: "Not publicly listed",
        email: "mkwacuesa@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Research Ethics Office (REO)",
        contact: "Not publicly listed",
        email: "amdgenita@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Community Extension Services Division (CESD)",
        contact: "Not publicly listed",
        email: "alvengomez@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Auxiliary Services Division",
        contact: "Not publicly listed",
        email: "Not publicly listed",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Income Generation Program Office (IGPO)",
        contact: "Not publicly listed",
        email: "elmjombina@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Public Affairs and Information Office (PAIO)",
        contact: "Not publicly listed",
        email: "jgsoriano@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Events Management Office (EMO)",
        contact: "Not publicly listed",
        email: "gpobeduya@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "International Affairs and External Linkages",
        contact: "Not publicly listed",
        email: "mmqjamora@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Office of the College and Board Secretary (OCBS)",
        contact: "Not publicly listed",
        email: "clrserenas@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Legal Office",
        contact: "Not publicly listed",
        email: "jlgarcia@nbsc.edu.ph",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    },
    {
        name: "Kalampusan Project Office (KPO)",
        contact: "Not publicly listed",
        email: "Not publicly listed",
        hours: "Monday - Thursday, 8:00 AM - 7:00 PM"
    }
];

// 🏛️ SAVE TOTAL OFFICES
localStorage.setItem("campusConnectOfficeCount", offices.length);

// Get HTML elements.
const officeSearch = document.getElementById("officeSearch");
const searchButton = document.getElementById("searchButton");
const clearSearch = document.getElementById("clearSearch");
const officeResults = document.getElementById("officeResults");
const officeCount = document.getElementById("officeCount");

// Assign office categories.
const categorizedOffices = offices.map((office, index) => ({
    ...office,
    category:
        index < 6 ? "academic" :
        index < 15 ? "student" :
        index < 27 ? "administrative" :
        "support"
}));

let activeCategory = "all";

// Display office cards.
function displayOffices(officeList) {
    officeResults.innerHTML = "";

    officeCount.textContent =
        `${officeList.length} ${officeList.length === 1 ? "Office" : "Offices"}`;

    if (officeList.length === 0) {
        officeResults.innerHTML = `
            <div class="no-office-found">
                <h3>No office found</h3>
                <p>Try searching using another office name.</p>
            </div>
        `;
        return;
    }

    officeList.forEach(office => {
        const officeCard = document.createElement("article");
        officeCard.className = "office-card";

        const categoryName = {
            academic: "Academic",
            student: "Student Services",
            administrative: "Administrative",
            support: "Support Office"
        };

        const categoryIcon = {
            academic: "🎓",
            student: "👥",
            administrative: "🏢",
            support: "🏛️"
        };

        officeCard.innerHTML = `
            <div class="office-card-header">
                <div class="office-title">
                    <h3>${office.name}</h3>
                    <span class="office-category ${office.category}">
                        ${categoryName[office.category]}
                    </span>
                </div>

                <span class="office-card-icon">
                    ${categoryIcon[office.category]}
                </span>
            </div>

            <div class="office-detail">
                <span class="detail-icon">☎</span>
                <div>
                    <small>Contact Number</small>
                    <p>${office.contact}</p>
                </div>
            </div>

            <div class="office-detail">
                <span class="detail-icon">✉</span>
                <div>
                    <small>Email Address</small>
                    <p>${office.email}</p>
                </div>
            </div>

            <div class="office-detail">
                <span class="detail-icon">◷</span>
                <div>
                    <small>Office Hours</small>
                    <p>${office.hours}</p>
                </div>
            </div>
        `;

        officeResults.appendChild(officeCard);
    });
}

// Filter offices by search and category.
function filterOffices() {
    const searchValue = officeSearch.value.trim().toLowerCase();

    const filteredOffices = categorizedOffices.filter(office => {
        const matchesSearch =
            office.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            activeCategory === "all" ||
            office.category === activeCategory;

        return matchesSearch && matchesCategory;
    });

    displayOffices(filteredOffices);
}

// Update active category.
document.querySelectorAll(".office-filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".office-filter").forEach(filter => {
            filter.classList.remove("active");
        });

        button.classList.add("active");
        activeCategory = button.dataset.category;

        filterOffices();
    });
});

// Search offices.
officeSearch.addEventListener("input", filterOffices);
searchButton.addEventListener("click", filterOffices);

// Clear search.
function resetSearch() {
    officeSearch.value = "";
    activeCategory = "all";

    document.querySelectorAll(".office-filter").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === "all"
        );
    });

    filterOffices();
}

clearSearch.addEventListener("click", resetSearch);

// Display all offices initially.
filterOffices();

