document.addEventListener('DOMContentLoaded', function() {
    // Get exhibition ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const exhibitionId = urlParams.get('id');
    
    // Sample exhibition data (in a real app, this would come from an API)
    const exhibitions = [
        {
            id: 1,
            title: "Modern Perspectives",
            date: "June 15 - July 30, 2023",
            location: "Main Gallery, New York",
            description: "A groundbreaking exhibition showcasing contemporary art movements from around the world, featuring works by emerging and established artists. This exhibition explores how modern artists are redefining traditional techniques and pushing boundaries in the art world.",
            imageUrl: "images/exhibitions/modern_perspectives.jpg",
            artists: ["Elena Vasquez", "James Chen", "Maya Patel"],
            previewImages: [
                "images/artworks/midnight_reverie.jpg",
                "images/artworks/urban_fragments.jpg",
                "images/artworks/silent_observer.jpg"
            ]
        },
        {
            id: 2,
            title: "Forms in Space",
            date: "August 10 - September 25, 2023",
            location: "Sculpture Hall, New York",
            description: "Exploring three-dimensional art with a focus on innovative materials and spatial relationships. This exhibition features large-scale installations and intimate sculptures that challenge our perception of form and space.",
            imageUrl: "images/exhibitions/forms_in_space.jpg",
            artists: ["Maya Patel", "David Kim"],
            previewImages: [
                "images/artworks/silent_observer.jpg",
                "images/artworks/chromatic_waves.jpg"
            ]
        }
    ];
    
    // Find the exhibition by ID
    const exhibition = exhibitions.find(ex => ex.id.toString() === exhibitionId);
    
    if (exhibition) {
        // Populate the page with exhibition data
        document.getElementById('exhibition-title').textContent = exhibition.title;
        document.getElementById('exhibition-meta').textContent = `${exhibition.date} | ${exhibition.location}`;
        document.getElementById('exhibition-image').src = exhibition.imageUrl;
        document.getElementById('exhibition-image').alt = exhibition.title;
        document.getElementById('exhibition-description').textContent = exhibition.description;
        document.getElementById('exhibition-dates').textContent = exhibition.date;
        document.getElementById('exhibition-location').textContent = exhibition.location;
        
        // Populate featured artists
        const artistsList = document.getElementById('featured-artists');
        exhibition.artists.forEach(artist => {
            const li = document.createElement('li');
            li.textContent = artist;
            artistsList.appendChild(li);
        });
        
        // Populate preview images
        const previewGrid = document.getElementById('exhibition-preview');
        exhibition.previewImages.forEach(imageUrl => {
            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = `Preview of ${exhibition.title}`;
            previewGrid.appendChild(img);
        });
    } else {
        // Exhibition not found - redirect or show error
        window.location.href = 'exhibitions.html';
    }
});