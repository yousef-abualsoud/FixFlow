# FixFlow — Maintenance & Repairs Ticket System

A Node.js web application for reporting and tracking community maintenance and repair
issues — leaking pipes, broken heaters, electrical faults, elevator breakdowns — in one
place instead of scattered phone calls, emails, and paper notes.

Built for the **Modern Programming Languages (MPL)** university course by a team of
four students. **Phase 1** delivered the Express + EJS front-end structure with
server-side routing; **Phase 2 (current)** adds HTML forms with GET/POST processing,
server-side validation, sessions and authentication, cookies, and Bootstrap layouts
with responsive navigation. Data is stored temporarily in memory — **Phase 3** will
connect the app to MongoDB with Mongoose models and full database CRUD.

## Features

- Express server with EJS view engine and template inheritance
- Home, About, Services, and Contact pages plus a custom 404 page
- User registration and login with bcrypt password hashing (in-memory user store)
- Sessions with express-session: login state and role, protected routes, logout
- Session-aware navigation (Login/Register vs Dashboard/Logout) and flash messages
- User dashboard and "My submissions" page filtered by the session user
- Ticket CRUD (list, create, view, edit, delete) stored temporarily in memory
- Server-side validation with express-validator; per-field error messages
- Ticket search and filter page using a GET form and `req.query`
- Cookie preference page: light/dark theme cookie + last-visited-page cookie
- Responsive Bootstrap 5 layout with a custom teal theme and dark mode
- Reusable header, navigation, footer, flash, and ticket-table partials

## Tech stack

| Layer | Technology |
| --- | --- |
| Runtime | Node.js |
| Server | Express 4 |
| Templates | EJS |
| Styling | Bootstrap 5 (CDN) + custom CSS |
| Sessions | express-session |
| Cookies | cookie-parser |
| Validation | express-validator |
| Passwords | bcryptjs |
| Config | dotenv |
| Database | Phase 3: MongoDB + Mongoose (not used yet) |

## Requirements

- Node.js 18 or newer
- npm
- Git

## Installation

```bash
git clone https://github.com/yousef-abualsoud/FixFlow.git
cd FixFlow
npm install
```

## Configuration

The app reads `SESSION_SECRET` from the environment. A random secret is generated at
startup if it is not set, but that invalidates sessions on every restart. To set a
stable secret, create a `.env` file (loaded automatically by `dotenv`):

```bash
cp .env.example .env
# then edit .env and set a long random value for SESSION_SECRET
```

`.env` is listed in `.gitignore` — never commit secrets or credentials.

## Running the app

```bash
npm run dev     # nodemon — restarts on file changes
```

or:

```bash
npm start       # plain node — no auto-restart
```

Open [http://localhost:3000](http://localhost:3000). To use another port:

```bash
PORT=3001 npm start
```

No database is required for Phase 2. Tickets and registered users are stored in memory
and reset when the server restarts (register an account, then log in, to try the
protected pages).

## Try it out

1. Open [http://localhost:3000](http://localhost:3000) — the nav shows **Login** and **Register**.
2. Click **Register** and create an account (for example `resident@example.com` / `password123`).
3. Log in — you land on your **Dashboard**, and the nav shows your name and **Logout**.
4. Click **Submit a ticket** to create a maintenance request; it appears under **My submissions**.
5. Use **Search** on the tickets page to filter with a GET form (`/tickets/search?q=leak`).
6. Open **Preferences** to switch to the dark theme (saved in a cookie for 30 days) and
   see the last page you visited.
7. Click **Logout** to destroy the session and return to the login page.

## Pages

| Page | Route | Phase |
| --- | --- | --- |
| Home | `/` | 1 |
| About | `/about` | 1 |
| Services | `/services` | 1 |
| Contact (display-only) | `/contact` | 1 |
| Ticket list | `/tickets` | 2 |
| Ticket detail | `/tickets/:id` | 1 |
| 404 / Error | any unknown URL | 1 |
| Register | `/register` | 2 |
| Login | `/login` | 2 |
| Dashboard | `/dashboard` | 2 |
| Submit / Request ticket | `/tickets/new` | 2 |
| Edit ticket | `/tickets/:id/edit` | 2 |
| My Submissions | `/tickets/mine` | 2 |
| Search / Filter | `/tickets/search` | 2 |
| Cookie Preferences | `/preferences` | 2 |

## Routes

| Route | Method | Page / action |
| --- | --- | --- |
| `/` | GET | Home |
| `/about` | GET | About the project and team |
| `/services` | GET | Maintenance service categories |
| `/contact` | GET | Contact form (display-only) |
| `/register` | GET | Registration form |
| `/register` | POST | Create an account (validated, bcrypt hash) |
| `/login` | GET | Login form |
| `/login` | POST | Verify credentials and create a session |
| `/logout` | POST | Destroy the session and redirect to login |
| `/dashboard` | GET | User dashboard (login required) |
| `/tickets` | GET | All maintenance tickets (newest first) |
| `/tickets/new` | GET | Form to report a new ticket (login required) |
| `/tickets` | POST | Create a ticket from the form (login required) |
| `/tickets/mine` | GET | Tickets submitted by the logged-in user (login required) |
| `/tickets/search` | GET | Search/filter tickets via `req.query` (`q`, `category`, `status`) |
| `/tickets/:id` | GET | Ticket detail page |
| `/tickets/:id/edit` | GET | Form to update a ticket (owner only) |
| `/tickets/:id/edit` | POST | Save ticket updates (owner only) |
| `/tickets/:id/delete` | POST | Delete a ticket (owner only) |
| `/preferences` | GET | Cookie preference page (theme + last visited) |
| `/preferences` | POST | Save the theme cookie (`maxAge` 30 days) |
| any other URL | any | Custom 404 page |

## Project structure

```
FixFlow/
├── app.js                 # Express setup: middleware, session, cookies, view engine,
│                          #   router mounting, flash/theme locals, 404, error handler
├── data/
│   └── store.js           # Temporary in-memory tickets (Phase 3 replaces with MongoDB)
├── middleware/
│   └── auth.js            # requireLogin and requireGuest route guards
├── utils/
│   └── names.js           # capitalizeName and firstName display helpers
├── routes/
│   ├── index.js           # GET / and GET /about
│   ├── services.js        # GET /services
│   ├── tickets.js         # Ticket CRUD, /tickets/mine, /tickets/search
│   ├── auth.js            # Register, login, logout (in-memory users, sessions)
│   ├── dashboard.js       # GET /dashboard (login required)
│   ├── preferences.js     # GET/POST /preferences (theme cookie)
│   └── contact.js         # GET /contact
├── models/                # Reserved for Phase 3 Mongoose models
├── views/                 # EJS pages
│   └── partials/          # header, nav, footer, flash, ticket-table
├── public/
│   ├── css/style.css      # Custom theme + dark theme
│   └── images/logo.svg    # Brand logo
├── .env.example           # Example environment variables
└── package.json
```

## Notes

- Contact form is display-only for now — no submissions are stored (planned for
  a later phase).
- Users and tickets are kept in memory in Phase 2; Phase 3 adds MongoDB models
  (User, Ticket, and more) with Mongoose.
- Unit members and roles are documented on the About page.
