document.addEventListener('DOMContentLoaded', function() {
    // Initialize navigation (hamburger menu)
    initializeNavigation();
    
    // Initialize footer functionality
    initializeNewsletter();
    initializeFooterLinks();
    
    // Your existing contact form code here...
    setupRealTimeValidation();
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
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Global variables for mindfulness system
let breathingActive = false;
let breathingPaused = false;
let breathingTimer = null;
let breathingPattern = { inhale: 4, hold: 4, exhale: 4 };
let currentBreathPhase = 'ready';
let breathCount = 0;
let breathingStartTime = null;

let meditationActive = false;
let meditationPaused = false;
let meditationTimer = null;
let meditationDuration = 600; // 10 minutes default
let meditationTimeLeft = 600;
let meditationStartTime = null;
let currentMeditationType = 'mindfulness';

// Web Audio API for ambient sounds
let audioContext = null;
let ambientSounds = {};
let masterGain = null;
let soundNodes = {};

// Geolocation for location-based sounds
let userLocation = null;

// Session tracking data
let sessionStats = {
    totalSessions: 0,
    totalTime: 0,
    currentStreak: 0,
    lastSessionDate: null,
    favoritePractice: 'mindfulness',
    completedDates: []
};

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeBreathingExercise();
    initializeMeditationTimer();
    initializeAmbientSounds();
    initializeSessionTracking();
    initializeNotifications();
    initializeNewsletter();
    initializeGeolocation();
});

// Navigation functionality (reused from other pages)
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
        
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// Initialize Web Audio API for ambient sounds
function initializeAudioContext() {
    if ('AudioContext' in window || 'webkitAudioContext' in window) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        masterGain = audioContext.createGain();
        masterGain.connect(audioContext.destination);
        masterGain.gain.value = 0.5; // 50% default volume
        
        console.log('Web Audio API initialized');
    }
}

// Initialize Geolocation API for location-based ambient sounds
function initializeGeolocation() {
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                console.log('Location obtained:', userLocation);
                suggestLocationBasedSounds();
            },
            (error) => {
                console.log('Geolocation not available:', error.message);
            },
            { timeout: 10000, maximumAge: 600000 } // 10 min cache
        );
    }
}

// Suggest ambient sounds based on user location (example implementation)
function suggestLocationBasedSounds() {
    if (!userLocation) return;
    
    // Simple example: suggest ocean sounds for coastal areas
    // In a real implementation, you'd use a weather/location API
    showToast('Based on your location, ocean sounds might be perfect for you!', 'info');
}

// Initialize breathing exercise
function initializeBreathingExercise() {
    const startBtn = document.getElementById('startBreathing');
    const pauseBtn = document.getElementById('pauseBreathing');
    const stopBtn = document.getElementById('stopBreathing');
    
    if (startBtn) startBtn.addEventListener('click', startBreathing);
    if (pauseBtn) pauseBtn.addEventListener('click', pauseBreathing);
    if (stopBtn) stopBtn.addEventListener('click', stopBreathing);
    
    // Pattern preset buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => selectBreathingPattern(btn));
    });
    
    // Custom pattern controls
    const customInputs = ['inhaleTime', 'holdTime', 'exhaleTime'];
    customInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('change', updateCustomPattern);
        }
    });
}

function selectBreathingPattern(btn) {
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const pattern = btn.dataset.pattern;
    const customPattern = document.getElementById('customPattern');
    
    if (pattern === 'custom') {
        customPattern.style.display = 'block';
        updateCustomPattern();
    } else {
        customPattern.style.display = 'none';
        const [inhale, hold, exhale] = pattern.split('-').map(Number);
        breathingPattern = { inhale, hold, exhale };
    }
}

function updateCustomPattern() {
    const inhale = parseInt(document.getElementById('inhaleTime').value) || 4;
    const hold = parseInt(document.getElementById('holdTime').value) || 4;
    const exhale = parseInt(document.getElementById('exhaleTime').value) || 4;
    
    breathingPattern = { inhale, hold, exhale };
}

