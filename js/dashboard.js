// Dashboard specific functionality
const Dashboard = {
    updateStreakDisplay() {
        const streak = API.streak.getCurrentStreak();
        const element = document.getElementById('streakCount');
        if (element) {
            element.textContent = streak;
            element.style.animation = 'pulse 1s ease-in-out';
        }
    },

    updateMonthlyScore() {
        const stats = API.tracker.getMonthStats(new Date().getMonth());
        const element = document.getElementById('monthlyScore');
        if (element) {
            element.textContent = stats.percentage;
        }
    },

    refreshAllMetrics() {
        this.updateStreakDisplay();
        this.updateMonthlyScore();
    }
};
