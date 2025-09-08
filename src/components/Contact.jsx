import React, { useRef, useState } from "react";
import * as emailjs from "@emailjs/browser"; // Vite-compatible import

const SERVICE_ID = "service_ca1di4y";
const TEMPLATE_ID = "template_gabpr0g";
const PUBLIC_KEY = "Zj4uI5jKkRP2wSbNp";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState(""); // "" | "success" | "error"

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus(""); // reset status

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(
        (result) => {
          console.log("Email sent:", result.text);
          setStatus("success");
          e.target.reset();
        },
        (error) => {
          console.error("EmailJS error:", error);
          setStatus("error");
        }
      );
  };

  return (
    <section id="contact" className="p-6 bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center">
      <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
      <p className="mb-6 text-center max-w-md">
        Feel free to reach out by filling the form below!
      </p>

      <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4 w-full max-w-md">
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          required
          rows="5"
          className="p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded font-semibold"
        >
          Send Message
        </button>

        {status === "success" && (
          <p className="text-green-400 mt-2 text-center">
            Message sent successfully!
          </p>
        )}
        {status === "error" && (
          <p className="text-red-500 mt-2 text-center">
            Failed to send message. Check console for errors.
          </p>
        )}
      </form>
    </section>
  );
};

export default Contact;
