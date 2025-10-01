import express from "express";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import mosqueRoutes from "./routes/mosque_routes.js";
import adminRoutes from "./routes/admin_routes.js";
import prayerRoutes from "./routes/prayerRoutes.js";
import ratingRoutes from "./routes/rating_routes.js";
import serviceRoutes from "./routes/service_routes.js";
import activityRoutes from "./routes/activitie_routes.js";
import mosque_imagesRoutes from "./routes/mosque_images_routes.js";
import { fileURLToPath } from "url";
import path from "path";




dotenv.config();

const app = express(); 

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json()); 
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(cors());

app.use("/assets", express.static(path.join(__dirname, "public/assets")));


console.log("Server started!");
app.use("/auth", authRoutes);  
app.use("/mosque", mosqueRoutes);
app.use("/admin", adminRoutes);
app.use("/api", prayerRoutes); 
app.use("/rating", ratingRoutes); 
app.use("/service", serviceRoutes); 
app.use("/activity", activityRoutes); 
app.use("/mosque_images", mosque_imagesRoutes); 
const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => console.log(`✅ Server running on port ${PORT}`));
