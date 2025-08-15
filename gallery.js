// gallery.js
document.addEventListener('DOMContentLoaded', function() {
    initializeGallery();
});

function initializeGallery() {
    // Load artworks and setup UI
    const artworks = loadArtworks();
    displayArtworks(artworks);
    
    // Setup category filter
    setupCategoryFilter();
    
    // Setup sorting
    setupSorting();
    
    // Setup search
    setupSearch();
    
    // Setup modal close button
    setupModal();
}

// Artworks data
function loadArtworks() {
    return [
        // Paintings
        {
            id: 1,
            title: "Starry Night Reverie",
            artist: "Elena Voskresenskaya",
            year: 2022,
            category: "painting",
            medium: "Oil on canvas",
            description: "A modern interpretation of Van Gogh's iconic style with vibrant colors",
            price: 4200,
            image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5"
        },
        {
            id: 2,
            title: "Mountain Sunrise",
            artist: "Carlos Mendez",
            year: 2021,
            category: "painting",
            medium: "Acrylic on canvas",
            description: "Vivid landscape capturing the first light on mountain peaks",
            price: 3800,
            image: "https://images.unsplash.com/photo-1578301978018-3005759f48f7"
        },
        {
            id: 14,
            title: "Surreal Metamorphosis",
            artist: "Claude Monet",
            year: 2021,
            category: "painting",
            medium: "Oil on canvas",
            description: "Dreamlike landscape with transforming natural forms",
            price: 6700,
            image: "https://images.unsplash.com/photo-1579547945413-497e1b99dac0"
        },
        {
            id: 16,
            title: "Ocean's Whisper",
            artist: "Marina Petrova",
            year: 2023,
            category: "painting",
            medium: "Watercolor",
            description: "Delicate seascape with subtle color transitions",
            price: 2900,
            image: "https://images.unsplash.com/photo-1531913764164-f85c52e6e654"
        },
        {
            id: 17,
            title: "Urban Rhythm",
            artist: "Jamal Williams",
            year: 2022,
            category: "painting",
            medium: "Mixed media",
            description: "Energetic depiction of city life with collage elements",
            price: 4500,
            image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5"
        },

        // Sculptures
        {
            id: 3,
            title: "Eternal Balance",
            artist: "Rajiv Kapoor",
            year: 2021,
            category: "sculpture",
            medium: "Bronze and marble",
            description: "Dynamic sculpture exploring tension between opposing forces",
            price: 12000,
            image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be"
        },
        {
            id: 5,
            title: "Fragmented Reality",
            artist: "Natalia Petrova",
            year: 2022,
            category: "sculpture",
            medium: "Glass and steel",
            description: "Interactive sculpture changing with viewer perspective",
            price: 8500,
            image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5"
        },
        {
            id: 6,
            title: "Whispering Winds",
            artist: "Hiroshi Tanaka",
            year: 2020,
            category: "sculpture",
            medium: "Bamboo and stone",
            description: "Kinetic sculpture responding to air currents",
            price: 6200,
            image: "https://images.unsplash.com/photo-1565992441121-4367c2967103"
        },
        {
            id: 15,
            title: "The Thinker Reimagined",
            artist: "Michelle Angelo",
            year: 2022,
            category: "sculpture",
            medium: "Resin with metallic finish",
            description: "Modern geometric reinterpretation of the classic pose",
            price: 9300,
            image: "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5"
        },
        {
            id: 18,
            title: "Celestial Form",
            artist: "Yuki Nakamura",
            year: 2023,
            category: "sculpture",
            medium: "Porcelain and gold leaf",
            description: "Delicate organic shapes inspired by celestial bodies",
            price: 7800,
            image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5"
        },

        // Photography
        {
            id: 7,
            title: "Desert Solitude",
            artist: "Amina Al-Mansoori",
            year: 2023,
            category: "photography",
            medium: "Archival pigment print",
            description: "Vast emptiness of desert dunes at golden hour",
            price: 1200,
            image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35"
        },
        {
            id: 8,
            title: "Metropolis Reflections",
            artist: "James Calloway",
            year: 2022,
            category: "photography",
            medium: "Limited edition print",
            description: "Urban architecture reflected in rain puddles",
            price: 950,
            image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308"
        },
        {
            id: 9,
            title: "Human Condition",
            artist: "Lena Müller",
            year: 2021,
            category: "photography",
            medium: "Black and white silver gelatin print",
            description: "Portrait series exploring vulnerability and resilience",
            price: 1800,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
        },
        {
            id: 19,
            title: "Arctic Silence",
            artist: "Olaf Petersen",
            year: 2023,
            category: "photography",
            medium: "Large format print",
            description: "Stark beauty of Arctic landscapes in winter",
            price: 2200,
            image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5"
        },
        {
            id: 20,
            title: "Street Ballet",
            artist: "Chen Wei",
            year: 2022,
            category: "photography",
            medium: "Digital C-print",
            description: "Candid moments of urban life in Shanghai",
            price: 1500,
            image: "https://images.unsplash.com/photo-1493863641943-9b68992a8d07"
        },

        // Digital Art
        {
            id: 10,
            title: "Neon Dreams",
            artist: "PixelPunk Collective",
            year: 2023,
            category: "digital",
            medium: "Digital print on aluminum",
            description: "Cyberpunk-inspired futuristic cityscape",
            price: 2500,
            image: "https://images.unsplash.com/photo-1639762681057-408e52192e55"
        },
        {
            id: 11,
            title: "Algorithmic Nature",
            artist: "AI-rtist X",
            year: 2022,
            category: "digital",
            medium: "Generative art NFT",
            description: "AI-generated organic forms with mathematical precision",
            price: 3800,
            image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e"
        },
        {
            id: 12,
            title: "Data Flow",
            artist: "Tara Digitalis",
            year: 2023,
            category: "digital",
            medium: "LED light installation",
            description: "Immersive visualization of real-time data streams",
            price: 7500,
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
        },
        {
            id: 21,
            title: "Digital Ecosystem",
            artist: "Neo Tokyo Studio",
            year: 2023,
            category: "digital",
            medium: "3D render print",
            description: "Futuristic bioluminescent environment",
            price: 3200,
           image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb"
        },
        {
            id: 22,
            title: "Virtual Botanica",
            artist: "Flora Digitalis",
            year: 2022,
            category: "digital",
            medium: "Animated NFT",
            description: "Hybrid plant species that evolve digitally",
            price: 4200,
            image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb"
        }
    ];
}

