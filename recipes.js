

const recipeData = {
    breakfast: [
        { title: "Green Goddess Smoothie Bowl", tags: ["vegan", "quick"], prepTime: "10 mins", url: "./Green Smoothie Bowl Recipe.html" },
        { title: "Overnight Oats with Berries", tags: ["vegetarian", "quick"], prepTime: "5 mins", url: "./Overnight Oats with Berries.html" },
        { title: "Avocado Toast Deluxe", tags: ["vegetarian", "quick"], prepTime: "8 mins", url: "./Avocado Toast Deluxe.html" },
        { title: "Protein Pancakes", tags: ["high-protein"], prepTime: "15 mins", url: "./Protein pancake.html" },
        { title: "Chia Seed Pudding", tags: ["vegan", "quick"], prepTime: "10 mins", url: "./Chia Seed Pudding.html" },
        { title: "Breakfast Quinoa Bowl", tags: ["high-protein"], prepTime: "20 mins", url: "./Breakfast quinoa bowl.html" }
    ],
    lunch: [
        { title: "Grilled Chicken Quinoa Salad", tags: ["high-protein"], prepTime: "25 mins", url: "./Grilled Chicken Quinoa Salad.html" },
        { title: "Mediterranean Chickpea Bowl", tags: ["vegetarian", "quick"], prepTime: "15 mins", url: "./Mediterranean Chickpea Bowl.html" },
        { title: "Avocado & Tuna Wrap", tags: ["high-protein", "quick"], prepTime: "10 mins", url: "./Avocado & Tuna Wrap.html" },
        { title: "Sweet Potato & Black Bean Bowl", tags: ["vegan"], prepTime: "30 mins", url: "./Sweet Potato & Black Bean Bowl.html" },
        { title: "Zucchini Noodles with Pesto", tags: ["vegetarian", "quick"], prepTime: "15 mins", url: "./Zucchini Noodles Pesto.html" },
        { title: "Lemon Herb Salmon Bowl", tags: ["high-protein"], prepTime: "25 mins", url: "./Lemon Herb Salmon Bowl.html" }
    ],
    dinner: [
        { title: "Grilled Salmon with Veggies", tags: ["high-protein"], prepTime: "30 mins", url: "./Grilled Salmon with Veggies.html" },
        { title: "Chicken Stir Fry", tags: ["high-protein", "quick"], prepTime: "20 mins", url: "./Chicken Stir Fry.html" },
        { title: "Lentil Curry Bowl", tags: ["vegan"], prepTime: "35 mins", url: "./Lentil Curry Bowl.html" },
        { title: "Zucchini Chicken Pasta", tags: ["high-protein"], prepTime: "25 mins", url: "./Zucchini Chicken Pasta.html" },
        { title: "Quinoa Veggie Stir Fry", tags: ["vegan", "quick"], prepTime: "20 mins", url: "./Quinoa Veggie Stir Fry.html" },
        { title: "Turkey Lettuce Wraps", tags: ["high-protein", "quick"], prepTime: "15 mins", url: "./Turkey Lettuce Wraps.html" }
    ],
    snacks: [
        { title: "Energy Bites", tags: ["vegan", "quick"], prepTime: "15 mins", url: "./Energy Bites.html" },
        { title: "Kale Chips", tags: ["vegan"], prepTime: "25 mins", url: "./Kale Chips.html" },
        { title: "Hummus with Veggie Sticks", tags: ["vegan", "quick"], prepTime: "10 mins", url: "./Hummus with Veggie Sticks.html" },
        { title: "Greek Yogurt Parfait", tags: ["high-protein", "quick"], prepTime: "8 mins", url: "./Greek Yogurt Parfait.html" },
        { title: "Avocado Rice Cakes", tags: ["vegan", "quick"], prepTime: "5 mins", url: "./Avocado Rice Cakes.html" },
        { title: "Roasted Chickpeas", tags: ["vegan", "high-protein"], prepTime: "30 mins", url: "./Roasted Chickpeas.html" }
    ],
    desserts: [
        { title: "Fruit Tart", tags: ["vegetarian"], prepTime: "45 mins", url: "./Fruit Tart.html" },
        { title: "Chia Pudding", tags: ["vegan", "quick"], prepTime: "10 mins", url: "./Chia Pudding.html" },
        { title: "Dark Chocolate Avocado Mousse", tags: ["vegan", "quick"], prepTime: "15 mins", url: "./Dark Chocolate Avocado Mousse.html" },
        { title: "Banana Oat Cookies", tags: ["vegan"], prepTime: "20 mins", url: "./Banana Oat Cookies.html" },
        { title: "Baked Apple with Cinnamon", tags: ["vegetarian"], prepTime: "35 mins", url: "./Baked Apple with Cinnamon.html" },
        { title: "Greek Yogurt Berry Cups", tags: ["high-protein", "quick"], prepTime: "8 mins", url: "./Greek Yogurt Berry Cups.html" }
    ]
};

