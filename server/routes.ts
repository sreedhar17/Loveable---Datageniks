import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema, chatRequestSchema } from "@shared/schema";
import { getChatResponse } from "./openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.json({ success: true, submission });
    } catch (error: any) {
      res.status(400).json({ 
        success: false, 
        error: error.message || "Invalid contact form data" 
      });
    }
  });

  // Get all contact submissions (optional - for admin view)
  app.get("/api/contact", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json({ success: true, submissions });
    } catch (error: any) {
      res.status(500).json({ 
        success: false, 
        error: error.message || "Failed to fetch submissions" 
      });
    }
  });

  // Chat with AI assistant
  app.post("/api/chat", async (req, res) => {
    try {
      // Validate request with Zod schema
      const { sessionId, messages } = chatRequestSchema.parse(req.body);

      // Get AI response
      const aiResponse = await getChatResponse(messages);

      // Store user message
      const userMessage = messages[messages.length - 1];
      if (userMessage.role === "user") {
        await storage.createChatMessage({
          role: "user",
          content: userMessage.content,
          sessionId,
        });
      }

      // Store assistant message
      await storage.createChatMessage({
        role: "assistant",
        content: aiResponse,
        sessionId,
      });

      res.json({ 
        success: true, 
        message: aiResponse 
      });
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ 
        success: false, 
        error: "Failed to process chat message",
        message: "I'm having trouble responding right now. Please use our contact form for assistance."
      });
    }
  });

  // Get chat history for a session
  app.get("/api/chat/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const messages = await storage.getChatMessagesBySession(sessionId);
      res.json({ success: true, messages });
    } catch (error: any) {
      res.status(500).json({ 
        success: false, 
        error: error.message || "Failed to fetch chat history" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
