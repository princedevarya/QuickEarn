/* --- Client Side Logic --- */

let selectedService = null;

function selectCategory(btn, serviceName) {
    // Remove active class from all buttons
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));

    // Add active to clicked button
    btn.classList.add('active');

    selectedService = serviceName;

    // Enable the main button
    const mainBtn = document.getElementById('searchBtn');
    mainBtn.disabled = false;
    mainBtn.innerText = `Find ${serviceName}`;
    mainBtn.style.background = "var(--dark)";
}

function findWorker() {
    const btn = document.getElementById('searchBtn');
    const pin = document.getElementById('workerPin');

    // 1. Change button state
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Searching nearby...';

    // 2. Simulate search delay (3 seconds)
    setTimeout(() => {
        // Show worker on map
        pin.style.display = 'block';

        // Change button to success
        btn.style.background = "var(--success)";
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Worker Found!';

        alert(`A ${selectedService} has accepted your request! Reaching in 10 mins.`);
    }, 3000);
}

/* --- Worker Side Logic --- */

// Fake Database of jobs
const jobs = [
    { id: 1, type: "Tap Leakage Fix", location: "Green Park, Sector 4", dist: "1.2 km", price: "₹250" },
    { id: 2, type: "Fan Installation", location: "Sky Towers, Flat 402", dist: "3.5 km", price: "₹400" },
    { id: 3, type: "Garden Cleaning", location: "Villa 21, Main Road", dist: "0.8 km", price: "₹600" }
];

function toggleStatus(isOnline) {
    const onBtn = document.getElementById('onlineBtn');
    const offBtn = document.getElementById('offlineBtn');
    const feed = document.getElementById('jobFeed');

    if (isOnline) {
        onBtn.classList.add('active');
        offBtn.classList.remove('active');
        feed.innerHTML = '<p style="text-align:center; color:#666; margin-top:20px;"><i class="fa-solid fa-spinner fa-spin"></i> Scanning area...</p>';

        // Simulate loading jobs after 1.5 seconds
        setTimeout(() => {
            loadJobs();
        }, 1500);
    } else {
        onBtn.classList.remove('active');
        offBtn.classList.add('active');
        feed.innerHTML = '<div style="text-align: center; margin-top: 50px; opacity: 0.5; font-size: 3rem;">😴</div><p style="text-align: center; color: #999;">You are offline</p>';
    }
}

function loadJobs() {
    const feed = document.getElementById('jobFeed');
    feed.innerHTML = ""; // Clear loader

    jobs.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <div class="job-header">
                <div>
                    <h3 style="font-size: 1.1rem;">${job.type}</h3>
                    <div style="color: #64748b; font-size: 0.85rem; margin-top: 5px;">
                        <i class="fa-solid fa-location-arrow"></i> ${job.dist} • ${job.location}
                    </div>
                </div>
                <div class="price">${job.price}</div>
            </div>
            <div class="actions">
                <button class="btn btn-danger btn-full" onclick="this.parentElement.parentElement.remove()">Reject</button>
                <button class="btn btn-success btn-full" onclick="acceptJob(this)">Accept</button>
            </div>
        `;
        feed.appendChild(card);
    });
}

function acceptJob(btn) {
    // Visual feedback
    const card = btn.parentElement.parentElement;
    card.style.border = "2px solid #22c55e";
    btn.parentElement.innerHTML = '<div style="color: #22c55e; font-weight: bold; text-align: center; width: 100%;"><i class="fa-solid fa-check-circle"></i> Job Accepted! Navigating...</div>';
}