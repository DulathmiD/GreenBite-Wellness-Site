
// Dessert.js - Dessert page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    initializeDessertFiltering();
    initializeDessertStats();
    addDessertSpecificFeatures();
});

function initializeDessertFiltering() {
    const sortFilter = document.getElementById('sortFilter');
    if (!sortFilter) return;

    sortFilter.addEventListener('change', function() {
        const filterValue = this.value;
        filterDessertRecipes(filterValue);
    });
}

function filterDessertRecipes(filterValue) {
    const recipeCards = document.querySelectorAll('.category-box');
    
    // Define dessert-specific filter logic
    const dessertFilters = {
        'quick': ['Greek Yogurt Berry Cups', 'Chia Pudding', 'Dark Chocolate Avocado Mousse'],
        'protein': ['Greek Yogurt Berry Cups', 'Dark Chocolate Avocado Mousse'],
        'vegan': ['Chia Pudding', 'Dark Chocolate Avocado Mousse', 'Banana Oat Cookies']
    };

    recipeCards.forEach(card => {
        const titleElement = card.querySelector('.category-title');
        if (!titleElement) return;

        const recipeTitle = titleElement.textContent.trim();
        let shouldShow = filterValue === 'all';

        if (filterValue !== 'all' && dessertFilters[filterValue]) {
            shouldShow = dessertFilters[filterValue].includes(recipeTitle);
        }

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

    updateDessertResultsCount(filterValue);
}

function updateDessertResultsCount(filterValue) {
    const sectionTitle = document.querySelector('.section-title');
    if (!sectionTitle) return;

    const visibleCards = document.querySelectorAll('.category-box[style*="block"], .category-box:not([style*="none"])');
    const count = Array.from(visibleCards).filter(card => 
        !card.style.display || card.style.display !== 'none'
    ).length;

    const filterText = filterValue === 'all' ? 'All' : filterValue.charAt(0).toUpperCase() + filterValue.slice(1);
    sectionTitle.textContent = `${filterText} Dessert Recipes (${count})`;
}

function initializeDessertStats() {
    const popularDessertRecipes = [
        'Dark Chocolate Avocado Mousse',
        'Greek Yogurt Berry Cups', 
        'Chia Pudding'
    ];

    setTimeout(() => {
        const recipeCards = document.querySelectorAll('.category-box');
        recipeCards.forEach(card => {
            const titleElement = card.querySelector('.category-title');
            if (titleElement && popularDessertRecipes.includes(titleElement.textContent.trim())) {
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



console.log('Dessert page functionality initialized!');
