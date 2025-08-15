// exhibitions.js
document.addEventListener('DOMContentLoaded', function() {
    initializeExhibitions();
});

function initializeExhibitions() {
    // Load exhibitions and setup UI
    const exhibitions = loadExhibitions();
    displayExhibitions(exhibitions);
    
    // Setup status filter
    setupStatusFilter();
    
    // Setup search
    setupSearch();
    
    // Setup modal
    setupModal();
}

function loadExhibitions() {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    
    // Array of local image paths (assuming you have 16 images)
    const localImages = [
        "IMAGES/PLACE1.jpg",
        "IMAGES/PLACES2.jpg",
        "IMAGES/PLACES3.jpg",
        "IMAGES/PLACE4.jpg",
        "IMAGES/PLACES5.jpg",
        "IMAGES/PLACES6.jpg",
        "IMAGES/PLACES7.jpg",
        "IMAGES/PLACES8.jpg",
        "IMAGES/PLACES9.jpg",
        "IMAGES/PLACES10.jpg",
        "IMAGES/PLACES11.jpg",
        "IMAGES/PLACES12.jpg",
        "IMAGES/PLACES13.jpg",
        "IMAGES/PLACES14.jpg",
        "IMAGES/PLACES15.jpg",
        "IMAGES/PLACES16.jpg"
    ];

    // Function to get a local image (cycles through the array)
    const getLocalImage = (index) => localImages[index % localImages.length];
    
    return [
        // Current Exhibitions (8)
        {
            id: 2,
            title: "Urban Expressions",
            startDate: new Date(currentYear, 5, 1),
            endDate: new Date(currentYear, 6, 15),
            location: "Downtown Arts Center, Chicago",
            description: "Exploring the vibrant street art culture with works from renowned urban artists.",
            artists: ["Jamal Williams", "Chen Wei", "Neo Tokyo Studio"],
            status: "current",
            image: getLocalImage(1)
        },
        {
            id: 3,
            title: "Nature Reimagined",
            startDate: new Date(currentYear, 4, 20),
            endDate: new Date(currentYear, 7, 10),
            location: "Natural History Museum, London",
            description: "Artworks that reinterpret natural forms through digital and traditional mediums.",
            artists: ["Hiroshi Tanaka", "Flora Digitalis", "Olaf Petersen"],
            status: "current",
            image: getLocalImage(2)
        },
        {
            id: 4,
            title: "Abstract Realities",
            startDate: new Date(currentYear, 5, 10),
            endDate: new Date(currentYear, 7, 5),
            location: "Modern Art Space, Berlin",
            description: "A journey through abstract expressionism with works from international artists.",
            artists: ["Claude Monet", "Marina Petrova", "Tara Digitalis"],
            status: "current",
            image: getLocalImage(3)
        },
        {
            id: 5,
            title: "Digital Frontiers",
            startDate: new Date(currentYear, 4, 1),
            endDate: new Date(currentYear, 6, 30),
            location: "Tech Art Gallery, San Francisco",
            description: "Exploring the intersection of technology and art with immersive digital installations.",
            artists: ["AI-rtist X", "PixelPunk Collective", "Neo Tokyo Studio"],
            status: "current",
            image: getLocalImage(4)
        },
        {
            id: 6,
            title: "Faces of Humanity",
            startDate: new Date(currentYear, 5, 5),
            endDate: new Date(currentYear, 7, 20),
            location: "Portrait Gallery, Paris",
            description: "A diverse collection of portraits capturing the human experience across cultures.",
            artists: ["Lena Müller", "Amina Al-Mansoori", "James Calloway"],
            status: "current",
            image: getLocalImage(5)
        },
        {
            id: 7,
            title: "Material Explorations",
            startDate: new Date(currentYear, 5, 10),
            endDate: new Date(currentYear, 7, 25),
            location: "Craft Center, Milan",
            description: "Innovative uses of materials in contemporary art and design.",
            artists: ["Rajiv Kapoor", "Natalia Petrova", "Michelle Angelo"],
            status: "current",
            image: getLocalImage(6)
        },
        {
            id: 8,
            title: "Light and Space",
            startDate: new Date(currentYear, 5, 1),
            endDate: new Date(currentYear, 7, 31),
            location: "Luminance Gallery, Los Angeles",
            description: "Explorations of perception through light-based works and installations.",
            artists: ["Elena Voskresenskaya", "Carlos Mendez", "PixelPunk Collective"],
            status: "current",
            image: getLocalImage(7)
        },

        // Upcoming Exhibitions (10)
        {
            id: 9,
            title: "Future Visions",
            startDate: new Date(currentYear, 7, 15),
            endDate: new Date(currentYear, 8, 30),
            location: "Innovation Hub, Tokyo",
            description: "Speculative art exploring possible futures through various media.",
            artists: ["AI-rtist X", "Neo Tokyo Studio", "Tara Digitalis"],
            status: "upcoming",
            image: getLocalImage(8)
        },
        {
            id: 11,
            title: "Eco-Conscious",
            startDate: new Date(currentYear, 8, 10),
            endDate: new Date(currentYear, 10, 5),
            location: "Green Gallery, Copenhagen",
            description: "Artworks created with sustainable materials addressing environmental themes.",
            artists: ["Hiroshi Tanaka", "Flora Digitalis", "Yuki Nakamura"],
            status: "upcoming",
            image: getLocalImage(10)
        },
        {
            id: 12,
            title: "Minimalist Expressions",
            startDate: new Date(currentYear, 9, 1),
            endDate: new Date(currentYear, 10, 15),
            location: "White Space Gallery, Berlin",
            description: "Exploring the power of simplicity in contemporary art.",
            artists: ["Marina Petrova", "Carlos Mendez", "Rajiv Kapoor"],
            status: "upcoming",
            image: getLocalImage(11)
        },
        {
            id: 13,
            title: "Cultural Crossroads",
            startDate: new Date(currentYear, 9, 15),
            endDate: new Date(currentYear, 11, 30),
            location: "World Art Museum, Dubai",
            description: "Artworks that bridge cultural divides and celebrate diversity.",
            artists: ["Amina Al-Mansoori", "Chen Wei", "Jamal Williams"],
            status: "upcoming",
            image: getLocalImage(12)
        },
        {
            id: 14,
            title: "Digital Dreams",
            startDate: new Date(currentYear, 10, 1),
            endDate: new Date(currentYear, 11, 15),
            location: "New Media Center, Seoul",
            description: "Immersive digital experiences that challenge perception.",
            artists: ["PixelPunk Collective", "AI-rtist X", "Tara Digitalis"],
            status: "upcoming",
            image: getLocalImage(13)
        },
        {
            id: 15,
            title: "Sculptural Forms",
            startDate: new Date(currentYear, 10, 10),
            endDate: new Date(currentYear + 1, 0, 10),
            location: "Sculpture Park, Barcelona",
            description: "Contemporary sculptures in dialogue with architectural space.",
            artists: ["Rajiv Kapoor", "Natalia Petrova", "Michelle Angelo"],
            status: "upcoming",
            image: getLocalImage(14)
        },
        {
            id: 16,
            title: "Textural Landscapes",
            startDate: new Date(currentYear + 1, 0, 15),
            endDate: new Date(currentYear + 1, 2, 1),
            location: "Terrain Gallery, Vancouver",
            description: "Artworks that explore texture in landscape representation.",
            artists: ["Olaf Petersen", "Hiroshi Tanaka", "Marina Petrova"],
            status: "upcoming",
            image: getLocalImage(15)
        },
        {
            id: 17,
            title: "Metamorphosis",
            startDate: new Date(currentYear + 1, 1, 1),
            endDate: new Date(currentYear + 1, 3, 15),
            location: "Transform Gallery, Melbourne",
            description: "Artworks exploring transformation and change.",
            artists: ["Flora Digitalis", "Yuki Nakamura", "Neo Tokyo Studio"],
            status: "upcoming",
            image: getLocalImage(5)
        },
        {
            id: 18,
            title: "Urban Narratives",
            startDate: new Date(currentYear + 1, 2, 1),
            endDate: new Date(currentYear + 1, 4, 15),
            location: "City Arts Center, Toronto",
            description: "Stories of city life through various artistic lenses.",
            artists: ["Jamal Williams", "Chen Wei", "Lena Müller"],
            status: "upcoming",
            image: getLocalImage(1)
        },

        // Past Exhibitions (15+)
        {
            id: 19,
            title: "Timeless Classics",
            startDate: new Date(currentYear - 1, 0, 15),
            endDate: new Date(currentYear - 1, 2, 30),
            location: "Heritage Museum, Vienna",
            description: "Masterpieces from the 19th and 20th centuries.",
            artists: ["Claude Monet", "Michelle Angelo", "Rajiv Kapoor"],
            status: "past",
            image: getLocalImage(2)
        },
        {
            id: 20,
            title: "Urban Impressions",
            startDate: new Date(currentYear - 1, 1, 1),
            endDate: new Date(currentYear - 1, 3, 15),
            location: "Metro Gallery, Berlin",
            description: "Cityscapes and urban life through artists' eyes.",
            artists: ["Jamal Williams", "Chen Wei", "James Calloway"],
            status: "past",
            image: getLocalImage(3)
        },
        {
            id: 21,
            title: "Digital Revolution",
            startDate: new Date(currentYear - 1, 2, 1),
            endDate: new Date(currentYear - 1, 4, 15),
            location: "Tech Art Space, San Francisco",
            description: "The evolution of digital art over the past decade.",
            artists: ["PixelPunk Collective", "AI-rtist X", "Tara Digitalis"],
            status: "past",
            image: getLocalImage(4)
        },
        {
            id: 22,
            title: "Natural Wonders",
            startDate: new Date(currentYear - 1, 3, 1),
            endDate: new Date(currentYear - 1, 5, 15),
            location: "Nature Gallery, Vancouver",
            description: "Art inspired by the beauty of the natural world.",
            artists: ["Hiroshi Tanaka", "Olaf Petersen", "Yuki Nakamura"],
            status: "past",
            image: getLocalImage(5)
        },
        {
            id: 23,
            title: "Cultural Tapestry",
            startDate: new Date(currentYear - 1, 4, 1),
            endDate: new Date(currentYear - 1, 6, 15),
            location: "World Arts Museum, Dubai",
            description: "Artworks representing diverse cultural traditions.",
            artists: ["Amina Al-Mansoori", "Chen Wei", "Lena Müller"],
            status: "past",
            image: getLocalImage(6)
        },
        {
            id: 24,
            title: "Abstract Dimensions",
            startDate: new Date(currentYear - 1, 5, 1),
            endDate: new Date(currentYear - 1, 7, 15),
            location: "Modern Art Space, New York",
            description: "Exploring non-representational art forms.",
            artists: ["Carlos Mendez", "Elena Voskresenskaya", "Marina Petrova"],
            status: "past",
            image: getLocalImage(7)
        },
        {
            id: 25,
            title: "Sculptural Visions",
            startDate: new Date(currentYear - 1, 6, 1),
            endDate: new Date(currentYear - 1, 8, 15),
            location: "Sculpture Garden, London",
            description: "Innovative approaches to three-dimensional art.",
            artists: ["Rajiv Kapoor", "Natalia Petrova", "Michelle Angelo"],
            status: "past",
            image: getLocalImage(8)
        },
        {
            id: 27,
            title: "Minimalist Expressions",
            startDate: new Date(currentYear - 1, 8, 1),
            endDate: new Date(currentYear - 1, 10, 15),
            location: "White Space Gallery, Berlin",
            description: "The power of simplicity in contemporary art.",
            artists: ["Marina Petrova", "Carlos Mendez", "Claude Monet"],
            status: "past",
            image: getLocalImage(10)
        },
        {
            id: 28,
            title: "Digital Frontiers",
            startDate: new Date(currentYear - 1, 9, 1),
            endDate: new Date(currentYear - 1, 11, 15),
            location: "New Media Center, Tokyo",
            description: "Cutting-edge digital art installations.",
            artists: ["PixelPunk Collective", "AI-rtist X", "Neo Tokyo Studio"],
            status: "past",
            image: getLocalImage(11)
        },
        {
            id: 29,
            title: "Cultural Fusion",
            startDate: new Date(currentYear - 2, 0, 15),
            endDate: new Date(currentYear - 2, 2, 30),
            location: "Global Arts Center, Singapore",
            description: "Artworks that blend cultural influences.",
            artists: ["Chen Wei", "Amina Al-Mansoori", "Jamal Williams"],
            status: "past",
            image: getLocalImage(12)
        },
        {
            id: 30,
            title: "Organic Forms",
            startDate: new Date(currentYear - 2, 1, 1),
            endDate: new Date(currentYear - 2, 3, 15),
            location: "Natural History Museum, London",
            description: "Art inspired by biological structures and growth patterns.",
            artists: ["Hiroshi Tanaka", "Flora Digitalis", "Yuki Nakamura"],
            status: "past",
            image: getLocalImage(13)
        },
        {
            id: 31,
            title: "Urban Rhythms",
            startDate: new Date(currentYear - 2, 2, 1),
            endDate: new Date(currentYear - 2, 4, 15),
            location: "City Arts Museum, New York",
            description: "Capturing the energy and movement of urban life.",
            artists: ["Jamal Williams", "Chen Wei", "James Calloway"],
            status: "past",
            image: getLocalImage(14)
        },
        {
            id: 32,
            title: "Light and Space",
            startDate: new Date(currentYear - 2, 3, 1),
            endDate: new Date(currentYear - 2, 5, 15),
            location: "Luminance Gallery, Los Angeles",
            description: "Explorations of perception through light-based works.",
            artists: ["Elena Voskresenskaya", "Carlos Mendez", "PixelPunk Collective"],
            status: "past",
            image: getLocalImage(15)
        },
        
        {
            id: 34,
            title: "Digital Nature",
            startDate: new Date(currentYear - 2, 5, 1),
            endDate: new Date(currentYear - 2, 7, 15),
            location: "Hybrid Arts Space, Seoul",
            description: "Where technology meets organic forms.",
            artists: ["AI-rtist X", "Flora Digitalis", "Neo Tokyo Studio"],
            status: "past",
            image: getLocalImage(1)
        }
    ].map(exhibition => {
        // Determine status based on current date
        const now = new Date();
        if (now > exhibition.endDate) {
            exhibition.status = "past";
        } else if (now >= exhibition.startDate && now <= exhibition.endDate) {
            exhibition.status = "current";
        } else {
            exhibition.status = "upcoming";
        }
        return exhibition;
    });
}

