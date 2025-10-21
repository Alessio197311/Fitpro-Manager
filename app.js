/* ============================================
   FitPro Manager - Main Application
   Complete Fitness Tracking App
   ============================================ */

   class FitProApp {
    constructor() {
        this.currentSection = 'dashboard';
        this.currentWorkoutDay = 'A';
        this.workoutTimer = null;
        this.workoutStartTime = null;
        this.restTimer = null;
        this.chartsManager = null;
        
        // Initialize app
        this.initializeData();
        this.initializeCharts();
        this.initializeEventListeners();
        this.renderDashboard();
        this.updateAllData();
    }

    // ==================== DATA MANAGEMENT ====================
    
    initializeData() {
        // Initialize default data structure if not exists
        if (!localStorage.getItem('fitpro_data')) {
            const defaultData = {
                profile: {
                    name: 'Manager Fighter',
                    age: 52,
                    height: 183,
                    goalWeight: 80,
                    startWeight: 86,
                    startDate: new Date().toISOString().split('T')[0]
                },
                measurements: [
                    {
                        id: Date.now(),
                        date: new Date().toISOString().split('T')[0],
                        weight: 86,
                        waist: null,
                        biceps: null
                    }
                ],
                workouts: [],
                personalRecords: [],
                achievements: ACHIEVEMENTS.map(a => ({...a, unlocked: false, unlockedDate: null})),
                nutrition: {
                    dailyCalories: [],
                    waterIntake: [],
                    notes: []
                },
                stats: {
                    totalWorkouts: 0,
                    currentStreak: 0,
                    longestStreak: 0,
                    totalXP: 0,
                    level: 1
                },
                calendar: {},
                weeklyChallenge: this.getRandomChallenge()
            };
            
            this.saveData(defaultData);
        }
    }

    getData() {
        const data = localStorage.getItem('fitpro_data');
        return data ? JSON.parse(data) : null;
    }

    saveData(data) {
        localStorage.setItem('fitpro_data', JSON.stringify(data));
    }

    updateData(updates) {
        const data = this.getData();
        const updatedData = { ...data, ...updates };
        this.saveData(updatedData);
        return updatedData;
    }

    // ==================== INITIALIZATION ====================
    
    initializeCharts() {
        this.chartsManager = new ChartsManager();
    }

    initializeEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                this.navigateToSection(section);
            });
        });

        // Theme Toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Profile Button
        document.getElementById('profileBtn').addEventListener('click', () => {
            this.openProfileModal();
        });

        // Workout Day Selector
        document.querySelectorAll('.workout-day-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectWorkoutDay(e.currentTarget.dataset.day);
            });
        });

        // Workout Timer Controls
        document.getElementById('startWorkoutBtn').addEventListener('click', () => {
            this.startWorkoutTimer();
        });
        
        document.getElementById('pauseWorkoutBtn').addEventListener('click', () => {
            this.pauseWorkoutTimer();
        });
        
        document.getElementById('stopWorkoutBtn').addEventListener('click', () => {
            this.stopWorkoutTimer();
        });

        // Complete Workout
        document.getElementById('completeWorkoutBtn').addEventListener('click', () => {
            this.completeWorkout();
        });

        // Measurement Form
        document.getElementById('measurementForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addMeasurement();
        });

        // Calories Form
        document.getElementById('caloriesForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.updateDailyCalories();
        });

        // Water Tracking
        document.getElementById('addWaterBtn').addEventListener('click', () => {
            this.addWaterGlass();
        });

        // Nutrition Notes
        document.getElementById('addNutritionNoteForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addNutritionNote();
        });

        // Calendar Navigation
        document.getElementById('prevMonthBtn').addEventListener('click', () => {
            this.changeCalendarMonth(-1);
        });
        
        document.getElementById('nextMonthBtn').addEventListener('click', () => {
            this.changeCalendarMonth(1);
        });

        // Exercise Search and Filter
        document.getElementById('exerciseSearch').addEventListener('input', (e) => {
            this.filterExercises(e.target.value);
        });

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterExercisesByCategory(e.currentTarget.dataset.filter);
            });
        });

        // Add PR Button
        document.getElementById('addPRBtn').addEventListener('click', () => {
            this.openModal('addPRModal');
        });

        // Add PR Form
        document.getElementById('addPRForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addPersonalRecord();
        });

        // Profile Form
        document.getElementById('profileForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProfile();
        });
    }

    // ==================== NAVIGATION ====================
    
    navigateToSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Show selected section
        document.getElementById(sectionId).classList.add('active');

        // Update navigation buttons
        document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.section === sectionId) {
                btn.classList.add('active');
            }
        });

        this.currentSection = sectionId;

        // Render section-specific content
        switch(sectionId) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'workout':
                this.renderWorkout();
                break;
            case 'progress':
                this.renderProgress();
                break;
            case 'calendar':
                this.renderCalendar();
                break;
            case 'exercises':
                this.renderExercises();
                break;
            case 'nutrition':
                this.renderNutrition();
                break;
        }
    }

    goToWorkout() {
        this.navigateToSection('workout');
    }

    // ==================== DASHBOARD ====================
    
    renderDashboard() {
        const data = this.getData();
        const profile = data.profile;
        const measurements = data.measurements;
        const latestWeight = measurements[measurements.length - 1].weight;

        // Update Profile Card
        document.getElementById('currentWeight').textContent = latestWeight.toFixed(1);
        document.getElementById('currentBMI').textContent = this.calculateBMI(latestWeight, profile.height).toFixed(1);
        document.getElementById('weightToLose').textContent = `${(latestWeight - profile.goalWeight).toFixed(1)} kg`;

        // Update Stats
        document.getElementById('daysToGoal').textContent = this.getDaysToGoal();
        document.getElementById('currentStreak').textContent = data.stats.currentStreak;
        document.getElementById('totalWorkouts').textContent = data.stats.totalWorkouts;
        document.getElementById('totalXP').textContent = data.stats.totalXP;

        // Update Weight Progress
        this.updateWeightProgress(profile.startWeight, latestWeight, profile.goalWeight);

        // Update Next Workout
        this.renderNextWorkout();

        // Update Achievements Preview
        this.renderAchievementsPreview();

        // Update Weekly Challenge
        this.renderWeeklyChallenge();

        // Update Motivational Quote
        this.updateMotivationalQuote();
    }

    calculateBMI(weight, height) {
        const heightInMeters = height / 100;
        return weight / (heightInMeters * heightInMeters);
    }

    getDaysToGoal() {
        const now = new Date();
        const goal = new Date(2025, 5, 1); // June 1st, 2025
        const diffTime = goal - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 0 ? diffDays : 0;
    }

    updateWeightProgress(startWeight, currentWeight, goalWeight) {
        const totalToLose = startWeight - goalWeight;
        const lost = startWeight - currentWeight;
        const percentage = (lost / totalToLose) * 100;

        const progressBar = document.getElementById('weightProgressBar');
        const progressText = document.getElementById('weightProgressText');

        progressBar.style.width = `${Math.min(percentage, 100)}%`;
        
        if (lost <= 0) {
            progressText.textContent = 'Inizia il tuo viaggio!';
        } else if (percentage >= 100) {
            progressText.textContent = '🎉 Obiettivo Raggiunto!';
        } else {
            progressText.textContent = `${lost.toFixed(1)} kg persi su ${totalToLose.toFixed(1)} kg (${percentage.toFixed(1)}%)`;
        }
    }

    renderNextWorkout() {
        const data = this.getData();
        const lastWorkout = data.workouts[data.workouts.length - 1];
        
        let nextDay = 'A';
        if (lastWorkout) {
            // Rotate through A -> B -> C
            const rotation = { 'A': 'B', 'B': 'C', 'C': 'A' };
            nextDay = rotation[lastWorkout.day] || 'A';
        }

        const program = WORKOUT_PROGRAMS[nextDay];
        
        document.getElementById('nextWorkoutDay').textContent = `GIORNO ${nextDay}`;
        document.getElementById('nextWorkoutTitle').textContent = program.name;
        document.getElementById('nextWorkoutDesc').textContent = program.description;
        
        // Calculate next workout date (assuming Mon/Wed/Fri)
        const today = new Date();
        const dayOfWeek = today.getDay();
        let daysUntilNext = 0;
        
        if (dayOfWeek === 0) daysUntilNext = 1; // Sunday -> Monday
        else if (dayOfWeek === 1) daysUntilNext = 2; // Monday -> Wednesday
        else if (dayOfWeek === 2) daysUntilNext = 1; // Tuesday -> Wednesday
        else if (dayOfWeek === 3) daysUntilNext = 2; // Wednesday -> Friday
        else if (dayOfWeek === 4) daysUntilNext = 1; // Thursday -> Friday
        else if (dayOfWeek === 5) daysUntilNext = 3; // Friday -> Monday
        else if (dayOfWeek === 6) daysUntilNext = 2; // Saturday -> Monday

        const nextDate = new Date(today);
        nextDate.setDate(today.getDate() + daysUntilNext);
        
        const dateStr = daysUntilNext === 0 ? 'Oggi' : 
                       daysUntilNext === 1 ? 'Domani' : 
                       this.formatDateLong(nextDate);
        
        document.getElementById('nextWorkoutDate').textContent = `${dateStr}, 7:00 AM`;
    }

    renderAchievementsPreview() {
        const data = this.getData();
        const unlockedAchievements = data.achievements.filter(a => a.unlocked).slice(-3);
        
        const container = document.getElementById('achievementsPreview');
        
        if (unlockedAchievements.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 1rem;">Completa il tuo primo allenamento per sbloccare gli achievement!</p>';
            return;
        }

        container.innerHTML = unlockedAchievements.map(achievement => `
            <div class="achievement-item unlocked">
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-content">
                    <h4>${achievement.name}</h4>
                    <p>${achievement.description}</p>
                </div>
            </div>
        `).join('');
    }

    renderWeeklyChallenge() {
        const data = this.getData();
        const challenge = data.weeklyChallenge;
        
        document.querySelector('.challenge-description').textContent = challenge.name;
        
        // Update progress based on challenge type
        let progress = 0;
        let progressText = `0/${challenge.target} ${challenge.unit}`;
        
        // This would be calculated based on actual progress
        // For now, it's just a placeholder
        
        document.querySelector('.challenge-progress-fill').style.width = `${progress}%`;
        document.querySelector('.challenge-progress-text').textContent = progressText;
    }

    updateMotivationalQuote() {
        const quote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
        document.getElementById('motivationalQuote').textContent = quote;
    }

    getRandomChallenge() {
        return WEEKLY_CHALLENGES[Math.floor(Math.random() * WEEKLY_CHALLENGES.length)];
    }

    // ==================== WORKOUT SECTION ====================
    
    renderWorkout() {
        this.selectWorkoutDay(this.currentWorkoutDay);
        this.renderWorkoutExercises();
    }

    selectWorkoutDay(day) {
        this.currentWorkoutDay = day;
        
        // Update button states
        document.querySelectorAll('.workout-day-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.day === day) {
                btn.classList.add('active');
            }
        });

        this.renderWorkoutExercises();
    }

    renderWorkoutExercises() {
        const program = WORKOUT_PROGRAMS[this.currentWorkoutDay];
        const container = document.getElementById('workoutExercisesContainer');

        let html = `
            <div class="card" style="background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.1)); border: 2px solid var(--primary-blue);">
                <h3 style="margin-bottom: 1rem;">
                    <i class="fas fa-fire"></i>
                    GIORNO ${this.currentWorkoutDay} - ${program.name}
                </h3>
                <p style="font-size: 1.125rem; margin-bottom: 0.5rem;">${program.description}</p>
                <div style="padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md); margin-top: 1rem;">
                    <strong>Riscaldamento (${program.warmup.duration} min):</strong> ${program.warmup.exercises}
                </div>
            </div>
        `;

        // Render main exercises
        program.exercises.forEach((exercise, index) => {
            html += this.renderExerciseCard(exercise, index);
        });

        // Render finisher or metabolic circuit
        if (program.finisher) {
            html += `
                <div class="card" style="background: linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(239, 68, 68, 0.1)); border: 2px solid var(--warning-orange);">
                    <h3 style="margin-bottom: 1rem;">
                        <i class="fas fa-bolt"></i>
                        ${program.finisher.name}
                    </h3>
                    <p><strong>Durata:</strong> ${program.finisher.duration} minuti</p>
                    ${program.finisher.circuit.map(ex => `
                        <div style="padding: 0.5rem; margin: 0.5rem 0; background: var(--bg-secondary); border-radius: var(--radius-md);">
                            <strong>${ex.exercise}:</strong> 
                            ${ex.sets ? `${ex.sets} serie x ` : ''}
                            ${ex.reps ? `${ex.reps} reps` : ''}
                            ${ex.duration ? ex.duration : ''}
                        </div>
                    `).join('')}
                </div>
            `;
        }

        if (program.metabolicCircuit) {
            html += `
                <div class="card" style="background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(245, 158, 11, 0.1)); border: 2px solid var(--danger-red);">
                    <h3 style="margin-bottom: 1rem;">
                        <i class="fas fa-fire-alt"></i>
                        ${program.metabolicCircuit.name}
                    </h3>
                    <p><strong>Durata:</strong> ${program.metabolicCircuit.duration} minuti</p>
                    <p><strong>Rounds:</strong> ${program.metabolicCircuit.rounds}</p>
                    <p><strong>Recupero:</strong> ${program.metabolicCircuit.rest}</p>
                    ${program.metabolicCircuit.exercises.map(ex => `
                        <div style="padding: 0.5rem; margin: 0.5rem 0; background: var(--bg-secondary); border-radius: var(--radius-md);">
                            <strong>${ex.exercise}:</strong> 
                            ${ex.reps ? `${ex.reps} reps` : ''}
                            ${ex.duration ? ex.duration : ''}
                        </div>
                    `).join('')}
                </div>
            `;
        }

        if (program.cardioFinale) {
            html += `
                <div class="card" style="background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1)); border: 2px solid var(--purple);">
                    <h3 style="margin-bottom: 1rem;">
                        <i class="fas fa-heartbeat"></i>
                        CARDIO FINALE
                    </h3>
                    <p><strong>Durata:</strong> ${program.cardioFinale.duration} minuti</p>
                    <p>${program.cardioFinale.description}</p>
                </div>
            `;
        }

        // Cooldown
        html += `
            <div class="card" style="background: var(--bg-tertiary);">
                <h3 style="margin-bottom: 0.5rem;">
                    <i class="fas fa-spa"></i>
                    Defaticamento
                </h3>
                <p><strong>Durata:</strong> ${program.cooldown.duration} minuti</p>
                <p>${program.cooldown.description}</p>
            </div>
        `;

        container.innerHTML = html;

        // Attach event listeners to exercise cards
        this.attachExerciseCardListeners();
    }

    renderExerciseCard(exercise, index) {
        const sets = Array.from({ length: exercise.sets }, (_, i) => i + 1);
        
        return `
            <div class="exercise-card" data-exercise-id="${exercise.id}">
                <div class="exercise-header">
                    <div class="exercise-info">
                        <h3>${exercise.name}</h3>
                        <p class="exercise-target">
                            <i class="fas fa-bullseye"></i>
                            ${exercise.target}
                        </p>
                    </div>
                    <div class="exercise-actions">
                        <button class="btn btn-sm btn-secondary" onclick="app.showExerciseDetails('${exercise.id}')">
                            <i class="fas fa-info-circle"></i>
                            Info
                        </button>
                        <a href="${exercise.videoUrl}" target="_blank" class="btn btn-sm btn-secondary">
                            <i class="fab fa-youtube"></i>
                            Video
                        </a>
                    </div>
                </div>

                <div class="exercise-specs">
                    <div class="spec-item">
                        <div class="spec-label">Serie</div>
                        <div class="spec-value">${exercise.sets}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Ripetizioni</div>
                        <div class="spec-value">${exercise.reps}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Recupero</div>
                        <div class="spec-value">${exercise.rest}s</div>
                    </div>
                </div>

                <div class="exercise-instructions">
                    <p><strong>Esecuzione:</strong> ${exercise.instructions}</p>
                    <p><strong>💡 Tip:</strong> ${exercise.tips}</p>
                </div>

                <div class="sets-tracker">
                    ${sets.map(set => `
                        <div class="set-checkbox">
                            <input type="checkbox" id="${exercise.id}_set${set}" data-rest="${exercise.rest}">
                            <label for="${exercise.id}_set${set}">
                                Set ${set}
                            </label>
                        </div>
                    `).join('')}
                </div>

                <div class="exercise-notes">
                    <input type="text" placeholder="Note (es: 80kg x 8 reps)" class="exercise-note-input" 
                           style="width: 100%; padding: 0.5rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-primary); color: var(--text-primary);">
                </div>
            </div>
        `;
    }

    attachExerciseCardListeners() {
        // Set checkboxes - trigger rest timer
        document.querySelectorAll('.set-checkbox input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    const restTime = parseInt(e.target.dataset.rest);
                    this.startRestTimer(restTime);
                    
                    // Check if exercise is completed
                    const exerciseCard = e.target.closest('.exercise-card');
                    const allCheckboxes = exerciseCard.querySelectorAll('.set-checkbox input[type="checkbox"]');
                    const allChecked = Array.from(allCheckboxes).every(cb => cb.checked);
                    
                    if (allChecked) {
                        exerciseCard.classList.add('completed');
                        this.showToast('success', 'Esercizio Completato!', '🎉 Ottimo lavoro!');
                        
                        // Play celebration
                        if (typeof confetti !== 'undefined') {
                            confetti({
                                particleCount: 50,
                                spread: 60,
                                origin: { y: 0.8 }
                            });
                        }
                    }
                }
            });
        });
    }

    // ==================== WORKOUT TIMER ====================
    
    startWorkoutTimer() {
        if (this.workoutTimer) return;

        this.workoutStartTime = Date.now();
        
        document.getElementById('startWorkoutBtn').classList.add('hidden');
        document.getElementById('pauseWorkoutBtn').classList.remove('hidden');
        document.getElementById('stopWorkoutBtn').classList.remove('hidden');

        this.workoutTimer = setInterval(() => {
            this.updateWorkoutTimer();
        }, 1000);

        this.showToast('success', 'Timer Avviato', 'Buon allenamento! 💪');
    }

    pauseWorkoutTimer() {
        if (this.workoutTimer) {
            clearInterval(this.workoutTimer);
            this.workoutTimer = null;
            
            document.getElementById('pauseWorkoutBtn').classList.add('hidden');
            document.getElementById('startWorkoutBtn').classList.remove('hidden');
            document.getElementById('startWorkoutBtn').innerHTML = '<i class="fas fa-play"></i> Riprendi';
        }
    }

    stopWorkoutTimer() {
        if (this.workoutTimer) {
            clearInterval(this.workoutTimer);
            this.workoutTimer = null;
        }

        this.workoutStartTime = null;
        document.getElementById('workoutTimer').textContent = '00:00';
        
        document.getElementById('startWorkoutBtn').classList.remove('hidden');
        document.getElementById('pauseWorkoutBtn').classList.add('hidden');
        document.getElementById('stopWorkoutBtn').classList.add('hidden');
        document.getElementById('startWorkoutBtn').innerHTML = '<i class="fas fa-play"></i> Inizia';
    }

    updateWorkoutTimer() {
        if (!this.workoutStartTime) return;

        const elapsed = Date.now() - this.workoutStartTime;
        const minutes = Math.floor(elapsed / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);

        document.getElementById('workoutTimer').textContent = 
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    // ==================== REST TIMER ====================
    
    startRestTimer(seconds) {
        this.openModal('restTimerModal');
        
        let remaining = seconds;
        document.getElementById('restTimerValue').textContent = remaining;
        
        const circumference = 2 * Math.PI * 90;
        const progressCircle = document.getElementById('restTimerProgress');
        
        if (this.restTimer) {
            clearInterval(this.restTimer);
        }

        this.restTimer = setInterval(() => {
            remaining--;
            document.getElementById('restTimerValue').textContent = remaining;
            
            const offset = circumference - (remaining / seconds) * circumference;
            progressCircle.style.strokeDashoffset = offset;

            if (remaining <= 0) {
                clearInterval(this.restTimer);
                this.restTimer = null;
                this.closeModal('restTimerModal');
                this.showToast('success', 'Recupero Terminato!', 'Pronto per la prossima serie! 🔥');
                
                // Play sound if available
                this.playNotificationSound();
            }
        }, 1000);
    }

    skipRestTimer() {
        if (this.restTimer) {
            clearInterval(this.restTimer);
            this.restTimer = null;
        }
        this.closeModal('restTimerModal');
    }

    playNotificationSound() {
        // Simple beep using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (e) {
            // Silent fail if Web Audio not supported
        }
    }
  // ==================== COMPLETE WORKOUT ====================
    
  completeWorkout() {
    const notes = document.getElementById('workoutNotes').value;
    const data = this.getData();
    
    // Check if at least some exercises are completed
    const completedExercises = document.querySelectorAll('.exercise-card.completed').length;
    const totalExercises = document.querySelectorAll('.exercise-card').length;
    
    if (completedExercises === 0) {
        this.showToast('warning', 'Attenzione', 'Completa almeno un esercizio prima di salvare il workout');
        return;
    }

    // Calculate workout duration
    let duration = 0;
    if (this.workoutStartTime) {
        duration = Math.floor((Date.now() - this.workoutStartTime) / 60000);
    }

    // Save workout
    const workout = {
        id: Date.now(),
        date: new Date().toISOString(),
        day: this.currentWorkoutDay,
        program: WORKOUT_PROGRAMS[this.currentWorkoutDay].name,
        duration: duration,
        completedExercises: completedExercises,
        totalExercises: totalExercises,
        notes: notes,
        exercises: this.getWorkoutExercisesData()
    };

    data.workouts.push(workout);
    
    // Update stats
    data.stats.totalWorkouts++;
    data.stats.totalXP += 100; // Base XP for completing workout
    
    // Update streak
    this.updateStreak(data);
    
    // Check and unlock achievements
    this.checkAchievements(data);
    
    // Update calendar
    const dateKey = new Date().toISOString().split('T')[0];
    data.calendar[dateKey] = {
        status: 'completed',
        day: this.currentWorkoutDay
    };

    this.saveData(data);

    // Show success message
    this.showToast('success', 'Workout Completato! 🎉', `${completedExercises}/${totalExercises} esercizi - ${duration} minuti`);
    
    // Celebration
    if (typeof confetti !== 'undefined') {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    }

    // Reset workout
    this.stopWorkoutTimer();
    document.getElementById('workoutNotes').value = '';
    
    // Navigate to dashboard after 2 seconds
    setTimeout(() => {
        this.navigateToSection('dashboard');
    }, 2000);
}

