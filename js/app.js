// Main App Module
const App = {
    currentMonth: new Date().getMonth(),

    init() {
        this.setupEventListeners();
        this.loadDashboard();
        this.syncData();
        // Auto-sync every 5 minutes
        setInterval(() => this.syncData(), 5 * 60 * 1000);
    },

    setupEventListeners() {
        // Section navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateTo(link.getAttribute('href').slice(1));
            });
        });

        // Modal forms
        document.getElementById('addHabitForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAddHabit();
        });

        document.getElementById('addGoalForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAddGoal();
        });

        // Close modals on outside click
        window.addEventListener('click', (e) => {
            const habitModal = document.getElementById('addHabitModal');
            const goalModal = document.getElementById('addGoalModal');
            if (e.target === habitModal) closeAddHabitModal();
            if (e.target === goalModal) closeAddGoalModal();
        });
    },

    navigateTo(section) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(s => {
            s.classList.remove('active');
        });

        // Show selected section
        const selectedSection = document.getElementById(section);
        if (selectedSection) {
            selectedSection.classList.add('active');
        }

        // Update nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[href="#${section}"]`)?.classList.add('active');

        // Load section-specific content
        switch (section) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'tracker':
                this.loadTracker();
                break;
            case 'goals':
                this.loadGoals();
                break;
            case 'achievements':
                this.loadAchievements();
                break;
            case 'journal':
                this.loadJournal();
                break;
        }
    },

    loadDashboard() {
        // Update streak
        const streak = API.streak.getCurrentStreak();
        document.getElementById('streakCount').textContent = streak;

        // Update monthly score
        const monthlyStats = API.tracker.getMonthStats(this.currentMonth);
        document.getElementById('monthlyScore').textContent = monthlyStats.percentage;

        // Load chart
        this.loadProgressChart();

        // Set initial quote
        this.setRandomQuote();
    },

    loadProgressChart() {
        const ctx = document.getElementById('progressChart');
        if (!ctx) return;

        const habits = API.habits.getAll();
        const today = new Date();
        const days = [];
        const completed = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            days.push(date.toLocaleDateString('en-US', { weekday: 'short' }));

            const dayData = API.tracker.getDay(dateStr);
            const completedCount = Object.values(dayData).filter(v => v).length;
            completed.push(completedCount);
        }

        if (window.progressChart) {
            window.progressChart.destroy();
        }

        window.progressChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: days,
                datasets: [{
                    label: 'Habits Completed',
                    data: completed,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#667eea',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: { color: '#2d3748' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { color: '#718096' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#718096' }
                    }
                }
            }
        });
    },

    loadTracker() {
        const container = document.getElementById('habitsList');
        if (!container) return;

        const habits = API.habits.getAll();
        const today = new Date().toISOString().split('T')[0];
        const dayData = API.tracker.getDay(today);

        if (Object.keys(habits).length === 0) {
            container.innerHTML = '<p style="color: #718096;">No habits yet. Add one to get started!</p>';
            return;
        }

        container.innerHTML = Object.values(habits).map(habit => `
            <div class="habit-item">
                <input type="checkbox" class="habit-checkbox" 
                    ${dayData[habit.id] ? 'checked' : ''}
                    onchange="App.toggleHabit('${habit.id}', this.checked)">
                <div class="habit-info">
                    <div class="habit-name">${habit.name}</div>
                    <div class="habit-category">${habit.category}</div>
                    <div class="habit-completion">Completed today</div>
                </div>
                <button class="habit-delete" onclick="API.habits.delete('${habit.id}'); App.loadTracker()">Delete</button>
            </div>
        `).join('');
    },

    toggleHabit(habitId, completed) {
        const today = new Date().toISOString().split('T')[0];
        API.tracker.logHabit(today, habitId, completed);
        this.updateStreak();
        this.loadDashboard();
    },

    loadGoals() {
        const container = document.getElementById('goalsList');
        if (!container) return;

        const goals = API.goals.getAll();

        if (goals.length === 0) {
            container.innerHTML = '<p style="color: #718096;">No goals set yet. Create one to stay focused!</p>';
            return;
        }

        container.innerHTML = goals.map(goal => `
            <div class="glass-card goal-item" style="margin: 15px 0;">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <h4 style="margin-bottom: 5px;">${goal.title}</h4>
                        <p style="color: #718096; margin-bottom: 10px;">${goal.description}</p>
                        <p style="font-size: 12px; color: #718096;">Deadline: ${new Date(goal.deadline).toLocaleDateString()}</p>
                    </div>
                    <button onclick="API.goals.delete('${goal.id}'); App.loadGoals()" style="background: #f56565; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer;">Delete</button>
                </div>
            </div>
        `).join('');
    },

    loadAchievements() {
        const achievements = API.achievements.getAll();
        const streak = API.streak.getCurrentStreak();

        Object.keys(achievements).forEach(badge => {
            const element = document.getElementById(`${badge}Achievement`);
            if (element) {
                element.classList.toggle('unlocked', achievements[badge]);
            }
        });
    },

    loadJournal() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('journalDate').textContent = new Date(today).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        
        const entry = API.journal.getEntry(today);
        document.getElementById('journalEntry').value = entry?.content || '';

        this.loadJournalHistory();
    },

    loadJournalHistory() {
        const container = document.getElementById('journalHistory');
        const history = API.journal.getHistory();

        if (history.length === 0) {
            container.innerHTML = '<p style="color: #718096; margin-top: 20px;">No previous entries.</p>';
            return;
        }

        container.innerHTML = '<h4 style="margin-top: 30px; margin-bottom: 15px;">Previous Entries</h4>' + 
            history.map(entry => `
                <div style="background: rgba(255,255,255,0.5); padding: 12px; border-radius: 8px; margin-bottom: 10px;">
                    <p style="font-weight: 600; margin-bottom: 5px;">${new Date(entry.date).toLocaleDateString()}</p>
                    <p style="color: #718096; font-size: 13px; margin: 0;">${entry.content.substring(0, 100)}...</p>
                </div>
            `).join('');
    },

    handleAddHabit() {
        const name = document.getElementById('habitName').value;
        const description = document.getElementById('habitDescription').value;
        const category = document.getElementById('habitCategory').value;

        API.habits.add({ name, description, category, month: this.currentMonth });
        closeAddHabitModal();
        document.getElementById('addHabitForm').reset();
        this.loadTracker();
    },

    handleAddGoal() {
        const title = document.getElementById('goalTitle').value;
        const description = document.getElementById('goalDescription').value;
        const deadline = document.getElementById('goalDeadline').value;

        API.goals.add({ title, description, deadline });
        closeAddGoalModal();
        document.getElementById('addGoalForm').reset();
        this.loadGoals();
    },

    updateStreak() {
        const tracker = API.tracker.getAll();
        const today = new Date();
        let streak = 0;

        for (let i = 0; i < 365; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            const dayData = tracker[dateStr] || {};
            const habits = API.habits.getAll();
            const habitCount = Object.keys(habits).length;
            const completedCount = Object.values(dayData).filter(v => v).length;

            if (completedCount > 0 && habitCount > 0) {
                streak++;
            } else if (i > 0) {
                break;
            }
        }

        API.streak.updateStreak(streak);
        this.checkAchievements(streak);
    },

    checkAchievements(streak) {
        if (streak >= 7 && !API.achievements.isUnlocked('bronze')) {
            API.achievements.unlock('bronze');
            this.showNotification('🥉 Bronze Badge Unlocked!');
        }
        if (streak >= 30 && !API.achievements.isUnlocked('silver')) {
            API.achievements.unlock('silver');
            this.showNotification('🥈 Silver Badge Unlocked!');
        }
        if (streak >= 100 && !API.achievements.isUnlocked('gold')) {
            API.achievements.unlock('gold');
            this.showNotification('🥇 Gold Badge Unlocked!');
        }
        if (streak >= 365 && !API.achievements.isUnlocked('legend')) {
            API.achievements.unlock('legend');
            this.showNotification('👑 Legend Badge Unlocked!');
        }
    },

    showNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.2);
            z-index: 9999;
            animation: slideInRight 0.3s ease-out;
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    },

    setRandomQuote() {
        const quotes = [
            { text: "Every small step counts towards greatness.", author: "Motivation Daily" },
            { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
            { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
            { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
            { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
            { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
            { text: "Your limitation—it's only your imagination. Push beyond.", author: "Unknown" },
            { text: "Great things never came from comfort zones.", author: "Unknown" }
        ];
        const quote = quotes[Math.floor(Math.random() * quotes.length)];
        document.getElementById('motivationalQuote').textContent = `"${quote.text}"`;
        document.getElementById('quoteAuthor').textContent = `— ${quote.author}`;
    },

    syncData() {
        // Currently uses local storage only
        // Ready for server sync implementation
        console.log('Data synced');
    }
};

// Modal Functions
function showAddHabitModal() {
    document.getElementById('addHabitModal').classList.add('show');
}

function closeAddHabitModal() {
    document.getElementById('addHabitModal').classList.remove('show');
}

function showAddGoalModal() {
    document.getElementById('addGoalModal').classList.add('show');
}

function closeAddGoalModal() {
    document.getElementById('addGoalModal').classList.remove('show');
}

// Tracker Functions
function switchMonth(monthIndex) {
    App.currentMonth = monthIndex;
    document.querySelectorAll('.month-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    App.loadTracker();
}

// Quote Functions
function refreshQuote() {
    App.setRandomQuote();
}

// Journal Functions
function saveJournalEntry() {
    const today = new Date().toISOString().split('T')[0];
    const content = document.getElementById('journalEntry').value;
    API.journal.saveEntry(today, content);
    App.showNotification('✅ Journal entry saved!');
    App.loadJournalHistory();
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}
