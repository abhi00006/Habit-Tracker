// Tracker specific functionality
const Tracker = {
    currentMonth: new Date().getMonth(),

    renderMonth(monthIndex) {
        this.currentMonth = monthIndex;
        const container = document.getElementById('habitsList');
        if (!container) return;

        const habits = API.habits.getAll();
        const filteredHabits = Object.values(habits);

        if (filteredHabits.length === 0) {
            container.innerHTML = '<p style="color: #718096;">No habits for this month yet.</p>';
            return;
        }

        const today = new Date().toISOString().split('T')[0];
        const dayData = API.tracker.getDay(today);

        container.innerHTML = filteredHabits.map(habit => `
            <div class="habit-item">
                <input type="checkbox" class="habit-checkbox"
                    ${dayData[habit.id] ? 'checked' : ''}
                    onchange="Tracker.toggleHabit('${habit.id}', this.checked)">
                <div class="habit-info">
                    <div class="habit-name">${habit.name}</div>
                    <div class="habit-category">${habit.category}</div>
                </div>
                <button class="habit-delete" onclick="API.habits.delete('${habit.id}'); Tracker.renderMonth(${monthIndex})">Delete</button>
            </div>
        `).join('');
    },

    toggleHabit(habitId, completed) {
        const today = new Date().toISOString().split('T')[0];
        API.tracker.logHabit(today, habitId, completed);
        App.updateStreak();
        Dashboard.updateMonthlyScore();
    }
};
