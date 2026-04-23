import Article from "../models/Article.js";
import { summarizeWithGemini } from "../services/gemini.service.js";

export const createArticle = async (req, res) => {
  try {
    const article = await Article.create({
      ...req.body,
      createdBy: req.user._id,
    });
    res.status(201).json(article);
  } catch (err) {
    res.status(500).json({ message: "Failed to create article" });
  }
};

export const getArticles = async (req, res) => {
  try {
    const articles = await Article.find().populate("createdBy", "name email");
    res.json(articles);
  } catch {
    res.status(500).json({ message: "Failed to fetch articles" });
  }
};

export const getArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate(
      "createdBy",
      "name email"
    );

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json(article);
  } catch {
    res.status(500).json({ message: "Failed to fetch article" });
  }
};

export const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article)
      return res.status(404).json({ message: "Article not found" });

    if (
      article.createdBy.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const updated = await Article.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(updated);
  } catch {
    res.status(500).json({ message: "Failed to update article" });
  }
};

export const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    // RBAC: Check ownership or Admin status
    if (
      article.createdBy.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Forbidden: You can only delete your own articles" });
    }

    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: "Article deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete article", error: err.message });
  }
};

export const summarizeArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article)
      return res.status(404).json({ message: "Article not found" });

    if (!article.content || article.content.length < 50) {
      return res
        .status(400)
        .json({ message: "Article content too short to summarize" });
    }

    const summary = await summarizeWithGemini(article.content);

    article.summary = summary;
    await article.save();

    res.json({ summary });
  } catch (error) {
    console.error("Summarization error:", error.message);
    res.status(500).json({ message: "Gemini summarization failed" });
  }
};