getWorkoutExercisesData() {
    const exercisesData = [];
    
    document.querySelectorAll('.exercise-card').forEach(card => {
        const exerciseId = card.dataset.exerciseId;
        const checkboxes = card.querySelectorAll('.set-checkbox input[type="checkbox"]');
        const completedSets = Array.from(checkboxes).filter(cb => cb.checked).length;
        const totalSets = checkboxes.length;
        const note = card.querySelector('.exercise-note-input').value;
        
        exercisesData.push({
            id: exerciseId,
            completedSets: completedSets,
            totalSets: totalSets,
            note: note
        });
    });

    return exercisesData;
}

updateStreak(data) {
    const today = new Date().toISOString().split('T')[0];
    const lastWorkout = data.workouts.length > 1 ? 
        new Date(data.workouts[data.workouts.length - 2].date).toISOString().split('T')[0] : null;

    if (!lastWorkout) {
        data.stats.currentStreak = 1;
    } else {
        const lastDate = new Date(lastWorkout);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            data.stats.currentStreak++;
        } else if (diffDays > 1) {
            data.stats.currentStreak = 1;
        }
    }

    if (data.stats.currentStreak > data.stats.longestStreak) {
        data.stats.longestStreak = data.stats.currentStreak;
    }
}

checkAchievements(data) {
    data.achievements.forEach(achievement => {
        if (achievement.unlocked) return;

        let unlock = false;

        switch (achievement.requirement.type) {
            case 'workouts':
                unlock = data.stats.totalWorkouts >= achievement.requirement.value;
                break;
            case 'weightLost':
                const startWeight = data.profile.startWeight;
                const currentWeight = data.measurements[data.measurements.length - 1].weight;
                const weightLost = startWeight - currentWeight;
                unlock = weightLost >= achievement.requirement.value;
                break;
            case 'goalWeight':
                const latestWeight = data.measurements[data.measurements.length - 1].weight;
                unlock = latestWeight <= achievement.requirement.value;
                break;
            case 'streak':
                unlock = data.stats.currentStreak >= achievement.requirement.value;
                break;
            case 'personalRecords':
                unlock = data.personalRecords.length >= achievement.requirement.value;
                break;
        }

        if (unlock) {
            achievement.unlocked = true;
            achievement.unlockedDate = new Date().toISOString();
            data.stats.totalXP += achievement.xp;
            
            this.showToast('success', `Achievement Sbloccato! ${achievement.icon}`, achievement.name);
            
            if (typeof confetti !== 'undefined') {
                confetti({
                    particleCount: 150,
                    spread: 100,
                    origin: { y: 0.5 }
                });
            }
        }
    });
}

