// Artists data
const artists = [
    {
        id: 1,
        name: "Elena Voskresenskaya",
        medium: "Oil Painting",
        bio: "Russian-born contemporary artist known for her vibrant reinterpretations of classic styles. Elena's work explores the intersection of traditional techniques and modern themes.",
        nationality: "Russian",
        website: "elenavart.com",
        imageUrl: "images/artist1.jpg",
        works: [1, 14]
    },
    {
        id: 2,
        name: "Marcus Chen",
        medium: "Acrylic Painting",
        bio: "Abstract expressionist painter based in New York, known for bold color compositions.",
        nationality: "American",
        website: "marcuschenart.com",
        imageUrl: "images/artist2.jpg",
        works: [2]
    },
    {
        id: 3,
        name: "Sophie Laurent",
        medium: "Mixed Media",
        bio: "French artist combining traditional techniques with modern materials in urban landscapes.",
        nationality: "French",
        website: "sophielaurent.art",
        imageUrl: "images/artists3.jpg",
        works: [3]
    },
    {
        id: 4,
        name: "Rajiv Kapoor",
        medium: "Sculpture",
        bio: "Indian sculptor working with bronze and marble to create dynamic forms.",
        nationality: "Indian",
        website: "rajivkapoor.sculpture",
        imageUrl: "images/artists4.jpg",
        works: [5, 15]
    },
    {
        id: 5,
        name: "Natalia Petrova",
        medium: "Sculpture",
        bio: "Russian glass artist creating interactive sculptures that play with light and perception.",
        nationality: "Russian",
        website: "nataliapetrova.art",
        imageUrl: "images/artists5.jpg",
        works: [6]
    },
    {
        id: 6,
        name: "Hiroshi Tanaka",
        medium: "Sculpture",
        bio: "Japanese artist specializing in kinetic bamboo sculptures that respond to natural elements.",
        nationality: "Japanese",
        website: "hiroshitanaka.jp",
        imageUrl: "images/artists6.jpg",
        works: [7]
    },
    {
        id: 7,
        name: "Amina Al-Mansoori",
        medium: "Photography",
        bio: "Emirati photographer capturing the raw beauty of Middle Eastern landscapes and cultures.",
        nationality: "Emirati",
        website: "amina-photo.ae",
        imageUrl: "images/artists17.jpg",
        works: [8]
    },
    {
        id: 8,
        name: "James Calloway",
        medium: "Photography",
        bio: "Urban photographer documenting city life through unique perspectives and reflections.",
        nationality: "British",
        website: "jamescalloway.photo",
        imageUrl: "images/artists18.jpg",
        works: [9]
    },
    {
        id: 9,
        name: "Lena Müller",
        medium: "Photography",
        bio: "German portrait photographer exploring human emotions and social conditions.",
        nationality: "German",
        website: "lenamueller.photo",
        imageUrl: "images/artists9.jpg",
        works: [10]
    },
    {
        id: 10,
        name: "PixelPunk Collective",
        medium: "Digital Art",
        bio: "International group of digital artists creating cyberpunk-inspired futuristic artworks.",
        nationality: "International",
        website: "pixelpunk.io",
        imageUrl: "images/artists10.jpg",
        works: [11]
    },
    {
        id: 11,
        name: "AI-rtist X",
        medium: "Digital Art",
        bio: "Anonymous artist collective exploring the boundaries of AI-generated artwork.",
        nationality: "Global",
        website: "ai-rtistx.xyz",
        imageUrl: "images/artists11.jpg",
        works: [12]
    },
    {
        id: 12,
        name: "Tara Digitalis",
        medium: "Digital Art",
        bio: "Interactive media artist creating immersive digital experiences with light and sound.",
        nationality: "Canadian",
        website: "taradigitalis.ca",
        imageUrl: "images/artists12.jpg",
        works: [13]
    },
    {
        id: 13,
        name: "Claude Monet",
        medium: "Oil Painting",
        bio: "Legendary French impressionist painter, known for his landscape and water lily series.",
        nationality: "French",
        website: "monetfoundation.fr",
        imageUrl: "images/artists13.jpg",
        works: [14]
    },
    {
        id: 14,
        name: "Michelle Angelo",
        medium: "Sculpture",
        bio: "Contemporary sculptor reimagining classical forms with modern materials and techniques.",
        nationality: "Italian",
        website: "michelleangelo.sculpture",
        imageUrl: "images/artists14.jpg",
        works: [15]
    },
    {
        id: 15,
        name: "Yuki Nakamura",
        medium: "Watercolor",
        bio: "Japanese watercolor artist specializing in delicate floral compositions and nature scenes.",
        nationality: "Japanese",
        website: "yukinakamura.art",
        imageUrl: "images/artists15.jpg",
        works: [16]
    }
];

