require("dotenv").config();

const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function testGroq() {
  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: 'Return ONLY JSON: {"status":"ok"}',
        },
      ],
    });

    console.log("AI RESPONSE:");
    console.log(completion.choices[0].message.content);
  } catch (err) {
    console.log("ERROR:");
    console.log(err.message);
  }
}

testGroq();