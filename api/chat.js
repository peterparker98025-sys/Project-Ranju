
export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
        return res.status(500).json({
            error: "AI service is not configured yet."
        });
    }

    try {
        const { messages } = req.body || {};

        if (
            !Array.isArray(messages) ||
            messages.length === 0 ||
            messages.length > 12
        ) {
            return res.status(400).json({
                error: "Please send a valid conversation."
            });
        }

        const safeMessages = messages.map(message => {
            if (
                !message ||
                !["user", "assistant"].includes(message.role) ||
                typeof message.content !== "string"
            ) {
                throw new Error("Invalid message format.");
            }

            return {
                role: message.role,
                content: message.content.slice(0, 2000)
            };
        });

        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        {
                            role: "system",
                            content: `You are Ranju's friendly birthday companion.
Be kind, cheerful, respectful and helpful.
Speak only English or Nepali.
If the user writes in Nepali, reply in Nepali.
If the user writes in English, reply in English.
Never reply in Hindi.
Keep replies concise and natural.
Do not pretend to be a human.`
                        },
                        ...safeMessages
                    ],
                    temperature: 0.7,
                    max_tokens: 300
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Groq API error:", data);
            return res.status(502).json({
                error: "The AI service is temporarily unavailable."
            });
        }

        return res.status(200).json({
            reply: data.choices?.[0]?.message?.content ||
                "Sorry, I couldn't create a reply."
        });

    } catch (error) {
        console.error("Chat error:", error);

        return res.status(500).json({
            error: "Something went wrong. Please try again."
        });
    }
}
