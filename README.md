# FixFlow

601316 Modern Programming Language course project: a maintenance and repairs ticket system.

## Member 4 — Tickets (Phase 2)

The Tickets section supports:
- Listing all maintenance tickets.
- Creating a ticket.
- Viewing ticket details.
- Editing a ticket.
- Deleting a ticket.
- Saving ticket records in MongoDB through Mongoose.

## Run locally

1. Install Node.js and MongoDB Community Server, or create a MongoDB Atlas database.
2. Open this folder (the one containing `package.json`) in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start MongoDB locally. The default connection is:

   `mongodb://127.0.0.1:27017/fixflow`

   For MongoDB Atlas, set `MONGODB_URI` to your connection string in the environment. Do not commit passwords or real connection strings.
5. Start the app:

   ```bash
   npm start
   ```

6. Open `http://localhost:3000/tickets`.

The `.env.example` file shows the local MongoDB URI format. Copy it to `.env` only if you use a dotenv loader (the current app reads `MONGODB_URI` from the environment directly).
