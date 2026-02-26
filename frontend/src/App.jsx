import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Style from "./App.module.css";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { api } from "./api.js";

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Minimum 3 characters required !")
    .max(20, "Maximum 20 characters allowed !")
    .regex(/^[a-zA-Z]+( [a-zA-Z]+)*$/, "Only letters and single space allowed")
    .transform((val) => val.toLowerCase()),

  emailTo: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email address")
    .refine((val) => val.endsWith(".com"), {
      message: "Email must end with .com",
    }),

  subject: z
    .string()
    .trim()
    .min(1, "Minimum 1 Character is required !")
    .max(20, "Maximum 20 Characters allowed 1")
    .regex(/^[a-zA-Z]+( [a-zA-Z]+)*$/, "Only letters and single space allowed"),

  message: z
    .string()
    .trim()
    .min(1, "Minimum 1 Character is required !")
    .max(50, "Maximum 50 Characters allowed 1"),
});

export const App = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const sendingDataOnServer = async (data) => {
    setLoading(true);
    try {
      const res = await api.post("/send-mail", data);

      setLoading(false);

      alert(res.data.message);
      reset();
    } catch (err) {
      setLoading(false);

      const backendError = err?.response?.data;
      if (backendError?.type === "serverError") {
        alert(backendError?.message || "Failed to send Mail !");
      } else {
        if (
          backendError?.type === "name" ||
          backendError?.type === "message" ||
          backendError?.type === "emailTo" ||
          backendError?.type === "subject"
        ) {
          setError(backendError?.type, {
            message: backendError?.message,
          });
        } else {
          alert("Invalid Failed Type !");
        }
      }
    }
  };

  const onSubmit = async (data) => {
    await sendingDataOnServer(data);
  };

  return (
    <div className={Style.main}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={Style.form_container}>
          <h2 style={{ textAlign: "center" }}>Mail Transfer To</h2>
          <div>
            <label htmlFor="">Name</label> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <div>
              <input type="text" {...register("name")} /> <br />
              {errors.name && (
                <span style={{ color: "red", fontSize: "13px" }}>
                  {errors.name.message}
                </span>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="">Email</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <div>
              <input type="text" {...register("emailTo")} /> <br />
              {errors.emailTo && (
                <span style={{ color: "red", fontSize: "13px" }}>
                  {errors.emailTo.message}
                </span>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="">Subject</label> &nbsp;&nbsp;&nbsp;
            <div>
              <input type="text" {...register("subject")} /> <br />
              {errors.subject && (
                <span style={{ color: "red", fontSize: "13px" }}>
                  {errors.subject.message}
                </span>
              )}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <label htmlFor="">Message</label>&nbsp;&nbsp;
            <div>
              <textarea rows={5} cols={30} {...register("message")}></textarea>{" "}
              <br />
              {errors.message && (
                <span style={{ color: "red", fontSize: "13px" }}>
                  {errors.message.message}
                </span>
              )}
            </div>
          </div>
          <br />

          <button disabled={loading} type="submit" className={Style.submit_btn}>
            {loading ? "Sending..." : "Send"}
          </button>

          <div className={Style.copyright_notice}>
            <footer>
              &copy; {new Date().getFullYear()} Vivek Kumar. All Rights
              Reserved.
            </footer>
          </div>
        </div>
      </form>
    </div>
  );
};
