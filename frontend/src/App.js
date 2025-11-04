import React, { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
    experience: "",
  });
  const [resume, setResume] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const generateResume = async () => {
    const response = await axios.post("http://localhost:5000/generate", {
      ...form,
      skills: form.skills.split(","),
    });
    setResume(response.data.resumeText);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Resume Creator</h1>
      <input name="name" placeholder="Name" onChange={handleChange} /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br />
      <input name="skills" placeholder="Skills (comma-separated)" onChange={handleChange} /><br />
      <textarea name="experience" placeholder="Experience" onChange={handleChange}></textarea><br />
      <button onClick={generateResume}>Generate Resume</button>
      <h3>Generated Resume:</h3>
      <pre>{resume}</pre>
    </div>
  );
}

export default App;
