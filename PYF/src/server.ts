import express from "express";
import { DataController } from "./controllers/DataController";

// Initialize express
const app = express();

// Middleware
app.use(express.json());

// Controller initialization
const dataController = new DataController();

// RoutesS
app.post("/process", dataController.processData);

// Server configuration and startup
const PORT = 3000;

app.listen(PORT, () => {
  console.clear();
  console.log("=================================");
  console.log(`🚀 Server running on port ${PORT}`);
  console.log("Waiting for requests...");
  console.log("Press Ctrl+C to stop the server");
  console.log("=================================");
});

// Handle graceful shutdown
process.on("SIGINT", () => {
  console.log("\nShutting down server...");
  process.exit(0);
});
