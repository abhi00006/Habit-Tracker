// Achievements specific functionality
const Achievements = {
    badges: {
        bronze: { label: 'Bronze Badge', requirement: 7, description: 'Maintain 7-day streak' },
        silver: { label: 'Silver Badge', requirement: 30, description: 'Maintain 30-day streak' },
        gold: { label: 'Gold Badge', requirement: 100, description: 'Maintain 100-day streak' },
        legend: { label: 'Legend Badge', requirement: 365, description: 'Maintain 365-day streak' }
    },

    updateBadgeProgress(streak) {
        Object.entries(this.badges).forEach(([badgeKey, badge]) => {
            const progressElement = document.getElementById(`${badgeKey}Progress`);
            const achievementElement = document.getElementById(`${badgeKey}Achievement`);
            
            if (progressElement) {
                const progress = Math.min((streak / badge.requirement) * 100, 100);
                progressElement.style.width = progress + '%';
                progressElement.style.height = '4px';
                progressElement.style.background = 'linear-gradient(90deg, #667eea, #764ba2)';
                progressElement.style.borderRadius = '2px';
                progressElement.style.marginTop = '10px';
            }

            if (achievementElement && API.achievements.isUnlocked(badgeKey)) {
                achievementElement.style.opacity = '1';
                achievementElement.style.borderColor = 'rgba(102, 126, 234, 0.5)';
            } else if (achievementElement) {
                achievementElement.style.opacity = '0.6';
            }
        });
    },

    displayAchievements() {
        const achievements = API.achievements.getAll();
        const streak = API.streak.getCurrentStreak();

        Object.entries(achievements).forEach(([badge, unlocked]) => {
            const element = document.getElementById(`${badge}Achievement`);
            if (element) {
                if (unlocked) {
                    element.classList.add('unlocked');
                    element.style.boxShadow = '0 0 30px rgba(102, 126, 234, 0.3)';
                }
            }
        });

        this.updateBadgeProgress(streak);
    }
};
