// index.js
import express from "express";
import fs from "fs";
import path from "path";

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware đọc JSON body
app.use(express.json());

// Endpoint test
app.get("/", (req, res) => {
  res.send("🛡️ Shield Server is running!");
});

// Endpoint đọc file .dat
app.get("/config/:filename", (req, res) => {
  const fileName = req.params.filename;
  const filePath = path.join(process.cwd(), "remote", "android", fileName);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "File not found" });
  }

  const data = fs.readFileSync(filePath, "utf8");
  res.type("text/plain").send(data);
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
