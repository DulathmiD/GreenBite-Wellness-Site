let currentWorkout = null;
let workoutTimer = null;
let currentExerciseIndex = 0;
let timeRemaining = 0;
let isWorkoutActive = false;
let isPaused = false;
let workoutStats = {
    totalWorkouts: 0,
    totalTime: 0,
    totalCalories: 0,
    favoriteMuscle: ''
};

const exerciseDatabase = {
    chest: {
        none: [
            { name: "Push-ups", duration: 45, reps: "10-15", calories: 8 },
            { name: "Wide Push-ups", duration: 45, reps: "8-12", calories: 9 },
            { name: "Diamond Push-ups", duration: 30, reps: "5-10", calories: 10 },
            { name: "Incline Push-ups", duration: 40, reps: "8-12", calories: 7 },
            { name: "Decline Push-ups", duration: 50, reps: "6-10", calories: 11 }
        ],
        dumbbells: [
            { name: "Dumbbell Bench Press", duration: 60, reps: "10-12", calories: 12 },
            { name: "Dumbbell Flyes", duration: 50, reps: "10-15", calories: 10 },
            { name: "Incline Dumbbell Press", duration: 60, reps: "8-12", calories: 13 },
            { name: "Dumbbell Pullovers", duration: 45, reps: "10-12", calories: 9 }
        ],
        barbell: [
            { name: "Barbell Bench Press", duration: 90, reps: "8-10", calories: 15 },
            { name: "Incline Barbell Press", duration: 90, reps: "6-10", calories: 16 },
            { name: "Decline Barbell Press", duration: 85, reps: "8-12", calories: 14 }
        ],
        "gym-access": [
            { name: "Cable Chest Fly", duration: 50, reps: "10-15", calories: 11 },
            { name: "Chest Dips", duration: 45, reps: "8-12", calories: 10 },
            { name: "Pec Deck Machine", duration: 45, reps: "12-15", calories: 9 }
        ]
    },
    back: {
        none: [
            { name: "Superman", duration: 30, reps: "10-15", calories: 6 },
            { name: "Reverse Snow Angels", duration: 45, reps: "12-15", calories: 7 },
            { name: "Good Mornings", duration: 40, reps: "10-12", calories: 8 },
            { name: "Bird Dog", duration: 60, reps: "10 each side", calories: 6 }
        ],
        dumbbells: [
            { name: "Dumbbell Rows", duration: 60, reps: "10-12", calories: 11 },
            { name: "Single Arm Row", duration: 45, reps: "8-12 each", calories: 10 },
            { name: "Reverse Flyes", duration: 45, reps: "12-15", calories: 9 },
            { name: "Dumbbell Deadlifts", duration: 60, reps: "8-10", calories: 13 }
        ],
        "pull-up-bar": [
            { name: "Pull-ups", duration: 60, reps: "5-10", calories: 12 },
            { name: "Chin-ups", duration: 60, reps: "6-12", calories: 11 },
            { name: "Negative Pull-ups", duration: 45, reps: "5-8", calories: 9 }
        ],
        barbell: [
            { name: "Barbell Rows", duration: 75, reps: "8-10", calories: 14 },
            { name: "Deadlifts", duration: 90, reps: "5-8", calories: 18 },
            { name: "T-Bar Rows", duration: 60, reps: "8-12", calories: 12 }
        ]
    },
    legs: {
        none: [
            { name: "Bodyweight Squats", duration: 45, reps: "15-20", calories: 8 },
            { name: "Lunges", duration: 60, reps: "10-12 each", calories: 9 },
            { name: "Jump Squats", duration: 30, reps: "8-12", calories: 12 },
            { name: "Single Leg Glute Bridge", duration: 45, reps: "8-12 each", calories: 7 },
            { name: "Wall Sit", duration: 60, reps: "Hold", calories: 8 },
            { name: "Calf Raises", duration: 30, reps: "15-20", calories: 5 }
        ],
        dumbbells: [
            { name: "Goblet Squats", duration: 60, reps: "12-15", calories: 11 },
            { name: "Dumbbell Lunges", duration: 60, reps: "10-12 each", calories: 12 },
            { name: "Bulgarian Split Squats", duration: 45, reps: "8-10 each", calories: 10 },
            { name: "Dumbbell Step-ups", duration: 50, reps: "10-12 each", calories: 9 }
        ],
        barbell: [
            { name: "Back Squats", duration: 90, reps: "8-12", calories: 16 },
            { name: "Romanian Deadlifts", duration: 75, reps: "8-10", calories: 14 },
            { name: "Walking Lunges", duration: 60, reps: "20 steps", calories: 13 }
        ]
    },
    arms: {
        none: [
            { name: "Tricep Dips", duration: 45, reps: "8-12", calories: 8 },
            { name: "Pike Push-ups", duration: 40, reps: "6-10", calories: 9 },
            { name: "Arm Circles", duration: 30, reps: "10 each way", calories: 4 },
            { name: "Wall Push-ups", duration: 30, reps: "12-15", calories: 5 }
        ],
        dumbbells: [
            { name: "Bicep Curls", duration: 45, reps: "12-15", calories: 8 },
            { name: "Tricep Extensions", duration: 45, reps: "10-12", calories: 9 },
            { name: "Hammer Curls", duration: 45, reps: "10-12", calories: 8 },
            { name: "Overhead Press", duration: 50, reps: "8-10", calories: 10 }
        ],
        barbell: [
            { name: "Barbell Curls", duration: 50, reps: "8-12", calories: 10 },
            { name: "Close Grip Bench Press", duration: 60, reps: "8-10", calories: 12 },
            { name: "Skull Crushers", duration: 45, reps: "10-12", calories: 9 }
        ]
    },
    shoulders: {
        none: [
            { name: "Arm Circles", duration: 30, reps: "10 each direction", calories: 5 },
            { name: "Wall Handstand", duration: 30, reps: "Hold", calories: 8 },
            { name: "Pike Push-ups", duration: 45, reps: "6-10", calories: 9 }
        ],
        dumbbells: [
            { name: "Shoulder Press", duration: 60, reps: "10-12", calories: 11 },
            { name: "Lateral Raises", duration: 45, reps: "12-15", calories: 9 },
            { name: "Front Raises", duration: 45, reps: "10-12", calories: 8 },
            { name: "Rear Delt Flyes", duration: 40, reps: "12-15", calories: 7 }
        ],
        barbell: [
            { name: "Military Press", duration: 75, reps: "6-10", calories: 13 },
            { name: "Upright Rows", duration: 45, reps: "10-12", calories: 9 }
        ]
    },
    core: {
        none: [
            { name: "Plank", duration: 60, reps: "Hold", calories: 7 },
            { name: "Bicycle Crunches", duration: 45, reps: "20-30", calories: 8 },
            { name: "Mountain Climbers", duration: 30, reps: "20-30", calories: 10 },
            { name: "Russian Twists", duration: 45, reps: "20-30", calories: 8 },
            { name: "Dead Bug", duration: 45, reps: "10 each side", calories: 6 },
            { name: "Leg Raises", duration: 40, reps: "10-15", calories: 7 }
        ],
        dumbbells: [
            { name: "Weighted Crunches", duration: 45, reps: "15-20", calories: 9 },
            { name: "Wood Chops", duration: 45, reps: "10-12 each", calories: 10 },
            { name: "Russian Twists with Weight", duration: 50, reps: "20-30", calories: 9 }
        ],
        "yoga-mat": [
            { name: "Side Plank", duration: 30, reps: "Hold each side", calories: 6 },
            { name: "Hollow Body Hold", duration: 30, reps: "Hold", calories: 7 }
        ]
    },
    cardio: {
        none: [
            { name: "Jumping Jacks", duration: 45, reps: "30-50", calories: 12 },
            { name: "High Knees", duration: 30, reps: "30-40", calories: 11 },
            { name: "Burpees", duration: 45, reps: "8-12", calories: 15 },
            { name: "Butt Kickers", duration: 30, reps: "30-40", calories: 10 },
            { name: "Sprint in Place", duration: 30, reps: "Fast pace", calories: 13 },
            { name: "Star Jumps", duration: 40, reps: "15-25", calories: 11 }
        ],
        "resistance-bands": [
            { name: "Band Pull Aparts", duration: 30, reps: "15-20", calories: 6 },
            { name: "Band Squats", duration: 45, reps: "15-20", calories: 9 }
        ],
        kettlebell: [
            { name: "Kettlebell Swings", duration: 60, reps: "15-20", calories: 14 },
            { name: "Kettlebell High Pulls", duration: 45, reps: "10-15", calories: 12 }
        ]
    },
    fullbody: {
        none: [
            { name: "Burpees", duration: 45, reps: "8-12", calories: 15 },
            { name: "Bear Crawl", duration: 30, reps: "10-15 steps", calories: 12 },
            { name: "Inchworms", duration: 45, reps: "8-10", calories: 10 },
            { name: "Squat to Press", duration: 50, reps: "10-15", calories: 11 }
        ],
        dumbbells: [
            { name: "Thrusters", duration: 60, reps: "8-12", calories: 14 },
            { name: "Man Makers", duration: 75, reps: "5-8", calories: 16 },
            { name: "Dumbbell Clean and Press", duration: 60, reps: "6-10", calories: 13 }
        ]
    }
};

