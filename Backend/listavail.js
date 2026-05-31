import "dotenv/config";

const listAvailableModels = async () => {
    try {
        console.log("Checking available models for your API key...\n");
        
        const apiKey = process.env.GEMINI_API_KEY;
        
        if (!apiKey) {
            console.error("❌ GEMINI_API_KEY not found in .env");
            return;
        }
        
        // Direct API call to list models
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
        );
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`❌ Error: ${response.status} ${response.statusText}`);
            console.error("Details:", errorText);
            
            if (response.status === 400) {
                console.log("\n🔧 Your API key appears to be invalid.");
                console.log("Create a NEW key at: https://aistudio.google.com/app/apikey");
                console.log("IMPORTANT: Click 'Create API key in new project'");
            }
            return;
        }
        
        const data = await response.json();
        
        if (!data.models || data.models.length === 0) {
            console.log("❌ No models found for this API key");
            console.log("Create a new key at: https://aistudio.google.com/app/apikey");
            return;
        }
        
        console.log("✅ Available models for generateContent:");
        console.log("=========================================\n");
        
        data.models.forEach(model => {
            if (model.supportedGenerationMethods?.includes("generateContent")) {
                console.log(`✓ ${model.name}`);
                console.log(`  Display Name: ${model.displayName}`);
                console.log(`  Description: ${model.description || "N/A"}`);
                console.log("");
            }
        });
        
        console.log("\n📝 Copy one of the model names above (e.g., 'models/gemini-1.5-flash')");
        console.log("   and use it in your gemini.js file");
        
    } catch (error) {
        console.error("❌ Error:", error.message);
        console.log("\n🔧 Troubleshooting:");
        console.log("1. Make sure you have internet connection");
        console.log("2. Create a NEW API key at: https://aistudio.google.com/app/apikey");
        console.log("3. Select 'Create API key in new project'");
        console.log("4. Update your .env file with the new key");
    }
};

listAvailableModels();