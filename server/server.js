import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import notesRoutes from "./routes/notes.js";

const app = express();
const API_URL = import.meta.env.VITE_API_URL || 5000;

// Connect MongoDB
connectDB();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  })
);
app.use(express.json());

// Routes
app.use("/api/notes", notesRoutes);

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Notes App</title>
      <style>
        body {
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #1a3a1a, #2ecc71, #27ae60);
          color: #fff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh;
          text-align: center;
        }
        h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 8px rgba(0,0,0,0.5);
        }
        p {
          font-size: 1.5rem;
          margin-bottom: 2rem;
          text-shadow: 1px 1px 5px rgba(0,0,0,0.4);
        }
        a {
          text-decoration: none;
          color: #27ae60;
          background: #fff;
          padding: 0.75rem 1.5rem;
          border-radius: 10px;
          font-weight: bold;
          transition: all 0.3s ease;
        }
        a:hover {
          background: #2ecc71;
          color: #fff;
          transform: scale(1.05);
        }
      </style>
    </head>
    <body>
      <h1>Welcome to Notes App</h1>
      <p>Organize your thoughts and ideas efficiently</p>
      <a href="/api/notes">View Notes API</a>
    </body>
    </html>
  `);
});

// Start server
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT} 🚀`)
);