// Quick preset configurations
const workoutPresets = {
    "home-cardio": {
        bodyParts: ["cardio", "fullbody"],
        equipment: ["none"],
        duration: 30,
        intensity: "intermediate",
        workoutType: "cardio"
    },
    "full-body-strength": {
        bodyParts: ["chest", "back", "legs", "arms"],
        equipment: ["dumbbells"],
        duration: 45,
        intensity: "intermediate",
        workoutType: "strength"
    },
    "quick-hiit": {
        bodyParts: ["fullbody", "cardio"],
        equipment: ["none"],
        duration: 15,
        intensity: "advanced",
        workoutType: "hiit"
    },
    "gym-session": {
        bodyParts: ["chest", "back", "shoulders", "arms"],
        equipment: ["barbell", "dumbbells"],
        duration: 60,
        intensity: "intermediate",
        workoutType: "strength"
    }
};

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeWorkoutForm();
    loadWorkoutStats();
    initializeNewsletter();
    initializeDropdowns();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Initialize workout form and event listeners
function initializeWorkoutForm() {
    const formElement = document.getElementById('workoutFormElement');
    const resetBtn = document.getElementById('resetFormBtn');
    const presetBtns = document.querySelectorAll('.preset-btn');
    const regenerateBtn = document.getElementById('regenerateBtn');
    
    if (formElement) {
        formElement.addEventListener('submit', handleFormSubmission);
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetWorkoutForm);
    }
    
    if (regenerateBtn) {
        regenerateBtn.addEventListener('click', showFormAndHideResults);
    }
    
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const presetName = btn.dataset.preset;
            loadPreset(presetName);
        });
    });
    
    initializeTimerControls();
}

