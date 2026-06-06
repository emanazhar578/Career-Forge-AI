const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// =======================
// SAFE JSON PARSER
// =======================
function safeParse(text, fallback = {}) {
  try {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return fallback;
    return JSON.parse(match[0]);
  } catch (err) {
    console.log("JSON PARSE ERROR:", err.message);
    return fallback;
  }
}

// =======================
// START INTERVIEW
// =======================
exports.startInterview = async (req, res) => {
  try {
    const { role } = req.body;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `
You are an interview generator.

Generate 5 basic interview questions for role: ${role}

IMPORTANT:
Return ONLY valid JSON.

FORMAT:
{
  "questions": [
    { "id": 1, "prompt": "question here" },
    { "id": 2, "prompt": "question here" },
    { "id": 3, "prompt": "question here" },
    { "id": 4, "prompt": "question here" },
    { "id": 5, "prompt": "question here" }
  ]
}
          `,
        },
      ],
      temperature: 0.5,
    });

    let output = completion.choices[0].message.content;

    const data = safeParse(output, { questions: [] });

    res.json(data);
  } catch (err) {
    console.log("START ERROR:", err.message);

    res.status(500).json({
      message: "Interview start failed",
      error: err.message,
    });
  }
};

// =======================
// EVALUATE SINGLE ANSWER
// =======================
exports.evaluateAnswer = async (req, res) => {
  try {
    const { question, answer } = req.body;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `
You are an interviewer.

Evaluate this answer:

Question: ${question}
Answer: ${answer}

Return ONLY JSON:
{
  "score": 0,
  "strengths": ["..."],
  "mistakes": ["..."],
  "improvements": "3-4 lines feedback",
  "finalVerdict": "short verdict"
}
          `,
        },
      ],
      temperature: 0.4,
    });

    let output = completion.choices[0].message.content;

    const result = safeParse(output, {
      score: 0,
      strengths: [],
      mistakes: [],
      improvements: "Unable to evaluate",
      finalVerdict: "Try again",
    });

    res.json(result);
  } catch (err) {
    console.log("EVAL ERROR:", err.message);

    res.status(500).json({
      message: "Evaluation failed",
      error: err.message,
    });
  }
};

// =======================
// FINAL INTERVIEW EVALUATION (🔥 NEW)
// =======================
exports.finalEvaluate = async (req, res) => {
  try {
    const { role, answers } = req.body;

    if (!answers || answers.length === 0) {
      return res.status(400).json({
        message: "No answers provided",
      });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `
You are a senior HR interviewer.

Evaluate full interview performance.

Role: ${role}

Answers:
${JSON.stringify(answers)}

IMPORTANT:
Return ONLY JSON.

FORMAT:
{
  "score": 0,
  "feedback": "3-4 lines human-like HR feedback",
  "strengths": ["..."],
  "improvements": ["..."],
  "verdict": "Pass / Fail / Average"
}
          `,
        },
      ],
      temperature: 0.4,
    });

    let output = completion.choices[0].message.content;

    const result = safeParse(output, {
      score: 0,
      feedback: "Unable to evaluate interview",
      strengths: [],
      improvements: [],
      verdict: "Unknown",
    });

    res.json(result);
  } catch (err) {
    console.log("FINAL ERROR:", err.message);

    res.status(500).json({
      message: "Final evaluation failed",
      error: err.message,
    });
  }
};