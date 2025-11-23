import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

function getMedicalResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes("fever") || lowerMessage.includes("temperature")) {
    return "For fever management:\n\n• Monitor your temperature regularly\n• Stay hydrated with plenty of fluids\n• Rest as much as possible\n• Consider over-the-counter fever reducers like acetaminophen or ibuprofen (following package directions)\n• Seek medical attention if fever exceeds 103°F (39.4°C) or lasts more than 3 days\n\nRemember: This is general information. Consult a healthcare provider for personalized advice.";
  }
  
  if (lowerMessage.includes("diet") || lowerMessage.includes("nutrition")) {
    return "For a healthy diet:\n\n• Eat a variety of colorful fruits and vegetables\n• Choose whole grains over refined grains\n• Include lean proteins like fish, poultry, and legumes\n• Limit processed foods and added sugars\n• Stay hydrated with water throughout the day\n• Practice portion control\n\nConsider consulting a registered dietitian for personalized nutrition advice.";
  }
  
  if (lowerMessage.includes("stress") || lowerMessage.includes("anxiety")) {
    return "For stress management:\n\n• Practice deep breathing exercises\n• Try meditation or mindfulness\n• Maintain regular physical activity\n• Ensure adequate sleep (7-9 hours)\n• Connect with friends and family\n• Consider professional counseling if stress is overwhelming\n\nIf you're experiencing severe anxiety or depression, please reach out to a mental health professional.";
  }
  
  if (lowerMessage.includes("pain") || lowerMessage.includes("ache")) {
    return "For pain management:\n\n• Rest the affected area\n• Apply ice for acute injuries (first 48 hours)\n• Use heat for chronic pain or muscle tension\n• Consider over-the-counter pain relievers (following package directions)\n• Gentle stretching and movement when appropriate\n• Maintain good posture\n\nSeek medical attention for severe, persistent, or worsening pain.";
  }
  
  if (lowerMessage.includes("sleep") || lowerMessage.includes("insomnia")) {
    return "For better sleep:\n\n• Maintain a consistent sleep schedule\n• Create a relaxing bedtime routine\n• Keep your bedroom cool, dark, and quiet\n• Avoid screens 1 hour before bed\n• Limit caffeine after 2 PM\n• Exercise regularly, but not close to bedtime\n• Avoid large meals before sleep\n\nIf sleep problems persist, consult a healthcare provider.";
  }
  
  if (lowerMessage.includes("medicine") || lowerMessage.includes("medication")) {
    return "Regarding medications:\n\n• Always follow your healthcare provider's instructions\n• Take medications at the same time each day\n• Don't stop prescribed medications without consulting your doctor\n• Be aware of potential side effects\n• Keep a list of all medications you take\n• Store medications properly\n\nNever take someone else's prescription medication. Always consult a healthcare provider or pharmacist with medication questions.";
  }
  
  return "Thank you for your question. I'm here to provide general health information. For specific medical advice, diagnosis, or treatment, please consult with a qualified healthcare professional.\n\nI can help with general questions about:\n• Common symptoms and their management\n• Healthy lifestyle habits\n• Nutrition and diet\n• Stress management\n• Sleep hygiene\n• General medication information\n\nWhat would you like to know more about?";
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Invalid message" });
      }

      const reply = getMedicalResponse(message);
      res.json({ reply });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ 
        error: "Internal server error",
        reply: "I apologize, but I'm experiencing technical difficulties. Please try again."
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
