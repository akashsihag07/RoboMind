import { GoogleGenerativeAI } from "@google/generative-ai";
import "dotenv/config";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const getGeminiAPIResponse = async (message) => {
    try {
        // Use gemini-2.5-flash - fast and free
        const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });

        const result = await model.generateContent(message);
        const response = result.response;
        const text = response.text();
        
        if (!text) {
            console.error("Empty response from Gemini API");
            throw new Error("Empty response from Gemini API");
        }
        
        return text;
    } catch (err) {
        console.error("Error in getGeminiAPIResponse:", err);
        throw err; // Re-throw the error so it can be caught in the route handler
    }
};

export default getGeminiAPIResponse;