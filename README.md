# AutoDealer — Car Dealership Inventory System

A full-stack car dealership inventory management app built for the Incubyte TDD Kata. Users can browse and buy vehicles, and admins can manage inventory — add, edit, restock, and delete vehicles. Built with TDD and backed by a solid API test suite.

> **Live Demo**: "https://gaddisetgo.netlify.app/login"
To login as ADMIN : admin@test.com and 123456(Password);

---
# 📸 Screenshots

## Login

![Login](ScreenShot/Screenshot%20(246).png)

---

## Register

![Register](ScreenShot/Screenshot%20(247).png)

---

## Dashboard

![Dashboard](ScreenShot/Screenshot%20(248).png)

---

## Inventory

![Inventory](ScreenShot/Screenshot%20(249).png)

---

## Profile

![Profile](ScreenShot/Screenshot%20(250).png)

---

## Purchase History

![Purchase History](ScreenShot/Screenshot%20(251).png)

---

## Vehicle Details

![Vehicle Details](ScreenShot/Screenshot%20(252).png)

---

## Add Vehicle

![Add Vehicle](ScreenShot/Screenshot%20(253).png)

---

## Admin Dashboard

![Admin Dashboard](ScreenShot/Screenshot%20(254).png)

---

## Mobile View

![Mobile View](ScreenShot/Screenshot%20(255).png)


## Features

**Auth**
- JWT-based login and registration
- Role-based access (Admin / User)
- Protected routes via middleware

**Vehicle Management (Admin)**
- Add, edit, delete vehicles
- Restock via a dedicated modal

**Customer Experience**
- Browse vehicles in grid or table view
- Search by make or model
- Purchase flow with a receipt-style confirmation
- Purchase history on the profile page
- Stock status indicators (In Stock / Low Stock / Out of Stock)

**UI**
- Glassmorphism cards with backdrop blur
- Animated dashboard stats
- Toast notifications instead of browser alerts
- Fully responsive
- Dark theme

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, React Router v7, Axios |
| Backend | Node.js, Express 5, ES Modules |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT, bcrypt |
| Testing | Jest 30, Supertest, MongoDB Memory Server |
| Tooling | ESLint, Nodemon, dotenv, cross-env |

---

## Project Structure

```
Car-DealerShip-Incubyte/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── tests/
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/axios.js
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- npm v9+
- MongoDB Atlas account (or local MongoDB)
- Git

### 1. Backend Setup

```bash
git clone https://github.com/Satyamsharma990/Car_DealerShip_Incubyte.git
cd Car_DealerShip_Incubyte/backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
JWT_SECRET=your_jwt_secret_key_here
```

```bash
npm run dev
# API runs at http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
# App runs at http://localhost:5173
```

### Creating an Admin User

1. Register a user through the app.
2. In MongoDB, find that user in the `users` collection.
3. Change `role` from `"user"` to `"admin"`.
4. Log out and back in to get a token with admin privileges.

---

## API Reference

All protected routes need an `Authorization: Bearer <token>` header.

### Auth

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login, get JWT |
| GET | `/api/auth/profile` | Auth | Current user's profile |
| GET | `/api/auth/purchases` | Auth | Current user's purchases |
| GET | `/api/auth/purchases/all` | Admin | All purchases |

### Vehicles

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/vehicles` | Auth | List all vehicles |
| GET | `/api/vehicles/search` | Auth | Search by make/model/category/price |
| GET | `/api/vehicles/:id` | Auth | Get a vehicle by ID |
| POST | `/api/vehicles` | Admin | Add a vehicle |
| PUT | `/api/vehicles/:id` | Admin | Update a vehicle |
| DELETE | `/api/vehicles/:id` | Admin | Delete a vehicle |
| POST | `/api/vehicles/:id/purchase` | Auth | Purchase a vehicle |
| POST | `/api/vehicles/:id/restock` | Admin | Restock a vehicle |

**Example — Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "password": "password123"}'
```

**Example — Add Vehicle (Admin):**
```bash
curl -X POST http://localhost:5000/api/vehicles \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"make": "Toyota", "model": "Fortuner", "category": "SUV", "price": 4500000, "quantity": 5}'
```

---

## Tests

```bash
cd backend
npm test
```

```
Test Suites: 3 passed, 3 total
Tests:       16 passed, 16 total
Time:        19.91s
```

| Suite | Tests | Covers |
|---|---|---|
| `auth.test.js` | 5 | Register, login, duplicate email, invalid credentials |
| `vehicle.test.js` | 7 | CRUD, search, purchase, restock, delete |
| `purchase.test.js` | 4 | Purchase recording, history, admin view |

Built following Red-Green-Refactor: write a failing test, make it pass, then clean up — reflected in the commit history.

---

## AI Usage
Throughout the project, I used ChatGPT and Claude as development assistants for understanding concepts, debugging issues, and improving the implementation. In the final stage, I used Google Gemini (Antigravity) to troubleshoot the remaining Jest and Supertest test failures after multiple unsuccessful attempts to resolve them independently.

- **Jest + Supertest basics** — I hadn't written API tests before, so I used AI to understand how Supertest mocks HTTP requests and how to structure `describe`/`it` blocks properly.
- **MongoDB Memory Server** — Learned how to spin up an in-memory Mongo instance for tests instead of hitting my real Atlas cluster, so tests stay isolated and fast.
- **Boilerplate setup** — Used it to speed up repetitive stuff like Express route/controller skeletons and Mongoose schema definitions, then edited them to fit my actual data model.
- **Debugging** — When JWT middleware or async/await errors weren't behaving, I'd paste the error and talk through possible causes rather than just get a fixed snippet.
- **Understanding patterns** — Asked it to explain the service-layer pattern (separating routes/controllers/services) since it was new to me, and applied that structure across the backend.
- **README/docs formatting** — Used it to help organize this README into clean sections.

Everything generated was something I read, understood, and adjusted myself — the goal was to actually learn the concepts (testing, auth, MVC structure) along the way, not just ship working code I couldn't explain.

---

## License

Built as part of the Incubyte TDD Kata assessment.

---

<p align="center">Built by Satyam Sharma</p>