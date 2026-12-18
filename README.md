# RedConnect — Blood Donation Management System

A full-stack MERN application that connects blood donors, blood banks and admins. People can search for eligible donors and blood banks on a map, and request blood through an admin-approved workflow.

## Features

- **Three roles**, each with its own login: Donors, Blood Banks and Admin
- **Password hashing** with bcrypt for donor and blood bank accounts
- **JWT authentication with role checks** on protected actions: admin actions (approve or reject requests, delete donors and blood banks), blood bank stock updates and donation recording
- **Location search on a map** using Leaflet and OpenStreetMap. Addresses are converted to coordinates (geocoded) with the Nominatim API at registration
- **Donor eligibility filtering** in search results: donors under 18, with major health issues, or who donated within the last 90 days are excluded
- **Record Donation** button on the donor dashboard, which stores the donation date and starts the 90-day wait
- **Blood stock management** for all 8 blood groups by blood banks
- **Blood request workflow**: requests are submitted and the admin approves or rejects them (Pending, Approved, Rejected)
- **Input validation** for email, phone number, password length and age on registration

## Tech Stack

| Part | Technology |
|---|---|
| Frontend | React (Vite), React Router, React-Leaflet |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Security | bcryptjs, JSON Web Tokens (jsonwebtoken) |
| Maps and geocoding | Leaflet, OpenStreetMap, Nominatim |

## Project Structure

```
redconnect/
├── src/                  React frontend
│   ├── pages/            Login, dashboards, search and registration pages
│   └── config.js         Backend URL setting
└── backend/
    ├── config/           Database connection
    ├── middleware/       JWT and role checking (auth.js)
    ├── models/           Donor, BloodBank, Request schemas
    ├── routes/           API routes
    └── utils/            Input validators
```

## Run Locally

You need Node.js and a MongoDB database (a free MongoDB Atlas cluster works).

**1. Backend**

```bash
cd backend
npm install
```

Create `backend/.env` by copying `backend/.env.example` and filling in your values (MongoDB link, JWT secret, admin email and password). Then:

```bash
npm run dev
```

**2. Frontend** (in a second terminal, from the project root)

```bash
npm install
npm run dev
```

Open the address shown in the terminal. For a deployed backend, copy `.env.example` to `.env` and set `VITE_API_URL` to its address.

## Who Can Do What

| Action | Who |
|---|---|
| Register, search donors and blood banks, submit a blood request | Anyone |
| View profile, record a donation | Donor |
| Update blood stock | Blood bank |
| Approve or reject requests, delete donors and blood banks | Admin |

## Known Limitations and Future Work

- The map shows data loaded at search time and does not update live
- Notifications to matching donors when a request is approved
- Deploying the app and adding a live demo link
