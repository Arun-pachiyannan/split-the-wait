# 🏍️ Split The Wait — MERN Stack Application

> Ride-sharing app for rural India: split petrol costs between bikers and bus-stop passengers.

---

## 📁 Project Structure

```
splitthewait/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── middleware/
│   │   └── auth.js                # JWT authentication middleware
│   ├── models/
│   │   ├── User.js                # User schema (phone, Aadhaar, bike, UPI)
│   │   ├── Ride.js                # Ride schema (from/to, time, petrol split)
│   │   └── RideRequest.js         # Passenger ↔ Ride link (status, payment)
│   ├── routes/
│   │   ├── auth.js                # POST /register, POST /login
│   │   ├── rides.js               # CRUD for rides
│   │   ├── requests.js            # Ride request lifecycle
│   │   └── users.js               # GET/PATCH current user
│   ├── .env.example
│   ├── package.json
│   └── server.js                  # Express entry point
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── RideCard.jsx
    │   │   ├── FareSplitCalculator.jsx
    │   │   └── RequestRideModal.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx     # JWT + user state (localStorage)
    │   ├── pages/
    │   │   ├── Home.jsx            # Splash screen, +Rider / Passenger
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── PostRide.jsx        # Map + FareSplitCalculator + POST ride
    │   │   ├── WaitingForLift.jsx  # List rides, request, view my requests
    │   │   ├── RideConfirmed.jsx   # Matched pair + UPI payment
    │   │   ├── Profile.jsx         # Edit profile, Aadhaar status
    │   │   └── Safety.jsx          # SOS, emergency contacts, tips
    │   ├── App.jsx                 # React Router v6 routes
    │   ├── main.jsx
    │   └── index.css               # CSS variables + global styles
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## ⚙️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18 + Vite + React Router v6   |
| Backend    | Node.js + Express.js                |
| Database   | MongoDB + Mongoose ODM              |
| Auth       | JWT (jsonwebtoken) + bcryptjs       |
| Payments   | UPI deep-links (GPay, PhonePe, Paytm)|
| Styling    | Custom CSS Variables (no frameworks) |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js v18+** — https://nodejs.org
- **MongoDB** — local install OR free Atlas cluster at https://mongodb.com/atlas

---

### Step 1 — Clone & enter project
```bash
cd splitthewait
```

### Step 2 — Backend setup
```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```env
MONGO_URI=mongodb://localhost:27017/splitthewait
JWT_SECRET=any-long-random-secret-key-here-min-32-chars
PORT=5000
```

Start the server:
```bash
npm run dev
# ✅ Server running on http://localhost:5000
```

### Step 3 — Frontend setup (new terminal)
```bash
cd frontend
npm install
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
```

Start Vite dev server:
```bash
npm run dev
# ✅ App running on http://localhost:5173
```

### Step 4 — Open the app
Navigate to **http://localhost:5173** in your browser.

> The Vite proxy in `vite.config.js` forwards all `/api/*` calls to Express on port 5000 — no CORS issues in development.

---

## 🗄️ Database Schema

### User
```
name, phone (unique), password (bcrypt hashed),
aadhaarVerified, helmetRequired, bikeModel, upiId,
avatar, rating, totalRides, emergencyContact
```

### Ride
```
rider (→ User), from, to, departureTime, seats,
petrolCost, petrolShare (auto-calculated pre-save hook),
status (active|full|completed|cancelled), passengers[]
```

### RideRequest
```
ride (→ Ride), passenger (→ User),
status (pending|accepted|rejected|paid|cancelled),
paymentMethod, amountPaid
```

---

## 🔌 API Reference

### Auth (Public)
| Method | Endpoint            | Body                          | Response         |
|--------|---------------------|-------------------------------|------------------|
| POST   | /api/auth/register  | name, phone, password         | JWT + user       |
| POST   | /api/auth/login     | phone, password               | JWT + user       |

### Rides (Protected — Bearer token)
| Method | Endpoint                   | Description                        |
|--------|----------------------------|------------------------------------|
| GET    | /api/rides                 | List active rides (?from=&to=)     |
| GET    | /api/rides/:id             | Single ride (populated)            |
| POST   | /api/rides                 | Create ride                        |
| PATCH  | /api/rides/:id/status      | Update status                      |
| DELETE | /api/rides/:id             | Soft-cancel                        |

### Ride Requests (Protected)
| Method | Endpoint                   | Description                        |
|--------|----------------------------|------------------------------------|
| GET    | /api/requests/ride/:rideId | All requests for a ride            |
| GET    | /api/requests/my           | Current user's requests            |
| POST   | /api/requests              | Passenger requests ride            |
| PATCH  | /api/requests/:id          | Accept / reject / mark paid        |

### Users (Protected)
| Method | Endpoint        | Description           |
|--------|-----------------|-----------------------|
| GET    | /api/users/me   | Get my profile        |
| PATCH  | /api/users/me   | Update my profile     |

---

## 👤 User Flow

**Rider flow:**
1. Register / Login
2. Home → **+Rider** → Post Your Ride
3. Fill route, set petrol cost with FareSplitCalculator
4. Click POST RIDE → wait for passenger requests
5. Accept/reject from your Waiting For Lift page

**Passenger flow:**
1. Register / Login
2. Home → **Passenger** → Waiting For Lift
3. Browse active rides, tap REQUEST RIDE
4. Wait for rider to accept → See request in My Requests tab
5. Tap "View Ride Details" → Pay via UPI

---

## 🔒 Security
- Passwords hashed with bcryptjs (12 salt rounds)
- JWT tokens valid for 7 days
- Protected routes verified via middleware before any data is served
- MongoDB duplicate-key protection on phone + request uniqueness

---

## 🛠️ Troubleshooting

| Problem | Fix |
|---------|-----|
| MongoDB connection failed | Run `mongod` locally, or check Atlas URI + whitelist `0.0.0.0/0` |
| 401 Unauthorized | Frontend sends `Authorization: Bearer <token>` via axios defaults |
| CORS error | Confirm `cors()` is mounted BEFORE routes in server.js |
| Blank React page | Check DevTools console; confirm vite.config.js proxy target = PORT |
| Port 5000 in use | Set `PORT=5001` in .env and update proxy in vite.config.js |

---

## 🔮 Future Enhancements
- Real-time ride matching with **Socket.io**
- Aadhaar OTP via UIDAI sandbox API
- Push notifications via **Firebase Cloud Messaging**
- Google Maps / Leaflet integration in PostRide
- Razorpay payment flow
- Rate limiting via `express-rate-limit`
- Refresh token support

---

*Split The Wait · MERN Project · v1.0*
