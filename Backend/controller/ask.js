
const OpenAI = require("openai");

// Configure the client for OpenRouter
const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1", // Standard OpenRouter endpoint
    apiKey: process.env.OPENROUTER_CURRENT_API,
});

const askToAi = async (req, res) => {
    try {
        const { prompt, targetLang = "English" } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: "Prompt is required" });
        }

        // 2. AI Request
        const completion = await openai.chat.completions.create({
            model: "deepseek/deepseek-chat", // OpenRouter model string format
            messages: [
                {
                    role: "system",
                    content: `You are a helpful assistant. Provide your answer in a structured Markdown format. Your entire response must be written in ${targetLang}.`
                },
                {
                    role: "user",
                    content: prompt,
                }
            ],
            temperature: 0.7,
        });

        const responseText = completion.choices[0]?.message?.content;

        if (!responseText) {
            throw new Error("Empty response from AI");
        }

        res.status(200).json({ 
            success: true,
            text: responseText 
        });

    } catch (error) {
        console.error("AI API Error:", error.message);
        
        // Handle OpenRouter/OpenAI specific errors
        const statusCode = error.status || 500;
        let errorMessage = error.message || "Failed to fetch AI response";

        if (statusCode === 401) {
            errorMessage = "API Authentication Failed: Check your Key.";
        } else if (statusCode === 429) {
            errorMessage = "Rate limit reached or insufficient credits.";
        }

        res.status(statusCode).json({ error: errorMessage });
    }


};

module.exports = askToAi;

// const OpenAI = require("openai");
// const OpenRouter = require('@openrouter/sdk'); 

// // Move this to your main entry file (e.g., app.js or server.js): 
// // require('dotenv').config();

// const openrouter = new OpenRouter({
//     baseURL: 'https://api.deepseek.com',
//     apiKey: process.env.OPENROUTER_CURRENT_API, // Use environment variables!
// });

// const askToAi = async (req, res) => {
//     try {
//         const { prompt, targetLang = "English" } = req.body;

//         // 1. Validation
//         if (!prompt) {
//             return res.status(400).json({ error: "Prompt is required" });
//         }

//         // 2. AI Request
// const stream = await openrouter.chat.send({
//   model: "openai/gpt-5.2-codex",

//             messages: [
//                 {
//                     role: "system",
//                     content: `You are a helpful assistant. Provide your answer in a structured Markdown format. Your entire response must be written in ${targetLang}.`
//                 },
//                 {
//                     role: "user",
//                     content: prompt,
//                 }
//             ],
//             model: "deepseek-chat",
//             // Optional: add 'temperature' for creativity control
//             temperature: 0.7, 
//         });

//         const responseText = completion.choices[0]?.message?.content;

//         if (!responseText) {
//             throw new Error("Empty response from AI");
//         }

//         // 3. Success Response
//         res.status(200).json({ 
//             success: true,
//             text: responseText 
//         });

//     } catch (error) {
//         // Detailed logging for GIET project debugging
//         console.error("DeepSeek API Error:", error.message);
        
//         // Handle specific API status codes
//         const statusCode = error.status || 500;
//         let errorMessage = "Failed to fetch AI response";

//         if (statusCode === 401) {
//             errorMessage = "API Authentication Failed: Check your Key or Balance.";
//         } else if (statusCode === 429) {
//             errorMessage = "Rate limit exceeded. Please slow down.";
//         }

//         res.status(statusCode).json({ error: errorMessage });
//     }
// }

// module.exports = askToAi;


