// ========================================
// PROFILEHUB - STUDENT RESUME & BIO-DATA
// ========================================

// 1. STUDENT DETAILS

const people = {

    nazreen: {
        name: "Nazreen A Hittalamani",
        initials: "N",
        photo: "nazreen.jpeg",
        role: "Student Profile",
        email: "nazrenhittalmani@gmail.com",
        phone: "7338286849",
        location: "Akki-Alur, Karnataka",

        objective: "A motivated student eager to learn, develop practical skills and contribute positively to a professional team.",

        education: "Bachelor of Engineering / Computer Science — SMT. KAMALA & SRI VENKAPPA M. AGADI COLLEGE OF ENGINEERING & TECHNOLOGY, LAXMESHWAR",

        year: "3rd Year",

        skills: [
            "Communication",
            "Teamwork",
            "Problem Solving",
            "HTML & CSS"
        ],

        projects: [
            "AI-Based Civic Sense College Problem Reporting System. Developed a web-based application that enables students to report and track campus infrastructure issues using GPS location detection, image uploads and AI-based problem categorization. The system provides separate student and administrator dashboards for complaint management, real-time status updates and analytics. It uses React, Tailwind CSS, Python Flask, SQLite, Leaflet and Recharts."
        ],

        languages: ["English", "Hindi", "Kannada"],

        dob: "29/09/2005",
        gender: "Female",
        nationality: "Indian",
        address: "Islampur Oni, Akki-Alur",

        hobbies: [
            "Reading",
            "Learning New Skills"
        ],

        declaration: "I hereby declare that the information provided above is true to the best of my knowledge."
    },


    salma: {
        name: "Umme Salma Shigganvi",
        initials: "U",
        photo: "salma.jpeg",
        role: "Student Profile",
        email: "ummesalmashigganvi@gmail.com",
        phone: "8548971359",
        location: "Savanur, Karnataka",

        objective: "A dedicated student looking for opportunities to apply academic knowledge, improve technical abilities and grow through teamwork.",

        education: "Bachelor of Engineering / Computer Science — SMT. KAMALA & SRI VENKAPPA M. AGADI COLLEGE OF ENGINEERING & TECHNOLOGY, LAXMESHWAR",

        year: "3rd Year",

        skills: [
            "Communication",
            "Teamwork",
            "Problem Solving",
            "JavaScript"
        ],

        projects: [
            "AI-Based Civic Sense College Problem Reporting System. Developed a web-based application that enables students to report and track campus infrastructure issues using GPS location detection, image uploads and AI-based problem categorization. The system provides separate student and administrator dashboards for complaint management, real-time status updates and analytics. It uses React, Tailwind CSS, Python Flask, SQLite, Leaflet and Recharts."
        ],

        languages: ["English", "Hindi", "Kannada"],

        dob: "22/11/2005",
        gender: "Female",
        nationality: "Indian",
        address: "Kamal Bangadi, Savanur",

        hobbies: [
            "Listening to Music",
            "Creative Activities"
        ],

        declaration: "I hereby declare that the information provided above is true to the best of my knowledge."
    },


    rahina: {
        name: "Rahina S Kudari",
        initials: "R",
        photo: "rahina.jpeg",
        role: "Student Profile",
        email: "rahinakudari@gmail.com",
        phone: "8971747660",
        location: "Mundaragi, Karnataka",

        objective: "An enthusiastic learner interested in building knowledge, strengthening technical skills and taking on new challenges.",

        education: "Bachelor of Engineering / Computer Science — SMT. KAMALA & SRI VENKAPPA M. AGADI COLLEGE OF ENGINEERING & TECHNOLOGY, LAXMESHWAR",

        year: "3rd Year",

        skills: [
            "Adaptability",
            "Teamwork",
            "Critical Thinking",
            "Python"
        ],

        projects: [
            "AI-Based Civic Sense College Problem Reporting System. Developed a web-based application that enables students to report and track campus infrastructure issues using GPS location detection, image uploads and AI-based problem categorization. The system provides separate student and administrator dashboards for complaint management, real-time status updates and analytics. It uses React, Tailwind CSS, Python Flask, SQLite, Leaflet and Recharts."
        ],

        languages: ["English", "Hindi", "Kannada"],

        dob: "25/07/2005",
        gender: "Female",
        nationality: "Indian",
        address: "Huded Oni",

        hobbies: [
            "Drawing",
            "Exploring Technology"
        ],

        declaration: "I hereby declare that the information provided above is true to the best of my knowledge."
    },


    chandana: {
        name: "Chandana Ambali",
        initials: "C",
        photo: "chandana.jpeg",
        role: "Student Profile",
        email: "chandanaambali@gmail.com",
        phone: "8217385413",
        location: "Laxmeshwar, Karnataka",

        objective: "A hardworking student aiming to gain practical experience, contribute creative ideas and continuously improve personal and professional skills.",

        education: "Bachelor of Engineering / Computer Science — SMT. KAMALA & SRI VENKAPPA M. AGADI COLLEGE OF ENGINEERING & TECHNOLOGY, LAXMESHWAR",

        year: "3rd Year",

        skills: [
            "Time Management",
            "Communication",
            "Creativity",
            "C Programming"
        ],

        projects: [
            "AI-Based Civic Sense College Problem Reporting System. Developed a web-based application that enables students to report and track campus infrastructure issues using GPS location detection, image uploads and AI-based problem categorization. The system provides separate student and administrator dashboards for complaint management, real-time status updates and analytics. It uses React, Tailwind CSS, Python Flask, SQLite, Leaflet and Recharts."
        ],

        languages: ["English", "Hindi", "Kannada"],

        dob: "19/09/2006",
        gender: "Female",
        nationality: "Indian",
        address: "Desai Bana, Kenchalapur Oni, Laxmeshwar",

        hobbies: [
            "Sports",
            "Listening to Music"
        ],

        declaration: "I hereby declare that the information provided above is true to the best of my knowledge."
    }

};


