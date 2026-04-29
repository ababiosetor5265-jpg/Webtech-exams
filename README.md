# ACITY CONNECT

Smart Campus Marketplace and Skill Exchange for Academic City University College.

## Features
- Institutional Auth: Restricted to `@acity.edu.gh` emails.
- Profiles: Manage bio, skills offered, and skills needed.
- Marketplace: Post items for sale or skill exchange requests.
- Interactions: "I'm Interested" alerts for listing owners.
- Admin: Moderate content and view platform activity.

## Getting Started

1. Install Dependencies:
   ```bash
   npm install
   ```

2. Database Setup:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

3. Run Development Server:
   ```bash
   npm run dev
   ```

4. To see result:
  Open browser and type https://localhost.co/3000

5. Access Admin Features:
   Register an account with the email `admin@acity.edu.gh` to automatically receive admin privileges.

## Environment Variables
Create a `.env` file (if not present) with:
```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="your-secret-here"
```
## To verify the fix if error occurs:
   1. Run npx prisma generate to ensure the client is up to date.
   2. Run npm run dev to start the development server.
   3. The error should no longer appear in the browser console.
