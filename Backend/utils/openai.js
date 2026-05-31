import "dotenv/config";

const getOpenAIAPIResponse = async(message) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{
                role: "user",
                content: message
            }]
        })
    };

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", options);
        const data = await response.json();
        
        // Check if there's an error in the response
        if (data.error) {
            console.error("OpenAI API Error:", data.error);
            throw new Error(data.error.message || "OpenAI API request failed");
        }
        
        // Check if choices exist
        if (!data.choices || !data.choices[0] || !data.choices[0].message) {
            console.error("Unexpected API response:", data);
            throw new Error("Invalid response from OpenAI API");
        }
        
        return data.choices[0].message.content;
    } catch(err) {
        console.error("Error in getOpenAIAPIResponse:", err);
        throw err; // Re-throw the error so it can be caught in the route handler
    }
}

export default getOpenAIAPIResponse;