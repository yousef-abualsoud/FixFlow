# FixFlow — Maintenance & Repairs Ticket System

A Node.js web application for reporting and tracking community maintenance and repair
issues — leaking pipes, broken heaters, electrical faults, elevator breakdowns — in one
place instead of scattered phone calls, emails, and paper notes.

Built for the **Modern Programming Languages (MPL)** university course by a team of
four students. **Phase 1** delivered the Express + EJS front-end structure with
server-side routing; **Phase 2 (current)** adds MongoDB persistence with full
create / read / update / delete (CRUD) support for maintenance tickets via Mongoose.

## Features

- Express server with EJS view engine and template inheritance
- Home, About, Services, and Contact pages plus a custom 404 page
- Maintenance tickets stored in MongoDB through a Mongoose model
- Ticket CRUD: list, create, view, edit, and delete tickets
- Server-side validation with Mongoose schemas; forms re-render with friendly errors
- Central Express error handler and a "database unavailable" maintenance page
- Ticket status and urgency rendered as color-coded Bootstrap badges
- Reusable header, navigation, and footer partials
- Bootstrap 5 layout with a custom teal theme

## Tech stack

| Layer | Technology |
| --- | --- |
| Runtime | Node.js |
| Server | Express 4 |
| Templates | EJS |
| Styling | Bootstrap 5 (CDN) + custom CSS |
| Database | MongoDB + Mongoose 8 |

## Requirements

- Node.js 18 or newer
- npm
- Git
- MongoDB — either a local **MongoDB Community Server** instance or a free
  **MongoDB Atlas** cluster

## Installation

```bash
git clone https://github.com/yousef-shanableh/FixFlow.git
cd FixFlow
npm install
```

Make sure MongoDB is running. By default the app connects to
`mongodb://127.0.0.1:27017/fixflow`, so a local instance with default settings works
out of the box. To use MongoDB Atlas instead, set `MONGODB_URI` to your cluster's
connection string (see below).

## Configuration

The app reads the `MONGODB_URI` environment variable. The easiest way to set it is a
`.env` file (loaded automatically at startup by `dotenv`):

```bash
cp .env.example .env
# then edit .env if you use MongoDB Atlas or a non-default local instance
```

`.env` is listed in `.gitignore` — never commit real connection strings or credentials.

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

> If MongoDB is not reachable, the site still starts, but ticket pages show a
> friendly "database unavailable" notice instead of crashing.

## Routes

| Route | Method | Page / action |
| --- | --- | --- |
| `/` | GET | Home |
| `/about` | GET | About the project and team |
| `/services` | GET | Maintenance service categories |
| `/contact` | GET | Contact form (display-only) |
| `/tickets` | GET | All maintenance tickets (newest first) |
| `/tickets/new` | GET | Form to report a new ticket |
| `/tickets` | POST | Create a ticket from the form |
| `/tickets/:id` | GET | Ticket detail page |
| `/tickets/:id/edit` | GET | Form to update a ticket |
| `/tickets/:id/edit` | POST | Save ticket updates |
| `/tickets/:id/delete` | POST | Delete a ticket |
| any other URL | any | Custom 404 page |

## Project structure

```
FixFlow/
├── app.js                 # Express setup: middleware, view engine, router mounting,
│                          #   MongoDB connection, 404 catch-all, central error handler
├── routes/
│   ├── index.js           # GET / and GET /about
│   ├── services.js        # GET /services
│   ├── tickets.js         # Ticket CRUD routes backed by MongoDB
│   └── contact.js         # GET /contact
├── models/
│   └── Ticket.js          # Mongoose schema for maintenance tickets
├── views/                 # EJS pages
│   └── partials/          # header, nav, footer
├── public/
│   ├── css/style.css      # Custom theme
│   └── images/logo.svg    # Brand logo
├── .env.example           # Example environment variables
└── package.json
```

## Notes

- Contact form is display-only for now — no submissions are stored (planned for
  a later phase).
- The tickets collection is named `tickets` inside the `fixflow` database (or
  whatever database your `MONGODB_URI` points to).
- Unit members and roles are documented on the About page.
