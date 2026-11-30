"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  User,
  Building2,
  ClipboardList,
  ChevronDown,
} from "lucide-react";

const NAVY = "#0F2A5C";
const NAVY_DARK = "#0A1F45";
const ORANGE = "#F2622E";

const SERVICE_OPTIONS = [
  "IPO",
  "Rights Issue",
  "Preferential Allotment",
  "Follow-on Public Offer",
  "Merchant Banking Services",
  "Corporate Advisory",
];

const OFFICES = [
  {
    label: "Headquarters / Registered Office",
    icon: Building2,
    address: "28/27, Parvathy Apartments, 2nd Floor, Damodaran Street, T.Nagar, Chennai - 600 017, Tamil Nadu, India",
    phone: "044 40055781",
    email: "info@aksan.in",
    mapQuery: "28/27 Parvathy Apartments, Damodaran Street, T Nagar, Chennai",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.758270038977!2d80.235075!3d13.035787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267f5d7a1d2c5%3A0x2b8a6b5a4d3e2f1a!2sT.Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000"
  },
  {
    label: "Branch Office",
    icon: Building2,
    address: "Office No. 104, 1st Floor, The Summit Business Bay, (Opp. Movie Max Theatre) Off Western Express Highway, Andheri (East), Mumbai - 400093, Maharashtra, India",
    phone: "022 40040874",
    email: "info@aksan.in",
    mapQuery: "The Summit Business Bay, Western Express Highway, Andheri East, Mumbai",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.798377189008!2d72.8574129!3d19.1164991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c832166487cd%3A0x97f514452b5b5872!2sThe%20Summit%20Business%20Park%2C%20Andheri%20East!5e0!3m2!1sen!2sin!4v1788417129359!5m2!1sen!2sin"
  },
];

function ContactItem({ icon: Icon, label, lines }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
        <Icon size={16} />
      </span>
      <div>
        <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
          {label}
        </p>
        {lines.map((line, i) => (
          <p key={i} className="text-sm text-slate-300" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function ContactUs() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
    agree: false,
  });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.agree) return;
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("https://api.crazystory.in/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          phone: form.phone,
          company_name: form.company,
          service: form.subject,
          message: form.message,
          agree: form.agree,
        }),
      });

      // The API may return a non-JSON body on server errors (e.g. an
      // HTML 500 page), so guard the parse rather than assuming JSON.
      let data = null;
      try {
        data = await res.json();
      } catch {
        // no parseable JSON body
      }

      if (res.ok && data?.success) {
        setStatus("success");
        setForm({
          fullName: "",
          email: "",
          phone: "",
          company: "",
          subject: "",
          message: "",
          agree: false,
        });
      } else {
        setStatus("error");
        setErrorMsg(data?.message || `Request failed (status ${res.status}). Please try again.`);
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  };

  return (
    <main className="w-full bg-white" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
      {/* Hero Section */}
<section className="relative overflow-hidden">
  <img
    src="/contactbanner.webp"
    alt=""
    className="absolute inset-0 h-full w-full object-cover"
  />

  {/* soft gradient so text stays crisp over the photo */}
  <div
    aria-hidden="true"
    className="absolute inset-0"
    style={{
      background:
        "linear-gradient(90deg, rgba(10,31,69,0.85) 0%, rgba(10,31,69,0.45) 45%, rgba(10,31,69,0) 75%)",
    }}
  />

  {/* pt-* is the gap below the logo/navbar: increase it for more space */}
  <div className="relative z-10 mx-auto max-w-[1400px] px-4 pb-24 pt-32 sm:px-6 md:pb-32 md:pt-40 lg:px-8 lg:pt-44">
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.25em]"
      style={{ color: ORANGE, fontFamily: "'Noto Sans', sans-serif" }}
    >
      <span className="inline-block h-px w-10" style={{ backgroundColor: ORANGE }} />
      CONTACT US
    </motion.p>

    <motion.h1
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.05 }}
      className="max-w-xl text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-6xl"
      style={{ fontFamily: "'Noto Sans', sans-serif" }}
    >
      Your Vision.{" "}
      <span style={{ color: ORANGE }}>Our Expertise.</span>
    </motion.h1>

    <motion.p
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="mt-6 max-w-md text-sm leading-relaxed text-slate-200 md:text-base"
      style={{ fontFamily: "'Noto Sans', sans-serif" }}
    >
      Have a question or looking for expert financial advisory? We're
      here to help you navigate your capital market journey with confidence.
    </motion.p>

    <motion.a
      href="#contact-form"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0F2A5C] transition-transform hover:-translate-y-0.5"
      style={{ fontFamily: "'Noto Sans', sans-serif" }}
    >
      Talk To Our Experts
      <span
        className="flex h-6 w-6 items-center justify-center rounded-full text-white"
        style={{ backgroundColor: ORANGE }}
      >
        <ArrowRight size={14} />
      </span>
    </motion.a>
  </div>