// ==================== PROGRESS SECTION ====================

renderProgress() {
    const data = this.getData();
    
    // Update charts
    if (this.chartsManager) {
        this.chartsManager.updateWeightChart(data.measurements);
        this.chartsManager.updateWaistChart(data.measurements);
        this.chartsManager.updateBicepsChart(data.measurements);
        this.chartsManager.updateWorkoutsChart(data.workouts);
    }

    // Render Personal Records
    this.renderPersonalRecords();

    // Render All Achievements
    this.renderAllAchievements();

    // Set today's date as default in measurement form
    document.getElementById('measurementDate').valueAsDate = new Date();
}

addMeasurement() {
    const date = document.getElementById('measurementDate').value;
    const weight = parseFloat(document.getElementById('measurementWeight').value);
    const waist = parseFloat(document.getElementById('measurementWaist').value) || null;
    const biceps = parseFloat(document.getElementById('measurementBiceps').value) || null;

    if (!date || !weight) {
        this.showToast('error', 'Errore', 'Inserisci almeno data e peso');
        return;
    }

    const data = this.getData();
    
    const measurement = {
        id: Date.now(),
        date: date,
        weight: weight,
        waist: waist,
        biceps: biceps
    };

    data.measurements.push(measurement);
    this.saveData(data);

    // Reset form
    document.getElementById('measurementForm').reset();
    document.getElementById('measurementDate').valueAsDate = new Date();

    // Update charts
    this.renderProgress();

    this.showToast('success', 'Misurazione Salvata', '📊 Dati aggiornati!');
}

