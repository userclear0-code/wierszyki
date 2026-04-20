// Dane 20 pięknych tła
const backgrounds = [
    {
        id: 1,
        title: "Cosmic Gradient",
        description: "Głębokie kosmiczne niebo z migoczącymi gwiazdami i płynnymi gradientami",
        className: "bg-cosmic",
        colors: "#0c0e2b, #1a1f4b, #2d2363",
        type: "Gradient + Particles",
        likes: 42
    },
    {
        id: 2,
        title: "Geometric Patterns",
        description: "Dynamiczne geometryczne wzory z płynną animacją przesuwania",
        className: "bg-geometric",
        colors: "#1a1a2e, #16213e, #0f3460",
        type: "Geometric Pattern",
        likes: 38
    },
    {
        id: 3,
        title: "Liquid Morphing",
        description: "Płynne morfujące gradienty z delikatnym pulsowaniem",
        className: "bg-liquid",
        colors: "#ee7752, #e73c7e, #23a6d5, #23d5ab",
        type: "Animated Gradient",
        likes: 56
    },
    {
        id: 4,
        title: "Minimalist Texture",
        description: "Czyste, minimalistyczne tło z subtelną teksturą i światłem",
        className: "bg-minimal",
        colors: "#f8f9fa, #e9ecef",
        type: "Minimal Texture",
        likes: 29
    },
    {
        id: 5,
        title: "Dark Mode Elegant",
        description: "Elegancki dark mode z delikatnymi akcentami kolorów",
        className: "bg-dark",
        colors: "#121212, #1e1e1e, #2d2d2d",
        type: "Dark Gradient",
        likes: 67
    },
    {
        id: 6,
        title: "Nature Inspired",
        description: "Inspirowane naturą - niebo przechodzące w zielone wzgórza",
        className: "bg-nature",
        colors: "#1a2980, #26d0ce, #228b22",
        type: "Nature Scene",
        likes: 51
    },
    {
        id: 7,
        title: "Abstract Art",
        description: "Abstrakcyjna kompozycja z nakładającymi się kolorami i blend modes",
        className: "bg-abstract",
        colors: "#ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #feca57",
        type: "Abstract Art",
        likes: 44
    },
    {
        id: 8,
        title: "Cyberpunk Neon",
        description: "Cyberpunkowa siatka z neonowymi akcentami i pulsującym światłem",
        className: "bg-cyberpunk",
        colors: "#0a0a0a, #00ff9d",
        type: "Cyberpunk Grid",
        likes: 73
    },
    {
        id: 9,
        title: "Vintage Retro",
        description: "Styl retro z subtelnym wzorem i ciepłymi, vintage kolorami",
        className: "bg-vintage",
        colors: "#f5e6ca, #d4a574",
        type: "Vintage Pattern",
        likes: 31
    },
    {
        id: 10,
        title: "Futuristic Grid",
        description: "Futurystyczna siatka skanująca na głębokim niebieskim tle",
        className: "bg-futuristic",
        colors: "#000428, #004e92",
        type: "Futuristic Scan",
        likes: 48
    },
    {
        id: 11,
        title: "Particle System",
        description: "Interaktywne cząsteczki reagujące na ruch myszki z płynnymi animacjami",
        className: "bg-particle",
        colors: "#0f0c29, #302b63, #24243e",
        type: "Interactive Particles",
        likes: 39
    },
    {
        id: 12,
        title: "Geometric 3D",
        description: "Trójwymiarowe kształty geometryczne z efektem parallax i głębią",
        className: "bg-geometric3d",
        colors: "#1a1a2e, #16213e, #0f3460",
        type: "3D Geometry",
        likes: 45
    },
    {
        id: 13,
        title: "Liquid Metal",
        description: "Płynny metal z refleksami światła i holograficznymi odbiciami",
        className: "bg-liquidmetal",
        colors: "#2b2b2b, #3a3a3a, #4a4a4a",
        type: "Metallic Fluid",
        likes: 52
    },
    {
        id: 14,
        title: "Cyber Grid",
        description: "Interaktywna siatka cyberpunk z pulsującymi neonowymi liniami",
        className: "bg-cybergrid",
        colors: "#000000, #00ffff",
        type: "Interactive Grid",
        likes: 61
    },
    {
        id: 15,
        title: "Water Ripple",
        description: "Fale rozchodzące się od kliknięć z realistycznym efektem wody",
        className: "bg-waterripple",
        colors: "#1e3c72, #2a5298",
        type: "Water Simulation",
        likes: 47
    },
    {
        id: 16,
        title: "Fractal Universe",
        description: "Żywe fraktale Mandelbrota z nieskończoną złożonością i kolorem",
        className: "bg-fractal",
        colors: "#000000, rainbow spectrum",
        type: "Fractal Art",
        likes: 58
    },
    {
        id: 17,
        title: "Neon Glitch",
        description: "Glitch effect z neonowymi błyskami i cyfrowymi artefaktami",
        className: "bg-neonglitch",
        colors: "#0a0a0a, #ff00ff, #00ffff",
        type: "Glitch Art",
        likes: 63
    },
    {
        id: 18,
        title: "Holographic",
        description: "Holograficzne efekty z przezroczystością i skanującymi liniami",
        className: "bg-holographic",
        colors: "#001f3f, #003366",
        type: "Hologram",
        likes: 41
    },
    {
        id: 19,
        title: "Data Stream",
        description: "Strumienie danych płynące jak w Matrix z zielonymi kodami",
        className: "bg-datastream",
        colors: "#000000, #00ff00, #00ffff",
        type: "Data Flow",
        likes: 55
    },
    {
        id: 20,
        title: "Cosmic Dust",
        description: "Pył kosmiczny z kometami, mgławicami i gwiazdami w ruchu",
        className: "bg-cosmicdust",
        colors: "#000428, #004e92, #ffd700",
        type: "Space Dust",
        likes: 49
    }
];