function initializeTimerControls() {
    const startBtn = document.getElementById('startWorkoutBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const nextBtn = document.getElementById('nextExerciseBtn');
    const stopBtn = document.getElementById('stopWorkoutBtn');
    
    if (startBtn) startBtn.addEventListener('click', startWorkout);
    if (pauseBtn) pauseBtn.addEventListener('click', pauseWorkout);
    if (nextBtn) nextBtn.addEventListener('click', nextExercise);
    if (stopBtn) stopBtn.addEventListener('click', stopWorkout);
}

// Handle form submission
function handleFormSubmission(e) {
    e.preventDefault();
    
    const formData = getFormData();
    
    if (validateFormData(formData)) {
        showGeneratingState();
        
        // Generate workout after short delay for UX
        setTimeout(() => {
            const workout = generateWorkout(formData);
            displayWorkout(workout);
            hideGeneratingState();
            showResultsAndHideForm();
        }, 1500);
    }
}

// Add this function to ensure dropdowns work correctly
function initializeDropdowns() {
    const dropdowns = document.querySelectorAll('.form-select');
    
    dropdowns.forEach(dropdown => {
        // Ensure dropdowns are clickable and functional
        dropdown.addEventListener('mousedown', function(e) {
            e.stopPropagation();
        });
        
        dropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
}



function getFormData() {
    const bodyParts = Array.from(document.querySelectorAll('input[name="bodyPart"]:checked'))
        .map(input => input.value);
    const equipment = Array.from(document.querySelectorAll('input[name="equipment"]:checked'))
        .map(input => input.value);
    
    return {
        bodyParts,
        equipment,
        duration: parseInt(document.getElementById('duration').value),
        intensity: document.getElementById('intensity').value,
        workoutType: document.getElementById('workoutType').value
    };
}

function validateFormData(data) {
    if (data.bodyParts.length === 0) {
        showToast('Please select at least one body part to target.', 'error');
        return false;
    }
    
    if (data.equipment.length === 0) {
        showToast('Please select your available equipment.', 'error');
        return false;
    }
    
    return true;
}

// Main workout generation function
function generateWorkout(preferences) {
    const exercises = [];
    const targetDurationMinutes = preferences.duration;
    const targetDurationSeconds = targetDurationMinutes * 60;
    let currentDuration = 0;
    
    // Add warm-up for longer workouts
    if (preferences.duration >= 30) {
        exercises.push({
            name: "Warm-up",
            duration: 300, 
            reps: "Light movement",
            calories: 5,
            type: "warmup"
        });
        currentDuration += 300;
    }
    
    // Collect all available exercises based on preferences
    const availableExercises = [];
    
    preferences.bodyParts.forEach(bodyPart => {
        preferences.equipment.forEach(equipmentType => {
            if (exerciseDatabase[bodyPart] && exerciseDatabase[bodyPart][equipmentType]) {
                const exercises = exerciseDatabase[bodyPart][equipmentType];
                exercises.forEach(exercise => {
                    availableExercises.push({
                        ...exercise,
                        bodyPart,
                        equipment: equipmentType
                    });
                });
            }
        });
    });
    
    if (availableExercises.length === 0) {
        // Fallback to basic bodyweight exercises
        const fallbackExercises = [
            { name: "Jumping Jacks", duration: 30, reps: "30 reps", calories: 8 },
            { name: "Push-ups", duration: 45, reps: "10-15", calories: 8 },
            { name: "Squats", duration: 45, reps: "15-20", calories: 9 },
            { name: "Plank", duration: 30, reps: "Hold", calories: 6 }
        ];
        availableExercises.push(...fallbackExercises);
    }
    
    // Shuffle and select exercises
    const shuffledExercises = shuffleArray([...availableExercises]);
    const restDuration = 30; // 30 seconds rest between exercises
    
    // Add exercises until we reach target duration
    for (let i = 0; i < shuffledExercises.length && currentDuration < targetDurationSeconds - 60; i++) {
        const exercise = shuffledExercises[i];
        
        if (currentDuration + exercise.duration + restDuration <= targetDurationSeconds) {
            exercises.push(exercise);
            currentDuration += exercise.duration;
            
            // Add rest between exercises (except for the last one)
            if (currentDuration + restDuration < targetDurationSeconds - 60) {
                exercises.push({
                    name: "Rest",
                    duration: restDuration,
                    reps: "Recover",
                    calories: 1,
                    type: "rest"
                });
                currentDuration += restDuration;
            }
        }
        
        // Stop if we have enough exercises or reached duration
        if (exercises.length >= 16 || currentDuration >= targetDurationSeconds - 120) {
            break;
        }
    }
    
    // Add cool-down for workouts 20 minutes or longer
    if (preferences.duration >= 20 && currentDuration < targetDurationSeconds - 60) {
        const cooldownDuration = Math.min(180, targetDurationSeconds - currentDuration);
        exercises.push({
            name: "Cool Down",
            duration: cooldownDuration,
            reps: "Stretch",
            calories: 3,
            type: "cooldown"
        });
        currentDuration += cooldownDuration;
    }
    
    // Calculate total calories with intensity multiplier
    const baseCalories = exercises.reduce((sum, ex) => sum + (ex.calories || 8), 0);
    const intensityMultiplier = { beginner: 0.8, intermediate: 1.0, advanced: 1.2 }[preferences.intensity] || 1.0;
    const totalCalories = Math.round(baseCalories * intensityMultiplier);
    
    return {
        id: Date.now(),
        title: generateWorkoutTitle(preferences),
        description: generateWorkoutDescription(preferences),
        exercises: exercises,
        totalDuration: Math.round(currentDuration / 60),
        totalCalories: totalCalories,
        difficulty: preferences.intensity,
        type: preferences.workoutType,
        bodyParts: preferences.bodyParts,
        equipment: preferences.equipment
    };
}

function generateWorkoutTitle(preferences) {
    const bodyPartText = preferences.bodyParts.length === 1 ? 
        preferences.bodyParts[0].charAt(0).toUpperCase() + preferences.bodyParts[0].slice(1) :
        preferences.bodyParts.length <= 3 ? preferences.bodyParts.map(bp => bp.charAt(0).toUpperCase() + bp.slice(1)).join(' & ') :
        'Full Body';
    
    const equipmentText = preferences.equipment.includes('none') ? 'Bodyweight' : 
        preferences.equipment.includes('dumbbells') ? 'Dumbbell' : 
        preferences.equipment.includes('barbell') ? 'Barbell' :
        'Mixed Equipment';
    
    const typeText = preferences.workoutType.charAt(0).toUpperCase() + preferences.workoutType.slice(1);
    
    return `${preferences.duration}min ${bodyPartText} ${equipmentText} ${typeText}`;
}

function generateWorkoutDescription(preferences) {
    const bodyPartsText = preferences.bodyParts.join(', ');
    const equipmentText = preferences.equipment.join(', ');
    return `A ${preferences.intensity} level ${preferences.workoutType} workout targeting ${bodyPartsText} using ${equipmentText}.`;
}

function displayWorkout(workout) {
    currentWorkout = workout;
    
    // Update workout information
    document.getElementById('workoutTitle').textContent = workout.title;
    document.getElementById('workoutDescription').textContent = workout.description;
    document.getElementById('totalDuration').textContent = `${workout.totalDuration} min`;
    document.getElementById('totalExercises').textContent = workout.exercises.length;
    document.getElementById('workoutDifficulty').textContent = workout.difficulty.charAt(0).toUpperCase() + workout.difficulty.slice(1);
    
    // Display exercise list
    displayExerciseList(workout.exercises);
    
    // Reset timer and update exercise counts
    resetTimer();
    document.getElementById('totalExerciseNum').textContent = workout.exercises.length;
    document.getElementById('currentExerciseNum').textContent = '0';
    
    showToast(`Generated ${workout.exercises.length} exercises for your ${workout.totalDuration}-minute workout!`, 'success');
}

function displayExerciseList(exercises) {
    const exerciseList = document.getElementById('exerciseList');
    
    exerciseList.innerHTML = exercises.map((exercise, index) => `
        <div class="exercise-item" data-index="${index}">
            <div class="exercise-number">${index + 1}</div>
            <div class="exercise-content">
                <div class="exercise-name">${exercise.name}</div>
                <div class="exercise-details">
                    <div class="exercise-duration">⏱️ ${formatDuration(exercise.duration)}</div>
                    <div class="exercise-reps">🔄 ${exercise.reps}</div>
                    <div class="exercise-calories">🔥 ${exercise.calories || 8} cal</div>
                </div>
            </div>
        </div>
    `).join('');
}

function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    
    if (minutes > 0) {
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    return `${seconds}s`;
}

// UI transition functions
function showResultsAndHideForm() {
    const formContainer = document.getElementById('workoutForm');
    const displayContainer = document.getElementById('workoutDisplay');
    
    // Hide form
    formContainer.style.opacity = '0';
    formContainer.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        formContainer.style.display = 'none';
        displayContainer.style.display = 'block';
        
        // Show results with animation
        setTimeout(() => {
            displayContainer.style.opacity = '1';
            displayContainer.style.transform = 'translateY(0)';
        }, 50);
    }, 300);
}

function showFormAndHideResults() {
    const formContainer = document.getElementById('workoutForm');
    const displayContainer = document.getElementById('workoutDisplay');
    
    // Hide results
    displayContainer.style.opacity = '0';
    displayContainer.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        displayContainer.style.display = 'none';
        formContainer.style.display = 'block';
        
        // Show form with animation
        setTimeout(() => {
            formContainer.style.opacity = '1';
            formContainer.style.transform = 'translateY(0)';
        }, 50);
    }, 300);
    
    // Stop any active workout
    if (isWorkoutActive) {
        stopWorkout();
    }
    
    // Reset workout data
    currentWorkout = null;
}