renderPersonalRecords() {
    const data = this.getData();
    const container = document.getElementById('personalRecordsGrid');

    if (data.personalRecords.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">Nessun record personale ancora. Inizia ad aggiungere i tuoi PR!</p>';
        return;
    }

    container.innerHTML = data.personalRecords.map(pr => `
        <div class="pr-item">
            <div class="pr-exercise">${this.getExerciseName(pr.exercise)}</div>
            <div class="pr-value">${pr.weight} kg ${pr.reps > 1 ? `x ${pr.reps}` : ''}</div>
            <div class="pr-date">${this.formatDate(pr.date)}</div>
        </div>
    `).join('');
}

getExerciseName(exerciseId) {
    const names = {
        'panca': 'Panca Piana',
        'military': 'Military Press',
        'stacco': 'Stacco da Terra',
        'squat': 'Back Squat',
        'pullup': 'Pull-up',
        'rematore': 'Rematore Bilanciere'
    };
    return names[exerciseId] || exerciseId;
}

addPersonalRecord() {
    const exercise = document.getElementById('prExercise').value;
    const weight = parseFloat(document.getElementById('prWeight').value);
    const reps = parseInt(document.getElementById('prReps').value);
    const date = document.getElementById('prDate').value;

    if (!exercise || !weight || !reps || !date) {
        this.showToast('error', 'Errore', 'Compila tutti i campi');
        return;
    }

    const data = this.getData();
    
    const pr = {
        id: Date.now(),
        exercise: exercise,
        weight: weight,
        reps: reps,
        date: date
    };

    data.personalRecords.push(pr);
    data.stats.totalXP += 50; // Bonus XP for PR
    this.saveData(data);

    // Reset form and close modal
    document.getElementById('addPRForm').reset();
    document.getElementById('prDate').valueAsDate = new Date();
    this.closeModal('addPRModal');

    // Update display
    this.renderPersonalRecords();

    this.showToast('success', 'Record Salvato! 🏅', `${this.getExerciseName(exercise)} - ${weight}kg x ${reps}`);
    
    if (typeof confetti !== 'undefined') {
        confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.7 }
        });
    }
}

