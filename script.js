document.addEventListener('DOMContentLoaded', function() {
    // Data storage
    let artists = JSON.parse(localStorage.getItem('artists')) || [];
    let artworks = JSON.parse(localStorage.getItem('artworks')) || [];
    let galleries = JSON.parse(localStorage.getItem('galleries')) || [];
    let events = JSON.parse(localStorage.getItem('events')) || [
        {
            id: 1,
            title: "Modern Art Exhibition",
            date: "2023-12-15",
            time: "10:00",
            location: "New York Art Gallery",
            description: "A showcase of modern art from emerging artists",
            image: "https://images.unsplash.com/photo-1565214975484-3cfa9e56f914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 2,
            title: "Artists Meetup",
            date: "2023-11-30",
            time: "18:00",
            location: "Community Art Center",
            description: "Networking event for local artists",
            image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 3,
            title: "Annual Art Fair",
            date: "2024-01-20",
            time: "09:00",
            location: "City Convention Center",
            description: "The largest art fair in the region featuring hundreds of artists",
            image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
        }
    ];

    // Initialize data if empty
    if (artists.length === 0 && artworks.length === 0 && galleries.length === 0) {
        addSampleData();
    }
    if (!localStorage.getItem('events')) {
        localStorage.setItem('events', JSON.stringify(events));
    }

    // 1. Search functionality for index page
    const searchBox = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    
    if (searchBox && searchButton) {
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            performSearch(searchBox.value);
        });
        
        searchBox.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch(searchBox.value);
            }
        });
    }

    function performSearch(query) {
        query = query.toLowerCase().trim();
        if (!query) return;

        // Search artists
        const artistResults = artists.filter(artist => 
            artist.name.toLowerCase().includes(query) ||
            (artist.nationality && artist.nationality.toLowerCase().includes(query)) ||
            (artist.bio && artist.bio.toLowerCase().includes(query))
        );

        // Search artworks
        const artworkResults = artworks.filter(artwork => 
            artwork.title.toLowerCase().includes(query) ||
            artwork.artistName.toLowerCase().includes(query) ||
            (artwork.medium && artwork.medium.toLowerCase().includes(query)) ||
            (artwork.description && artwork.description.toLowerCase().includes(query))
        );

        // Search events
        const eventResults = events.filter(event => 
            event.title.toLowerCase().includes(query) ||
            (event.location && event.location.toLowerCase().includes(query)) ||
            (event.description && event.description.toLowerCase().includes(query))
        );

        // Display results (you can modify this to show results however you want)
        if (artistResults.length > 0 || artworkResults.length > 0 || eventResults.length > 0) {
            let resultsMessage = '';
            
            if (artistResults.length > 0) {
                resultsMessage += `<h3>Artists (${artistResults.length})</h3><ul>`;
                artistResults.forEach(artist => {
                    resultsMessage += `<li>${artist.name}</li>`;
                });
                resultsMessage += `</ul>`;
            }
            
            if (artworkResults.length > 0) {
                resultsMessage += `<h3>Artworks (${artworkResults.length})</h3><ul>`;
                artworkResults.forEach(artwork => {
                    resultsMessage += `<li>${artwork.title} by ${artwork.artistName}</li>`;
                });
                resultsMessage += `</ul>`;
            }
            
            if (eventResults.length > 0) {
                resultsMessage += `<h3>Events (${eventResults.length})</h3><ul>`;
                eventResults.forEach(event => {
                    resultsMessage += `<li>${event.title} on ${event.date}</li>`;
                });
                resultsMessage += `</ul>`;
            }
            
            // Create a modal to display results
            const resultsModal = document.createElement('div');
            resultsModal.className = 'search-results-modal';
            resultsModal.innerHTML = `
                <div class="modal-content">
                    <span class="close-search-results">&times;</span>
                    <h2>Search Results for "${query}"</h2>
                    ${resultsMessage}
                </div>
            `;
            
            document.body.appendChild(resultsModal);
            
            // Close modal functionality
            const closeButton = resultsModal.querySelector('.close-search-results');
            closeButton.addEventListener('click', () => {
                document.body.removeChild(resultsModal);
            });
            
            resultsModal.addEventListener('click', (e) => {
                if (e.target === resultsModal) {
                    document.body.removeChild(resultsModal);
                }
            });
        } else {
            alert('No results found for your search.');
        }
    }

    // 2. Art categories functionality
    const categoryLinks = document.querySelectorAll('.category-grid .category');
    if (categoryLinks) {
        categoryLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const medium = this.getAttribute('data-medium');
                
                // Filter artworks by medium
                const filteredArtworks = artworks.filter(artwork => 
                    artwork.medium && artwork.medium.toLowerCase() === medium.toLowerCase()
                );
                
                if (filteredArtworks.length > 0) {
                    // Create a modal to display category results
                    const categoryModal = document.createElement('div');
                    categoryModal.className = 'category-results-modal';
                    
                    let artworksHTML = filteredArtworks.map(artwork => `
                        <div class="artwork-result">
                            <img src="${artwork.image}" alt="${artwork.title}">
                            <div class="artwork-info">
                                <h3>${artwork.title}</h3>
                                <p>by ${artwork.artistName}</p>
                                ${artwork.year ? `<p>Year: ${artwork.year}</p>` : ''}
                            </div>
                        </div>
                    `).join('');
                    
                    categoryModal.innerHTML = `
                        <div class="modal-content">
                            <span class="close-category-results">&times;</span>
                            <h2>${medium} Artworks (${filteredArtworks.length})</h2>
                            <div class="artworks-grid">
                                ${artworksHTML}
                            </div>
                        </div>
                    `;
                    
                    document.body.appendChild(categoryModal);
                    
                    // Close modal functionality
                    const closeButton = categoryModal.querySelector('.close-category-results');
                    closeButton.addEventListener('click', () => {
                        document.body.removeChild(categoryModal);
                    });
                    
                    categoryModal.addEventListener('click', (e) => {
                        if (e.target === categoryModal) {
                            document.body.removeChild(categoryModal);
                        }
                    });
                } else {
                    alert(`No ${medium} artworks found.`);
                }
            });
        });
    }

    // 3. Update artist spotlight to random artist
    function updateArtistSpotlight() {
        const spotlightSection = document.querySelector('.artist-spotlight');
        if (!spotlightSection || artists.length === 0) return;

        // Get a random artist
        const randomArtist = artists[Math.floor(Math.random() * artists.length)];
        
        // Get artist's artworks
        const artistArtworks = artworks.filter(artwork => artwork.artistId === randomArtist.id);
        
        spotlightSection.innerHTML = `
            <div class="artist-card">
                <img src="${randomArtist.image || 'https://via.placeholder.com/600x400?text=Artist+Image'}" alt="${randomArtist.name}">
                <div class="artist-info">
                    <h3>${randomArtist.name}</h3>
                    <p class="artist-bio">${randomArtist.bio || 'No biography available.'}</p>
                    <p><strong>Nationality:</strong> ${randomArtist.nationality || 'Unknown'}</p>
                    <p><strong>Artworks in collection:</strong> ${artistArtworks.length}</p>
                    <a href="artist.html?id=${randomArtist.id}" class="view-works">View Works</a>
                </div>
            </div>
        `;
    }

    // 4. Show only upcoming events (after today's date and time)
    function displayUpcomingEvents() {
        const eventsSection = document.querySelector('.upcoming-events');
        if (!eventsSection || events.length === 0) return;

        const now = new Date();
        const upcomingEvents = events.filter(event => {
            const eventDate = new Date(`${event.date}T${event.time || '00:00'}`);
            return eventDate > now;
        }).sort((a, b) => {
            const dateA = new Date(`${a.date}T${a.time || '00:00'}`);
            const dateB = new Date(`${b.date}T${b.time || '00:00'}`);
            return dateA - dateB;
        });

        if (upcomingEvents.length === 0) {
            eventsSection.innerHTML = '<p>No upcoming events scheduled. Check back later!</p>';
            return;
        }

        let eventsHTML = upcomingEvents.map(event => {
            const eventDate = new Date(`${event.date}T${event.time || '00:00'}`);
            const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
            
            return `
                <div class="event-card">
                    <img src="${event.image || 'https://via.placeholder.com/600x400?text=Event+Image'}" alt="${event.title}">
                    <div class="event-info">
                        <h3>${event.title}</h3>
                        <p class="date">${eventDate.toLocaleDateString('en-US', options)}</p>
                        <p><strong>Location:</strong> ${event.location}</p>
                        <p>${event.description}</p>
                        <a href="#" class="btn">More Info</a>
                    </div>
                </div>
            `;
        }).join('');

        eventsSection.innerHTML = `
            <h2>Upcoming Events</h2>
            <div class="events-list">
                ${eventsHTML}
            </div>
        `;
    }

    // Helper function to add sample data
    function addSampleData() {
        // Sample artists
        const sampleArtists = [
            {
                id: 1,
                name: "Vincent van Gogh",
                bio: "Dutch Post-Impressionist painter who is among the most famous and influential figures in the history of Western art.",
                nationality: "Dutch",
                birthYear: 1853,
                website: "https://www.vangoghmuseum.nl",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg/800px-Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg"
            },
            {
                id: 2,
                name: "Frida Kahlo",
                bio: "Mexican painter known for her many portraits, self-portraits, and works inspired by the nature and artifacts of Mexico.",
                nationality: "Mexican",
                birthYear: 1907,
                website: "https://www.fridakahlo.org",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Frida_Kahlo%2C_by_Guillermo_Kahlo.jpg/800px-Frida_Kahlo%2C_by_Guillermo_Kahlo.jpg"
            },
            {
                id: 3,
                name: "Pablo Picasso",
                bio: "Spanish painter, sculptor, printmaker, ceramicist and theatre designer who spent most of his adult life in France.",
                nationality: "Spanish",
                birthYear: 1881,
                website: "https://www.picasso.fr",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Pablo_picasso_1.jpg/800px-Pablo_picasso_1.jpg"
            }
        ];

        // Sample artworks
        const sampleArtworks = [
            {
                id: 1,
                title: "The Starry Night",
                artistId: 1,
                artistName: "Vincent van Gogh",
                medium: "Oil Painting",
                year: 1889,
                dimensions: "73.7 × 92.1 cm",
                price: "100000000",
                description: "An oil-on-canvas painting depicting the view from the east-facing window of his asylum room at Saint-Rémy-de-Provence.",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/800px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"
            },
            {
                id: 2,
                title: "Sunflowers",
                artistId: 1,
                artistName: "Vincent van Gogh",
                medium: "Oil Painting",
                year: 1888,
                dimensions: "92.1 × 73 cm",
                price: "85000000",
                description: "A series of still life paintings by Vincent van Gogh that depict sunflowers in a vase.",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Vincent_van_Gogh_-_Sunflowers_-_VGM_F458.jpg/800px-Vincent_van_Gogh_-_Sunflowers_-_VGM_F458.jpg"
            },
            {
                id: 3,
                title: "The Two Fridas",
                artistId: 2,
                artistName: "Frida Kahlo",
                medium: "Oil Painting",
                year: 1939,
                dimensions: "173.5 × 173 cm",
                price: "20000000",
                description: "A double self-portrait depicting two versions of Kahlo seated together.",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Las_dos_Fridas.jpg/800px-Las_dos_Fridas.jpg"
            },
            {
                id: 4,
                title: "Guernica",
                artistId: 3,
                artistName: "Pablo Picasso",
                medium: "Oil Painting",
                year: 1937,
                dimensions: "349 × 776 cm",
                price: "",
                description: "A large oil painting on canvas that is one of Picasso's best known works and a powerful anti-war statement.",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/PicassoGuernica.jpg/800px-PicassoGuernica.jpg"
            },
            {
                id: 5,
                title: "The Weeping Woman",
                artistId: 3,
                artistName: "Pablo Picasso",
                medium: "Oil Painting",
                year: 1937,
                dimensions: "60 × 49 cm",
                price: "15000000",
                description: "A portrait of a weeping woman, representing the suffering of women during the Spanish Civil War.",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Weeping_Woman_by_Pablo_Picasso.jpg/800px-Weeping_Woman_by_Pablo_Picasso.jpg"
            },
            {
                id: 6,
                title: "Water Lilies",
                artistId: 1,
                artistName: "Vincent van Gogh",
                medium: "Watercolor",
                year: 1889,
                dimensions: "45 × 60 cm",
                price: "75000000",
                description: "A beautiful watercolor painting of water lilies in a pond.",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/VanGogh-water-lilies-pond.jpg/800px-VanGogh-water-lilies-pond.jpg"
            },
            {
                id: 7,
                title: "Abstract Composition",
                artistId: 3,
                artistName: "Pablo Picasso",
                medium: "Acrylic",
                year: 1942,
                dimensions: "80 × 100 cm",
                price: "12000000",
                description: "An abstract composition showcasing Picasso's cubist style.",
                image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Picasso_abstract.jpg/800px-Picasso_abstract.jpg"
            }
        ];

        // Sample galleries
        const sampleGalleries = [
            {
                id: 1,
                name: "Modern Masters",
                location: "New York, USA",
                description: "A collection of the most influential modern artists of the 19th and 20th centuries.",
                artworkIds: [1, 2, 3, 4, 5],
                image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
            },
            {
                id: 2,
                name: "Post-Impressionist Collection",
                location: "Paris, France",
                description: "Dedicated to the Post-Impressionist movement and its key figures.",
                artworkIds: [1, 2],
                image: "https://images.unsplash.com/photo-1565214975484-3cfa9e56f914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
            }
        ];

        artists = sampleArtists;
        artworks = sampleArtworks;
        galleries = sampleGalleries;

        localStorage.setItem('artists', JSON.stringify(artists));
        localStorage.setItem('artworks', JSON.stringify(artworks));
        localStorage.setItem('galleries', JSON.stringify(galleries));
    }

    // Initialize page elements
    updateArtistSpotlight();
    displayUpcomingEvents();
});

// Add some basic styles for the modals
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .search-results-modal, .category-results-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }
        
        .search-results-modal .modal-content,
        .category-results-modal .modal-content {
            background: white;
            padding: 2rem;
            border-radius: 8px;
            max-width: 800px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
        }
        
        .close-search-results, .close-category-results {
            position: absolute;
            top: 1rem;
            right: 1.5rem;
            font-size: 1.5rem;
            cursor: pointer;
        }
        
        .artworks-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 1rem;
            margin-top: 1rem;
        }
        
        .artwork-result {
            border: 1px solid #eee;
            padding: 1rem;
            border-radius: 4px;
        }
        
        .artwork-result img {
            width: 100%;
            height: 200px;
            object-fit: cover;
        }
    </style>
`);