// Timer and workout control functions
function startWorkout() {
    if (!currentWorkout || currentWorkout.exercises.length === 0) {
        showToast('Please generate a workout first!', 'error');
        return;
    }
    
    isWorkoutActive = true;
    isPaused = false;
    currentExerciseIndex = 0;
    
    // Update button visibility
    document.getElementById('startWorkoutBtn').style.display = 'none';
    document.getElementById('pauseBtn').style.display = 'inline-flex';
    document.getElementById('nextExerciseBtn').style.display = 'inline-flex';
    document.getElementById('stopWorkoutBtn').style.display = 'inline-flex';
    
    startCurrentExercise();
    showToast('Workout started! Stay focused!', 'success');
}

function startCurrentExercise() {
    if (currentExerciseIndex >= currentWorkout.exercises.length) {
        completeWorkout();
        return;
    }
    
    const currentExercise = currentWorkout.exercises[currentExerciseIndex];
    timeRemaining = currentExercise.duration;
    
    // Update display
    document.getElementById('currentExerciseName').textContent = currentExercise.name;
    document.getElementById('currentExerciseInstructions').textContent = 
        `${currentExercise.reps} - ${formatDuration(currentExercise.duration)}`;
    document.getElementById('currentExerciseNum').textContent = currentExerciseIndex + 1;
    
    // Update exercise item states
    document.querySelectorAll('.exercise-item').forEach((item, index) => {
        item.classList.remove('active', 'completed');
        if (index === currentExerciseIndex) {
            item.classList.add('active');
        } else if (index < currentExerciseIndex) {
            item.classList.add('completed');
        }
    });
    
    startTimer();
    updateWorkoutProgress();
}

