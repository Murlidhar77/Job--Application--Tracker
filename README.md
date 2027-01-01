# ApplyTrack – Job Application Tracker

ApplyTrack is a web-based job application tracking platform designed to help job seekers organize, manage, and monitor their job search journey in one place.

It provides a centralized dashboard to manage job applications, track application progress through a Kanban board, schedule interviews, and analyze job search performance through visual analytics.

## ✨ Features

### 📊 Dashboard
- Overview of total applications and active applications.
- Track upcoming interviews.
- Monitor offers received.
- View recent job applications.
- Track weekly application goals.
- Visualize application activity.

### 💼 Application Management
- Add new job applications.
- Edit existing application details.
- Delete applications.
- Update application statuses.
- Manage company, job role, salary, location, and application date.
- Organize applications by status.

### 📋 Kanban Board
- Visualize job application progress.
- Drag and drop application cards between columns.
- Track applications across different hiring stages.
- Keep application statuses organized.

### 📅 Interview Scheduler
- Schedule job interviews.
- View upcoming interviews.
- Track completed interviews.
- Manage interview details and progress.

### 📈 Analytics Dashboard
- Track total applications over time.
- Filter application activity by month.
- Visualize application status distribution through a pie chart.
- Monitor response rate and offers received.
- Analyze job search progress through graphical reports.

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Tailwind CSS
- ApexCharts
- Browser LocalStorage
- JavaScript ES Modules
- Fetch API
- History API

## 📂 Project Structure

```text
Job-Application-Tracker/
├── fonts/
├── images/
│   └── logo.png
├── pages/
│   ├── analytics.html
│   ├── application.html
│   ├── dashboard.html
│   ├── Interviews.html
│   └── kanbanboard.html
├── src/
│   ├── css/
│   │   ├── analytics.css
│   │   ├── application.css
│   │   ├── dashboard.css
│   │   ├── index.css
│   │   ├── interview.css
│   │   ├── kanbanboard.css
│   │   └── root.css
│   ├── js/
│   │   ├── components/
│   │   │   ├── forms/          # Add application form
│   │   │   │   ├── form.html
│   │   │   │   ├── form.js
│   │   │   │   └── from.css
│   │   │   └── forms2/         # Second form
│   │   │       ├── form2.css
│   │   │       ├── form2.html
│   │   │       └── form2.js
│   │   ├── pages/              # Logic for each page
│   │   │   ├── analytics.js
│   │   │   ├── application.js
│   │   │   ├── dashboard.js
│   │   │   ├── interview.js
│   │   │   └── kaban.js
│   │   ├── service/
│   │   │   └── applicationservice.js   # Saves data in localStorage
│   │   └── router.js           # Switches between pages
│   └── main.js                 # App entry point
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

*Note: Adjust this structure to match the actual repository.*

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
https://github.com/Murlidhar77/Job--Application--Tracker.git
```

2. Navigate to the project directory:

```bash
cd ApplyTrack
```

3. Open the project using VS Code.

4. Run the project using the Live Server extension or another local static development server.

5. Open the provided local URL in your browser.

## 💾 Data Storage

ApplyTrack uses browser LocalStorage to persist application and interview data.

This allows users to retain their information across browser refreshes without requiring a backend database.

Data is stored locally in the browser and is not synchronized across devices.

## 🚀 Future Improvements

- Global application search.
- Advanced filtering and sorting.
- Dark mode.
- User authentication.
- Resume Analyzer.
- Backend integration and cloud data synchronization.

## 🎯 Project Goal

The goal of ApplyTrack is to simplify the job search process by providing job seekers with an organized platform to manage applications, track hiring progress, schedule interviews, and understand their job search performance.

---

**Built with ❤️ using JavaScript and modern frontend technologies.**