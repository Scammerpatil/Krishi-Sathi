import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import dbConfig from "./config/db.config.js";
import auth from "./routes/auth.routes.js";
import helper from "./routes/helper.route.js";
import predict from "./routes/predict.route.js";
import chatbot from "./routes/chatbot.routes.js";
import faq from "./routes/faq.route.js";
import fs from "fs";
// import admin from "./routes/admin.routes.js";

const app = express();
dotenv.config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(morgan("dev"));

dbConfig();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.use("/api/auth", auth);
app.use("/api/helper", helper);
app.use("/api/predict", predict);
app.use("/api/chat-bot", chatbot);
app.use("/api/faq", faq);
app.post("/api/crop-calendar", async (req, res) => {
  const { state, district } = req.body;
  console.log("Received Crop Calendar Request:", req.body);
  fs.readFile("crop_calendar.json", "utf8", (err, data) => {
    if (err) {
      console.error("Error reading crop calendar data:", err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
    const calendarData = JSON.parse(data);
    const stateEntry = calendarData.find(
      (entry) => entry.State.toLowerCase() === state.toLowerCase()
    );
    if (!stateEntry) {
      console.error("State not found:", state);
      return [];
    }
    const districtEntry = stateEntry.Districts.find(
      (d) => d["District Name"].toLowerCase() === district.toLowerCase()
    );
    if (!districtEntry) {
      console.error("District not found in", state, ":", district);
      return [];
    }
    return districtEntry.Crops || [];
  });
});
// app.use("/api/admin", admin);

// Start the server
app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
  console.log(`http://localhost:${process.env.PORT || 3000}`);
});
