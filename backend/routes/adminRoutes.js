import { Router } from "express";
import { protect, adminOnly } from "../middleware/auth.js";
import { listAllIssues, updateIssue } from "../controllers/adminController.js";
const router = Router();
router.use(protect, adminOnly);
router.get("/issues", listAllIssues);
router.patch("/issues/:id", updateIssue);
export default router;