// ... (rest of the functions remain exactly the same as in your original code)

function setupStatusFilter() {
    const statusFilter = document.getElementById('status-filter');
    if (!statusFilter) return;

    // Set initial value from URL
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get('status');
    if (status) {
        statusFilter.value = status;
        filterExhibitionsByStatus(status);
    }

    // Handle filter changes
    statusFilter.addEventListener('change', function() {
        const status = this.value;
        updateURLParameter('status', status === 'all' ? null : status);
        filterExhibitionsByStatus(status);
    });
}

function filterExhibitionsByStatus(status) {
    const exhibitions = loadExhibitions();
    let filteredExhibitions = exhibitions;

    if (status && status !== 'all') {
        filteredExhibitions = exhibitions.filter(exhibition => 
            exhibition.status === status
        );
    }

    displayExhibitions(filteredExhibitions);
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    // Handle search input with debounce
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchExhibitions(this.value.trim());
        }, 300);
    });

    // Initialize with any existing search term
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    if (searchTerm) {
        searchInput.value = searchTerm;
        searchExhibitions(searchTerm);
    }
}

function searchExhibitions(searchTerm) {
    const exhibitions = loadExhibitions();
    let filteredExhibitions = exhibitions;

    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredExhibitions = exhibitions.filter(exhibition => 
            exhibition.title.toLowerCase().includes(term) ||
            exhibition.artists.some(artist => artist.toLowerCase().includes(term)) ||
            exhibition.description.toLowerCase().includes(term) ||
            exhibition.location.toLowerCase().includes(term)
        );
        
        updateURLParameter('search', searchTerm);
    } else {
        updateURLParameter('search', null);
    }

    displayExhibitions(filteredExhibitions);
    
    // Highlight search terms
    if (searchTerm) {
        highlightSearchTerms(searchTerm);
    }
}