function startBreathing() {
    if (breathingActive && breathingPaused) {
        // Resume from pause
        breathingPaused = false;
        document.getElementById('pauseBreathing').innerHTML = '<span class="btn-icon">⏸️</span> Pause';
        return;
    }
    
    breathingActive = true;
    breathingPaused = false;
    breathCount = 0;
    breathingStartTime = Date.now();
    currentBreathPhase = 'inhale';
    
    // Update UI
    document.getElementById('startBreathing').style.display = 'none';
    document.getElementById('pauseBreathing').style.display = 'inline-flex';
    document.getElementById('stopBreathing').style.display = 'inline-flex';
    
    // Start breathing cycle
    runBreathingCycle();
    
    showToast('Breathing exercise started. Focus on your breath.', 'success');
}

function pauseBreathing() {
    breathingPaused = !breathingPaused;
    
    const pauseBtn = document.getElementById('pauseBreathing');
    if (breathingPaused) {
        pauseBtn.innerHTML = '<span class="btn-icon">▶️</span> Resume';
        showToast('Breathing paused', 'info');
    } else {
        pauseBtn.innerHTML = '<span class="btn-icon">⏸️</span> Pause';
        showToast('Breathing resumed', 'success');
    }
}

function stopBreathing() {
    breathingActive = false;
    breathingPaused = false;
    
    if (breathingTimer) {
        clearTimeout(breathingTimer);
    }
    
    // Reset UI
    document.getElementById('startBreathing').style.display = 'inline-flex';
    document.getElementById('pauseBreathing').style.display = 'none';
    document.getElementById('stopBreathing').style.display = 'none';
    
    // Reset breathing circle
    const circle = document.getElementById('breathingCircle');
    circle.classList.remove('inhale', 'exhale');
    document.getElementById('breathingText').textContent = 'Get Ready';
    document.getElementById('breathingCount').textContent = '';
    
    // Reset progress bars
    resetBreathingProgressBars();
    
    // Save session if completed breaths
    if (breathCount > 0) {
        saveBreathingSession();
    }
    
    showToast('Breathing exercise stopped', 'info');
}

function runBreathingCycle() {
    if (!breathingActive || breathingPaused) return;
    
    const circle = document.getElementById('breathingCircle');
    const text = document.getElementById('breathingText');
    const count = document.getElementById('breathingCount');
    
    switch (currentBreathPhase) {
        case 'inhale':
            circle.classList.remove('exhale');
            circle.classList.add('inhale');
            text.textContent = 'Breathe In';
            count.textContent = breathCount + 1;
            animateProgressBar('inhaleProgress', breathingPattern.inhale);
            
            breathingTimer = setTimeout(() => {
                if (breathingPattern.hold > 0) {
                    currentBreathPhase = 'hold';
                } else {
                    currentBreathPhase = 'exhale';
                }
                runBreathingCycle();
            }, breathingPattern.inhale * 1000);
            break;
            
        case 'hold':
            text.textContent = 'Hold';
            animateProgressBar('holdProgress', breathingPattern.hold);
            
            breathingTimer = setTimeout(() => {
                currentBreathPhase = 'exhale';
                runBreathingCycle();
            }, breathingPattern.hold * 1000);
            break;
            
        case 'exhale':
            circle.classList.remove('inhale');
            circle.classList.add('exhale');
            text.textContent = 'Breathe Out';
            animateProgressBar('exhaleProgress', breathingPattern.exhale);
            
            breathingTimer = setTimeout(() => {
                breathCount++;
                updateBreathingStats();
                resetBreathingProgressBars();
                currentBreathPhase = 'inhale';
                runBreathingCycle();
            }, breathingPattern.exhale * 1000);
            break;
    }
}

