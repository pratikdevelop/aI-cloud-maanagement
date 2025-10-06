
import { GoogleGenAI } from "@google/genai";

const MOCK_ENABLED = !process.env.API_KEY;

/**
 * Mock function for development and when API key is not available.
 */
const getMockResponse = async (prompt: string): Promise<string> => {
  console.log(`Sending prompt to mock Gemini: "${prompt}"`);
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 500));
  const lowerCasePrompt = prompt.toLowerCase();
  
  if (lowerCasePrompt.includes("running vms in aws")) {
    return "You have 3 running EC2 instances in AWS `us-east-1` that cost more than $100/month:\n- **prod-web-01** (t3.large) - $120.50/month\n- **prod-db-01** (r5.large) - $185.20/month\n- **dev-bastion-01** (t3.medium) - $105.00/month";
  } else if (lowerCasePrompt.includes("gcp cost") || lowerCasePrompt.includes("gcp spending")) {
    return "Your total GCP cost for this month is **$3,785.12**. The highest spending services are:\n1.  **BigQuery**: $1,450.12\n2.  **Compute Engine**: $1,312.88\n3.  **Cloud Storage**: $650.45";
  } else if (lowerCasePrompt.includes("idle resources") || lowerCasePrompt.includes("cost saving")) {
    return "I've identified 2 idle resources that could be shut down to save costs:\n- **Azure VM**: `staging-web-vm` (last used 7 days ago, potential savings: ~$70/month)\n- **AWS RDS Instance**: `dev-database-clone` (CPU utilization < 1% for 14 days, potential savings: ~$95/month)";
  } else if (lowerCasePrompt.includes("hello") || lowerCasePrompt.includes("hi")) {
    return "Hello! I am Nimbus, your AI cloud assistant. How can I help you manage your infrastructure today?";
  } else {
    return "I am an AI assistant for your cloud infrastructure. You can ask me about your resources, costs, and security. For example: 'Show me all running VMs in AWS that cost more than $100/month' or 'What is my GCP cost this month?'";
  }
};

/**
 * Calls the Gemini API to get information about cloud resources.
 * Falls back to a mock implementation if the API key is not set.
 * 
 * @param prompt The user's query about their cloud infrastructure.
 * @returns A promise that resolves to a string containing the AI's response.
 */
export const getCloudResourceInfo = async (prompt: string): Promise<string> => {
  if (MOCK_ENABLED) {
    return getMockResponse(prompt);
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
    
    // A more detailed system instruction for better, more contextual responses.
    const systemInstruction = `You are Nimbus, an expert AI assistant for managing cloud infrastructure across AWS, Azure, and GCP. 
      You are integrated into a dashboard that provides the user with metrics, resource lists, cost optimizations, and security alerts.
      When a user asks a question, assume they are asking about the resources visible in their dashboard.
      Provide concise, accurate, and helpful information. Use markdown for formatting, especially for lists and to highlight key terms.
      Do not invent specific data if you don't have access to it. Instead, explain what you can do and provide example questions based on the user's query.
      Keep your tone professional but friendly.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Sorry, I'm having trouble connecting to the AI model right now. Please check your connection or API key and try again later.";
  }
};