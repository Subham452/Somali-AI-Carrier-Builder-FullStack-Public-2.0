const OpenAI = require("openai");

// Configure the client for OpenRouter
const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1", // Standard OpenRouter endpoint
    apiKey: process.env.OPENROUTER_CURRENT_API,
});


const buildResume = async (req, res) => {
    try {
        const { prompt } = req.body;
        
        // 2. AI Request
        const completion = await openai.chat.completions.create({
            model: "deepseek/deepseek-chat",
            messages: [
                {
                    role: "system",
                    content: `You are a professional Resume Strategist. 
                    TASK: Create a high-scoring ATS resume based on the user's provided data.
                    
                    CRITICAL ATS RULES:
                    1. Use standard headings: PROFESSIONAL SUMMARY, SKILLS, EXPERIENCE, PROJECTS, EDUCATION.
                    2. Use the STAR Method (Situation, Task, Action, Result) for experience bullet points.
                    3. Quantify achievements (e.g., 'Increased efficiency by 20%').
                    4. Use a single-column, text-based Markdown format.
                    5. Match industry keywords for Full-Stack Development (React, Node.js, MongoDB, etc.).

                    RESPONSE FORMAT: Return ONLY the Resume in Markdown and please don't mention MARKDOWN word in my resume.`
                },
                {
                    role: "user",
                    content: `Here is my information: ${prompt}. Please build a professional ATS resume.`,
                }
            ],
        });

        res.status(200).json({ text: completion.choices[0].message.content });
    } catch (error) {
        console.error("OpenRouter Error:", error);
        res.status(500).json({ error: error.message });
    }
}

module.exports = buildResume;

