import express from "express";
import dotenv from "dotenv";
import { mailRouter } from "./routes/mail.routes.js";
import { transporter } from "./config/mail.config.js";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

// Routes
app.use("/api/", mailRouter);

app.use((req, res) => {
  res.status(404).json({ type: "pageNotFound", message: "Page Not Found !" });
});

app.use((err, req, res, next) => {
  res
    .status(500)
    .json({ type: "serverError", message: "Internal Server Error !", err });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Mail Server Verification
    try {
      await transporter.verify();
      console.log("Mail Server Ready ✅");
    } catch (mailError) {
      console.error("Mail Server Connection Failed !");
      console.error(mailError.message);
      process.exit(1);
    }

    // Start Express Server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unexpected Startup Error !", error);
    process.exit(1);
  }
};

startServer();
