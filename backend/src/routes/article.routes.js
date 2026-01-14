import express from "express";
import {
  createArticle,
  getArticles,
  getArticle,
  updateArticle,
  deleteArticle,
  summarizeArticle,
} from "../controllers/article.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";

const router = express.Router();

router.post("/", protect, createArticle);
router.get("/", protect, getArticles);
router.get("/:id", protect, getArticle);
router.put("/:id", protect, updateArticle);
router.delete("/:id", protect, authorize("admin"), deleteArticle);
router.post("/:id/summarize", protect, summarizeArticle);

export default router;
