"use strict";

/* =========================
   PROJECT DATA
========================= */

const projects = [
    {
        name: "Nova Website",
        client: "Nova Studio",
        status: "Completed",
        deadline: "12 Dec 2026"
    },
    {
        name: "E-Commerce Redesign",
        client: "Forma",
        status: "In Progress",
        deadline: "18 Dec 2026"
    },
    {
        name: "Brand Identity",
        client: "Northline",
        status: "Completed",
        deadline: "20 Dec 2026"
    },
    {
        name: "Mobile App UI",
        client: "Orbit Labs",
        status: "Pending",
        deadline: "24 Dec 2026"
    },
    {
        name: "Marketing Dashboard",
        client: "Growthly",
        status: "In Progress",
        deadline: "28 Dec 2026"
    },
    {
        name: "Portfolio Design",
        client: "Sunday Creative",
        status: "Pending",
        deadline: "30 Dec 2026"
    },
    {
        name: "Product Landing Page",
        client: "Vertex",
        status: "Completed",
        deadline: "02 Jan 2027"
    },
    {
        name: "Customer Portal",
        client: "Brightline",
        status: "In Progress",
        deadline: "05 Jan 2027"
    }
];


/* =========================
   DOM ELEMENTS
========================= */

const projectContainer = document.getElementById("projectContainer");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

const totalProjects = document.getElementById("totalProjects");
const completedProjects = document.getElementById("completedProjects");
const progressProjects = document.getElementById("progressProjects");
const pendingProjects = document.getElementById("pendingProjects");

const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");


/* =========================
   DISPLAY PROJECTS
========================= */

function displayProjects(data) {

    projectContainer.innerHTML = "";

    if (data.length === 0) {
        noResults.style.display = "block";
        resultCount.textContent = "0 projects";
        return;
    }

    noResults.style.display = "none";

    data.forEach(project => {

        const card = document.createElement("article");

        let statusClass = "";

        if (project.status === "Completed") {
            statusClass = "completed";
        } else if (project.status === "In Progress") {
            statusClass = "progress";
        } else {
            statusClass = "pending";
        }

        card.className = "project-card";

        card.innerHTML = `
            <div class="project-top">

                <div>
                    <h3>${project.name}</h3>
                    <p class="project-client">${project.client}</p>
                </div>

                <span class="status ${statusClass}">
                    ${project.status}
                </span>

            </div>

            <div class="project-details">

                <p>
                    Client:
                    <strong>${project.client}</strong>
                </p>

                <p>
                    Deadline:
                    <strong>${project.deadline}</strong>
                </p>

            </div>
        `;

        projectContainer.appendChild(card);
    });

    resultCount.textContent =
        `${data.length} ${data.length === 1 ? "project" : "projects"}`;
}


/* =========================
   UPDATE STATISTICS
========================= */

function updateStatistics() {

    totalProjects.textContent = projects.length;

    completedProjects.textContent =
        projects.filter(project => project.status === "Completed").length;

    progressProjects.textContent =
        projects.filter(project => project.status === "In Progress").length;

    pendingProjects.textContent =
        projects.filter(project => project.status === "Pending").length;
}


/* =========================
   FILTER PROJECTS
========================= */

function filterProjects() {

    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedStatus = statusFilter.value;

    const filteredProjects = projects.filter(project => {

        const matchesSearch =
            project.name.toLowerCase().includes(searchTerm) ||
            project.client.toLowerCase().includes(searchTerm);

        const matchesStatus =
            selectedStatus === "all" ||
            project.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    displayProjects(filteredProjects);
}


/* =========================
   EVENT LISTENERS
========================= */

searchInput.addEventListener("input", filterProjects);

statusFilter.addEventListener("change", filterProjects);


/* =========================
   INITIAL LOAD
========================= */

updateStatistics();
displayProjects(projects);