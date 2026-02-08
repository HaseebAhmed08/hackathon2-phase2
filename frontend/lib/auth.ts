// frontend/lib/auth.ts
// Better Auth configuration

import { createAuth } from 'better-auth';

// Initialize Better Auth client
const auth = createAuth({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || 'http://localhost:3000',
  fetchOptions: {
    // Additional fetch options if needed
  },
  plugins: [
    // Add any plugins if needed
  ],
});

export default auth;