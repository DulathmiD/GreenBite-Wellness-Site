// Breakfast.js - Breakfast page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize breakfast-specific features
    initializeBreakfastFiltering();
    initializeBreakfastStats();
    addBreakfastSpecificFeatures();
});

// Breakfast-specific filtering logic
function initializeBreakfastFiltering() {
    const sortFilter = document.getElementById('sortFilter');
    if (!sortFilter) return;

    sortFilter.addEventListener('change', function() {
        const filterValue = this.value;
        filterBreakfastRecipes(filterValue);
    });
}

function filterBreakfastRecipes(filterValue) {
    const recipeCards = document.querySelectorAll('.category-box');
    
    // Define breakfast-specific filter logic
    const breakfastFilters = {
        'quick': ['Green Goddess Smoothie Bowl', 'Overnight Oats with Berries', 'Avocado Toast Deluxe'],
        'protein': ['Protein Pancakes', 'Breakfast Quinoa Bowl', 'Chia Seed Pudding'],
        'vegan': ['Green Goddess Smoothie Bowl', 'Overnight Oats with Berries', 'Chia Seed Pudding']
    };

    recipeCards.forEach(card => {
        const titleElement = card.querySelector('.category-title');
        if (!titleElement) return;

        const recipeTitle = titleElement.textContent.trim();
        let shouldShow = filterValue === 'all';

        if (filterValue !== 'all' && breakfastFilters[filterValue]) {
            shouldShow = breakfastFilters[filterValue].includes(recipeTitle);
        }

        // Smooth show/hide animation
        if (shouldShow) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
            card.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });

    // Update results count
    updateResultsCount(filterValue);
}

function updateResultsCount(filterValue) {
    const sectionTitle = document.querySelector('.section-title');
    if (!sectionTitle) return;

    const visibleCards = document.querySelectorAll('.category-box[style*="block"], .category-box:not([style*="none"])');
    const count = Array.from(visibleCards).filter(card => 
        !card.style.display || card.style.display !== 'none'
    ).length;

    const filterText = filterValue === 'all' ? 'All' : filterValue.charAt(0).toUpperCase() + filterValue.slice(1);
    sectionTitle.textContent = `${filterText} Breakfast Recipes (${count})`;
}

// Add breakfast-specific stats and features
function initializeBreakfastStats() {
    // Track popular breakfast recipes
    const popularBreakfastRecipes = [
        'Green Goddess Smoothie Bowl',
        'Protein Pancakes', 
        'Overnight Oats with Berries'
    ];

    // Add popularity indicators
    setTimeout(() => {
        const recipeCards = document.querySelectorAll('.category-box');
        recipeCards.forEach(card => {
            const titleElement = card.querySelector('.category-title');
            if (titleElement && popularBreakfastRecipes.includes(titleElement.textContent.trim())) {
                addPopularityBadge(card);
            }
        });
    }, 1000);
}

function addPopularityBadge(card) {
    const badge = document.createElement('div');
    badge.className = 'popularity-badge';
    badge.innerHTML = '⭐ Popular';
    badge.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        background: linear-gradient(135deg, #f59e0b, #fbbf24);
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: 15px;
        font-size: 0.75rem;
        font-weight: 600;
        z-index: 2;
        box-shadow: 0 2px 8px rgba(245, 158, 11, 0.3);
    `;
    
    card.style.position = 'relative';
    card.appendChild(badge);
}

function addBreakfastSpecificFeatures() {
    addPrepTimeIndicators();
    
    addNutritionalHighlights();
    
    initializeBreakfastRecommendations();
}


const breakfastStyles = document.createElement('style');
breakfastStyles.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .popularity-badge {
        animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
        0% {
            box-shadow: 0 2px 8px rgba(245, 158, 11, 0.3);
        }
        50% {
            box-shadow: 0 4px 16px rgba(245, 158, 11, 0.5);
        }
        100% {
            box-shadow: 0 2px 8px rgba(245, 158, 11, 0.3);
        }
    }
    
    .category-box:hover .popularity-badge {
        transform: scale(1.1);
        transition: transform 0.2s ease;
    }
    
    .nutrition-highlight {
        transition: all 0.2s ease;
    }
    
    .category-box:hover .nutrition-highlight {
        background: rgba(34, 197, 94, 0.2) !important;
        transform: translateY(-2px);
    }
    
    @media (max-width: 768px) {
        .breakfast-recommendations div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
        }
    }
`;
document.head.appendChild(breakfastStyles);

console.log('Breakfast page functionality initialized!');