// ========================================
// 2. GET URL PARAMETERS
// ========================================

const params = new URLSearchParams(window.location.search);

const id = (params.get("person") || "nazreen").toLowerCase();

const type = (params.get("type") || "resume").toLowerCase();

const person = people[id];


// ========================================
// 3. CURRENT YEAR
// ========================================

document.querySelectorAll("#year").forEach(el => {
    el.textContent = new Date().getFullYear();
});


// ========================================
// 4. HTML ESCAPE FUNCTION
// ========================================

function esc(value) {

    return String(value).replace(/[&<>"']/g, character => {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];

    });

}


// ========================================
// 5. DARK / LIGHT MODE
// ========================================

document.querySelectorAll(".theme-toggle").forEach(button => {

    if (localStorage.getItem("ph-theme") === "dark") {
        document.body.classList.add("dark");
    }

    button.textContent =
        document.body.classList.contains("dark") ? "☀" : "☾";

    button.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        const darkMode = document.body.classList.contains("dark");

        localStorage.setItem(
            "ph-theme",
            darkMode ? "dark" : "light"
        );

        button.textContent = darkMode ? "☀" : "☾";

    });

});


// ========================================
// 6. DISPLAY FOUR PROFILE CARDS
// ========================================

const grid = document.getElementById("teamGrid");

if (grid) {

    grid.innerHTML = Object.entries(people).map(([key, p], index) => {

        return `
            <a class="person-card"
               href="profile.html?person=${key}">

                <div class="avatar avatar-${index}">

                    <img
                        src="${esc(p.photo)}"
                        alt="${esc(p.name)}"
                        onerror="this.style.display='none'"
                    >

                    <span>${esc(p.initials)}</span>

                </div>

                <div class="person-info">

                    <h3>${esc(p.name)}</h3>

                    <p>${esc(p.role)}</p>

                    <span class="view-link">
                        View Profile ↗
                    </span>

                </div>

                <span class="number">
                    0${index + 1}
                </span>

            </a>
        `;

    }).join("");


    // SEARCH PROFILES

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {

        searchInput.addEventListener("input", event => {

            const query = event.target.value.toLowerCase();

            let shown = 0;

            document.querySelectorAll(".person-card").forEach(card => {

                const match = card.textContent.toLowerCase().includes(query);

                card.hidden = !match;

                if (match) shown++;

            });

            const noResults = document.getElementById("noResults");

            if (noResults) {
                noResults.hidden = shown !== 0;
            }

        });

    }

}


// ========================================
// 7. PROFILE PAGE
// ========================================

const banner = document.getElementById("profileBanner");

if (banner) {

    if (!person) {

        banner.innerHTML = "<h2>Profile Not Found</h2>";

    } else {

        banner.innerHTML = `

            <div class="avatar large">

                <img
                    src="${esc(person.photo)}"
                    alt="${esc(person.name)}"
                    onerror="this.style.display='none'"
                >

                <span>${esc(person.initials)}</span>

            </div>

            <div>

                <p class="eyebrow">
                    STUDENT PROFILE
                </p>

                <h1>${esc(person.name)}</h1>

                <p class="muted">
                    ${esc(person.role)} · ${esc(person.location)}
                </p>

            </div>

        `;


        document.getElementById("resumeLink").href =
            `document.html?person=${id}&type=resume`;

        document.getElementById("bioLink").href =
            `document.html?person=${id}&type=biodata`;

    }

}


