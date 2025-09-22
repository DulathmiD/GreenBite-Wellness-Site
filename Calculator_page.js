// Calculator Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Form elements
    const calculatorForm = document.getElementById('calculatorForm');
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');
    
    // Results elements
    const resultsContainer = document.getElementById('resultsContainer');
    const resultsPlaceholder = document.getElementById('resultsPlaceholder');
    const resultsContent = document.getElementById('resultsContent');
    
    // Result value elements
    const bmrValue = document.getElementById('bmrValue');
    const tdeeValue = document.getElementById('tdeeValue');
    const goalValue = document.getElementById('goalValue');
    const goalDescription = document.getElementById('goalDescription');
    
    // Macro elements
    const carbsCalories = document.getElementById('carbsCalories');
    const carbsGrams = document.getElementById('carbsGrams');
    const proteinCalories = document.getElementById('proteinCalories');
    const proteinGrams = document.getElementById('proteinGrams');
    const fatsCalories = document.getElementById('fatsCalories');
    const fatsGrams = document.getElementById('fatsGrams');
    
    // Progress bar elements
    const bmrProgress = document.getElementById('bmrProgress');
    const tdeeProgress = document.getElementById('tdeeProgress');
    const goalProgress = document.getElementById('goalProgress');
    
    // Action buttons
    const saveResultsBtn = document.getElementById('saveResultsBtn');
    const shareResultsBtn = document.getElementById('shareResultsBtn');
    const printResultsBtn = document.getElementById('printResultsBtn');
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    
    // Form validation
    const validation = {
        age: {
            validate: (value) => {
                const age = parseInt(value);
                if (!age) return 'Age is required';
                if (age < 10 || age > 120) return 'Age must be between 10 and 120 years';
                return '';
            }
        },
        gender: {
            validate: (value) => {
                if (!value) return 'Please select your gender';
                return '';
            }
        },
        height: {
            validate: (value) => {
                const height = parseFloat(value);
                if (!height) return 'Height is required';
                if (height < 50 || height > 300) return 'Height must be between 50 and 300 cm';
                return '';
            }
        },
        weight: {
            validate: (value) => {
                const weight = parseFloat(value);
                if (!weight) return 'Weight is required';
                if (weight < 20 || weight > 500) return 'Weight must be between 20 and 500 kg';
                return '';
            }
        },
        activity: {
            validate: (value) => {
                if (!value) return 'Please select your activity level';
                return '';
            }
        }
    };
    
    // Utility functions
    function showError(fieldName, message) {
        const errorElement = document.getElementById(fieldName + 'Error');
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('visible');
        }
    }
    
    function clearError(fieldName) {
        const errorElement = document.getElementById(fieldName + 'Error');
        if (errorElement) {
            errorElement.classList.remove('visible');
        }
    }
    
    function validateField(fieldName, value) {
        const validator = validation[fieldName];
        if (!validator) return true;
        
        const error = validator.validate(value);
        if (error) {
            showError(fieldName, error);
            return false;
        } else {
            clearError(fieldName);
            return true;
        }
    }
    
    // Real-time validation
    function setupRealTimeValidation() {
        const fields = ['age', 'height', 'weight', 'activity'];
        
        fields.forEach(fieldName => {
            const element = document.getElementById(fieldName);
            if (element) {
                element.addEventListener('blur', () => {
                    validateField(fieldName, element.value);
                });
                
                element.addEventListener('input', () => {
                    if (element.classList.contains('error')) {
                        validateField(fieldName, element.value);
                    }
                });
            }
        });
        
        // Gender validation
        const genderInputs = document.querySelectorAll('input[name="gender"]');
        genderInputs.forEach(input => {
            input.addEventListener('change', () => {
                const selectedGender = document.querySelector('input[name="gender"]:checked');
                validateField('gender', selectedGender ? selectedGender.value : '');
            });
        });
    }
    
    // BMR Calculation using Mifflin-St Jeor equation
    function calculateBMR(weight, height, age, gender) {
        // BMR for males: 10 × weight(kg) + 6.25 × height(cm) − 5 × age(years) + 5
        // BMR for females: 10 × weight(kg) + 6.25 × height(cm) − 5 × age(years) − 161
        
        let bmr = 10 * weight + 6.25 * height - 5 * age;
        
        if (gender === 'male') {
            bmr += 5;
        } else {
            bmr -= 161;
        }
        
        return Math.round(bmr);
    }
    
    // TDEE Calculation
    function calculateTDEE(bmr, activityLevel) {
        return Math.round(bmr * parseFloat(activityLevel));
    }
    
    // Goal-adjusted calories
    function calculateGoalCalories(tdee, goal) {
        switch (goal) {
            case 'lose':
                return tdee - 500; // 0.5 kg/week loss
            case 'gain':
                return tdee + 500; // 0.5 kg/week gain
            case 'maintain':
            default:
                return tdee;
        }
    }
    
    // Macronutrient calculations
    function calculateMacros(targetCalories) {
        // 50% carbs, 20% protein, 30% fats
        const carbsCaloriesValue = Math.round(targetCalories * 0.50);
        const proteinCaloriesValue = Math.round(targetCalories * 0.20);
        const fatsCaloriesValue = Math.round(targetCalories * 0.30);
        
        // Convert to grams
        // Carbs: 4 kcal/g, Protein: 4 kcal/g, Fats: 9 kcal/g
        const carbsGramsValue = Math.round(carbsCaloriesValue / 4);
        const proteinGramsValue = Math.round(proteinCaloriesValue / 4);
        const fatsGramsValue = Math.round(fatsCaloriesValue / 9);
        
        return {
            carbs: { calories: carbsCaloriesValue, grams: carbsGramsValue },
            protein: { calories: proteinCaloriesValue, grams: proteinGramsValue },
            fats: { calories: fatsCaloriesValue, grams: fatsGramsValue }
        };
    }
    
    // Animated counter
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (target - start) * easeOutCubic);
            
            element.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        }
        
        requestAnimationFrame(updateCounter);
    }
    
    // Animate progress bars
    function animateProgressBar(element, percentage, delay = 0) {
        setTimeout(() => {
            element.style.width = percentage + '%';
        }, delay);
    }
    
    // Display results
    function displayResults(results) {
        // Hide placeholder and show results
        resultsPlaceholder.style.display = 'none';
        resultsContent.style.display = 'block';
        
        // Animate counters
        animateCounter(bmrValue, results.bmr, 1500);
        animateCounter(tdeeValue, results.tdee, 1800);
        animateCounter(goalValue, results.goalCalories, 2100);
        
        // Update goal description
        const goalDescriptions = {
            'maintain': 'Maintain current weight',
            'lose': 'Lose weight (0.5 kg/week)',
            'gain': 'Gain weight (0.5 kg/week)'
        };
        goalDescription.textContent = goalDescriptions[results.goal] || 'Based on your goal';
        
        // Animate progress bars (relative to max value for visual effect)
        const maxValue = Math.max(results.bmr, results.tdee, results.goalCalories);
        setTimeout(() => {
            animateProgressBar(bmrProgress, (results.bmr / maxValue) * 100, 500);
            animateProgressBar(tdeeProgress, (results.tdee / maxValue) * 100, 800);
            animateProgressBar(goalProgress, (results.goalCalories / maxValue) * 100, 1100);
        }, 500);
        
        // Update macros with animation
        setTimeout(() => {
            animateCounter(carbsCalories, results.macros.carbs.calories, 1000);
            animateCounter(carbsGrams, results.macros.carbs.grams, 1000);
            animateCounter(proteinCalories, results.macros.protein.calories, 1200);
            animateCounter(proteinGrams, results.macros.protein.grams, 1200);
            animateCounter(fatsCalories, results.macros.fats.calories, 1400);
            animateCounter(fatsGrams, results.macros.fats.grams, 1400);
        }, 1000);
        
        // Scroll to results
        resultsContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
    
    // Toast notification
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#22c55e'};
            color: white;
            border-radius: 8px;
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            max-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        `;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // Form submission
    calculatorForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(calculatorForm);
        
        // Validate all fields
        const age = formData.get('age');
        const gender = formData.get('gender');
        const height = formData.get('height');
        const weight = formData.get('weight');
        const activity = formData.get('activity');
        const goal = formData.get('goal') || 'maintain';
        
        let isValid = true;
        
        if (!validateField('age', age)) isValid = false;
        if (!validateField('gender', gender)) isValid = false;
        if (!validateField('height', height)) isValid = false;
        if (!validateField('weight', weight)) isValid = false;
        if (!validateField('activity', activity)) isValid = false;
        
        if (!isValid) {
            showToast('Please fix the errors above', 'error');
            return;
        }
        
        // Show loading state
        calculateBtn.classList.add('loading');
        calculateBtn.disabled = true;
        
        try {
            // Simulate calculation delay for better UX
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Perform calculations
            const bmr = calculateBMR(
                parseFloat(weight),
                parseFloat(height),
                parseInt(age),
                gender
            );
            
            const tdee = calculateTDEE(bmr, activity);
            const goalCalories = calculateGoalCalories(tdee, goal);
            const macros = calculateMacros(goalCalories);
            
            const results = {
                bmr,
                tdee,
                goalCalories,
                goal,
                macros,
                userData: {
                    age: parseInt(age),
                    gender,
                    height: parseFloat(height),
                    weight: parseFloat(weight),
                    activity: parseFloat(activity),
                    goal,
                    timestamp: new Date().toISOString()
                }
            };
            
            // Store results in localStorage
            let calculatorHistory = JSON.parse(localStorage.getItem('greenbite_calculator_history') || '[]');
            calculatorHistory.push(results);
            // Keep only last 10 calculations
            if (calculatorHistory.length > 10) {
                calculatorHistory = calculatorHistory.slice(-10);
            }
            localStorage.setItem('greenbite_calculator_history', JSON.stringify(calculatorHistory));
            
            // Display results
            displayResults(results);
            
            showToast('Calculation completed successfully!', 'success');
            
        } catch (error) {
            console.error('Calculation error:', error);
            showToast('Something went wrong. Please try again.', 'error');
        } finally {
            calculateBtn.classList.remove('loading');
            calculateBtn.disabled = false;
        }
    });
    
    // Reset button
    resetBtn.addEventListener('click', function() {
        // Clear all errors
        document.querySelectorAll('.form-error').forEach(error => {
            error.classList.remove('visible');
        });
        
        // Hide results and show placeholder
        resultsContent.style.display = 'none';
        resultsPlaceholder.style.display = 'flex';
        
        // Reset progress bars
        document.querySelectorAll('.progress-bar').forEach(bar => {
            bar.style.width = '0%';
        });
        
        showToast('Form reset successfully', 'info');
    });
    
    // Save results functionality
    if (saveResultsBtn) {
        saveResultsBtn.addEventListener('click', function() {
            const history = JSON.parse(localStorage.getItem('greenbite_calculator_history') || '[]');
            if (history.length > 0) {
                const latestResult = history[history.length - 1];
                
                // Create downloadable data
                const dataStr = JSON.stringify(latestResult, null, 2);
                const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
                
                const exportFileDefaultName = `greenbite-nutrition-calculation-${new Date().toISOString().split('T')[0]}.json`;
                
                const linkElement = document.createElement('a');
                linkElement.setAttribute('href', dataUri);
                linkElement.setAttribute('download', exportFileDefaultName);
                linkElement.click();
                
                showToast('Results saved successfully!', 'success');
            } else {
                showToast('No results to save. Please calculate first.', 'warning');
            }
        });
    }
    
    // Share results functionality
    if (shareResultsBtn) {
        shareResultsBtn.addEventListener('click', function() {
            const history = JSON.parse(localStorage.getItem('greenbite_calculator_history') || '[]');
            if (history.length > 0) {
                const latestResult = history[history.length - 1];
                const shareText = `My GreenBite Nutrition Calculator Results:
📊 BMR: ${latestResult.bmr.toLocaleString()} cal/day
🔥 TDEE: ${latestResult.tdee.toLocaleString()} cal/day
🎯 Target: ${latestResult.goalCalories.toLocaleString()} cal/day

Macros Breakdown:
🍞 Carbs: ${latestResult.macros.carbs.grams}g (${latestResult.macros.carbs.calories} cal)
🥩 Protein: ${latestResult.macros.protein.grams}g (${latestResult.macros.protein.calories} cal)
🥑 Fats: ${latestResult.macros.fats.grams}g (${latestResult.macros.fats.calories} cal)

Calculate yours at GreenBite!`;
                
                if (navigator.share) {
                    navigator.share({
                        title: 'My GreenBite Nutrition Results',
                        text: shareText
                    }).then(() => {
                        showToast('Results shared successfully!', 'success');
                    }).catch(() => {
                        fallbackShare(shareText);
                    });
                } else {
                    fallbackShare(shareText);
                }
            } else {
                showToast('No results to share. Please calculate first.', 'warning');
            }
        });
        
        function fallbackShare(text) {
            if (navigator.clipboard) {
                navigator.clipboard.writeText(text).then(() => {
                    showToast('Results copied to clipboard!', 'success');
                }).catch(() => {
                    showToast('Unable to share results', 'error');
                });
            } else {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.select();
                try {
                    document.execCommand('copy');
                    showToast('Results copied to clipboard!', 'success');
                } catch (err) {
                    showToast('Unable to share results', 'error');
                }
                document.body.removeChild(textArea);
            }
        }
    }
    
    // Print results functionality
    if (printResultsBtn) {
        printResultsBtn.addEventListener('click', function() {
            const history = JSON.parse(localStorage.getItem('greenbite_calculator_history') || '[]');
            if (history.length > 0) {
                const latestResult = history[history.length - 1];
                const printWindow = window.open('', '_blank');
                
                const printContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <title>GreenBite Nutrition Calculator Results</title>
                    <style>
                        body {
                            font-family: 'Inter', Arial, sans-serif;
                            line-height: 1.6;
                            color: #333;
                            max-width: 800px;
                            margin: 0 auto;
                            padding: 20px;
                        }
                        .header {
                            text-align: center;
                            border-bottom: 3px solid #22c55e;
                            padding-bottom: 20px;
                            margin-bottom: 30px;
                        }
                        .logo {
                            font-size: 2rem;
                            font-weight: bold;
                            color: #22c55e;
                            margin-bottom: 10px;
                        }
                        .result-section {
                            background: #f0fdf4;
                            border: 1px solid #bbf7d0;
                            border-radius: 8px;
                            padding: 20px;
                            margin-bottom: 20px;
                        }
                        .result-title {
                            color: #22c55e;
                            font-size: 1.2rem;
                            font-weight: 600;
                            margin-bottom: 10px;
                        }
                        .result-value {
                            font-size: 1.5rem;
                            font-weight: bold;
                            color: #166534;
                        }
                        .macros-grid {
                            display: grid;
                            grid-template-columns: repeat(3, 1fr);
                            gap: 15px;
                            margin-top: 20px;
                        }
                        .macro-item {
                            text-align: center;
                            padding: 15px;
                            background: white;
                            border: 1px solid #bbf7d0;
                            border-radius: 6px;
                        }
                        .footer {
                            text-align: center;
                            margin-top: 40px;
                            padding-top: 20px;
                            border-top: 1px solid #e5e7eb;
                            color: #6b7280;
                            font-size: 0.9rem;
                        }
                        @media print {
                            .no-print { display: none; }
                        }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <div class="logo">🌱 GreenBite</div>
                        <h1>Nutrition Calculator Results</h1>
                        <p>Generated on ${new Date(latestResult.userData.timestamp).toLocaleDateString()}</p>
                    </div>
                    
                    <div class="user-info">
                        <h2>Your Information</h2>
                        <p><strong>Age:</strong> ${latestResult.userData.age} years</p>
                        <p><strong>Gender:</strong> ${latestResult.userData.gender}</p>
                        <p><strong>Height:</strong> ${latestResult.userData.height} cm</p>
                        <p><strong>Weight:</strong> ${latestResult.userData.weight} kg</p>
                        <p><strong>Activity Level:</strong> ${getActivityDescription(latestResult.userData.activity)}</p>
                        <p><strong>Goal:</strong> ${getGoalDescription(latestResult.userData.goal)}</p>
                    </div>
                    
                    <div class="result-section">
                        <div class="result-title">🔬 Basal Metabolic Rate (BMR)</div>
                        <div class="result-value">${latestResult.bmr.toLocaleString()} calories/day</div>
                        <p>Calories your body burns at rest</p>
                    </div>
                    
                    <div class="result-section">
                        <div class="result-title">⚡ Total Daily Energy Expenditure (TDEE)</div>
                        <div class="result-value">${latestResult.tdee.toLocaleString()} calories/day</div>
                        <p>Total calories needed per day including activity</p>
                    </div>
                    
                    <div class="result-section">
                        <div class="result-title">🎯 Target Daily Calories</div>
                        <div class="result-value">${latestResult.goalCalories.toLocaleString()} calories/day</div>
                        <p>Based on your ${latestResult.goal} goal</p>
                    </div>
                    
                    <div class="result-section">
                        <div class="result-title">🥗 Macronutrient Breakdown</div>
                        <div class="macros-grid">
                            <div class="macro-item">
                                <h4>🍞 Carbohydrates (50%)</h4>
                                <p><strong>${latestResult.macros.carbs.grams}g</strong></p>
                                <p>${latestResult.macros.carbs.calories} calories</p>
                            </div>
                            <div class="macro-item">
                                <h4>🥩 Protein (20%)</h4>
                                <p><strong>${latestResult.macros.protein.grams}g</strong></p>
                                <p>${latestResult.macros.protein.calories} calories</p>
                            </div>
                            <div class="macro-item">
                                <h4>🥑 Fats (30%)</h4>
                                <p><strong>${latestResult.macros.fats.grams}g</strong></p>
                                <p>${latestResult.macros.fats.calories} calories</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="footer">
                        <p><strong>Disclaimer:</strong> These calculations provide general estimates. Individual needs may vary. Consult a healthcare professional for personalized advice.</p>
                        <p>© 2025 GreenBite - Promoting healthy living through balanced nutrition</p>
                    </div>
                </body>
                </html>
                `;
                
                printWindow.document.write(printContent);
                printWindow.document.close();
                
                // Wait for content to load, then print
                setTimeout(() => {
                    printWindow.print();
                    printWindow.close();
                }, 500);
                
                showToast('Results prepared for printing!', 'success');
            } else {
                showToast('No results to print. Please calculate first.', 'warning');
            }
        });
        
        function getActivityDescription(activityValue) {
            const activityMap = {
                1.2: 'Sedentary - Little or no exercise',
                1.375: 'Lightly Active - Light exercise 1-3 days/week',
                1.55: 'Moderately Active - Moderate exercise 3-5 days/week',
                1.725: 'Very Active - Hard exercise 6-7 days/week',
                1.9: 'Super Active - Very hard exercise/physical job'
            };
            return activityMap[activityValue] || 'Unknown';
        }
        
        function getGoalDescription(goal) {
            const goalMap = {
                'maintain': 'Maintain current weight',
                'lose': 'Lose weight (0.5 kg/week)',
                'gain': 'Gain weight (0.5 kg/week)'
            };
            return goalMap[goal] || 'Maintain current weight';
        }
    }
    
    // Newsletter form functionality
    if (newsletterForm) {
        const newsletterInput = document.getElementById('newsletterEmail');
        const newsletterMessage = document.getElementById('newsletterMessage');
        
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = newsletterInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!email) {
                showNewsletterMessage('Please enter your email address', 'error');
                return;
            }
            
            if (!emailRegex.test(email)) {
                showNewsletterMessage('Please enter a valid email address', 'error');
                return;
            }
            
            // Store email in localStorage
            let newsletterEmails = JSON.parse(localStorage.getItem('greenbite_newsletter') || '[]');
            
            if (newsletterEmails.includes(email)) {
                showNewsletterMessage('You are already subscribed!', 'error');
                return;
            }
            
            newsletterEmails.push(email);
            localStorage.setItem('greenbite_newsletter', JSON.stringify(newsletterEmails));
            
            showNewsletterMessage('Successfully subscribed to newsletter!', 'success');
            newsletterInput.value = '';
        });
        
        function showNewsletterMessage(message, type) {
            newsletterMessage.textContent = message;
            newsletterMessage.className = `newsletter-message ${type}`;
            newsletterMessage.style.display = 'block';
            
            if (type === 'success') {
                setTimeout(() => {
                    newsletterMessage.style.display = 'none';
                }, 3000);
            }
        }
    }
    
    // Initialize real-time validation
    setupRealTimeValidation();
    
    //animations for toast notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes float {
            0%, 100% {
                transform: translateY(0px) rotate(0deg);
            }
            33% {
                transform: translateY(-10px) rotate(1deg);
            }
            66% {
                transform: translateY(-5px) rotate(-1deg);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Load previous calculation if exists (for demo purposes)
    const history = JSON.parse(localStorage.getItem('greenbite_calculator_history') || '[]');
    if (history.length > 0) {
        const lastCalc = history[history.length - 1];
        const hintElement = document.createElement('div');
        hintElement.style.cssText = `
            background: rgba(74, 222, 128, 0.1);
            border: 1px solid #bbf7d0;
            border-radius: 8px;
            padding: 1rem;
            margin-bottom: 1rem;
            font-size: 0.9rem;
            color: #166534;
        `;
        hintElement.innerHTML = `
            💡 <strong>Previous calculation found!</strong> 
            Last calculated on ${new Date(lastCalc.userData.timestamp).toLocaleDateString()}
            - BMR: ${lastCalc.bmr} cal/day, TDEE: ${lastCalc.tdee} cal/day
        `;
        
        calculatorForm.insertBefore(hintElement, calculatorForm.firstChild);
    }
    
    // Smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add scroll reveal animation for info cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe info cards and result cards for animation
    document.querySelectorAll('.info-card, .info-item').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    console.log('Calculator page JavaScript initialized successfully!');
});