renderAllAchievements() {
    const data = this.getData();
    const container = document.getElementById('allAchievements');

    container.innerHTML = data.achievements.map(achievement => `
        <div class="achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}">
            <div class="achievement-icon">${achievement.icon}</div>
            <h4>${achievement.name}</h4>
            <p>${achievement.description}</p>
            <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-secondary);">
                ${achievement.unlocked ? 
                    `✅ Sbloccato il ${this.formatDate(achievement.unlockedDate)}` : 
                    `🔒 ${achievement.xp} XP`
                }
            </div>
        </div>
    `).join('');
}

// ==================== CALENDAR ====================

currentCalendarDate = new Date();

renderCalendar() {
    const data = this.getData();
    const year = this.currentCalendarDate.getFullYear();
    const month = this.currentCalendarDate.getMonth();

    // Update header
    const monthNames = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
                       'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
    document.getElementById('calendarMonthYear').textContent = `${monthNames[month]} ${year}`;

    // Generate calendar grid
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1; // Monday = 0

    let html = '';

    // Day headers
    const dayHeaders = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];
    dayHeaders.forEach(day => {
        html += `<div style="text-align: center; font-weight: 600; padding: 0.5rem; color: var(--text-secondary);">${day}</div>`;
    });

    // Empty cells for days before month starts
    for (let i = 0; i < adjustedFirstDay; i++) {
        html += '<div class="calendar-day other-month"></div>';
    }

    // Days of month
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isToday = dateStr === todayStr;
        const calendarEntry = data.calendar[dateStr];

        let classes = 'calendar-day';
        let content = `<div class="calendar-day-number">${day}</div>`;

        if (isToday) classes += ' today';

        if (calendarEntry) {
            if (calendarEntry.status === 'completed') {
                classes += ' completed';
                content += `<div class="calendar-day-workout">${calendarEntry.day}</div>`;
            } else if (calendarEntry.status === 'missed') {
                classes += ' missed';
            }
        } else {
            // Check if it's a scheduled workout day (Mon/Wed/Fri)
            const dayOfWeek = new Date(dateStr).getDay();
            if ([1, 3, 5].includes(dayOfWeek) && new Date(dateStr) < today) {
                classes += ' missed';
            } else if ([1, 3, 5].includes(dayOfWeek) && new Date(dateStr) >= today) {
                classes += ' scheduled';
            }
        }

        html += `<div class="${classes}">${content}</div>`;
    }

    document.getElementById('calendarGrid').innerHTML = html;

    // Render workout history
    this.renderWorkoutHistory();
}

