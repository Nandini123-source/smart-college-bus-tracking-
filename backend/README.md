# Backend setup

1. Copy `.env.example` to `.env` and configure MySQL credentials plus a random JWT secret of at least 32 characters.
2. Run `npm install`.
3. Execute `../database/schema.sql` in MySQL Workbench.
4. Create an administrator:
   `npm run create-admin -- "College Administrator" admin@college.edu "YourStrongPassword123"`
5. Start development server: `npm run dev`.

The first admin can create driver/student accounts, routes and buses from the web dashboard.
