

// 1. Initial Data (Matches your existing list)
const initialDramas = [
    { title: "Divorce, My Happily Ever After", cat: "CEO", id: "x9uhv34", views: "240k" },
    { title: "My Sister is The Warlord Queen", cat: "Warlord", id: "x9xyzlk", views: "1.2M" },
    { title: "Leveling System", cat: "System", id: "x9yh4c2", views: "1.1M" }
];

// 2. Load dramas from LocalStorage or use initial list
let dramas = JSON.parse(localStorage.getItem('neonDramas')) || initialDramas;

const tableBody = document.getElementById('adminTableBody');
const adminForm = document.getElementById('adminForm');

// 3. Function to render the table
function renderTable() {
    tableBody.innerHTML = '';
    dramas.forEach((drama, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="https://www.dailymotion.com/thumbnail/video/${drama.id}" class="thumb-preview"></td>
            <td><strong>${drama.title}</strong></td>
            <td>${drama.cat}</td>
            <td><code>${drama.id}</code></td>
            <td>
                <button class="btn-delete" onclick="deleteDrama(${index})">
                    <i class="ph ph-trash"></i> Delete
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
    // Save to localStorage every time we render
    localStorage.setItem('neonDramas', JSON.stringify(dramas));
}

// 4. Handle Insert
adminForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newDrama = {
        title: document.getElementById('title').value,
        cat: document.getElementById('category').value,
        id: document.getElementById('dmID').value,
        views: document.getElementById('views').value || "0"
    };

    dramas.unshift(newDrama); // Add to start of list
    renderTable();
    adminForm.reset();
    alert("Drama added successfully!");
});

// 5. Handle Delete
window.deleteDrama = function(index) {
    if (confirm("Are you sure you want to delete this drama?")) {
        dramas.splice(index, 1);
        renderTable();
    }
};

// Initial Load
renderTable();