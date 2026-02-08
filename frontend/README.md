# Todo Application Frontend

This is the frontend for the Todo Full-Stack Web Application, built with Next.js 16+, TypeScript, and Tailwind CSS.

## Features

- User authentication (signup/login/logout)
- Task management (create, read, update, delete)
- Task completion toggling
- Filtering (all, pending, completed)
- Sorting options
- Responsive design for mobile, tablet, and desktop
- Clean, modern UI

## Tech Stack

- Next.js 16+ with App Router
- TypeScript
- Tailwind CSS
- Better Auth for authentication
- React Server and Client Components

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager
- Access to the backend API

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-root>/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Environment Configuration:
   Create a `.env.local` file in the frontend directory with the following variables:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000  # Backend API base URL
   NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000  # Frontend URL for Better Auth
   BETTER_AUTH_SECRET=your-secret-key  # Secret for JWT signing (should match backend)
   NEXTAUTH_URL=http://localhost:3000  # Frontend URL
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

The application will be available at `http://localhost:3000`.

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

## Scripts

- `npm run dev` - Starts development server with hot reloading
- `npm run build` - Creates optimized production build
- `npm start` - Runs the production build
- `npm run lint` - Checks code for linting errors
- `npm run test` - Runs all tests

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