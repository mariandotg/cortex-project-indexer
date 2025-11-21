// scripts/check-api.ts

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

async function testGeminiAPI() {
  try {
    console.log("🔄 Initializing Gemini API...\n");

    // Initialize the model
    const model = new ChatGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_API_KEY,
      model: "gemini-2.5-flash",
      temperature: 0.7,
    });

    console.log("✅ Model initialized successfully\n");
    console.log("📤 Sending test prompt...\n");

    // Test with a simple prompt
    // @ts-ignore
    const response = await model.invoke("Hello! Please respond with a short greeting.");


    console.log("📥 Response received:\n");
    console.log("─".repeat(50));
    console.log(response.content);
    console.log("─".repeat(50));
    console.log("\n✅ Gemini API is working correctly!");

  } catch (error) {
    console.error("❌ Error testing Gemini API:");
    if (error instanceof Error) {
      console.error(`Message: ${error.message}`);
      console.error(`Stack: ${error.stack}`);
    } else {
      console.error(error);
    }
    process.exit(1);
  }
}

// Run the test
testGeminiAPI();