changeCalendarMonth(direction) {
    this.currentCalendarDate.setMonth(this.currentCalendarDate.getMonth() + direction);
    this.renderCalendar();
}

renderWorkoutHistory() {
    const data = this.getData();
    const container = document.getElementById('workoutHistory');

    if (data.workouts.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">Nessun allenamento completato ancora.</p>';
        return;
    }

    // Show last 10 workouts
    const recentWorkouts = [...data.workouts].reverse().slice(0, 10);

    container.innerHTML = recentWorkouts.map(workout => `
        <div class="history-item">
            <div class="history-header">
                <div class="history-workout">
                    <strong>GIORNO ${workout.day}</strong> - ${workout.program}
                </div>
                <div class="history-date">${this.formatDateLong(workout.date)}</div>
            </div>
            <p style="font-size: 0.875rem; color: var(--text-secondary); margin: 0.25rem 0;">
                ⏱️ ${workout.duration} minuti • ✅ ${workout.completedExercises}/${workout.totalExercises} esercizi
            </p>
            ${workout.notes ? `<p class="history-notes">📝 ${workout.notes}</p>` : ''}
        </div>
    `).join('');
}

// ==================== EXERCISES LIBRARY ====================

renderExercises() {
    this.renderExercisesGrid('all');
}

renderExercisesGrid(category = 'all') {
    const container = document.getElementById('exercisesGrid');
    let exercises = [];

    if (category === 'all') {
        Object.values(EXERCISE_LIBRARY).forEach(group => {
            exercises = exercises.concat(group);
        });
    } else {
        exercises = EXERCISE_LIBRARY[category] || [];
    }

    container.innerHTML = exercises.map(exercise => `
        <div class="card exercise-library-card" onclick="app.showExerciseDetails('${exercise.id}')">
            <span class="exercise-muscle-group">${exercise.muscleGroup.toUpperCase()}</span>
            <h3>${exercise.name}</h3>
            <p style="font-size: 0.875rem; color: var(--text-secondary); margin: 0.5rem 0;">
                <strong>Difficoltà:</strong> ${exercise.difficulty}
            </p>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">
                ${exercise.description}
            </p>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color); font-size: 0.75rem; color: var(--text-tertiary);">
                <i class="fas fa-dumbbell"></i> ${exercise.equipment}
            </div>
        </div>
    `).join('');
}

