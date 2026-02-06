export const askToAi = async (userSpeechText, targetLang) => {
  try {
    const response = await fetch('http://localhost:5000/api/ai/ask', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt: userSpeechText,targetLang: targetLang }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Server error');
    }

    return data.text; // This is the AI's response string
  } catch (error) {
    console.error("Frontend Error:", error);
    return "Sorry, I couldn't connect to the AI server.";
  }
};
// module.exports = askAI

