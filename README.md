# Smart College Bus Tracking System — Full-stack MVP

This repository contains:
- `backend/`: Node.js + Express + MySQL REST API, JWT authentication and role-based access.
- `web/`: React + Vite web application for Admin, Driver and Student.
- `mobile/`: Expo React Native Android application. Drivers can share foreground GPS; students can view the latest bus location.
- `database/schema.sql`: MySQL schema and demo seed instructions.

## Requirements
- Node.js 20 or newer
- MySQL 8
- Git (optional)
- Android phone with Expo Go, or Android Studio emulator
- Postman (optional, for API testing)

## 1. Create the database
Run `database/schema.sql` in MySQL Workbench. It creates the database and tables. Then create the first administrator from the backend folder using `npm run create-admin -- "College Administrator" admin@college.edu "YourStrongPassword123"`. Use the same email and password to sign in.

## 2. Run the backend
```bash
cd backend
cp .env.example .env
```
Edit `.env` with your MySQL credentials and a long random JWT_SECRET. Then:
```bash
npm install
npm run dev
```
API health check: http://localhost:5000/api/health

## 3. Run the web app
In another terminal:
```bash
cd web
npm install
```
Create `web/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Then:
```bash
npm run dev
```
Open the URL printed by Vite (normally http://localhost:5173).

## 4. Run the Android app
In another terminal:
```bash
cd mobile
npm install
```
Edit `mobile/app.json` and set `expo.extra.apiUrl`:
- Android emulator: `http://10.0.2.2:5000/api`
- Physical phone: `http://YOUR_COMPUTER_LAN_IP:5000/api` (phone and computer must be on same Wi-Fi)
Then:
```bash
npx expo start
```
Scan the QR code using Expo Go. For a physical phone, allow location permission. Driver GPS sharing in this MVP runs while the app is open (foreground); it is not a guaranteed background tracking service.

## Roles and workflow
1. Admin signs in and creates routes, buses, drivers and student accounts.
2. Admin assigns a driver and route to a bus; assigns students to a bus.
3. Driver signs in on web or Android and taps **Start location sharing**.
4. Driver's device sends GPS coordinates to the API every few seconds while the app remains open.
5. Student signs in and selects/views their assigned bus location.

## API overview
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET/POST /api/routes`
- `GET/POST/PUT/DELETE /api/buses`
- `GET/POST /api/users` (admin only; create driver/student)
- `GET /api/users` (admin only)
- `GET /api/tracking/bus/:busId/latest`
- `POST /api/tracking/location` (driver only; driver must be assigned to bus)
- `GET /api/tracking/my-bus` (student only)

## Important production checklist
This is a functional educational MVP, not a certified transport/safety system. Before real college use:
- Use HTTPS and a production database with backups.
- Replace the seeded admin password and rotate JWT secrets.
- Add password reset, audit logs, rate limiting, monitoring and stronger validation.
- Obtain clear consent for location sharing; define retention and access policies.
- Use a proper background location task and platform permissions if tracking must continue when the app is closed. Test on real Android devices.
- Configure CORS to allow only your frontend domains.
- Do not commit `.env` files or real student/driver personal information.