filterExercises(searchTerm) {
    const term = searchTerm.toLowerCase();
    let exercises = [];

    Object.values(EXERCISE_LIBRARY).forEach(group => {
        exercises = exercises.concat(group);
    });

    const filtered = exercises.filter(ex => 
        ex.name.toLowerCase().includes(term) ||
        ex.muscleGroup.toLowerCase().includes(term) ||
        ex.description.toLowerCase().includes(term)
    );

    const container = document.getElementById('exercisesGrid');
    
    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">Nessun esercizio trovato.</p>';
        return;
    }

    container.innerHTML = filtered.map(exercise => `
        <div class="card exercise-library-card" onclick="app.showExerciseDetails('${exercise.id}')">
            <span class="exercise-muscle-group">${exercise.muscleGroup.toUpperCase()}</span>
            <h3>${exercise.name}</h3>
            <p style="font-size: 0.875rem; color: var(--text-secondary); margin: 0.5rem 0;">
                <strong>Difficoltà:</strong> ${exercise.difficulty}
            </p>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">
                ${exercise.description}
            </p>
        </div>
    `).join('');
}

filterExercisesByCategory(category) {
    // Update button states
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });

    this.renderExercisesGrid(category);
}

showExerciseDetails(exerciseId) {
    let exercise = null;

    // Find exercise in library
    Object.values(EXERCISE_LIBRARY).forEach(group => {
        const found = group.find(ex => ex.id === exerciseId);
        if (found) exercise = found;
    });

    // Also check workout programs
    if (!exercise) {
        Object.values(WORKOUT_PROGRAMS).forEach(program => {
            const found = program.exercises?.find(ex => ex.id === exerciseId);
            if (found) exercise = found;
        });
    }

    if (!exercise) return;

    document.getElementById('exerciseModalTitle').textContent = exercise.name;
    
    let html = `
        <div style="margin-bottom: 1.5rem;">
            <span class="exercise-muscle-group">${exercise.muscleGroup ? exercise.muscleGroup.toUpperCase() : 'ESERCIZIO'}</span>
            ${exercise.difficulty ? `<span class="exercise-muscle-group" style="margin-left: 0.5rem; background: var(--warning-orange);">${exercise.difficulty}</span>` : ''}
        </div>

        ${exercise.target ? `
            <div style="padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md); margin-bottom: 1rem;">
                <strong>🎯 Muscoli Target:</strong> ${exercise.target}
            </div>
        ` : ''}

        ${exercise.description ? `<p style="font-size: 1rem; margin-bottom: 1.5rem;">${exercise.description}</p>` : ''}

        ${exercise.equipment ? `
            <div style="margin-bottom: 1.5rem;">
                <strong>🏋️ Attrezzatura:</strong> ${exercise.equipment}
            </div>
        ` : ''}

        ${exercise.execution ? `
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 0.5rem;">📋 Esecuzione:</h4>
                <ol style="padding-left: 1.5rem;">
                    ${exercise.execution.map(step => `<li style="margin-bottom: 0.5rem;">${step}</li>`).join('')}
                </ol>
            </div>
        ` : ''}

        ${exercise.instructions ? `
            <div style="padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md); margin-bottom: 1rem;">
                <strong>💡 Istruzioni:</strong> ${exercise.instructions}
            </div>
        ` : ''}

        ${exercise.tips ? `
            <div style="padding: 1rem; background: rgba(16, 185, 129, 0.1); border-left: 4px solid var(--success-green); border-radius: var(--radius-md); margin-bottom: 1rem;">
                <strong>💡 Tip Importante:</strong> ${exercise.tips}
            </div>
        ` : ''}

        ${exercise.commonMistakes ? `
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 0.5rem; color: var(--danger-red);">⚠️ Errori Comuni:</h4>
                <ul style="padding-left: 1.5rem;">
                    ${exercise.commonMistakes.map(mistake => `<li style="margin-bottom: 0.5rem;">${mistake}</li>`).join('')}
                </ul>
            </div>
        ` : ''}

        ${exercise.variations ? `
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 0.5rem;">🔄 Varianti:</h4>
                <ul style="padding-left: 1.5rem;">
                    ${exercise.variations.map(variation => `<li style="margin-bottom: 0.5rem;">${variation}</li>`).join('')}
                </ul>
            </div>
        ` : ''}

        ${exercise.videoUrl ? `
            <a href="${exercise.videoUrl}" target="_blank" class="btn btn-primary btn-block" style="margin-top: 1rem;">
                <i class="fab fa-youtube"></i>
                Guarda Video Tutorial
            </a>
        ` : ''}
    `;

    document.getElementById('exerciseModalBody').innerHTML = html;
    this.openModal('exerciseModal');
}

// ==================== NUTRITION ====================

renderNutrition() {
    this.updateCaloriesDisplay();
    this.renderWaterGlasses();
    this.renderNutritionNotes();
}

updateDailyCalories() {
    const calories = parseInt(document.getElementById('dailyCalories').value);
    
    if (!calories || calories < 0) {
        this.showToast('error', 'Errore', 'Inserisci un valore valido');
        return;
    }

    const data = this.getData();
    const today = new Date().toISOString().split('T')[0];
    
    // Update or add today's calories
    const existingIndex = data.nutrition.dailyCalories.findIndex(entry => entry.date === today);
    
    if (existingIndex >= 0) {
        data.nutrition.dailyCalories[existingIndex].calories = calories;
    } else {
        data.nutrition.dailyCalories.push({
            date: today,
            calories: calories
        });
    }

    this.saveData(data);
    this.updateCaloriesDisplay();
    
    document.getElementById('dailyCalories').value = '';
    this.showToast('success', 'Calorie Aggiornate', `${calories} kcal registrate`);
}

updateCaloriesDisplay() {
    const data = this.getData();
    const today = new Date().toISOString().split('T')[0];
    const todayEntry = data.nutrition.dailyCalories.find(entry => entry.date === today);
    
    const current = todayEntry ? todayEntry.calories : 0;
    const target = 2200; // Deficit moderato per perdita peso

    document.getElementById('caloriesCurrent').textContent = current;
    document.getElementById('caloriesTarget').textContent = target;

    // Update circular progress
    const percentage = Math.min((current / target) * 100, 100);
    const circumference = 2 * Math.PI * 90;
    const offset = circumference - (percentage / 100) * circumference;
    
    const progressCircle = document.getElementById('calorieProgress');
    progressCircle.style.strokeDashoffset = offset;

    // Change color based on target
    if (current > target) {
        progressCircle.style.stroke = '#ef4444'; // Red if over
    } else if (current > target * 0.9) {
        progressCircle.style.stroke = '#f59e0b'; // Orange if close
    } else {
        progressCircle.style.stroke = '#10b981'; // Green
    }
}

