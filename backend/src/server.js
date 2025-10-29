import express from "express";
import dotenv from "dotenv";
import Path from "path";

import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";


dotenv.config();


const app = express();
const __dirname = Path.resolve();
const PORT = process.env.PORT || 3000;


app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);

// make readay for diployment
if(process.env.NODE_ENV === "production") {
    app.use(express.static(Path.join(__dirname, "../frontend/dist")))

    app.get("*", (req, res) => {
        res.sendFile(Path.join(__dirname, "../frontend", "dist", "index.html"));
    });
}



app.listen(PORT, () => console.log("server running on port: " + PORT));