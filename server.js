import express from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";
import dns from "dns";

import addproductRoutes from "./routes/addproductRoutes.js";
import sectionRoutes from "./routes/sectionRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import mediaRoutes from "./routes/mediaRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();

dns.setDefaultResultOrder("ipv4first");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);

app.use("/api/media", mediaRoutes);
app.use("/api/products", addproductRoutes);
app.use("/api/sections", sectionRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/admin", adminRoutes);
console.log(process.env.JWT_SECRET);
app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server Running on Port ${process.env.PORT}`);
});


