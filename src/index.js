import express from "express";

import MongoConnection from "./models/connections/mongodb.js";
import RouterDrones from "./routes/drones.route.js";
import RouterZonas from "./routes/zonas.route.js";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

MongoConnection.connection()
  .then(() => console.log("MongoDB conectado"))
  .catch((err) => {
    console.error("Error conectando a MongoDB:", err);
    process.exit(1);
  });

  app.use("/api", new RouterDrones().startRoutes());
  app.use("/api", new RouterZonas().startRoutes());

app.use((req, res) => {
  res.status(404).json({
    code: 404,
    message: "No encontrado",
  });
});



app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));
