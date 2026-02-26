import express from "express";
import { sendMailController } from "../controllers/mail.controller.js";

export const mailRouter = express.Router();

mailRouter.post("/send-mail", sendMailController);