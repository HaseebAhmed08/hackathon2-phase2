# Quickstart Guide: Todo Full-Stack Web Application Frontend

## Overview
This guide provides instructions for setting up, developing, and running the Todo application frontend.

## Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager
- Git for version control
- Access to the backend API (assumed to be running)

## Setup Instructions

### 1. Clone and Navigate
```bash
git clone <repository-url>
cd <repository-root>
cd frontend  # Navigate to the frontend directory
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Configuration
Create a `.env.local` file in the frontend directory with the following variables:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000  # Backend API base URL
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000  # Frontend URL for Better Auth
BETTER_AUTH_SECRET=your-secret-key  # Secret for JWT signing (should match backend)
NEXTAUTH_URL=http://localhost:3000  # Frontend URL
```

### 4. Run the Development Server
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

## Project Structure
```
frontend/
├── app/
│   ├── layout.tsx          # Root layout component
│   ├── page.tsx            # Home page
│   ├── login/
│   │   └── page.tsx        # Login page
│   ├── signup/
│   │   └── page.tsx        # Signup page
│   └── dashboard/
│       └── page.tsx        # Main dashboard with task management
├── components/
│   ├── TaskCard.tsx        # Individual task display component
│   ├── TaskForm.tsx        # Task creation/editing form
│   ├── TaskFilters.tsx     # Filtering and sorting controls
│   ├── Navbar.tsx          # Navigation bar component
│   └── ui/                 # Reusable UI components
│       ├── Button.tsx
│       ├── Input.tsx
│       └── Card.tsx
├── lib/
│   ├── api.ts              # Centralized API client with JWT handling
│   └── auth.ts             # Better Auth configuration
├── hooks/
│   └── useAuth.ts          # Authentication state management hook
├── providers/
│   └── AuthProvider.tsx    # Authentication context provider
├── styles/
│   └── globals.css         # Global styles and Tailwind configuration
├── types/
│   └── index.ts            # TypeScript type definitions
├── public/                 # Static assets
└── README.md               # Project documentation
```

## Key Features Implementation

### Authentication
The application uses Better Auth for user authentication:
- Signup and login forms are available at `/signup` and `/login`
- Protected routes are handled by the `AuthProvider`
- JWT tokens are automatically attached to API requests

### Task Management
- View all tasks on the dashboard (`/dashboard`)
- Create new tasks using the task form
- Edit existing tasks by clicking the edit button
- Delete tasks using the delete button
- Toggle task completion status

### Filtering and Sorting
- Filter tasks by status: All, Pending, Completed
- Sort tasks by various criteria (date created, due date, priority)

## API Integration
All backend API calls go through the centralized client in `lib/api.ts`:
- Automatically attaches JWT token in `Authorization: Bearer <token>` header
- Handles 401 Unauthorized responses by redirecting to login
- Implements proper error handling and user feedback

## Development Commands

### Running the Application
```bash
npm run dev  # Starts development server with hot reloading
```

### Building for Production
```bash
npm run build  # Creates optimized production build
npm start      # Runs the production build
```

### Linting and Formatting
```bash
npm run lint        # Checks code for linting errors
npm run lint:fix    # Fixes linting errors automatically
npm run format      # Formats code with Prettier
```

### Testing
```bash
npm run test        # Runs all tests
npm run test:watch  # Runs tests in watch mode
npm run test:coverage  # Runs tests with coverage report
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NEXT_PUBLIC_API_BASE_URL | Backend API base URL | http://localhost:8000 |
| NEXT_PUBLIC_BETTER_AUTH_URL | Frontend URL for Better Auth | http://localhost:3000 |
| BETTER_AUTH_SECRET | Secret for JWT signing | your-secret-key |
| NEXTAUTH_URL | Frontend URL | http://localhost:3000 |

## Troubleshooting

### Common Issues

1. **API requests returning 401 errors**
   - Verify that the JWT token is properly stored and sent with requests
   - Check that the `BETTER_AUTH_SECRET` matches the backend

2. **Authentication not working**
   - Ensure Better Auth is properly configured in `lib/auth.ts`
   - Verify environment variables are set correctly

3. **Styling not applied correctly**
   - Check that Tailwind CSS is properly configured
   - Verify that the global CSS file is imported

4. **Task operations not working**
   - Confirm that API endpoints match the expected format
   - Verify that user IDs are correctly associated with tasks

## Next Steps
1. Implement additional UI enhancements
2. Add more comprehensive error handling
3. Implement offline support if needed
4. Add more advanced filtering and sorting options
5. Implement user preferences and settings