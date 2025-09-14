# School Management System - Development Guidelines

This is a School Management System demo built with Next.js, React, and Tailwind CSS.

## Project Overview
- **Frontend**: Next.js 15 with App Router and TypeScript
- **Styling**: Tailwind CSS for responsive design
- **State Management**: React Context API with useReducer
- **Data**: Local state only (no backend integration)

## Architecture Guidelines

### Component Structure
- Keep components reusable and focused on single responsibilities
- Use TypeScript for all components with proper type definitions
- Follow the established folder structure in `src/components/`

### State Management
- All application state is managed through `SchoolContext`
- Use the provided reducer actions for state updates
- Components should use the `useSchool` hook to access state

### Styling Guidelines
- Use Tailwind CSS utility classes consistently
- Follow mobile-first responsive design principles
- Maintain consistent spacing and color schemes
- Use the established design patterns from existing components

### Core Features Implementation
1. **Students Module** ✅ - Fully implemented with registration, search, edit/delete
2. **Teachers Module** ✅ - Fully implemented with subject assignments and class mapping
3. **Classes Module** ✅ - Fully implemented with faculty filtering, editing, and duplication

### Code Standards
- Use functional components with React hooks
- Implement proper error handling and validation
- Follow ESLint rules and maintain type safety
- Use descriptive component and variable names

### Development Workflow
- Run `npm run dev` for development server
- Use `npm run build` to check for compilation issues
- Server runs on http://localhost:3001 (or next available port)
- Application is accessible via VS Code Simple Browser

## Faculty System
The application supports a structured faculty-class hierarchy:
- General, Commercial, Technical, Science, and Art faculties
- Each faculty has specific classes available for student enrollment
- Dynamic class filtering based on selected faculty

## Next Steps
Continue development by implementing the Teachers and Classes modules following the established patterns and architecture.
