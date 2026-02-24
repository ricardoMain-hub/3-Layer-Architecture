import express, { Router } from "express";
import morgan from "morgan";
import routes from "./routes/user-route.js";

const app = express();

// Middleware
app.use(express.json());
app.use(morgan("dev"));

// Router
app.use(routes);

export default app;