</section>

      {/* Contact Form Section */}
      <section id="contact-form" className="relative z-10 mx-auto -mt-10 max-w-[1400px] px-4 sm:px-6 lg:px-8 pb-20 md:-mt-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5 md:col-span-2 md:p-8"
          >
            <h2 className="text-xl font-bold" style={{ color: NAVY, fontFamily: "'Noto Sans', sans-serif" }}>
              Send Us a Message
            </h2>
            <p className="mt-1 text-sm text-slate-500" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
              Fill out the form below and our team will get back to you shortly.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative">
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Full Name *"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-4 pr-10 text-sm text-slate-700 outline-none transition focus:border-[#0F2A5C] focus:bg-white focus:ring-2 focus:ring-[#0F2A5C]/10"
                    style={{ fontFamily: "'Noto Sans', sans-serif" }}
                  />
                  <User className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>

                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address *"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-4 pr-10 text-sm text-slate-700 outline-none transition focus:border-[#0F2A5C] focus:bg-white focus:ring-2 focus:ring-[#0F2A5C]/10"
                    style={{ fontFamily: "'Noto Sans', sans-serif" }}
                  />
                  <Mail className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>

                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone Number *"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-4 pr-10 text-sm text-slate-700 outline-none transition focus:border-[#0F2A5C] focus:bg-white focus:ring-2 focus:ring-[#0F2A5C]/10"
                    style={{ fontFamily: "'Noto Sans', sans-serif" }}
                  />
                  <Phone className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>

                <div className="relative">
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Company Name"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-4 pr-10 text-sm text-slate-700 outline-none transition focus:border-[#0F2A5C] focus:bg-white focus:ring-2 focus:ring-[#0F2A5C]/10"
                    style={{ fontFamily: "'Noto Sans', sans-serif" }}
                  />
                  <Building2 className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                </div>
              </div>

              <div className="relative">
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 py-3 pl-4 pr-10 text-sm text-slate-700 outline-none transition focus:border-[#0F2A5C] focus:bg-white focus:ring-2 focus:ring-[#0F2A5C]/10"
                  style={{ fontFamily: "'Noto Sans', sans-serif" }}
                >
                  <option value="" disabled>
                    Select a Service
                  </option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ClipboardList className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} style={{ display: "none" }} />
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              </div>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your Message *"
                required
                rows={5}
                className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 outline-none transition focus:border-[#0F2A5C] focus:bg-white focus:ring-2 focus:ring-[#0F2A5C]/10"
                style={{ fontFamily: "'Noto Sans', sans-serif" }}
              />

              <label className="flex items-start gap-2 text-xs text-slate-500" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                <input
                  type="checkbox"
                  name="agree"
                  checked={form.agree}
                  onChange={handleChange}
                  required
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F2A5C] focus:ring-[#0F2A5C]"
                />
                I agree to the{" "}
                <a href="/privacy-policy" className="font-medium text-[#0F2A5C] underline underline-offset-2">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="/terms" className="font-medium text-[#0F2A5C] underline underline-offset-2">
                  Terms &amp; Conditions
                </a>
              </label>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                style={{ backgroundColor: NAVY, fontFamily: "'Noto Sans', sans-serif" }}
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
                <ArrowRight size={16} />
              </button>

              {status === "success" && (
                <p className="text-sm font-medium text-emerald-600" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                  Thanks — your message has been sent. We'll be in touch shortly.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm font-medium text-red-600" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                  {errorMsg || "Something went wrong. Please try again."}
                </p>
              )}
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl p-6 text-white shadow-xl md:p-8"
            style={{ background: "linear-gradient(160deg, " + NAVY + " 0%, " + NAVY_DARK + " 100%)" }}
          >
            <h2 className="text-xl font-bold" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
              Get in Touch
            </h2>
            <p className="mt-1 text-sm text-slate-300" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
              Reach out to us through any of the following channels.
            </p>

            <div className="mt-8 space-y-6">
              <ContactItem
                icon={MapPin}
                label="Our Office"
                lines={["28/27, Parvathy Apartments, 2nd Floor,", "Damodaran Street, T.Nagar,", "Chennai - 600 017, Tamil Nadu, India"]}
              />
              <ContactItem
                icon={Phone}
                label="Phone"
                lines={["022 40040874", "044 40055781"]}
              />
              <ContactItem icon={Mail} label="Email" lines={["info@aksan.in"]} />
              <ContactItem
                icon={Clock}
                label="Business Hours"
                lines={["Monday - Friday", "10 AM - 7 PM"]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Offices Section */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pb-24">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold tracking-widest" style={{ color: ORANGE, fontFamily: "'Noto Sans', sans-serif" }}>
            AKSAN LOCATIONS
          </p>
          <h2 className="text-2xl font-bold md:text-3xl" style={{ color: NAVY, fontFamily: "'Noto Sans', sans-serif" }}>
            Where We’re Located
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {OFFICES.map((office) => (
            <motion.div
              key={office.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-2xl border border-slate-100 shadow-lg shadow-slate-900/5"
            >
              <div className="p-6">
                <div className="flex items-start gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "#FDEDE7", color: ORANGE }}
                  >
                    <office.icon size={18} />
                  </span>
                  <div>
                    <h3 className="font-semibold" style={{ color: NAVY, fontFamily: "'Noto Sans', sans-serif" }}>
                      {office.label}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                      {office.address}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                  <span className="flex items-center gap-2">
                    <Phone size={14} style={{ color: NAVY }} />
                    {office.phone}
                  </span>
                  <span className="flex items-center gap-2">
                    <Mail size={14} style={{ color: NAVY }} />
                    {office.email}
                  </span>
                </div>

                <a
                  href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(office.mapQuery)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: NAVY, fontFamily: "'Noto Sans', sans-serif" }}
                >
                  Get Directions
                  <ArrowRight size={14} />
                </a>
              </div>

              <div className="h-40 w-full">
                <iframe
                  title={office.label}
                  src={office.mapEmbed}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}