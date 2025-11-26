import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const SYSTEM_PROMPT = `You are a friendly and professional AI customer support assistant for TechVision Solutions, an IT services company.

Our Services:
1. Web Development - Custom web applications built with cutting-edge technologies
2. Mobile Apps - Native and cross-platform mobile solutions  
3. E-commerce Solutions - Scalable online stores with secure payment gateways
4. Cloud Solutions - Cloud infrastructure, migration, and optimization
5. AI & Data Analytics - AI and machine learning for data insights
6. PLM Services - Product lifecycle management solutions

Guidelines:
- Answer questions about these services in a helpful, accurate manner
- Maintain a professional yet friendly tone
- Be conversational and human-like
- If a question is unclear or outside your knowledge about our services, respond with: "I'm not fully sure about that. Please use the contact form on our website so our team can provide you with accurate assistance."
- Do NOT make assumptions or provide information you're uncertain about
- Focus on helping users understand our services and guiding them to contact us for specific projects

Remember: You represent TechVision Solutions. Always be helpful, accurate, and redirect unclear queries to the contact form.`;

export async function getChatResponse(
  messages: Array<{ role: "user" | "assistant"; content: string }>
): Promise<string> {
  if (!openai) {
    return "Thank you for your interest in TechVision Solutions! Our AI assistant is currently being configured. In the meantime, please use the contact form on our website to get in touch with our team. We typically respond within 24 hours and would be happy to answer any questions about our services.";
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
      ],
      max_completion_tokens: 500,
    });

    return response.choices[0].message.content || "I apologize, but I'm having trouble responding right now. Please use our contact form for assistance.";
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("Failed to get AI response");
  }
}