// Stan aplikacji
let currentIndex = 0;
let likedBackgrounds = JSON.parse(localStorage.getItem('likedBackgrounds')) || [];

// Elementy DOM
const backgroundContainer = document.getElementById('backgroundContainer');
const bgTitle = document.getElementById('bgTitle');
const bgDescription = document.getElementById('bgDescription');
const bgColors = document.getElementById('bgColors');
const bgType = document.getElementById('bgType');
const likeCount = document.getElementById('likeCount');
const likeIcon = document.getElementById('likeIcon');
const progressBar = document.getElementById('progressBar');
const progressDots = document.querySelector('.progress-dots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const floatingNextBtn = document.getElementById('floatingNextBtn');
const likeBtn = document.getElementById('likeBtn');

// Inicjalizacja
function init() {
    createBackgroundElements();
    createProgressDots();
    updateDisplay();
    setupEventListeners();
    updateLikeButton();
}

// Tworzenie elementów tła
function createBackgroundElements() {
    backgrounds.forEach(bg => {
        const bgElement = document.createElement('div');
        bgElement.className = `background ${bg.className}`;
        bgElement.id = `bg-${bg.id}`;
        bgElement.style.opacity = '0';
        bgElement.style.position = 'absolute';
        bgElement.style.top = '0';
        bgElement.style.left = '0';
        bgElement.style.width = '100%';
        bgElement.style.height = '100%';
        backgroundContainer.appendChild(bgElement);
    });
}

// Tworzenie kropek progress
function createProgressDots() {
    progressDots.innerHTML = '';
    backgrounds.forEach((bg, index) => {
        const dot = document.createElement('div');
        dot.className = 'progress-dot';
        if (index === currentIndex) dot.classList.add('active');
        dot.dataset.index = index;
        dot.addEventListener('click', () => goToBackground(index));
        progressDots.appendChild(dot);
    });
}

// Aktualizacja wyświetlania
function updateDisplay() {
    const currentBg = backgrounds[currentIndex];
    
    // Aktualizacja tekstu
    bgTitle.textContent = currentBg.title;
    bgDescription.textContent = currentBg.description;
    bgColors.textContent = currentBg.colors;
    bgType.textContent = currentBg.type;
    likeCount.textContent = currentBg.likes + (likedBackgrounds.includes(currentBg.id) ? 1 : 0);
    
    // Aktualizacja progress bar
    const progressPercentage = ((currentIndex + 1) / backgrounds.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;
    
    // Aktualizacja kropek
    document.querySelectorAll('.progress-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
    
    // Animacja zmiany tła
    document.querySelectorAll('.background').forEach((bg, index) => {
        if (index === currentIndex) {
            bg.style.opacity = '1';
            bg.style.zIndex = '1';
        } else {
            bg.style.opacity = '0';
            bg.style.zIndex = '0';
        }
    });
    
    // Aktualizacja like button
    updateLikeButton();
    
    // Zapisz ostatnie wyświetlane tło
    localStorage.setItem('lastBackgroundIndex', currentIndex);
}

// Przejście do konkretnego tła
function goToBackground(index) {
    if (index < 0) index = backgrounds.length - 1;
    if (index >= backgrounds.length) index = 0;
    
    currentIndex = index;
    updateDisplay();
}

// Następne tło
function nextBackground() {
    currentIndex = (currentIndex + 1) % backgrounds.length;
    updateDisplay();
}

// Poprzednie tło
function prevBackground() {
    currentIndex = (currentIndex - 1 + backgrounds.length) % backgrounds.length;
    updateDisplay();
}

// Like/unlike tła
function toggleLike() {
    const currentBgId = backgrounds[currentIndex].id;
    const index = likedBackgrounds.indexOf(currentBgId);
    
    if (index === -1) {
        likedBackgrounds.push(currentBgId);
    } else {
        likedBackgrounds.splice(index, 1);
    }
    
    localStorage.setItem('likedBackgrounds', JSON.stringify(likedBackgrounds));
    updateDisplay();
}

// Aktualizacja like button
function updateLikeButton() {
    const currentBgId = backgrounds[currentIndex].id;
    const isLiked = likedBackgrounds.includes(currentBgId);
    
    likeIcon.className = isLiked ? 'fas fa-heart' : 'far fa-heart';
    likeBtn.style.color = isLiked ? '#ff6b6b' : '#fff';
}

// Setup event listeners
function setupEventListeners() {
    prevBtn.addEventListener('click', prevBackground);
    nextBtn.addEventListener('click', nextBackground);
    floatingNextBtn.addEventListener('click', nextBackground);
    likeBtn.addEventListener('click', toggleLike);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case 'ArrowLeft':
            case 'a':
            case 'A':
                prevBackground();
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
            case ' ':
                nextBackground();
                break;
        }
    });
    
    // Touch swipe for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextBackground(); // Swipe left
            } else {
                prevBackground(); // Swipe right
            }
        }
    }
    
    // Auto-rotate (optional)
    let autoRotateInterval = null;
    const autoRotateCheckbox = document.getElementById('autoRotate');
    
    if (autoRotateCheckbox) {
        autoRotateCheckbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                autoRotateInterval = setInterval(nextBackground, 10000);
            } else {
                clearInterval(autoRotateInterval);
            }
        });
        
        // Start auto-rotate if checked
        if (autoRotateCheckbox.checked) {
            autoRotateInterval = setInterval(nextBackground, 10000);
        }
    }
    
    // Load last viewed background
    const lastIndex = parseInt(localStorage.getItem('lastBackgroundIndex'));
    if (!isNaN(lastIndex) && lastIndex >= 0 && lastIndex < backgrounds.length) {
        currentIndex = lastIndex;
        updateDisplay();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);