function setupCategoryFilter() {
    const categoryFilter = document.getElementById('category-filter');
    if (!categoryFilter) return;

    // Set initial value from URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
        categoryFilter.value = category;
        filterArtworksByCategory(category);
    }

    // Handle filter changes
    categoryFilter.addEventListener('change', function() {
        const category = this.value;
        updateURLParameter('category', category === 'all' ? null : category);
        filterArtworksByCategory(category);
    });
}

function filterArtworksByCategory(category) {
    const artworks = loadArtworks();
    let filteredArtworks = artworks;

    if (category && category !== 'all') {
        filteredArtworks = artworks.filter(artwork => 
            artwork.category === category
        );
    }

    displayArtworks(filteredArtworks);
}

function setupSorting() {
    const sortBy = document.getElementById('sort-by');
    if (!sortBy) return;

    // Set initial value from URL
    const urlParams = new URLSearchParams(window.location.search);
    const sort = urlParams.get('sort');
    if (sort) {
        sortBy.value = sort;
        sortArtworks(sort);
    }

    // Handle sort changes
    sortBy.addEventListener('change', function() {
        const sortValue = this.value;
        updateURLParameter('sort', sortValue);
        sortArtworks(sortValue);
    });
}

function sortArtworks(sortValue) {
    const artworksContainer = document.getElementById('gallery-artworks');
    if (!artworksContainer) return;

    const artworks = Array.from(document.querySelectorAll('.artwork-card'));
    
    artworks.sort((a, b) => {
        const aPrice = parseFloat(a.dataset.price);
        const bPrice = parseFloat(b.dataset.price);
        const aYear = parseInt(a.dataset.year);
        const bYear = parseInt(b.dataset.year);
        
        switch(sortValue) {
            case 'price-high': return bPrice - aPrice;
            case 'price-low': return aPrice - bPrice;
            case 'newest': return bYear - aYear;
            case 'oldest': return aYear - bYear;
            default: return 0;
        }
    });

    // Re-append sorted artworks
    artworks.forEach(artwork => artworksContainer.appendChild(artwork));
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    // Handle search input with debounce
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchArtworks(this.value.trim());
        }, 300);
    });

    // Initialize with any existing search term
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    if (searchTerm) {
        searchInput.value = searchTerm;
        searchArtworks(searchTerm);
    }
}

