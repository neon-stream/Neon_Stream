// --- DATABASE & STATE ---
let users = JSON.parse(localStorage.getItem('neonUsers')) || [
    { email: "admin@test.com", pass: "admin123", role: "admin" }
];
let currentUser = JSON.parse(localStorage.getItem('activeUser')) || null;
let isSignup = false;

// --- INITIALIZATION ---
function init() {
    if (currentUser) {
        document.getElementById('authPage').style.display = 'none';
        document.getElementById('mainProfileUI').style.display = 'block';
        
        // Update User Details
        document.getElementById('userNameDisplay').innerText = currentUser.email.split('@')[0];
        document.getElementById('userInitial').innerText = currentUser.email[0].toUpperCase();
        document.getElementById('roleBadge').innerText = currentUser.role.toUpperCase();
        
        // Admin Check
        if (currentUser.role === 'admin') {
            document.getElementById('adminAccess').style.display = 'block';
        }
    }
    renderHistory();
}

// --- AUTH LOGIC ---
function toggleSignup() {
    isSignup = !isSignup;
    document.getElementById('modalTitle').innerText = isSignup ? "Create Account" : "Welcome Back";
    document.getElementById('submitBtn').innerText = isSignup ? "Create Account" : "Continue";
    document.getElementById('toggleText').innerText = isSignup ? "Already have an account?" : "Don't have an account?";
    document.getElementById('toggleBtn').innerText = isSignup ? "Login" : "Create Account";
}

document.getElementById('authForm').onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;

    if (isSignup) {
        if (users.find(u => u.email === email)) return alert("Email already registered!");
        const newUser = { email, pass, role: "user" };
        users.push(newUser);
        localStorage.setItem('neonUsers', JSON.stringify(users));
        login(newUser);
    } else {
        const found = users.find(u => u.email === email && u.pass === pass);
        if (found) login(found);
        else alert("Invalid credentials!");
    }
};

function login(user) {
    localStorage.setItem('activeUser', JSON.stringify(user));
    location.reload();
}

function logout() {
    localStorage.removeItem('activeUser');
    location.reload();
}

// --- HISTORY RENDERING ---
function renderHistory() {
    const list = document.getElementById('historyList');
    const historyData = JSON.parse(localStorage.getItem('neonHistory')) || [];

    if (historyData.length === 0) {
        list.innerHTML = `<p style="color: #666; text-align: center; margin-top: 40px;">No viewing history</p>`;
        return;
    }

    list.innerHTML = `<p class="section-label">Today</p>` + historyData.map(item => `
        <div class="history-item">
            <div class="thumb-wrapper">
                <img src="https://www.dailymotion.com/thumbnail/video/${item.id}" class="history-thumb">
                <div class="progress-bar"></div>
            </div>
            <div class="history-info">
                <h4>${item.title}</h4>
                <p class="status">Completed | ${item.cat}</p>
                <p class="watching">Watching Ep.1</p>
            </div>
        </div>
    `).join('');
}

init();



function goToMyList() {
    // Send the user to the index page with a 'view' parameter
    window.location.href = 'index.html?view=favorites';
}