renderWaterGlasses() {
    const data = this.getData();
    const today = new Date().toISOString().split('T')[0];
    const todayEntry = data.nutrition.waterIntake.find(entry => entry.date === today);
    
    const glasses = todayEntry ? todayEntry.glasses : 0;
    const totalGlasses = 10; // 10 glasses of 250ml = 2.5L

    const container = document.getElementById('waterGlasses');
    container.innerHTML = '';

    for (let i = 1; i <= totalGlasses; i++) {
        const glass = document.createElement('div');
        glass.className = `water-glass ${i <= glasses ? 'filled' : ''}`;
        glass.innerHTML = '<i class="fas fa-glass-water"></i>';
        glass.onclick = () => this.setWaterGlasses(i);
        container.appendChild(glass);
    }

    document.getElementById('waterTotal').textContent = glasses * 250;
}

addWaterGlass() {
    const data = this.getData();
    const today = new Date().toISOString().split('T')[0];
    const todayEntry = data.nutrition.waterIntake.find(entry => entry.date === today);
    
    let glasses = todayEntry ? todayEntry.glasses : 0;
    
    if (glasses >= 10) {
        this.showToast('success', 'Ottimo!', 'Hai raggiunto il tuo obiettivo di idratazione! 💧');
        return;
    }

    glasses++;

    if (todayEntry) {
        todayEntry.glasses = glasses;
    } else {
        data.nutrition.waterIntake.push({
            date: today,
            glasses: glasses
        });
    }

    this.saveData(data);
    this.renderWaterGlasses();
}

setWaterGlasses(count) {
    const data = this.getData();
    const today = new Date().toISOString().split('T')[0];
    const todayEntry = data.nutrition.waterIntake.find(entry => entry.date === today);

    if (todayEntry) {
        todayEntry.glasses = count;
    } else {
        data.nutrition.waterIntake.push({
            date: today,
            glasses: count
        });
    }

    this.saveData(data);
    this.renderWaterGlasses();
}

addNutritionNote() {
    const text = document.getElementById('nutritionNoteText').value.trim();
    
    if (!text) {
        this.showToast('error', 'Errore', 'Inserisci una nota');
        return;
    }

    const data = this.getData();
    
    const note = {
        id: Date.now(),
        date: new Date().toISOString(),
        text: text
    };

    data.nutrition.notes.push(note);
    this.saveData(data);

    document.getElementById('nutritionNoteText').value = '';
    this.renderNutritionNotes();
    
    this.showToast('success', 'Nota Salvata', '📝');
}

renderNutritionNotes() {
    const data = this.getData();
    const container = document.getElementById('nutritionNotes');

    if (data.nutrition.notes.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 1rem;">Nessuna nota ancora.</p>';
        return;
    }

    // Show last 10 notes
    const recentNotes = [...data.nutrition.notes].reverse().slice(0, 10);

    container.innerHTML = recentNotes.map(note => `
        <div class="note-item">
            <div class="note-date">${this.formatDateLong(note.date)}</div>
            <p class="note-text">${note.text}</p>
        </div>
    `).join('');
}

// ==================== MODALS ====================

openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

openProfileModal() {
    const data = this.getData();
    const profile = data.profile;

    document.getElementById('profileName').value = profile.name;
    document.getElementById('profileAge').value = profile.age;
    document.getElementById('profileHeight').value = profile.height;
    document.getElementById('profileGoalWeight').value = profile.goalWeight;

    this.openModal('profileModal');
}

saveProfile() {
    const data = this.getData();
    
    data.profile.name = document.getElementById('profileName').value;
    data.profile.age = parseInt(document.getElementById('profileAge').value);
    data.profile.height = parseInt(document.getElementById('profileHeight').value);
    data.profile.goalWeight = parseFloat(document.getElementById('profileGoalWeight').value);

    this.saveData(data);
    this.closeModal('profileModal');
    
    this.showToast('success', 'Profilo Aggiornato', '✅');
    this.renderDashboard();
}

// ==================== THEME ====================

toggleTheme() {
    document.body.classList.toggle('dark-mode');
    
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('fitpro_theme', isDark ? 'dark' : 'light');

    // Update icon
    const icon = document.querySelector('#themeToggle i');
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';

    // Reinitialize charts with new theme
    const data = this.getData();
    if (this.chartsManager) {
        this.chartsManager.reinitializeCharts(data);
    }
}

// ==================== UTILITIES ====================

showToast(type, title, message) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' :
                type === 'error' ? 'fa-exclamation-circle' :
                type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle';
    
    toast.innerHTML = `
        <i class="fas ${icon} toast-icon"></i>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <p class="toast-message">${message}</p>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;

    document.getElementById('toastContainer').appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 5000);
}

formatDate(dateString) {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

formatDateLong(dateString) {
    const date = new Date(dateString);
    const day = date.getDate();
    const monthNames = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 
                       'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    
    return `${day} ${month} ${year} - ${hour}:${minute}`;
}

updateAllData() {
    // Update all sections with latest data
    this.renderDashboard();
}
}

// Initialize App
let app;
window.addEventListener('DOMContentLoaded', () => {
// Load theme
const theme = localStorage.getItem('fitpro_theme');
if (theme === 'dark') {
    document.body.classList.add('dark-mode');
    const icon = document.querySelector('#themeToggle i');
    if (icon) icon.className = 'fas fa-sun';
}

// Initialize app
app = new FitProApp();
});  