import express from "express";
import { protectRoute, trackActivity, authorizeRoles } from "../middleware/auth.middleware.js";
import { getAllCallersStats } from "../controllers/callersStats.controller.js";

const router = express.Router();

// Admin and moderator can see all caller stats
router.get("/", protectRoute, trackActivity, authorizeRoles("admin", "moderator"), getAllCallersStats);

export default router;
