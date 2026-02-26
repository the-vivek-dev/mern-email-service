import fs from "fs";
import path from "path";
import handlebars from "handlebars";
import { transporter } from "../config/mail.config.js";

export const sendMail = async (emailTo, subject, name, message) => {
  const templatePath = path.resolve("templates/hello.hbs");
  const source = fs.readFileSync(templatePath, "utf-8");
  const template = handlebars.compile(source);
  const htmlContent = template({ name, message });

  return await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: emailTo,
    subject,
    html: htmlContent,
  });
};

// Controller for route
export const sendMailController = async (req, res) => {
  try {
    const { emailTo, subject, name, message } = req.body;
    if (!emailTo.trim()) {
      return res.status(400).json({
        type: "emailTo",
        message: "Email is required !",
      });
    }
    if (!subject.trim()) {
      return res.status(400).json({
        type: "subject",
        message: "subject is required !",
      });
    }
    if (!name.trim()) {
      return res.status(400).json({
        type: "name",
        message: "Name is required !",
      });
    }
    if (!message.trim()) {
      return res.status(400).json({
        type: "message",
        message: "Message is required !",
      });
    }

    const info = await sendMail(emailTo, subject, name, message);

    res.json({
      type: "success",
      message: "Mail Sent Successfully ✅",
      messageId: info.messageId,
    });
  } catch (error) {
    type: "serverError";
    console.log("Error : ", error);
    res.status(500).json({ error: "Failed to send email !" });
  }
};
