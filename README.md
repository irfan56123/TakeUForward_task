Interactive Calendar – SWE Internship Assignment
Overview

Interactive Calendar is a modern and responsive web application built using Next.js, TypeScript, and Tailwind CSS. The application allows users to select date ranges and attach notes to specific dates. It demonstrates clean component architecture, reusable hooks, utility functions, and professional UI design.

This project was developed as part of a Software Engineering Internship selection assignment to showcase frontend development skills and best practices.

Features
Calendar Features
Interactive monthly calendar view
Month and year navigation
Date range selection (Start Date – End Date)
Highlighted selected dates
Quick navigation to today's date
Clear selection option
Smooth UI interactions
Notes Features
Add notes for selected dates
Display selected date clearly
Character counter for notes
Save notes functionality
Clean notes panel UI
UI Features
Fully responsive design
Modern card-based layout
Consistent color theme
Image banner header
Smooth hover effects
Professional spacing and typography
Project Structure
interactive-calendar
│
├── src
│   ├── app
│   │   └── page.tsx
│   │
│   ├── components
│   │   ├── calendar
│   │   │   ├── Calendar.tsx
│   │   │   ├── CalendarGrid.tsx
│   │   │   ├── CalendarHeader.tsx
│   │   │   ├── DateCell.tsx
│   │   │   ├── ImageBanner.tsx
│   │   │   └── NavButton.tsx
│   │   │
│   │   └── Notes
│   │       ├── NoteInput.tsx
│   │       └── NotesPanel.tsx
│   │
│   ├── hooks
│   │   └── useCalendar.ts
│   │
│   ├── types
│   │   └── calendar.ts
│   │
│   └── utils
│       └── dateUtils.ts
│
├── .gitignore
├── eslint.config.mjs
├── next-env.d.ts
└── README.md
Architecture Explanation
Components
Calendar.tsx → Main calendar container
CalendarGrid.tsx → Displays calendar days
CalendarHeader.tsx → Month navigation controls
DateCell.tsx → Individual date component
ImageBanner.tsx → Calendar header image
NavButton.tsx → Reusable navigation button
Notes Components
NoteInput.tsx → Note input field
NotesPanel.tsx → Notes display section
Hooks
useCalendar.ts
Custom hook for:
Date selection logic
Range handling
Month navigation
Calendar state management
Utils
dateUtils.ts
Contains helper functions:
Generate calendar days
Date formatting
Range checking
Month calculations
Types
calendar.ts
Contains TypeScript interfaces and types for:
Calendar state
Date ranges
Component props
Technologies Used
Next.js 14 (App Router)
React
TypeScript
Tailwind CSS
date-fns (Date utilities)
ESLint
Installation
1 Clone the repository
git clone https://github.com/yourusername/interactive-calendar.git
2 Go to project directory
cd interactive-calendar
3 Install dependencies
npm install
4 Run development server
npm run dev
5 Open in browser
http://localhost:3000
Key Concepts Demonstrated
Component based architecture
Custom React hooks
Type safety using TypeScript
Clean folder structure
Utility driven development
State management
Reusable UI components
Responsive design principles
Possible Improvements (Future Scope)
Edit and delete notes
Local storage persistence
Database integration
Multiple notes per date
Drag date range selection
Animations using Framer Motion
Dark mode support
Learning Outcomes

Through this project I practiced:

Building scalable React components
Managing complex date logic
Writing reusable hooks
Designing clean UI
Writing maintainable TypeScript code
Structuring production-style projects
Author

Irfan Ahmad
B.Tech Information Technology
Aspiring Software Engineer | Frontend Developer

License

This project is created for educational and assessment purposes.