function animateProgressBar(id, duration) {
    const progress = document.getElementById(id);
    if (progress) {
        progress.style.width = '0%';
        progress.style.transition = `width ${duration}s linear`;
        
        setTimeout(() => {
            progress.style.width = '100%';
        }, 50);
    }
}

function resetBreathingProgressBars() {
    ['inhaleProgress', 'holdProgress', 'exhaleProgress'].forEach(id => {
        const progress = document.getElementById(id);
        if (progress) {
            progress.style.width = '0%';
            progress.style.transition = 'none';
        }
    });
}

function updateBreathingStats() {
    document.getElementById('currentSession').textContent = breathCount;
    
    if (breathingStartTime) {
        const elapsed = Math.floor((Date.now() - breathingStartTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        document.getElementById('sessionTime').textContent = 
            `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
}

function saveBreathingSession() {
    if (breathingStartTime) {
        const duration = Math.floor((Date.now() - breathingStartTime) / 60000); // minutes
        updateSessionStats('breathing', duration);
    }
}

// Initialize meditation timer
function initializeMeditationTimer() {
    const startBtn = document.getElementById('startMeditation');
    const pauseBtn = document.getElementById('pauseMeditation');
    const stopBtn = document.getElementById('stopMeditation');
    
    if (startBtn) startBtn.addEventListener('click', startMeditation);
    if (pauseBtn) pauseBtn.addEventListener('click', pauseMeditation);
    if (stopBtn) stopBtn.addEventListener('click', stopMeditation);
    
    // Time preset buttons
    document.querySelectorAll('.time-preset').forEach(btn => {
        btn.addEventListener('click', () => selectMeditationTime(btn));
    });
    
    // Meditation type buttons
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.addEventListener('click', () => selectMeditationType(btn));
    });
    
    // Custom time input
    const customMinutes = document.getElementById('customMinutes');
    if (customMinutes) {
        customMinutes.addEventListener('change', updateCustomMeditationTime);
    }
}

function selectMeditationTime(btn) {
    document.querySelectorAll('.time-preset').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const time = btn.dataset.time;
    const customTime = document.getElementById('customTime');
    
    if (time === 'custom') {
        customTime.style.display = 'flex';
        updateCustomMeditationTime();
    } else {
        customTime.style.display = 'none';
        meditationDuration = parseInt(time);
        meditationTimeLeft = meditationDuration;
        updateMeditationDisplay();
    }
}

function updateCustomMeditationTime() {
    const minutes = parseInt(document.getElementById('customMinutes').value) || 10;
    meditationDuration = minutes * 60;
    meditationTimeLeft = meditationDuration;
    updateMeditationDisplay();
}

function selectMeditationType(btn) {
    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    currentMeditationType = btn.dataset.type;
}

function startMeditation() {
    if (meditationActive && meditationPaused) {
        // Resume from pause
        meditationPaused = false;
        document.getElementById('pauseMeditation').innerHTML = '<span class="btn-icon">⏸️</span> Pause';
        runMeditationTimer();
        return;
    }
    
    meditationActive = true;
    meditationPaused = false;
    meditationStartTime = Date.now();
    meditationTimeLeft = meditationDuration;
    
    // Update UI
    document.getElementById('startMeditation').style.display = 'none';
    document.getElementById('pauseMeditation').style.display = 'inline-flex';
    document.getElementById('stopMeditation').style.display = 'inline-flex';
    
    document.getElementById('meditationPhase').textContent = 'Meditating...';
    
    // Request notification permission
    requestNotificationPermission();
    
    // Start timer
    runMeditationTimer();
    
    showToast('Meditation started. Find your center.', 'success');
}

function pauseMeditation() {
    meditationPaused = !meditationPaused;
    
    const pauseBtn = document.getElementById('pauseMeditation');
    if (meditationPaused) {
        pauseBtn.innerHTML = '<span class="btn-icon">▶️</span> Resume';
        if (meditationTimer) clearInterval(meditationTimer);
        document.getElementById('meditationPhase').textContent = 'Paused';
        showToast('Meditation paused', 'info');
    } else {
        pauseBtn.innerHTML = '<span class="btn-icon">⏸️</span> Pause';
        document.getElementById('meditationPhase').textContent = 'Meditating...';
        runMeditationTimer();
        showToast('Meditation resumed', 'success');
    }
}

function stopMeditation() {
    meditationActive = false;
    meditationPaused = false;
    
    if (meditationTimer) {
        clearInterval(meditationTimer);
    }
    
    // Reset UI
    document.getElementById('startMeditation').style.display = 'inline-flex';
    document.getElementById('pauseMeditation').style.display = 'none';
    document.getElementById('stopMeditation').style.display = 'none';
    
    document.getElementById('meditationPhase').textContent = 'Ready to begin';
    
    // Reset progress
    const progress = document.getElementById('meditationProgress');
    progress.style.strokeDashoffset = 565;
    
    // Save session if significant time passed
    if (meditationStartTime && (Date.now() - meditationStartTime) > 30000) { // 30 seconds minimum
        saveMeditationSession();
    }
    
    showToast('Meditation session ended', 'info');
}

function runMeditationTimer() {
    if (meditationTimer) clearInterval(meditationTimer);
    
    meditationTimer = setInterval(() => {
        if (meditationActive && !meditationPaused) {
            meditationTimeLeft--;
            updateMeditationDisplay();
            updateMeditationProgress();
            
            if (meditationTimeLeft <= 0) {
                completeMeditation();
            }
        }
    }, 1000);
}

function updateMeditationDisplay() {
    const minutes = Math.floor(meditationTimeLeft / 60);
    const seconds = meditationTimeLeft % 60;
    document.getElementById('meditationTime').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function updateMeditationProgress() {
    const progress = (meditationDuration - meditationTimeLeft) / meditationDuration;
    const circumference = 2 * Math.PI * 90;
    const offset = circumference * (1 - progress);
    
    document.getElementById('meditationProgress').style.strokeDashoffset = offset;
}

function completeMeditation() {
    meditationActive = false;
    
    if (meditationTimer) {
        clearInterval(meditationTimer);
    }
    
    // Play completion sound
    playMeditationBell();
    
    // Send notification
    if (Notification.permission === 'granted') {
        new Notification('Meditation Complete!', {
            body: 'Well done! You completed your meditation session.',
            icon: 'favicon.ico',
            badge: 'favicon.ico'
        });
    }
    
    // Vibration feedback
    if ('vibrate' in navigator) {
        navigator.vibrate([300, 100, 300, 100, 300]);
    }
    
    // Reset UI
    document.getElementById('startMeditation').style.display = 'inline-flex';
    document.getElementById('startMeditation').innerHTML = '<span class="btn-icon">🎉</span> Session Complete!';
    document.getElementById('pauseMeditation').style.display = 'none';
    document.getElementById('stopMeditation').style.display = 'none';
    
    document.getElementById('meditationPhase').textContent = 'Session completed!';
    
    // Save session
    saveMeditationSession();
    
    showToast('Meditation completed! Well done on your practice.', 'success');
    
    // Reset button text after delay
    setTimeout(() => {
        document.getElementById('startMeditation').innerHTML = '<span class="btn-icon">🧘‍♀️</span> Start Meditation';
    }, 5000);
}

function saveMeditationSession() {
    if (meditationStartTime) {
        const duration = Math.floor((Date.now() - meditationStartTime) / 60000); // minutes
        updateSessionStats(currentMeditationType, duration);
    }
}

// Play meditation bell using Web Audio API
function playMeditationBell() {
    if (!audioContext) {
        initializeAudioContext();
    }
    
    if (audioContext) {
        // Create a bell-like sound using multiple frequencies
        const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5
        
        frequencies.forEach((freq, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = freq;
            oscillator.type = 'sine';
            
            const startTime = audioContext.currentTime + (index * 0.1);
            gainNode.gain.setValueAtTime(0.1, startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 2);
            
            oscillator.start(startTime);
            oscillator.stop(startTime + 2);
        });
    }
}

// Initialize ambient sounds
function initializeAmbientSounds() {
    initializeAudioContext();
    
    // Master volume control
    const masterVolume = document.getElementById('masterVolume');
    const volumeDisplay = document.getElementById('volumeDisplay');
    
    if (masterVolume) {
        masterVolume.addEventListener('input', (e) => {
            const volume = e.target.value / 100;
            volumeDisplay.textContent = `${e.target.value}%`;
            
            if (masterGain) {
                masterGain.gain.value = volume;
            }
            
            // Update HTML audio volumes as fallback
            document.querySelectorAll('audio').forEach(audio => {
                audio.volume = volume * 0.7; // Slightly lower for HTML audio
            });
        });
    }
    
    // Initialize individual sound controls
    const soundTypes = ['rain', 'ocean', 'forest', 'fire', 'wind', 'bells'];
    soundTypes.forEach(soundType => {
        initializeSoundControl(soundType);
    });
    
    // Sound mixer controls
    document.getElementById('playAllSounds')?.addEventListener('click', playAllSounds);
    document.getElementById('stopAllSounds')?.addEventListener('click', stopAllSounds);
    document.getElementById('savePreset')?.addEventListener('click', saveSoundPreset);
    document.getElementById('loadPreset')?.addEventListener('click', loadSoundPreset);
}

function initializeSoundControl(soundType) {
    const toggleBtn = document.getElementById(`${soundType}Toggle`);
    const volumeSlider = document.getElementById(`${soundType}Volume`);
    const audio = document.getElementById(`${soundType}Audio`);
    const soundCard = document.querySelector(`[data-sound="${soundType}"]`);
    
    if (toggleBtn && audio) {
        toggleBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play().then(() => {
                    toggleBtn.textContent = 'Stop';
                    toggleBtn.classList.add('playing');
                    soundCard?.classList.add('playing');
                }).catch(e => {
                    console.log('Audio play failed:', e);
                    showToast('Could not play audio. Please check your sound files.', 'error');
                });
            } else {
                audio.pause();
                toggleBtn.textContent = 'Play';
                toggleBtn.classList.remove('playing');
                soundCard?.classList.remove('playing');
            }
        });
    }
    
    if (volumeSlider && audio) {
        volumeSlider.addEventListener('input', (e) => {
            const volume = (e.target.value / 100) * (masterVolume?.value / 100 || 0.5);
            audio.volume = volume;
        });
        
        // Set initial volume
        audio.volume = (volumeSlider.value / 100) * 0.5;
    }
}

function playAllSounds() {
    const soundTypes = ['rain', 'ocean', 'forest', 'fire', 'wind', 'bells'];
    
    soundTypes.forEach(soundType => {
        const audio = document.getElementById(`${soundType}Audio`);
        const toggleBtn = document.getElementById(`${soundType}Toggle`);
        const soundCard = document.querySelector(`[data-sound="${soundType}"]`);
        
        if (audio && audio.paused) {
            audio.play().then(() => {
                if (toggleBtn) {
                    toggleBtn.textContent = 'Stop';
                    toggleBtn.classList.add('playing');
                }
                soundCard?.classList.add('playing');
            }).catch(e => console.log('Audio play failed:', e));
        }
    });
    
    showToast('All ambient sounds started', 'success');
}

function stopAllSounds() {
    const soundTypes = ['rain', 'ocean', 'forest', 'fire', 'wind', 'bells'];
    
    soundTypes.forEach(soundType => {
        const audio = document.getElementById(`${soundType}Audio`);
        const toggleBtn = document.getElementById(`${soundType}Toggle`);
        const soundCard = document.querySelector(`[data-sound="${soundType}"]`);
        
        if (audio && !audio.paused) {
            audio.pause();
            if (toggleBtn) {
                toggleBtn.textContent = 'Play';
                toggleBtn.classList.remove('playing');
            }
            soundCard?.classList.remove('playing');
        }
    });
    
    showToast('All ambient sounds stopped', 'info');
}

function saveSoundPreset() {
    const preset = {};
    const soundTypes = ['rain', 'ocean', 'forest', 'fire', 'wind', 'bells'];
    
    soundTypes.forEach(soundType => {
        const audio = document.getElementById(`${soundType}Audio`);
        const volumeSlider = document.getElementById(`${soundType}Volume`);
        
        preset[soundType] = {
            playing: audio && !audio.paused,
            volume: volumeSlider ? volumeSlider.value : 70
        };
    });
    
    preset.masterVolume = document.getElementById('masterVolume')?.value || 50;
    
    try {
        localStorage.setItem('greenbite_sound_preset', JSON.stringify(preset));
        showToast('Sound mix saved!', 'success');
    } catch (error) {
        console.error('Could not save preset:', error);
        showToast('Could not save sound mix', 'error');
    }
}

function loadSoundPreset() {
    try {
        const preset = JSON.parse(localStorage.getItem('greenbite_sound_preset'));
        if (!preset) {
            showToast('No saved sound mix found', 'info');
            return;
        }
        
        // Set master volume
        if (preset.masterVolume) {
            const masterVolume = document.getElementById('masterVolume');
            const volumeDisplay = document.getElementById('volumeDisplay');
            masterVolume.value = preset.masterVolume;
            volumeDisplay.textContent = `${preset.masterVolume}%`;
        }
        
        // Apply sound settings
        const soundTypes = ['rain', 'ocean', 'forest', 'fire', 'wind', 'bells'];
        soundTypes.forEach(soundType => {
            if (preset[soundType]) {
                const volumeSlider = document.getElementById(`${soundType}Volume`);
                if (volumeSlider) {
                    volumeSlider.value = preset[soundType].volume;
                }
                
                if (preset[soundType].playing) {
                    // Trigger play button
                    const toggleBtn = document.getElementById(`${soundType}Toggle`);
                    if (toggleBtn && toggleBtn.textContent === 'Play') {
                        toggleBtn.click();
                    }
                }
            }
        });
        
        showToast('Sound mix loaded!', 'success');
    } catch (error) {
        console.error('Could not load preset:', error);
        showToast('Could not load sound mix', 'error');
    }
}

// Initialize session tracking
function initializeSessionTracking() {
    loadSessionStats();
    displaySessionStats();
    generateProgressCalendar();
}

function loadSessionStats() {
    try {
        const saved = localStorage.getItem('greenbite_mindfulness_stats');
        if (saved) {
            sessionStats = { ...sessionStats, ...JSON.parse(saved) };
        }
    } catch (error) {
        console.warn('Could not load session stats:', error);
    }
}

function updateSessionStats(type, duration) {
    sessionStats.totalSessions++;
    sessionStats.totalTime += duration;
    sessionStats.favoritePractice = type; // Simple implementation
    
    // Update streak
    const today = new Date().toDateString();
    const lastSession = sessionStats.lastSessionDate;
    
    if (lastSession === today) {
        // Already practiced today, no streak change
    } else if (isYesterday(lastSession)) {
        sessionStats.currentStreak++;
    } else if (lastSession !== today) {
        sessionStats.currentStreak = 1;
    }
    
    sessionStats.lastSessionDate = today;
    
    // Add to completed dates
    if (!sessionStats.completedDates.includes(today)) {
        sessionStats.completedDates.push(today);
    }
    
    // Save to localStorage
    try {
        localStorage.setItem('greenbite_mindfulness_stats', JSON.stringify(sessionStats));
    } catch (error) {
        console.error('Could not save session stats:', error);
    }
    
    // Update display
    displaySessionStats();
    generateProgressCalendar();
}

function isYesterday(dateString) {
    if (!dateString) return false;
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toDateString() === dateString;
}

function displaySessionStats() {
    document.getElementById('totalSessions').textContent = sessionStats.totalSessions;
    document.getElementById('totalMeditationTime').textContent = `${sessionStats.totalTime} min`;
    document.getElementById('currentStreak').textContent = sessionStats.currentStreak;
    document.getElementById('favoritePractice').textContent = 
        sessionStats.favoritePractice.charAt(0).toUpperCase() + sessionStats.favoritePractice.slice(1);
}

function generateProgressCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    if (!calendarGrid) return;
    
    calendarGrid.innerHTML = '';
    
    // Generate last 30 days
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = date.getDate();
        
        const dateString = date.toDateString();
        if (sessionStats.completedDates.includes(dateString)) {
            dayElement.classList.add('completed');
        }
        
        if (dateString === today.toDateString()) {
            dayElement.classList.add('today');
        }
        
        calendarGrid.appendChild(dayElement);
    }
}

// Initialize notifications
function initializeNotifications() {
    if ('Notification' in window) {
        if (Notification.permission === 'default') {
            showNotificationBanner();
        }
    }
}

function showNotificationBanner() {
    const banner = document.getElementById('notificationBanner');
    if (banner) {
        banner.style.display = 'block';
        setTimeout(() => {
            banner.classList.add('show');
        }, 100);
        
        document.getElementById('allowNotifications')?.addEventListener('click', () => {
            requestNotificationPermission();
            hideNotificationBanner();
        });
        
        document.getElementById('denyNotifications')?.addEventListener('click', () => {
            hideNotificationBanner();
        });
    }
}

function hideNotificationBanner() {
    const banner = document.getElementById('notificationBanner');
    if (banner) {
        banner.classList.remove('show');
        setTimeout(() => {
            banner.style.display = 'none';
        }, 300);
    }
}

function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showToast('Notifications enabled for mindfulness reminders!', 'success');
            }
        });
    }
}

// Newsletter functionality (reused from other pages)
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
                showNewsletterMessage('You are already subscribed to our mindfulness tips!', 'error');
            } else {
                subscribers.push(email);
                localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
                showNewsletterMessage('Thank you! You will receive weekly mindfulness guidance!', 'success');
                emailInput.value = '';
            }
        } else {
            showNewsletterMessage('Please enter a valid email address.', 'error');
        }
    });
    
    function showNewsletterMessage(text, type) {
        message.textContent = text;
        message.className = `newsletter-message ${type}`;
        
        setTimeout(() => {
            message.className = 'newsletter-message';
        }, 5000);
    }
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function getStoredEmails() {
    const stored = localStorage.getItem('newsletter_subscribers');
    return stored ? JSON.parse(stored) : [];
}

// Utility functions
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'mindfulness-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--primary-green)' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-lg);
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

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.target.tagName === 'INPUT') return; // Don't interfere with form inputs
    
    switch(e.code) {
        case 'Space':
            e.preventDefault();
            if (breathingActive) {
                pauseBreathing();
            } else if (meditationActive) {
                pauseMeditation();
            }
            break;
        case 'KeyB':
            if (!breathingActive && !meditationActive) {
                startBreathing();
            }
            break;
        case 'KeyM':
            if (!breathingActive && !meditationActive) {
                startMeditation();
            }
            break;
        case 'Escape':
            if (breathingActive) {
                stopBreathing();
            } else if (meditationActive) {
                stopMeditation();
            }
            break;
    }
});

// Add CSS animations for toasts
const mindfulnessToastCSS = `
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
`;



const mindfulnessStyle = document.createElement('style');
mindfulnessStyle.textContent = mindfulnessToastCSS;
document.head.appendChild(mindfulnessStyle);

// Export functions for global use
window.startBreathing = startBreathing;
window.startMeditation = startMeditation;