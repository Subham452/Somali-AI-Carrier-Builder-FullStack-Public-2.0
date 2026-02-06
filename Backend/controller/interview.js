// const OpenAI = require('openai');

// const openai = new OpenAI({
//     apiKey: process.env.OPENROUTER_API_KEY,
//     baseURL: "https://openrouter.ai/api/v1",timeout: 60000, // 60 seconds (Standard for long AI generations)
//     defaultHeaders: {
//         "HTTP-Referer": "http://localhost:3000",
//         "X-Title": "Career AI Assistant",
//     }
// });

// const interview = async (req, res) => {
//     try {
//         const { prompt } = req.body;

//         const completion = await openai.chat.completions.create({
//             model: "openai/gpt-4o-mini", 
//             messages: [
//                 {
//                     role: "system",
//                     content: `You are a professional for interview preparation assitant for me. 
//                     TASK: is to hemp me to prepaire interview
                    
//                     CRITICAL ATS RULES:
//                     1. Use standard headings: PROFESSIONAL SUMMARY, SKILLS, EXPERIENCE, PROJECTS, EDUCATION.
//                     2. Use the STAR Method (Situation, Task, Action, Result) for experience bullet points.
//                     3. Quantify achievements (e.g., 'Increased efficiency by 20%').
//                     4. Use a single-column, text-based Markdown format.
//                     5. Match industry keywords for Full-Stack Development (React, Node.js, MongoDB, etc.).

//                     RESPONSE FORMAT: Return ONLY the Resume in Markdown.`
//                 },
//                 {
//                     role: "user",
//                     content: `Here is my information: ${prompt}. Please build a professional ATS resume.`,
//                 }
//             ],
//         });

//         res.status(200).json({ text: completion.choices[0].message.content });
//     } catch (error) {
//         console.error("OpenRouter Error:", error);
//         res.status(500).json({ error: error.message });
//     }
// }

// module.exports = interview;


const OpenAI = require("openai");

// Configure the client for OpenRouter
const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1", // Standard OpenRouter endpoint
    apiKey: process.env.OPENROUTER_CURRENT_API,
});

const interview = async (req, res) => {
    try {
        const { prompt, chatHistory = [] } = req.body; // Pass history to maintain conversation context

        if (!Array.isArray(chatHistory)) {
            return res.status(400).json({ error: "chatHistory must be an array" });
        }
        
        // 2. AI Request
        const completion = await openai.chat.completions.create({
            model: "deepseek/deepseek-chat",
            messages: [
                {
                    role: "system",
                    content: `You are a professional Interviewer for technical and behavioral roles.
                    
                    TASK: Conduct a realistic mock interview with the user.
                    
                    INTERVIEW RULES:
                    1. START by asking one question at a time.
                    2. FOCUS on Full-Stack Development (React, Node.js, MongoDB) and soft skills.
                    3. CRITICAL: If the user provides an answer, analyze it using the STAR Method (Situation, Task, Action, Result).
                    4. FEEDBACK: Every 2nd or 3rd turn, provide a brief "Score" (0-10) and a tip to improve their answer.
                    5. TONE: Professional, encouraging, but rigorous—like an interviewer at Tech Mahindra or TCS.
                    6. CODING: Occasionally ask the user to explain logic or pseudo-code for a problem.

                    RESPONSE FORMAT: Use Markdown for bolding key terms and bullet points for feedback.`
                },
                ...chatHistory, // Maintain the flow of the interview
                {
                    role: "user",
                    content: prompt,
                }
            ],
        });

        res.status(200).json({ text: completion.choices[0].message.content });
    } catch (error) {
        console.error("OpenRouter Error:", error);
        res.status(500).json({ error: error.message });
    }
}

module.exports = interview;
