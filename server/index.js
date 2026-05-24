import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import bodyParser from "body-parser";
import route from "./routes/UserRoutes.js";
import authRoute from "./routes/UserAuthRoutes.js";
import cors from "cors"

const app = express();

app.use(bodyParser.json());
app.use(cors());
dotenv.config();

const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;

mongoose.connect(MONGOURL).then(() => {
  console.log("Database is connected successfully");
  app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
  })
}).catch((error) => {
  console.log("Error:", error);
})

app.use("/api", route);
app.use("/api", authRoute);