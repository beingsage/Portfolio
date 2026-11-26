import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { contact } from "../constants";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);

    emailjs.send(
      import.meta.env.VITE_SERVICE_ID,
      import.meta.env.VITE_TEMPLATE_ID,
      {
        from_name: form.name,
        to_name: "Sujal Srivastava",
        from_email: form.email,
        to_email: contact.email,
        message: form.message,
      },
      import.meta.env.VITE_PUBLIC_KEY
    ).then(
      () => {
        setLoading(false);
        window.alert("Thank you. Sujal will get back to you as soon as possible.");
        setForm({ name: "", email: "", message: "" });
      },
      (error) => {
        setLoading(false);
        console.error(error);
        window.alert("Something went wrong. Please try again or email directly.");
      }
    );
  };

  return (
    <div className="flex flex-col-reverse gap-10 overflow-hidden xl:mt-12 xl:flex-row">
      <motion.div variants={slideIn("left", "tween", 0.2, 1)} className="flex-[0.75] rounded-2xl bg-black-100 p-8">
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a className="text-[#c7b6ff] hover:text-white" href={`mailto:${contact.email}`}>{contact.email}</a>
          <a className="text-[#c7b6ff] hover:text-white" href={`tel:${contact.phone}`}>{contact.phone}</a>
        </div>

        <form onSubmit={handleSubmit} className="mt-9 flex flex-col gap-6">
          <label className="flex flex-col">
            <span className="mb-3 font-medium text-white">Your name</span>
            <input type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} placeholder="How should Sujal address you?" required className="rounded-lg border-none bg-tertiary px-6 py-4 font-medium text-white outline-none placeholder:text-secondary" />
          </label>
          <label className="flex flex-col">
            <span className="mb-3 font-medium text-white">Your email</span>
            <input type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required className="rounded-lg border-none bg-tertiary px-6 py-4 font-medium text-white outline-none placeholder:text-secondary" />
          </label>
          <label className="flex flex-col">
            <span className="mb-3 font-medium text-white">Your message</span>
            <textarea rows={6} name="message" value={form.message} onChange={handleChange} placeholder="Write your message..." required className="rounded-lg border-none bg-tertiary px-6 py-4 font-medium text-white outline-none placeholder:text-secondary" />
          </label>

          <button type="submit" disabled={loading} className="w-fit rounded-xl bg-tertiary px-8 py-3 font-bold text-white shadow-md shadow-primary transition hover:bg-[#2a2348] disabled:cursor-wait disabled:opacity-60">
            {loading ? "Sending…" : "Send message"}
          </button>
        </form>
      </motion.div>

      <motion.div variants={slideIn("right", "tween", 0.2, 1)} className="h-[350px] md:h-[500px] xl:h-auto xl:flex-1">
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
