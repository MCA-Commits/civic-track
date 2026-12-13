import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { createIssue, myIssues, exploreIssues, dashboardStats } from "../controllers/issueController.js";
const router = Router();
router.get("/explore", exploreIssues);
router.get("/stats", protect, dashboardStats);
router.post("/", protect, createIssue);
router.get("/mine", protect, myIssues);
export default router;
