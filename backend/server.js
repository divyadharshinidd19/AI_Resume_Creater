const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true });

const Resume = mongoose.model("Resume", {
  name: String,
  email: String,
  skills: [String],
  experience: String,
  resumeText: String,
});

const { Configuration, OpenAIApi } = require("openai");
const openai = new OpenAIApi(
  new Configuration({ apiKey: process.env.OPENAI_API_KEY })
);

app.post("/generate", async (req, res) => {
  const { name, email, skills, experience } = req.body;

  const prompt = `Create a professional resume for:
  Name: ${name}
  Email: ${email}
  Skills: ${skills.join(", ")}
  Experience: ${experience}`;

  const response = await openai.createCompletion({
    model: "gpt-4",
    prompt,
    max_tokens: 400,
  });

  const resumeText = response.data.choices[0].text;

  const resume = new Resume({ name, email, skills, experience, resumeText });
  await resume.save();

  res.json({ resumeText });
});

app.listen(5000, () => console.log("Server running on port 5000"));
