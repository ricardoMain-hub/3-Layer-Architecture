import express from "express";
import { getAllUsers, registerUser } from "../controllers/user-controller.js";

const router = express.Router();

router.get("/", getAllUsers);

router.post("/api/user", registerUser);

export default router;