function startTimer() {
    if (workoutTimer) {
        clearInterval(workoutTimer);
    }
    
    workoutTimer = setInterval(() => {
        if (!isPaused) {
            timeRemaining--;
            updateTimerDisplay();
            
            if (timeRemaining <= 0) {
                clearInterval(workoutTimer);
                exerciseComplete();
            }
        }
    }, 1000);
    
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    
    document.getElementById('timerMinutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('timerSeconds').textContent = seconds.toString().padStart(2, '0');
    
    // Update progress circle
    if (currentWorkout && currentWorkout.exercises[currentExerciseIndex]) {
        const currentExercise = currentWorkout.exercises[currentExerciseIndex];
        const progress = 1 - (timeRemaining / currentExercise.duration);
        const circumference = 2 * Math.PI * 45;
        const offset = circumference * (1 - progress);
        
        const progressElement = document.getElementById('timerProgress');
        if (progressElement) {
            progressElement.style.strokeDashoffset = offset;
        }
    }
}

function exerciseComplete() {
    showToast(`${currentWorkout.exercises[currentExerciseIndex].name} completed!`, 'success');
    
    setTimeout(() => {
        nextExercise();
    }, 1000);
}

function nextExercise() {
    if (currentExerciseIndex < currentWorkout.exercises.length - 1) {
        currentExerciseIndex++;
        startCurrentExercise();
    } else {
        completeWorkout();
    }
}

function pauseWorkout() {
    isPaused = !isPaused;
    
    const pauseBtn = document.getElementById('pauseBtn');
    if (isPaused) {
        pauseBtn.innerHTML = '<span class="btn-icon">▶️</span> Resume';
        showToast('Workout paused', 'info');
    } else {
        pauseBtn.innerHTML = '<span class="btn-icon">⏸️</span> Pause';
        showToast('Workout resumed', 'success');
    }
}

function stopWorkout() {
    if (confirm('Are you sure you want to stop the workout?')) {
        isWorkoutActive = false;
        isPaused = false;
        
        if (workoutTimer) {
            clearInterval(workoutTimer);
        }
        
        // Reset button visibility
        document.getElementById('startWorkoutBtn').style.display = 'inline-flex';
        document.getElementById('pauseBtn').style.display = 'none';
        document.getElementById('nextExerciseBtn').style.display = 'none';
        document.getElementById('stopWorkoutBtn').style.display = 'none';
        
        resetTimer();
        
        document.querySelectorAll('.exercise-item').forEach(item => {
            item.classList.remove('active', 'completed');
        });
        
        showToast('Workout stopped', 'info');
    }
}

function completeWorkout() {
    isWorkoutActive = false;
    isPaused = false;
    
    if (workoutTimer) {
        clearInterval(workoutTimer);
    }
    
    updateWorkoutStats(currentWorkout);
    
    document.getElementById('startWorkoutBtn').style.display = 'inline-flex';
    document.getElementById('startWorkoutBtn').innerHTML = '<span class="btn-icon">🎉</span> Workout Complete!';
    document.getElementById('pauseBtn').style.display = 'none';
    document.getElementById('nextExerciseBtn').style.display = 'none';
    document.getElementById('stopWorkoutBtn').style.display = 'none';
    
    document.getElementById('currentExerciseName').textContent = 'Workout Complete!';
    document.getElementById('currentExerciseInstructions').textContent = 'Excellent work! Time to recover.';
    
    document.querySelectorAll('.exercise-item').forEach(item => {
        item.classList.remove('active');
        item.classList.add('completed');
    });
    
    document.getElementById('workoutProgressBar').style.width = '100%';
    
    showToast('Workout completed! Great job on your fitness journey!', 'success');
}

function resetTimer() {
    document.getElementById('timerMinutes').textContent = '00';
    document.getElementById('timerSeconds').textContent = '00';
    document.getElementById('timerProgress').style.strokeDashoffset = 283;
    document.getElementById('currentExerciseName').textContent = 'Ready to Start?';
    document.getElementById('currentExerciseInstructions').textContent = 'Click "Start Workout" to begin your session';
    document.getElementById('currentExerciseNum').textContent = '0';
    document.getElementById('workoutProgressBar').style.width = '0%';
    
    document.getElementById('startWorkoutBtn').innerHTML = '<span class="btn-icon">▶️</span> Start Workout';
}

function updateWorkoutProgress() {
    const progress = ((currentExerciseIndex + 1) / currentWorkout.exercises.length) * 100;
    document.getElementById('workoutProgressBar').style.width = `${progress}%`;
}

// Utility functions
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function showGeneratingState() {
    const generateBtn = document.getElementById('generateBtn');
    
    if (generateBtn) {
        generateBtn.innerHTML = '<span class="btn-icon">⏳</span> Generating...';
        generateBtn.disabled = true;
    }
}

function hideGeneratingState() {
    const generateBtn = document.getElementById('generateBtn');
    
    if (generateBtn) {
        generateBtn.innerHTML = '<span class="btn-icon">🎯</span> Generate My Workout';
        generateBtn.disabled = false;
    }
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'workout-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--primary-green)' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1001;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (document.body.contains(toast)) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 4000);
}