// Simple search and filter class
class SimpleSearch {
    constructor() {
        console.log('SimpleSearch starting...');
        this.setupDropdown();
        this.setupSearch();
        this.checkPendingFilter(); 
    }

    setupDropdown() {
        const dropdown = document.getElementById('sortFilter');
        
        if (dropdown) {
            console.log('✅ Found dropdown');
            
            dropdown.addEventListener('change', (e) => {
                console.log('🔄 Dropdown changed to:', e.target.value);
                this.handleFilter(e.target.value);
            });
        } else {
            console.log('❌ No dropdown found');
        }
    }

    setupSearch() {
        // Try to find any search input
        const searchInput = document.getElementById('globalRecipeSearch') ||
                           document.getElementById('lunchSearch') ||
                           document.getElementById('breakfastSearch') ||
                           document.getElementById('dinnerSearch') ||
                           document.getElementById('snacksSearch') ||
                           document.getElementById('dessertsSearch');

        if (searchInput) {
            console.log('✅ Found search input:', searchInput.id);
            
            // Search on Enter key
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.doSearch(searchInput.value);
                }
            });

            // Live suggestions
            searchInput.addEventListener('input', (e) => {
                if (e.target.value.length >= 2) {
                    this.showSuggestions(e.target.value);
                } else {
                    this.hideSuggestions();
                }
            });
        } else {
            console.log('❌ No search input found');
        }
    }

    handleFilter(filterValue) {
        console.log('🎯 Handling filter:', filterValue);
        
        const cards = document.querySelectorAll('.category-box');
        console.log('📦 Found cards:', cards.length);

        // Check what kind of page this is
        const firstCardTitle = cards[0]?.querySelector('.category-title')?.textContent;
        console.log('🏷️ First card title:', firstCardTitle);

        const isMainPage = ['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Desserts'].includes(firstCardTitle);
        console.log('🏠 Is main page:', isMainPage);

        if (isMainPage) {
            // Main page - navigate to category page with filter
            if (filterValue === 'all') {
                // Show all category boxes
                cards.forEach(card => card.style.display = 'block');
                this.notify('Showing all recipe categories');
            } else {
                // Store the filter and navigate to the first relevant category
                sessionStorage.setItem('pendingFilter', filterValue);
                
                const categoryPages = {
                    'quick': './Breakfast.html',   
                    'protein': './Lunch.html',      
                    'vegan': './Breakfast.html'     
                };

                const targetPage = categoryPages[filterValue];
                if (targetPage) {
                    this.notify(`Navigating to ${filterValue} recipes...`);
                    setTimeout(() => {
                        window.location.href = targetPage;
                    }, 1000);
                } else {
                    this.notify(`Filter "${filterValue}" applied to main page`);
                }
            }
        } else {
            // Category page - actually filter
            this.filterRecipes(filterValue, cards);
        }
    }

    filterRecipes(filterValue, cards) {
        let shown = 0;
        
        cards.forEach(card => {
            const title = card.querySelector('.category-title')?.textContent;
            if (!title) return;

            let show = filterValue === 'all';
            
            if (filterValue !== 'all') {
                // Find recipe data
                const allRecipes = Object.values(recipeData).flat();
                const recipe = allRecipes.find(r => r.title === title);
                
                if (recipe) {
                    if (filterValue === 'quick') {
                        show = recipe.tags.includes('quick') || parseInt(recipe.prepTime) <= 15;
                    } else if (filterValue === 'protein') {
                        show = recipe.tags.includes('high-protein');
                    } else if (filterValue === 'vegan') {
                        show = recipe.tags.includes('vegan');
                    }
                }
            }

            card.style.display = show ? 'block' : 'none';
            if (show) shown++;
        });

        this.updateTitle(filterValue, shown);
        if (filterValue !== 'all') this.addResetButton();
        this.notify(`Showing ${shown} recipes`);
    }

    updateTitle(filterValue, count) {
        const title = document.querySelector('.section-title');
        if (title) {
            const filterName = {
                'all': 'All',
                'quick': 'Quick & Easy', 
                'protein': 'High Protein',
                'vegan': 'Vegan'
            }[filterValue] || filterValue;
            
            title.textContent = `${filterName} Recipes (${count})`;
        }
    }

    addResetButton() {
        if (document.getElementById('reset-btn')) return;

        const btn = document.createElement('button');
        btn.id = 'reset-btn';
        btn.textContent = 'Show All';
        btn.style.cssText = `
            position: fixed; bottom: 20px; right: 20px; z-index: 1000;
            background: #22c55e; color: white; border: none; padding: 12px 24px;
            border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 14px;
            box-shadow: 0 4px 12px rgba(34, 197, 94, 0.4);
        `;

        btn.onclick = () => {
            document.querySelectorAll('.category-box').forEach(c => c.style.display = 'block');
            document.getElementById('sortFilter').value = 'all';
            document.querySelector('.section-title').textContent = document.querySelector('.section-title').textContent.replace(/\s*\(.*?\)/, '');
            btn.remove();
            this.notify('Showing all recipes');
        };

        document.body.appendChild(btn);
    }

    checkPendingFilter() {
        const pendingFilter = sessionStorage.getItem('pendingFilter');
        if (pendingFilter) {
            console.log('Found pending filter:', pendingFilter);
            
            // Set the dropdown to the pending filter
            const dropdown = document.getElementById('sortFilter');
            if (dropdown) {
                dropdown.value = pendingFilter;
                
                // Apply the filter after a short delay
                setTimeout(() => {
                    this.handleFilter(pendingFilter);
                    sessionStorage.removeItem('pendingFilter');
                }, 500);
            }
        }
    }

    doSearch(query) {
        if (!query.trim()) {
            this.notify('Enter a search term');
            return;
        }

        console.log('🔍 Searching for:', query);
        
        const allRecipes = Object.values(recipeData).flat();
        const results = allRecipes.filter(r => 
            r.title.toLowerCase().includes(query.toLowerCase())
        );

        console.log('📋 Found results:', results.length);

        if (results.length > 0) {
            this.showResults(results, query);
        } else {
            this.notify('No recipes found');
        }
    }

    showSuggestions(query) {
        const allRecipes = Object.values(recipeData).flat();
        const results = allRecipes.filter(r => 
            r.title.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 5);

        if (results.length === 0) return;

        const container = document.querySelector('.search-input-wrapper');
        if (!container) return;

        this.hideSuggestions();

        const dropdown = document.createElement('div');
        dropdown.id = 'suggestions';
        dropdown.style.cssText = `
            position: absolute; top: 100%; left: 0; right: 0; z-index: 100;
            background: white; border: 1px solid #ccc; border-radius: 0 0 8px 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15); max-height: 200px; overflow-y: auto;
        `;

        results.forEach(recipe => {
            const item = document.createElement('div');
            item.style.cssText = 'padding: 12px; cursor: pointer; border-bottom: 1px solid #eee;';
            item.textContent = recipe.title;
            
            item.onmouseenter = () => item.style.background = '#f0f0f0';
            item.onmouseleave = () => item.style.background = 'white';
            item.onclick = () => window.location.href = recipe.url;
            
            dropdown.appendChild(item);
        });

        container.style.position = 'relative';
        container.appendChild(dropdown);
    }

    hideSuggestions() {
        const suggestions = document.getElementById('suggestions');
        if (suggestions) suggestions.remove();
    }

    showResults(results, query) {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.8); z-index: 10000; display: flex;
            align-items: center; justify-content: center; padding: 20px;
        `;

        const content = document.createElement('div');
        content.style.cssText = `
            background: white; border-radius: 12px; max-width: 800px; width: 100%;
            max-height: 80vh; overflow-y: auto; padding: 0;
        `;

        content.innerHTML = `
            <div style="padding: 20px 24px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center;">
                <h3 style="margin: 0;">Found ${results.length} recipes for "${query}"</h3>
                <button onclick="this.closest('div').parentNode.remove()" style="background: none; border: none; font-size: 24px; cursor: pointer;">×</button>
            </div>
            <div style="padding: 24px;">
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px;">
                    ${results.map(recipe => `
                        <div onclick="window.location.href='${recipe.url}'" style="
                            border: 1px solid #ddd; border-radius: 8px; padding: 16px; cursor: pointer;
                            transition: transform 0.2s, box-shadow 0.2s;
                        " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 12px rgba(0,0,0,0.1)';" 
                           onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                            <h4 style="margin: 0 0 8px 0; color: #333;">${recipe.title}</h4>
                            <div style="font-size: 14px; color: #666;">
                                ${recipe.prepTime} • ${recipe.tags.join(', ')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        modal.appendChild(content);
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
        document.body.appendChild(modal);
    }

    notify(message) {
        console.log('📢', message);
        
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed; top: 20px; right: 20px; z-index: 10001;
            background: #4CAF50; color: white; padding: 12px 20px;
            border-radius: 6px; font-weight: 500; max-width: 300px;
            transform: translateX(100%); transition: transform 0.3s;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);
        setTimeout(() => notification.style.transform = 'translateX(0)', 100);
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Page loaded, starting SimpleSearch...');
    window.searchEngine = new SimpleSearch();
});

// Global search function for buttons
window.performSearch = () => {
    const searchInput = document.getElementById('globalRecipeSearch') ||
                       document.getElementById('lunchSearch') ||
                       document.getElementById('breakfastSearch') ||
                       document.getElementById('dinnerSearch') ||
                       document.getElementById('snacksSearch') ||
                       document.getElementById('dessertsSearch');
    
    if (searchInput && window.searchEngine) {
        window.searchEngine.doSearch(searchInput.value);
    }
};

console.log('✅ Simple search engine loaded!');