// Artworks data (must be defined for the modal to work)
const artworks = [
    // Add your artworks data here
    // Example:
    {
        id: 1,
        title: "Example Artwork",
        artist: "Elena Voskresenskaya",
        artistId: 1,
        medium: "Oil on canvas",
        year: 2023,
        price: 2500,
        description: "Beautiful example artwork",
        imageUrl: "images/artwork1.jpg"
    },
    // Add all other artworks referenced in the artists' works arrays
];

// Function to display artists
function displayArtists(artistsToDisplay) {
    const container = document.getElementById('artists-container');
    if (!container) return;

    container.innerHTML = '';

    if (artistsToDisplay.length === 0) {
        container.innerHTML = '<p class="no-results">No artists found matching your criteria.</p>';
        return;
    }

    artistsToDisplay.forEach(artist => {
        const artistElement = document.createElement('div');
        artistElement.className = 'artist-card';
        artistElement.innerHTML = `
            <img src="${artist.imageUrl}" alt="${artist.name}" loading="lazy">
            <div class="artist-info">
                <h3>${artist.name}</h3>
                <p>${artist.medium}</p>
                <button class="view-artist-btn" data-id="${artist.id}">View Profile</button>
            </div>
        `;
        container.appendChild(artistElement);
    });

    // Add event listener to the container for delegation
    container.addEventListener('click', function(event) {
        const button = event.target.closest('.view-artist-btn');
        if (button) {
            const artistId = parseInt(button.getAttribute('data-id'));
            showArtistModal(artistId);
        }
    });
}

// Function to show artist modal
function showArtistModal(artistId) {
    console.log('Attempting to show modal for artist:', artistId);
    const artist = artists.find(a => a.id === artistId);
    if (!artist) {
        console.error('Artist not found with ID:', artistId);
        return;
    }

    const modal = document.getElementById('artist-modal');
    if (!modal) {
        console.error('Artist modal element not found');
        return;
    }

    // Set all modal content
    document.getElementById('modal-artist-image').src = artist.imageUrl;
    document.getElementById('modal-artist-image').alt = artist.name;
    document.getElementById('modal-artist-name').textContent = artist.name;
    document.getElementById('modal-artist-medium').textContent = artist.medium;
    document.getElementById('modal-artist-bio').textContent = artist.bio;
    document.getElementById('modal-artist-nationality').textContent = `Nationality: ${artist.nationality}`;
    document.getElementById('modal-artist-website').innerHTML = `Website: <a href="https://${artist.website}" target="_blank">${artist.website}</a>`;

    // Clear and populate works grid
    const worksGrid = document.getElementById('works-grid');
    worksGrid.innerHTML = '';

    artist.works.forEach(workId => {
        const artwork = artworks.find(a => a.id === workId);
        if (artwork) {
            const workElement = document.createElement('div');
            workElement.className = 'artist-work';
            workElement.innerHTML = `
                <img src="${artwork.imageUrl}" alt="${artwork.title}" data-id="${artwork.id}">
                <p>${artwork.title}</p>
            `;
            worksGrid.appendChild(workElement);

            workElement.addEventListener('click', function() {
                showArtworkModal(artwork);
            });
        }
    });

    // Show the modal
    modal.style.display = 'flex';

    // Close button handler
    document.querySelector('.close-modal').onclick = function() {
        modal.style.display = 'none';
    };

    // Click outside handler
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

// Function to show artwork in modal
function showArtworkModal(artwork) {
    if (!artwork) return;

    const modal = document.getElementById('artwork-modal');
    if (!modal) return;

    document.getElementById('modal-artwork-image').src = artwork.imageUrl;
    document.getElementById('modal-artwork-image').alt = artwork.title;
    document.getElementById('modal-artwork-title').textContent = artwork.title;
    document.getElementById('modal-artwork-artist').innerHTML = `By <a href="artists.html?id=${artwork.artistId}">${artwork.artist}</a>`;
    document.getElementById('modal-artwork-medium').textContent = `Medium: ${artwork.medium}`;
    document.getElementById('modal-artwork-year').textContent = `Year: ${artwork.year}`;
    document.getElementById('modal-artwork-price').textContent = `Price: $${artwork.price.toLocaleString()}`;
    document.getElementById('modal-artwork-description').textContent = artwork.description;

    modal.style.display = 'flex';

    document.querySelector('.close-modal').onclick = function() {
        modal.style.display = 'none';
    };

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

// Enhanced search functionality
function setupSearch() {
    const searchForm = document.querySelector('.search');
    const searchInput = document.getElementById('search-input');
    
    if (searchForm && searchInput) {
        // Handle form submission
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            performSearch();
        });

        // Add real-time search with debounce
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                performSearch();
            }, 300);
        });

        // Initialize with any existing search term
        const urlParams = new URLSearchParams(window.location.search);
        const searchTerm = urlParams.get('search');
        if (searchTerm) {
            searchInput.value = searchTerm;
            performSearch();
        }
    }
}

