# 🎯 Premium Habit Tracker Pro

A modern, feature-rich web application for tracking daily habits, setting goals, and maintaining streaks. Built with vanilla JavaScript, HTML5, and CSS3 with a beautiful glassmorphism design.

## ✨ Features

### Dashboard
- **Streak Counter**: Track your current and longest streaks with real-time updates
- **Monthly Score**: See your completion percentage for the current month
- **Motivational Quotes**: Daily inspiration with a randomized quote system
- **Progress Graph**: Beautiful Chart.js visualization of your last 7 days

### Habit Tracking
- **Monthly Tabs**: Switch between any month (January-December)
- **Daily Checkboxes**: Simple one-click habit completion tracking
- **Habit Management**: Add, edit, and delete habits with categories
- **Progress Tracking**: See completion rates and statistics

### Goals Section
- **Goal Setting**: Create goals with title, description, and deadline
- **Goal Management**: Track and mark goals as complete
- **Goal History**: Keep records of all your goals

### Achievements
- **Bronze Badge**: Achieve a 7-day streak
- **Silver Badge**: Maintain a 30-day streak
- **Gold Badge**: Keep a 100-day streak
- **Legend Badge**: The ultimate 365-day streak
- **Progress Bars**: Visual representation of your progress toward each badge

### Reflection Journal
- **Daily Entries**: Write and save daily reflections
- **Journal History**: View your previous entries
- **Date Tracking**: Automatic date tagging for all entries

### Data Management
- **Local Storage**: All data saved in browser's local storage
- **Server Ready**: Architecture prepared for backend integration
- **Auto-Sync**: Periodic data synchronization (currently local)
- **Data Persistence**: All data persists across browser sessions

## 🎨 Design Features

- **Glassmorphism Cards**: Modern frosted glass effect cards
- **Smooth Animations**: Polished transitions and hover effects
- **Gradient Backgrounds**: Beautiful gradient color scheme
- **Mobile Responsive**: Works perfectly on all device sizes
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🚀 Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/abhi00006/Habit-Tracker.git
cd Habit-Tracker
```

2. Open in your browser:
```bash
# Simply open index.html in your web browser
# Or use a local server:
python -m http.server 8000
# Then visit http://localhost:8000
```

### File Structure
```
Habit-Tracker/
├── index.html              # Main HTML file
├── styles/
│   ├── main.css           # Main styles and layout
│   ├── dashboard.css      # Dashboard specific styles
│   └── glassmorphism.css  # Glassmorphism card styles
├── js/
│   ├── api.js             # Data API and local storage management
│   ├── app.js             # Main app logic and navigation
│   ├── dashboard.js       # Dashboard functionality
│   ├── tracker.js         # Habit tracker functionality
│   └── achievements.js    # Achievements system
└── README.md              # This file
```

## 📱 Usage

### Adding a Habit
1. Navigate to the **Tracker** section
2. Click **"+ Add Habit"**
3. Enter habit name, description, and category
4. Click **"Add Habit"**

### Tracking Daily Habits
1. Check the checkbox next to each habit to mark it complete
2. Your streak will automatically update
3. View progress on the dashboard

### Setting Goals
1. Go to the **Goals** section
2. Click **"+ Add Goal"**
3. Enter goal title, description, and deadline
4. Track your progress

### Writing Reflections
1. Open the **Journal** section
2. Write your thoughts and reflections
3. Click **"Save Entry"**
4. View your entry history below

## 💾 Data Storage

All data is stored using browser's localStorage:
- **habits_data**: Habit definitions and metadata
- **tracker_data**: Daily habit completion records
- **goals_data**: Goals and deadlines
- **journal_data**: Journal entries
- **achievements_data**: Unlocked badges
- **streak_data**: Current and longest streaks

## 🔧 Backend Integration (Future)

The app is designed to support backend integration. To enable server sync:

1. Set up a Node.js/Express backend server
2. Update the `SERVER_URL` in `js/api.js`
3. Implement these endpoints:
   - `POST /api/sync` - Send local data to server
   - `GET /api/sync` - Receive data from server

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Gradients, Animations
- **Vanilla JavaScript**: No dependencies required (except Chart.js for graphs)
- **Chart.js**: Beautiful data visualization
- **LocalStorage API**: Data persistence
- **Responsive Design**: Mobile-first approach

## 📊 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Future Enhancements

- [ ] Backend server integration
- [ ] User authentication
- [ ] Cloud data synchronization
- [ ] Habit templates
- [ ] Advanced analytics
- [ ] Habit reminders and notifications
- [ ] Social sharing
- [ ] Dark mode toggle
- [ ] Export data to PDF
- [ ] Habit categories with icons

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

**Made with ❤️ by [Abhi](https://github.com/abhi00006)**
