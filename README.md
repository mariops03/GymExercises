# GymExercises

Full-stack exercise database where you can browse, search, and manage gym exercises. Admins can create and delete entries, while regular users can explore the catalog with search and filtering. Includes JWT authentication, role-based access control, dark mode, and a responsive Material Design UI.

## Features

| Feature | Description |
|---|---|
| **Random discovery** | Homepage carousel shows 5 random exercises on each visit |
| **Search** | Case-insensitive partial name matching via regex |
| **Exercise details** | Full metadata — level, force, mechanic, equipment, muscles, category, step-by-step instructions |
| **Animated preview** | Hover over a card to swap between start/end position images; toggle auto-rotation on the detail page |
| **Auth** | JWT-based authentication with httpOnly cookies and automatic token refresh |
| **Role-based access** | Admin users can create and delete exercises; protected routes on both frontend and backend |
| **Dark mode** | Theme toggle persisted via cookies |
| **Responsive** | Adapts to mobile with fullscreen dialogs and flexible grid layouts |

## Architecture

```
web/                          → Vue.js frontend (port 3000)
  src/
    components/
      NavBar.vue              Search, theme toggle, user menu
      ExcersiseCard.vue       Card with hover image swap
      ExerciseDetails.vue     Full detail view with animated rotation
    views/
      HomeView.vue            Random exercise carousel
      SearchView.vue          Search results grid
      AddView.vue             Admin exercise creation form
      LoginView.vue           Login form
      SignUpView.vue           Registration with validation
    store/
      exercises.js            Pinia store (persisted) — current exercise + search results
      user.js                 Pinia store (persisted) — auth state
    router/
      index.js                Route guards with role checks

server/                       → Express API (port 3001)
  src/
    routes/
      api.routes.js           Exercise CRUD + filtering endpoints
      auth.routes.js          Signup, login, logout, user/admin checks
    controllers/
      excerciseController.js  Request handling
      authController.js       Auth flow
    services/
      excersisesService.js    Mongoose queries ($sample, $regex, CRUD)
      authService.js          bcrypt hashing, JWT signing
    middleware/
      auth.js                 JWT verification, token refresh, admin role check
    models/
      excersises.models.js    Exercise schema (name, force, level, muscles, instructions...)
      user.models.js          User schema (username, email, password, role)
    config/
      db.js                   MongoDB Atlas connection
```

## API

### Exercise endpoints (`/api/v1`)

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/getExcersises` | All exercises |
| `GET` | `/getExcersise/:id` | By MongoDB ID |
| `GET` | `/getRandomExcersise/:n` | N random exercises (`$sample`) |
| `GET` | `/getExcersiseByName/:name` | Regex search by name |
| `GET` | `/getExcersisesByForce/:force` | Filter by force type |
| `GET` | `/getExcersisesByLevel/:level` | Filter by difficulty |
| `GET` | `/getExcersisesByMechanic/:mechanic` | Filter by mechanic |
| `GET` | `/getExcersisesByEquipment/:equipment` | Filter by equipment |
| `GET` | `/getExcersisesByCategory/:category` | Filter by category |
| `GET` | `/getExcersisesByPrimaryMuscle/:muscle` | Filter by primary muscle |
| `GET` | `/getExcersisesBySecondaryMuscle/:muscle` | Filter by secondary muscle |
| `POST` | `/createExcersise` | Create exercise (admin) |
| `DELETE` | `/deleteExcersise/:id` | Delete exercise (admin) |

### Auth endpoints (`/auth`)

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/signup` | Register new user |
| `POST` | `/login` | Authenticate and set JWT cookie |
| `GET` | `/user` | Get current user (requires auth) |
| `GET` | `/admin` | Verify admin role |
| `POST` | `/logout` | Clear auth cookie |

## Tech stack

| | |
|---|---|
| **Vue 3** | Frontend framework (Options + Composition API) |
| **Vuetify 3** | Material Design component library |
| **Pinia** | State management with persistence plugin |
| **Vue Router** | Client-side routing with auth guards |
| **Express** | REST API framework |
| **MongoDB Atlas** | Cloud database with Mongoose ODM |
| **JWT** | Authentication with httpOnly cookies and auto-refresh |
| **bcrypt** | Password hashing |

## Running it

### Prerequisites

- Node.js
- MongoDB Atlas cluster (or local MongoDB)

### Setup

```bash
# Clone
git clone https://github.com/mariops03/GymExercises.git
cd GymExercises

# Backend
cd server
cp .env.example .env        # Fill in MONGODB_URI and JWT_SECRET
npm install
npm start                    # Runs on port 3001

# Frontend (in a new terminal)
cd web
npm install
npm run serve                # Runs on port 3000
```

### Environment variables

Create `server/.env` with:

```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/
JWT_SECRET=your_secret_here
```

## Exercise data

Exercise images and metadata are sourced from the open-source [`yuhonas/free-exercise-db`](https://github.com/yuhonas/free-exercise-db) dataset, loaded via raw GitHub URLs.