function performSearch() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const container = document.getElementById('artists-container');
    
    if (!container) return;

    // Show loading state
    container.innerHTML = '<div class="loading">Searching artists...</div>';

    // Small delay to allow UI to update
    setTimeout(() => {
        let filteredArtists = [...artists];

        if (searchTerm) {
            filteredArtists = artists.filter(artist => {
                const nameMatch = artist.name.toLowerCase().includes(searchTerm);
                const nameParts = artist.name.toLowerCase().split(' ');
                const partialNameMatch = nameParts.some(part => part.startsWith(searchTerm));
                return nameMatch || partialNameMatch;
            });

            // Update URL without reloading
            window.history.pushState({}, '', `?search=${encodeURIComponent(searchTerm)}`);
        } else {
            window.history.pushState({}, '', window.location.pathname);
        }

        displayArtists(filteredArtists);

        // Add search term highlighting
        if (searchTerm && filteredArtists.length > 0) {
            highlightSearchTerms(searchTerm);
        }
    }, 100);
}

function highlightSearchTerms(searchTerm) {
    document.querySelectorAll('.artist-card h3').forEach(nameElement => {
        const name = nameElement.textContent;
        const regex = new RegExp(searchTerm, 'gi');
        const highlightedName = name.replace(regex, match => 
            `<span class="search-highlight">${match}</span>`
        );
        nameElement.innerHTML = highlightedName;
    });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded');
    
    if (document.getElementById('artists-container')) {
        console.log('Initializing artists page');
        
        // Initialize search functionality
        setupSearch();
        
        const urlParams = new URLSearchParams(window.location.search);
        const searchTerm = urlParams.get('search');
        const artistId = urlParams.get('id');
        const mediumFilter = document.getElementById('medium-filter');

        let filteredArtists = [...artists];

        // Apply medium filter if set
        if (mediumFilter && mediumFilter.value !== 'all') {
            filteredArtists = filteredArtists.filter(artist =>
                artist.medium.toLowerCase().includes(mediumFilter.value.toLowerCase())
            );
        }

        // Apply search term if present
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filteredArtists = filteredArtists.filter(artist =>
                artist.name.toLowerCase().includes(term) ||
                artist.medium.toLowerCase().includes(term) ||
                artist.bio.toLowerCase().includes(term) ||
                artist.nationality.toLowerCase().includes(term)
            );

            // Update search input with current term
            const searchInput = document.getElementById('search-input');
            if (searchInput) searchInput.value = searchTerm;
        }

        // Display initial artists
        displayArtists(filteredArtists);

        // Set up medium filter change handler
        if (mediumFilter) {
            mediumFilter.addEventListener('change', function() {
                const medium = this.value;
                let filtered = [...artists];

                if (medium !== 'all') {
                    filtered = filtered.filter(artist =>
                        artist.medium.toLowerCase().includes(medium.toLowerCase())
                    );
                }

                displayArtists(filtered);
            });
        }

        // Show artist modal if ID is in URL
        if (artistId) {
            showArtistModal(parseInt(artistId));
        }
    }
});