function loadPreset(presetName) {
    const preset = workoutPresets[presetName];
    if (!preset) return;
    
    // Clear all checkboxes first
    document.querySelectorAll('input[type="checkbox"]').forEach(input => {
        input.checked = false;
    });
    
    // Set body parts
    preset.bodyParts.forEach(bodyPart => {
        const checkbox = document.querySelector(`input[name="bodyPart"][value="${bodyPart}"]`);
        if (checkbox) checkbox.checked = true;
    });
    
    // Set equipment
    preset.equipment.forEach(equipment => {
        const checkbox = document.querySelector(`input[name="equipment"][value="${equipment}"]`);
        if (checkbox) checkbox.checked = true;
    });
    
    // Set other preferences
    document.getElementById('duration').value = preset.duration;
    document.getElementById('intensity').value = preset.intensity;
    document.getElementById('workoutType').value = preset.workoutType;
    
    showToast(`Preset "${presetName.replace(/-/g, ' ')}" loaded!`, 'success');
}

function resetWorkoutForm() {
    document.getElementById('workoutFormElement').reset();
    
    if (isWorkoutActive) {
        stopWorkout();
    }
    
    currentWorkout = null;
    showToast('Form reset', 'info');
}

function updateWorkoutStats(workout) {
    workoutStats.totalWorkouts++;
    workoutStats.totalTime += workout.totalDuration;
    workoutStats.totalCalories += workout.totalCalories;
    
    const bodyPartCounts = JSON.parse(localStorage.getItem('greenbite_bodypart_counts') || '{}');
    workout.bodyParts.forEach(part => {
        bodyPartCounts[part] = (bodyPartCounts[part] || 0) + 1;
    });
    
    const mostTrained = Object.keys(bodyPartCounts).reduce((a, b) => 
        bodyPartCounts[a] > bodyPartCounts[b] ? a : b, '');
    
    if (mostTrained) {
        workoutStats.favoriteMuscle = mostTrained.charAt(0).toUpperCase() + mostTrained.slice(1);
    }
    
    localStorage.setItem('greenbite_workout_stats', JSON.stringify(workoutStats));
    localStorage.setItem('greenbite_bodypart_counts', JSON.stringify(bodyPartCounts));
    
    displayWorkoutStats();
}

