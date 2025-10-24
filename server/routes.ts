import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProfileSchema, insertSocialLinkSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get profile
  app.get("/api/profile", async (_req, res) => {
    try {
      const profile = await storage.getProfile();
      if (!profile) {
        return res.status(404).json({ error: "Profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch profile" });
    }
  });

  // Update profile
  app.put("/api/profile", async (req, res) => {
    try {
      const profileData = insertProfileSchema.parse(req.body);
      const profile = await storage.updateProfile(profileData);
      res.json(profile);
    } catch (error) {
      res.status(400).json({ error: "Invalid profile data" });
    }
  });

  // Get all social links
  app.get("/api/social-links", async (_req, res) => {
    try {
      const links = await storage.getSocialLinks();
      res.json(links);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch social links" });
    }
  });

  // Create social link
  app.post("/api/social-links", async (req, res) => {
    try {
      const linkData = insertSocialLinkSchema.parse(req.body);
      const link = await storage.createSocialLink(linkData);
      res.status(201).json(link);
    } catch (error) {
      res.status(400).json({ error: "Invalid social link data" });
    }
  });

  // Update social link
  app.put("/api/social-links/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const linkData = insertSocialLinkSchema.partial().parse(req.body);
      const link = await storage.updateSocialLink(id, linkData);
      if (!link) {
        return res.status(404).json({ error: "Social link not found" });
      }
      res.json(link);
    } catch (error) {
      res.status(400).json({ error: "Invalid social link data" });
    }
  });

  // Delete social link
  app.delete("/api/social-links/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteSocialLink(id);
      if (!deleted) {
        return res.status(404).json({ error: "Social link not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete social link" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
