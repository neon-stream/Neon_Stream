// 1. Database
const defaultDramas = [
    { title: "Divorce, My Happily Ever After", cat: "CEO", id: "x9uhv34", views: "240k" },
    { title: "My Sister is The Warlord Queen", cat: "Warlord", id: "x9xyzlk", views: "1.2M" },
    { title: "Leveling System", cat: "System", id: "x9yh4c2", views: "1.1M" },
    { title: "All or Nothing: Fatal Gamble", cat: "Romance", id: "x9z7lm6", views: "85k" },
    { title: "The CEO’s Playroom", cat: "CEO", id: "x9z9ebc", views: "432k" },
    { title: "Shadow Assassin", cat: "Popular", id: "x9uu600", views: "98k" },
    { title: "Undercover Dad", cat: "Popular", id: "x9ujm7k", views: "560k" },
    { title: "Sleeping Handsome Let's Mate", cat: "Popular", id: "x9rtt5k", views: "5.2M" },
    { title: "Never a Doormat Full", cat: "Popular", id: "x9z9ole", views: "3.2M" },
    { title: "From Farmer to Regent", cat: "Popular", id: "x9z9nz0", views: "1.2M" },
];

// This pulls the data inserted via the Admin Page
const dramas = JSON.parse(localStorage.getItem('neonDramas')) || defaultDramas;

// 2. State & Elements
let favorites = JSON.parse(localStorage.getItem('neonFavs')) || [];
let currentVideo = null;

const grid = document.getElementById('movieGrid');
const iframe = document.getElementById('mainIframe');
const vTitle = document.getElementById('vTitle');
const searchInput = document.getElementById('searchInput');
const searchBox = document.getElementById('searchBox');

// 3. Render Grid
function renderDramas(list) {
    if (list.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 100px 0; color: var(--text-dim);">Nothing here yet!</div>`;
        return;
    }
    grid.innerHTML = list.map(d => `
        <div class="card" onclick="openPlayer('${d.id}')">
            <div class="views-badge"><i class="ph ph-play-fill"></i>${d.views}</div>
            <img src="https://www.dailymotion.com/thumbnail/video/${d.id}" class="poster">
            <div class="card-info">
                <h3>${d.title}</h3>
                <p>${d.cat} • Vertical HD</p>
            </div>
        </div>
    `).join('');
}

function openPlayer(id) {
    currentVideo = dramas.find(d => d.id === id);
    if (!currentVideo) return;

    // --- ADDED: History Logic ---
    saveToHistory(currentVideo);

    iframe.src = `https://www.dailymotion.com/embed/video/${id}?autoplay=1`;
    vTitle.innerText = currentVideo.title;
    updateHeartUI();
    document.getElementById('videoOverlay').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function saveToHistory(video) {
    let history = JSON.parse(localStorage.getItem('neonHistory')) || [];
    
    // Remove if it already exists (to move it to the top)
    history = history.filter(item => item.id !== video.id);
    
    // Add the new video with a timestamp
    const historyItem = {
        ...video,
        watchedAt: new Date().toISOString(),
        lastEpisode: "Ep." + (Math.floor(Math.random() * 20) + 1) // Simulating progress
    };
    
    history.unshift(historyItem); // Add to beginning
    
    // Keep only the last 10 items
    if (history.length > 10) history.pop();
    
    localStorage.setItem('neonHistory', JSON.stringify(history));
}

function closePlayer() {
    document.getElementById('videoOverlay').style.display = 'none';
    iframe.src = "";
    document.body.style.overflow = 'auto';
}

// 5. Favorites (Local Storage)
function handleLike() {
    const index = favorites.indexOf(currentVideo.id);
    if (index > -1) {
        favorites.splice(index, 1);
        showToast("Removed from My List");
    } else {
        favorites.push(currentVideo.id);
        showToast("Saved to My List!");
    }
    localStorage.setItem('neonFavs', JSON.stringify(favorites));
    updateHeartUI();
}

function updateHeartUI() {
    const isLiked = favorites.includes(currentVideo.id);
    const btn = document.getElementById('heartBtn');
    const icon = document.getElementById('heartIcon');
    if (isLiked) {
        btn.classList.add('liked');
        icon.classList.replace('ph-heart', 'ph-heart-fill');
    } else {
        btn.classList.remove('liked');
        icon.classList.replace('ph-heart-fill', 'ph-heart');
    }
}

// 6. Share Functionality
async function shareVideo() {
    const shareUrl = `https://www.dailymotion.com/video/${currentVideo.id}`;
    const shareData = { title: currentVideo.title, url: shareUrl };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
            showToast("Shared!");
        } catch(e) {}
    } else {
        navigator.clipboard.writeText(shareUrl);
        showToast("Link copied to clipboard!");
    }
    document.getElementById('shareCount').innerText = "Shared";
    document.getElementById('shareCount').style.color = "var(--accent-secondary)";
}

// 7. Navigation & Search
function showFavorites() {
    setActiveNav('myListBtn');
    document.getElementById('gridTitle').style.display = 'block';
    const favList = dramas.filter(d => favorites.includes(d.id));
    renderDramas(favList);
}

function showAll() {
    setActiveNav('homeBtn');
    document.getElementById('gridTitle').style.display = 'none';
    renderDramas(dramas);
}

function filterCat(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtered = cat === "Popular" ? dramas : dramas.filter(d => d.cat === cat);
    renderDramas(filtered);
}

function setActiveNav(id) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.style.display = 'block';
    setTimeout(() => t.style.display = 'none', 2000);
}

// Search Listeners
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    renderDramas(dramas.filter(d => d.title.toLowerCase().includes(term)));
});

searchBox.onclick = function() {
    this.classList.add('active');
    searchInput.focus();
};

// Add this to the end of your index.js initialization
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('action') === 'showFavorites') {
        // This calls the existing function you have for showing favorites
        showFavorites(); 
        
        // Clean the URL so a refresh doesn't keep opening My List
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});



// Initial Render
renderDramas(dramas);



