"use strict";
// scripts/check-api.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const google_genai_1 = require("@langchain/google-genai");
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables
dotenv_1.default.config();
async function testGeminiAPI() {
    try {
        console.log("🔄 Initializing Gemini API...\n");
        // Initialize the model
        const model = new google_genai_1.ChatGoogleGenerativeAI({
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
    }
    catch (error) {
        console.error("❌ Error testing Gemini API:");
        if (error instanceof Error) {
            console.error(`Message: ${error.message}`);
            console.error(`Stack: ${error.stack}`);
        }
        else {
            console.error(error);
        }
        process.exit(1);
    }
}
// Run the test
testGeminiAPI();
