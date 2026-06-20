// API Module for data management
const API = {
    // Local Storage Keys
    STORAGE_KEYS: {
        HABITS: 'habits_data',
        TRACKER: 'tracker_data',
        GOALS: 'goals_data',
        JOURNAL: 'journal_data',
        ACHIEVEMENTS: 'achievements_data',
        STREAK: 'streak_data'
    },

    // Server endpoints (if backend is implemented)
    SERVER_URL: 'http://localhost:3000/api',

    // Initialize local storage
    init() {
        const requiredKeys = Object.values(this.STORAGE_KEYS);
        requiredKeys.forEach(key => {
            if (!localStorage.getItem(key)) {
                const defaultData = this.getDefaultData(key);
                localStorage.setItem(key, JSON.stringify(defaultData));
            }
        });
    },

    // Get default data structure
    getDefaultData(key) {
        const defaults = {
            [this.STORAGE_KEYS.HABITS]: {},
            [this.STORAGE_KEYS.TRACKER]: {},
            [this.STORAGE_KEYS.GOALS]: [],
            [this.STORAGE_KEYS.JOURNAL]: {},
            [this.STORAGE_KEYS.ACHIEVEMENTS]: {
                bronze: false,
                silver: false,
                gold: false,
                legend: false
            },
            [this.STORAGE_KEYS.STREAK]: {
                current: 0,
                longest: 0,
                lastUpdate: new Date().toISOString()
            }
        };
        return defaults[key] || {};
    },

    // Habits API
    habits: {
        getAll() {
            const data = localStorage.getItem(API.STORAGE_KEYS.HABITS);
            return data ? JSON.parse(data) : {};
        },

        add(habit) {
            const habits = this.getAll();
            const id = Date.now().toString();
            habits[id] = {
                id,
                ...habit,
                createdAt: new Date().toISOString()
            };
            localStorage.setItem(API.STORAGE_KEYS.HABITS, JSON.stringify(habits));
            return habits[id];
        },

        update(id, updates) {
            const habits = this.getAll();
            if (habits[id]) {
                habits[id] = { ...habits[id], ...updates };
                localStorage.setItem(API.STORAGE_KEYS.HABITS, JSON.stringify(habits));
                return habits[id];
            }
            return null;
        },

        delete(id) {
            const habits = this.getAll();
            delete habits[id];
            localStorage.setItem(API.STORAGE_KEYS.HABITS, JSON.stringify(habits));
        },

        getByMonth(month) {
            const habits = this.getAll();
            return Object.values(habits).filter(h => h.month === month);
        }
    },

    // Tracker API
    tracker: {
        getAll() {
            const data = localStorage.getItem(API.STORAGE_KEYS.TRACKER);
            return data ? JSON.parse(data) : {};
        },

        getDay(date) {
            const tracker = this.getAll();
            return tracker[date] || {};
        },

        logHabit(date, habitId, status = true) {
            const tracker = this.getAll();
            if (!tracker[date]) {
                tracker[date] = {};
            }
            tracker[date][habitId] = status;
            localStorage.setItem(API.STORAGE_KEYS.TRACKER, JSON.stringify(tracker));
        },

        getMonthStats(month) {
            const tracker = this.getAll();
            const year = new Date().getFullYear();
            const startDate = new Date(year, month, 1);
            const endDate = new Date(year, month + 1, 0);

            let completed = 0;
            let total = 0;

            for (let d = startDate; d <= endDate; d.setDate(d.getDate() + 1)) {
                const dateStr = d.toISOString().split('T')[0];
                const dayData = tracker[dateStr] || {};
                total += Object.keys(dayData).length;
                completed += Object.values(dayData).filter(v => v).length;
            }

            return {
                completed,
                total,
                percentage: total > 0 ? Math.round((completed / total) * 100) : 0
            };
        }
    },

    // Goals API
    goals: {
        getAll() {
            const data = localStorage.getItem(API.STORAGE_KEYS.GOALS);
            return data ? JSON.parse(data) : [];
        },

        add(goal) {
            const goals = this.getAll();
            const newGoal = {
                id: Date.now().toString(),
                ...goal,
                createdAt: new Date().toISOString(),
                completed: false
            };
            goals.push(newGoal);
            localStorage.setItem(API.STORAGE_KEYS.GOALS, JSON.stringify(goals));
            return newGoal;
        },

        update(id, updates) {
            const goals = this.getAll();
            const goal = goals.find(g => g.id === id);
            if (goal) {
                Object.assign(goal, updates);
                localStorage.setItem(API.STORAGE_KEYS.GOALS, JSON.stringify(goals));
                return goal;
            }
            return null;
        },

        delete(id) {
            let goals = this.getAll();
            goals = goals.filter(g => g.id !== id);
            localStorage.setItem(API.STORAGE_KEYS.GOALS, JSON.stringify(goals));
        }
    },

    // Journal API
    journal: {
        getAll() {
            const data = localStorage.getItem(API.STORAGE_KEYS.JOURNAL);
            return data ? JSON.parse(data) : {};
        },

        getEntry(date) {
            const entries = this.getAll();
            return entries[date] || '';
        },

        saveEntry(date, content) {
            const entries = this.getAll();
            entries[date] = {
                content,
                updatedAt: new Date().toISOString()
            };
            localStorage.setItem(API.STORAGE_KEYS.JOURNAL, JSON.stringify(entries));
        },

        getHistory(limit = 10) {
            const entries = this.getAll();
            return Object.entries(entries)
                .sort((a, b) => new Date(b[1].updatedAt) - new Date(a[1].updatedAt))
                .slice(0, limit)
                .map(([date, entry]) => ({ date, ...entry }));
        }
    },

    // Achievements API
    achievements: {
        getAll() {
            const data = localStorage.getItem(API.STORAGE_KEYS.ACHIEVEMENTS);
            return data ? JSON.parse(data) : this.getDefaultState();
        },

        getDefaultState() {
            return {
                bronze: false,
                silver: false,
                gold: false,
                legend: false
            };
        },

        unlock(badge) {
            const achievements = this.getAll();
            achievements[badge] = true;
            localStorage.setItem(API.STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
        },

        isUnlocked(badge) {
            const achievements = this.getAll();
            return achievements[badge] || false;
        }
    },

    // Streak API
    streak: {
        getStreak() {
            const data = localStorage.getItem(API.STORAGE_KEYS.STREAK);
            return data ? JSON.parse(data) : { current: 0, longest: 0 };
        },

        updateStreak(newStreak) {
            const streak = this.getStreak();
            streak.current = newStreak;
            if (newStreak > streak.longest) {
                streak.longest = newStreak;
            }
            streak.lastUpdate = new Date().toISOString();
            localStorage.setItem(API.STORAGE_KEYS.STREAK, JSON.stringify(streak));
        },

        getCurrentStreak() {
            return this.getStreak().current;
        },

        getLongestStreak() {
            return this.getStreak().longest;
        }
    },

    // Sync with server (for future backend integration)
    async syncToServer() {
        try {
            const data = {
                habits: API.habits.getAll(),
                tracker: API.tracker.getAll(),
                goals: API.goals.getAll(),
                journal: API.journal.getAll(),
                achievements: API.achievements.getAll(),
                streak: API.streak.getStreak()
            };

            const response = await fetch(`${this.SERVER_URL}/sync`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            return response.json();
        } catch (error) {
            console.error('Sync error:', error);
            return null;
        }
    },

    // Sync from server (for future backend integration)
    async syncFromServer() {
        try {
            const response = await fetch(`${this.SERVER_URL}/sync`);
            const data = await response.json();

            Object.entries(data).forEach(([key, value]) => {
                localStorage.setItem(API.STORAGE_KEYS[key.toUpperCase()], JSON.stringify(value));
            });

            return data;
        } catch (error) {
            console.error('Sync error:', error);
            return null;
        }
    }
};

// Initialize API on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => API.init());
} else {
    API.init();
}