// ========================================
// 8. DOCUMENT PAGE
// ========================================

const doc = document.getElementById("documentContent");


// DETAIL FUNCTION

function detail(key, value) {

    return `

        <div class="detail-item">

            <small>${esc(key)}</small>

            <strong>${esc(value)}</strong>

        </div>

    `;

}


if (doc) {

    if (!person) {

        doc.innerHTML = "<h1>Profile Not Found</h1>";

    } else {

        const bio = type === "biodata";

        document.title =
            `${person.name} | ${bio ? "Bio-data" : "Resume"}`;


        const backProfile = document.getElementById("backProfile");

        if (backProfile) {
            backProfile.href = `profile.html?person=${id}`;
        }


        // ========================================
        // 9. BIO-DATA DESIGN
        // ========================================

        if (bio) {

            doc.innerHTML = `

                <div class="paper-head">

                    <div class="paper-avatar">
                        ${esc(person.initials)}
                    </div>

                    <div>

                        <p class="eyebrow">
                            PERSONAL PROFILE
                        </p>

                        <h1>${esc(person.name)}</h1>

                        <p>Bio-data</p>

                    </div>

                </div>


                <section>

                    <h3>Personal Details</h3>

                    <div class="detail-grid">

                        ${detail("Date of Birth", person.dob)}

                        ${detail("Gender", person.gender)}

                        ${detail("Nationality", person.nationality)}

                        ${detail("Languages", person.languages.join(", "))}

                        ${detail("Phone", person.phone)}

                        ${detail("Email", person.email)}

                        ${detail("Address", person.address)}

                    </div>

                </section>


                <section>

                    <h3>Educational Qualification</h3>

                    <p>${esc(person.education)}</p>

                    <p>${esc(person.year)}</p>

                </section>


                <section>

                    <h3>Hobbies & Interests</h3>

                    <p>
                        ${person.hobbies.map(esc).join(" · ")}
                    </p>

                </section>


                <section>

                    <h3>Declaration</h3>

                    <p>${esc(person.declaration)}</p>

                    <div class="signature">

                        <span>
                            Place: ${esc(person.location)}
                        </span>

                        <span>
                            Signature: ${esc(person.name)}
                        </span>

                    </div>

                </section>

            `;

        }


        // ========================================
        // 10. RESUME DESIGN
        // ========================================

        else {

            doc.innerHTML = `

                <div class="resume-heading">

                    <p class="eyebrow">
                        CURRICULUM VITAE
                    </p>

                    <h1>${esc(person.name)}</h1>

                    <p>

                        ${esc(person.phone)}

                        &nbsp; · &nbsp;

                        ${esc(person.email)}

                        &nbsp; · &nbsp;

                        ${esc(person.location)}

                    </p>

                </div>


                <section>

                    <h3>Career Objective</h3>

                    <p>${esc(person.objective)}</p>

                </section>


                <section>

                    <h3>Education</h3>

                    <p>
                        <strong>${esc(person.education)}</strong>
                    </p>

                    <p>${esc(person.year)}</p>

                </section>


                <section>

                    <h3>Technical & Personal Skills</h3>

                    <div class="skill-list">

                        ${person.skills.map(skill => `

                            <span>${esc(skill)}</span>

                        `).join("")}

                    </div>

                </section>


                <section>

                    <h3>Projects</h3>

                    <ul>

                        ${person.projects.map(project => `

                            <li>${esc(project)}</li>

                        `).join("")}

                    </ul>

                </section>


                <section>

                    <h3>Languages</h3>

                    <p>
                        ${person.languages.map(esc).join(" · ")}
                    </p>

                </section>


                <section>

                    <h3>Declaration</h3>

                    <p>${esc(person.declaration)}</p>

                    <div class="signature">

                        <span>
                            Place: ${esc(person.location)}
                        </span>

                        <span>
                            Signature: ${esc(person.name)}
                        </span>

                    </div>

                </section>

            `;

        }

    }

}


// ========================================
// 11. PRINT / DOWNLOAD DOCUMENT
// ========================================

const printButton = document.getElementById("printBtn");

if (printButton) {

    printButton.addEventListener("click", () => {

        window.print();

    });

}

