// Get HTML elements
const jobForm = document.getElementById("jobForm");
const jobList = document.getElementById("jobList");

const totalCount = document.getElementById("total");
const appliedCount = document.getElementById("applied");
const interviewCount = document.getElementById("interviews");
const offerCount = document.getElementById("offers");

// Store job applications
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

// Add Job Application
jobForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const company = document.getElementById("company").value;
    const role = document.getElementById("role").value;
    const date = document.getElementById("date").value;
    const status = document.getElementById("status").value;

    const job = {
        id: Date.now(),
        company: company,
        role: role,
        date: date,
        status: status
    };

    jobs.push(job);

    saveJobs();

    displayJobs();

    jobForm.reset();
});

// Save data in browser
function saveJobs() {
    localStorage.setItem("jobs", JSON.stringify(jobs));
}

// Display Job Applications
function displayJobs() {

    jobList.innerHTML = "";

    jobs.forEach(function(job) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(job.company)}</td>
            <td>${escapeHTML(job.role)}</td>
            <td>${escapeHTML(job.date)}</td>
            <td>${escapeHTML(job.status)}</td>
            <td>
                <button onclick="deleteJob(${job.id})">
                    Delete
                </button>
            </td>
        `;

        jobList.appendChild(row);

    });

    updateDashboard();
}

// Prevent HTML injection
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// Delete Job Application
function deleteJob(id) {

    jobs = jobs.filter(function(job) {
        return job.id !== id;
    });

    saveJobs();

    displayJobs();
}

// Update Dashboard
function updateDashboard() {

    totalCount.textContent = jobs.length;

    appliedCount.textContent =
        jobs.filter(job => job.status === "Applied").length;

    interviewCount.textContent =
        jobs.filter(job => job.status === "Interview").length;

    offerCount.textContent =
        jobs.filter(job => job.status === "Offer").length;
}

// Load saved applications
displayJobs();
