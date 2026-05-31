import { GoogleGenerativeAI } from "@google/generative-ai";
import "dotenv/config";

// Test script to verify Gemini API key is working
const testGeminiAPI = async () => {
    try {
        console.log("Testing Gemini API...");
        console.log("API Key exists:", process.env.GEMINI_API_KEY ? "✓ Yes" : "✗ No");
        
        if (!process.env.GEMINI_API_KEY) {
            console.error("❌ GEMINI_API_KEY not found in .env file");
            return;
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        
        // Test with gemini-2.5-flash
        console.log("\n📡 Sending test request to Gemini...");
        const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });
        
        const prompt = "Say 'Hello! I am working!' if you can read this.";
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        console.log("\n✅ SUCCESS! Gemini API is working!");
        console.log("📝 Response:", text);
        console.log("\n🎉 Your API key is valid and working correctly!");
        
    } catch (error) {
        console.error("\n❌ ERROR:", error.message);
        
        if (error.message.includes("API_KEY_INVALID")) {
            console.log("\n🔧 Fix: Your API key is invalid. Get a new one from:");
            console.log("   https://aistudio.google.com/app/apikey");
        } else if (error.message.includes("404") || error.message.includes("not found")) {
            console.log("\n🔧 Fix: The model name might be wrong or not available for your API key.");
            console.log("   Try creating a new API key at: https://aistudio.google.com/app/apikey");
        } else if (error.message.includes("PERMISSION_DENIED")) {
            console.log("\n🔧 Fix: Your API key doesn't have permission. Create a new one.");
        } else {
            console.log("\n🔧 Full error details:");
            console.log(error);
        }
    }
};

testGeminiAPI();