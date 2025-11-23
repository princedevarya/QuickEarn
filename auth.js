// auth.js - Handles Auth, Roles, Professions, and Rates

const DB_KEY = "quickskill_users_v2"; // Changed key to reset old data
const SESSION_KEY = "quickskill_session_v2";

// --- 1. DUMMY DATA (Specific Roles) ---
(function initDummyData() {
    if (!localStorage.getItem(DB_KEY)) {
        const dummies = [
            // Client
            { name: "Rahul Client", email: "client@test.com", password: "123", role: "client" },

            // Workers with specific jobs and rates
            { name: "Suresh Plumber", email: "plumber@test.com", password: "123", role: "worker", profession: "Plumber", rate: "300" },
            { name: "Anita Cleaner", email: "cleaner@test.com", password: "123", role: "worker", profession: "Cleaner", rate: "200" },
            { name: "Raj Electrician", email: "electrician@test.com", password: "123", role: "worker", profession: "Electrician", rate: "400" }
        ];
        localStorage.setItem(DB_KEY, JSON.stringify(dummies));
    }
})();

// --- 2. REGISTER FUNCTION (Now includes Profession & Rate) ---
function registerUser(name, email, password, role, profession = null, rate = null) {
    let users = JSON.parse(localStorage.getItem(DB_KEY)) || [];

    if (users.find(u => u.email === email)) {
        alert("User exists! Try logging in.");
        return false;
    }

    // Create user object
    const newUser = { name, email, password, role };

    // If worker, add job details
    if (role === 'worker') {
        newUser.profession = profession;
        newUser.rate = rate;
    }

    users.push(newUser);
    localStorage.setItem(DB_KEY, JSON.stringify(users));
    return true;
}

function loginUser(email, password) {
    let users = JSON.parse(localStorage.getItem(DB_KEY)) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        return user;
    }
    return null;
}

function getCurrentUser() {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
}

function enforceLogin(redirectPage) {
    alert("Please login to continue.");
    localStorage.setItem("redirect_after_login", redirectPage);
    window.location.href = "login.html";
}

function logout() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "index.html";
}