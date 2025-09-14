# School Management System Demo

A modern School Management System built with **Next.js**, **React**, and **Tailwind CSS**. This demo application provides a clean admin dashboard for managing students, teachers, and classes with all data stored in local state.

## 🎯 Features

### ✅ Implemented
- **Admin Dashboard Layout** - Clean sidebar navigation with main content area
- **Students Module** - Complete student management system
  - Auto-generated matricule (STU001, STU002, etc.)
  - Dynamic class selection based on faculty
  - Searchable student table
  - Edit/delete functionality
  - Faculty-based class filtering

### 🚧 Coming Soon
- **Teachers Module** - Teacher registration with subject assignments
- **Classes Module** - Class management with faculty filtering

## 🏗️ Architecture

- **Frontend**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **State Management**: React useReducer with Context API
- **TypeScript**: Full type safety
- **Data**: Local state (no backend required)

## 🏫 Faculty Structure

The system supports 5 faculties with their respective classes:

- **General**: Form 1-3
- **Commercial**: Form 1-5 Commercial, Lower/Upper Sixth Commercial  
- **Technical**: Form 1-5 Technical, Lower/Upper Sixth Technical
- **Science**: Form 4-5 Science, Lower/Upper Sixth Science
- **Art**: Form 4-5 Art, Lower/Upper Sixth Art

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) (or the port shown in terminal)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
├── components/            # React components
│   ├── Sidebar.tsx       # Navigation sidebar
│   ├── StudentForm.tsx   # Student registration form
│   ├── StudentTable.tsx  # Student list with search
│   └── StudentsModule.tsx # Students page component
├── context/              # React Context for state management
│   └── SchoolContext.tsx # Global app state
└── types/               # TypeScript type definitions
    └── index.ts         # Shared types and constants
```

## 🎨 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: React Context + useReducer
- **Linting**: ESLint
- **Build Tool**: Turbopack

## 📝 Usage

1. **Navigate Modules**: Use the sidebar to switch between Students, Teachers, and Classes
2. **Add Students**: Fill out the registration form with auto-generated matricule
3. **Search & Filter**: Use the search bar to find specific students
4. **Edit Students**: Click "Edit" in the table to modify student information
5. **Faculty System**: Classes automatically filter based on selected faculty

## 🛠️ Development Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Type checking
npm run type-check

# Linting
npm run lint

# Start production server
npm start
```

## 📋 Future Enhancements

- **Teachers Module**: Subject assignments and class-subject mapping
- **Classes Module**: Class management with student lists
- **Data Persistence**: Local storage or database integration
- **Reports**: Generate student and class reports
- **Authentication**: User roles and permissions

## 📄 License

This project is for educational demonstration purposes.