function loadWorkoutStats() {
    try {
        const savedStats = localStorage.getItem('greenbite_workout_stats');
        if (savedStats) {
            workoutStats = { ...workoutStats, ...JSON.parse(savedStats) };
        }
        displayWorkoutStats();
    } catch (error) {
        console.warn('Could not load workout stats:', error);
    }
}

function displayWorkoutStats() {
    const elements = {
        totalWorkouts: document.getElementById('totalWorkouts'),
        totalTime: document.getElementById('totalTime'),
        totalCalories: document.getElementById('totalCalories'),
        favoriteMuscle: document.getElementById('favoriteMuscle')
    };
    
    if (elements.totalWorkouts) elements.totalWorkouts.textContent = workoutStats.totalWorkouts;
    if (elements.totalTime) elements.totalTime.textContent = `${workoutStats.totalTime} min`;
    if (elements.totalCalories) elements.totalCalories.textContent = workoutStats.totalCalories;
    if (elements.favoriteMuscle) elements.favoriteMuscle.textContent = workoutStats.favoriteMuscle || '-';
}

function initializeNewsletter() {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('newsletterEmail');
    const message = document.getElementById('newsletterMessage');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        
        if (validateEmail(email)) {
            const subscribers = getStoredEmails();
            
            if (subscribers.includes(email)) {
                showNewsletterMessage('You are already subscribed to our workout updates!', 'error');
            } else {
                subscribers.push(email);
                localStorage.setItem('greenbite_newsletter_subscribers', JSON.stringify(subscribers));
                showNewsletterMessage('Thank you! You will receive weekly workout routines!', 'success');
                emailInput.value = '';
            }
        } else {
            showNewsletterMessage('Please enter a valid email address.', 'error');
        }
    });
    
    function showNewsletterMessage(text, type) {
        if (message) {
            message.textContent = text;
            message.className = `newsletter-message ${type}`;
            
            setTimeout(() => {
                message.className = 'newsletter-message';
            }, 5000);
        }
    }
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function getStoredEmails() {
    try {
        const stored = localStorage.getItem('greenbite_newsletter_subscribers');
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        return [];
    }
}

// Keyboard shortcuts for workout control
document.addEventListener('keydown', function(e) {
    if (isWorkoutActive) {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                pauseWorkout();
                break;
            case 'ArrowRight':
                e.preventDefault();
                nextExercise();
                break;
            case 'Escape':
                e.preventDefault();
                stopWorkout();
                break;
        }
    }
});

// animations for toasts
const workoutToastCSS = `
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
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
}
`;

const workoutStyle = document.createElement('style');
workoutStyle.textContent = workoutToastCSS;
document.head.appendChild(workoutStyle);

window.loadPreset = loadPreset;