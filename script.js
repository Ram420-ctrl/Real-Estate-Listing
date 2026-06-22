// Sample Mock Inventory Data Store
let propertyDatabase = [
    {
        id: 1,
        title: "Sunset Luxury Contemporary Villa",
        type: "villa",
        price: 850000,
        location: "Malibu, CA",
        beds: 4,
        baths: 4,
        image: "https://unsplash.com"
    },
    {
        id: 2,
        title: "Industrial Minimalist Apartment",
        type: "apartment",
        price: 420000,
        location: "Brooklyn, NY",
        beds: 2,
        baths: 1,
        image: "https://unsplash.com"
    },
    {
        id: 3,
        title: "Charming Multi-Family Craftsman",
        type: "house",
        price: 295000,
        location: "Austin, TX",
        beds: 3,
        baths: 2,
        image: "https://unsplash.com"
    }
];

// Initialize and render the property grid on load
document.addEventListener("DOMContentLoaded", () => {
    renderGrid(propertyDatabase);
});

// Render cards dynamically into the HTML container
function renderGrid(dataset) {
    const grid = document.getElementById("listings-grid");
    const noResults = document.getElementById("no-results");
    grid.innerHTML = "";

    if (dataset.length === 0) {
        noResults.classList.remove("hidden");
        return;
    }
    noResults.classList.add("hidden");

    dataset.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="card-img-box">
                <span class="tag-badge">${item.type}</span>
                <img src="${item.image || 'https://unsplash.com'}" alt="${item.title}" onerror="this.src='https://unsplash.com'">
            </div>
            <div class="card-info">
                <div class="card-price">$${item.price.toLocaleString()}</div>
                <h3 class="card-title" title="${item.title}">${item.title}</h3>
                <div class="card-loc">${item.location}</div>
                <div class="card-specs">
                    <span>🛏️ ${item.beds} Bed${item.beds !== 1 ? 's' : ''}</span>
                    <span>🛁 ${item.baths} Bath${item.baths !== 1 ? 's' : ''}</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter engine: monitors strings, selected ranges, and categories
function filterProperties() {
    const query = document.getElementById("search-input").value.toLowerCase().trim();
    const typeValue = document.getElementById("type-filter").value;
    const priceValue = document.getElementById("price-filter").value;

    const filtered = propertyDatabase.filter(item => {
        // Text Evaluation Match
        const matchesText = item.title.toLowerCase().includes(query) || 
                            item.location.toLowerCase().includes(query);
        
        // Category Dropdown Match
        const matchesType = (typeValue === "all") || (item.type === typeValue);
        
        // Multi-tier Range Calculation Match
        let matchesPrice = true;
        if (priceValue !== "any") {
            const [min, max] = priceValue.split("-");
            if (max === "max") {
                matchesPrice = item.price >= parseInt(min);
            } else {
                matchesPrice = item.price >= parseInt(min) && item.price <= parseInt(max);
            }
        }

        return matchesText && matchesType && matchesPrice;
    });

    renderGrid(filtered);
}

// Modal Visibility State Controller
function toggleModal(shouldOpen) {
    const modal = document.getElementById("form-modal");
    if (shouldOpen) {
        modal.classList.remove("hidden");
    } else {
        modal.classList.add("hidden");
        document.getElementById("property-form").reset();
    }
}

// Appends user input to data store array and triggers interface rebuilds
function handleFormSubmit(event) {
    event.preventDefault();

    const newProperty = {
        id: Date.now(),
        title: document.getElementById("form-title").value.trim(),
        type: document.getElementById("form-type").value,
        price: Number(document.getElementById("form-price").value),
        location: document.getElementById("form-location").value.trim(),
        beds: Number(document.getElementById("form-beds").value),
        baths: Number(document.getElementById("form-baths").value),
        image: document.getElementById("form-image").value.trim()
    };

    // Inject object into runtime data stack
    propertyDatabase.unshift(newProperty);

    // Close form dialog and refresh interface views
    toggleModal(false);
    filterProperties();
}