function highlightSearchTerms(term) {
    const elements = document.querySelectorAll('.exhibition-title, .exhibition-artists, .exhibition-description, .exhibition-location');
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

function displayExhibitions(exhibitions) {
    const currentContainer = document.querySelector('.exhibitions-container');
    const pastContainer = document.getElementById('past-exhibitions-grid');
    
    if (!currentContainer || !pastContainer) return;

    // Clear existing content
    currentContainer.innerHTML = '';
    pastContainer.innerHTML = '';

    if (exhibitions.length === 0) {
        currentContainer.innerHTML = '<p class="no-results">No exhibitions found matching your criteria.</p>';
        return;
    }

    exhibitions.forEach(exhibition => {
        const exhibitionElement = createExhibitionCard(exhibition);
        
        if (exhibition.status === 'past') {
            pastContainer.appendChild(exhibitionElement);
        } else {
            currentContainer.appendChild(exhibitionElement);
        }
    });
}

function createExhibitionCard(exhibition) {
    const exhibitionElement = document.createElement('div');
    exhibitionElement.className = 'exhibition-card';
    exhibitionElement.dataset.status = exhibition.status;
    exhibitionElement.dataset.startDate = exhibition.startDate.getTime();
    exhibitionElement.dataset.endDate = exhibition.endDate.getTime();
    
    // Format date as "Month Day - Month Day, Year"
    const startMonth = exhibition.startDate.toLocaleString('default', { month: 'long' });
    const endMonth = exhibition.endDate.toLocaleString('default', { month: 'long' });
    const startDay = exhibition.startDate.getDate();
    const endDay = exhibition.endDate.getDate();
    const year = exhibition.startDate.getFullYear();
    
    let dateString;
    if (startMonth === endMonth) {
        dateString = `${startMonth} ${startDay} - ${endDay}, ${year}`;
    } else {
        dateString = `${startMonth} ${startDay} - ${endMonth} ${endDay}, ${year}`;
    }
    
    exhibitionElement.innerHTML = `
        <img src="${exhibition.image}" alt="${exhibition.title}" loading="lazy">
        <div class="exhibition-info">
            <h2 class="exhibition-title">${exhibition.title}</h2>
            <p class="exhibition-date">${dateString}</p>
            <p class="exhibition-location">${exhibition.location}</p>
            <p class="exhibition-artists">Artists: ${exhibition.artists.join(', ')}</p>
            <p class="exhibition-description">${exhibition.description}</p>
            <button class="btn view-details" data-id="${exhibition.id}">View Details</button>
        </div>
    `;
    
    return exhibitionElement;
}

function setupModal() {
    const modal = document.getElementById('exhibition-modal');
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

    // Add event listeners to all detail buttons (including dynamically loaded ones)
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('view-details')) {
            const exhibitionId = parseInt(event.target.getAttribute('data-id'));
            showExhibitionDetails(exhibitionId);
        }
    });
}