function searchArtworks(searchTerm) {
    const artworks = loadArtworks();
    let filteredArtworks = artworks;

    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredArtworks = artworks.filter(artwork => 
            artwork.title.toLowerCase().includes(term) ||
            artwork.artist.toLowerCase().includes(term) ||
            artwork.description.toLowerCase().includes(term) ||
            artwork.medium.toLowerCase().includes(term)
        );
        
        updateURLParameter('search', searchTerm);
    } else {
        updateURLParameter('search', null);
    }

    displayArtworks(filteredArtworks);
    
    // Highlight search terms
    if (searchTerm) {
        highlightSearchTerms(searchTerm);
    }
}

function highlightSearchTerms(term) {
    const elements = document.querySelectorAll('.art-title, .art-artist, .art-description, .art-medium');
    const regex = new RegExp(term, 'gi');
    
    elements.forEach(el => {
        const text = el.textContent;
        const highlighted = text.replace(regex, match => 
            `<span class="search-highlight">${match}</span>`
        );
        if (highlighted !== text) {
            el.innerHTML = highlighted;
        }
    });
}

function updateURLParameter(key, value) {
    const url = new URL(window.location);
    if (value) {
        url.searchParams.set(key, value);
    } else {
        url.searchParams.delete(key);
    }
    window.history.pushState({}, '', url);
}

function displayArtworks(artworks) {
    const galleryContainer = document.getElementById('gallery-artworks');
    if (!galleryContainer) return;

    galleryContainer.innerHTML = '';

    if (artworks.length === 0) {
        galleryContainer.innerHTML = '<p class="no-results">No artworks found matching your criteria.</p>';
        return;
    }

    artworks.forEach(artwork => {
        const artworkElement = document.createElement('div');
        artworkElement.className = 'artwork-card';
        artworkElement.dataset.price = artwork.price;
        artworkElement.dataset.year = artwork.year;
        artworkElement.dataset.category = artwork.category;
        
        artworkElement.innerHTML = `
            <div class="artwork-image-container">
                <img src="${artwork.image}" alt="${artwork.title}" loading="lazy">
                <span class="art-category-badge">${artwork.category.charAt(0).toUpperCase() + artwork.category.slice(1)}</span>
            </div>
            <div class="artwork-info">
                <h3 class="art-title">${artwork.title}</h3>
                <p class="art-artist">${artwork.artist}</p>
                <p class="art-medium">${artwork.medium}</p>
                <p class="art-year">${artwork.year}</p>
                <p class="art-price">$${artwork.price.toLocaleString()}</p>
                <button class="view-details" data-id="${artwork.id}">View Details</button>
            </div>
        `;
        galleryContainer.appendChild(artworkElement);
    });

    // Add event listeners to detail buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const artworkId = parseInt(this.getAttribute('data-id'));
            showArtworkDetails(artworkId);
        });
    });
}

function setupModal() {
    const modal = document.getElementById('art-modal');
    if (!modal) return;

    // Close modal handlers
    document.querySelector('.close-modal').addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function showArtworkDetails(artworkId) {
    const artworks = loadArtworks();
    const artwork = artworks.find(a => a.id === artworkId);
    if (!artwork) return;

    const modal = document.getElementById('art-modal');
    if (!modal) return;

    // Populate modal with artwork details
    document.getElementById('modal-image').src = artwork.image;
    document.getElementById('modal-image').alt = artwork.title;
    document.getElementById('modal-title').textContent = artwork.title;
    document.getElementById('modal-artist').textContent = `By ${artwork.artist}`;
    document.getElementById('modal-year').textContent = `Year: ${artwork.year}`;
    document.getElementById('modal-description').textContent = artwork.description;
    document.getElementById('modal-price').textContent = `Price: $${artwork.price.toLocaleString()}`;
    
    // Add category and medium to modal if they don't exist
    let categoryElement = document.getElementById('modal-category');
    if (!categoryElement) {
        categoryElement = document.createElement('p');
        categoryElement.className = 'modal-category';
        categoryElement.id = 'modal-category';
        document.querySelector('.modal-info').insertBefore(categoryElement, document.getElementById('modal-description'));
    }
    
    let mediumElement = document.getElementById('modal-medium');
    if (!mediumElement) {
        mediumElement = document.createElement('p');
        mediumElement.className = 'modal-medium';
        mediumElement.id = 'modal-medium';
        document.querySelector('.modal-info').insertBefore(mediumElement, document.getElementById('modal-description'));
    }
    
    categoryElement.textContent = `Category: ${artwork.category.charAt(0).toUpperCase() + artwork.category.slice(1)}`;
    mediumElement.textContent = `Medium: ${artwork.medium}`;

    // Show modal
    modal.style.display = 'flex';
}