function showExhibitionDetails(exhibitionId) {
    const exhibitions = loadExhibitions();
    const exhibition = exhibitions.find(e => e.id === exhibitionId);
    if (!exhibition) return;

    const modal = document.getElementById('exhibition-modal');
    if (!modal) return;

    // Format date for display
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const startDate = exhibition.startDate.toLocaleDateString(undefined, options);
    const endDate = exhibition.endDate.toLocaleDateString(undefined, options);
    const dateString = `${startDate} - ${endDate}`;

    // Populate modal with exhibition details
    document.getElementById('modal-exhibition-image').src = exhibition.image;
    document.getElementById('modal-exhibition-image').alt = exhibition.title;
    document.getElementById('modal-exhibition-title').textContent = exhibition.title;
    document.getElementById('modal-exhibition-dates').textContent = dateString;
    document.getElementById('modal-exhibition-location').textContent = exhibition.location;
    document.getElementById('modal-exhibition-description').textContent = exhibition.description;
    
    // Create artists list if it doesn't exist
    let artistsElement = document.getElementById('modal-exhibition-artists');
    if (!artistsElement) {
        artistsElement = document.createElement('p');
        artistsElement.id = 'modal-exhibition-artists';
        document.querySelector('.modal-info').appendChild(artistsElement);
    }
    artistsElement.textContent = `Featured Artists: ${exhibition.artists.join(', ')}`;

    // Show modal
    modal.style.display = 'flex';
}