// src/pages/Contact.jsx
import { useState } from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import cls from "./Contact.module.css";

/* ---------- SVG ICONS ---------- */
const Icon = ({ children }) => <span className={cls.icon}>{children}</span>;

const UserIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
  </svg>
);
const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
  </svg>
);
const MessageIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
);
const MapPinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

/* ---------- CONSTANTS ---------- */
const CONTACT_INFO = [
  { label: "Phone", value: "+212 6 96 96 43 41", icon: <PhoneIcon /> },
  { label: "Email", value: "8erpplm60@gmail.com", icon: <MailIcon /> },
  { label: "Location", value: "Casablanca, MA", icon: <MapPinIcon /> },
];

/* ---------- MAIN COMPONENT ---------- */
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.table(form);
    alert("Form submitted! (check console)");
  };

  return (
    <>
      <Helmet>
        {/* ---------- BASIC SEO ---------- */}
        <title>
          Contact Me – Mourad Mhani | Full-Stack Web Developer in Casablanca
        </title>
        <meta
          name="description"
          content="Contact Mourad Mhani, full-stack web developer in Casablanca. Get in touch for website creation, React.js development, SEO optimization, and custom digital solutions."
        />
        <meta
          name="keywords"
          content="contact web developer Casablanca, hire React developer Morocco, freelance full stack developer, web development Casablanca, Mourad mhani contact"
        />
        <link rel="canonical" href="https://yourwebsite.com/contact" />

        {/* ---------- OPEN GRAPH ---------- */}
        <meta
          property="og:title"
          content="Contact – Mourad Mhani | Web Developer in Casablanca"
        />
        <meta
          property="og:description"
          content="If you need a website, web app, or digital solution, contact full-stack developer Mourad Mhani in Casablanca."
        />
        <meta
          property="og:image"
          content="https://yourwebsite.com/assets/contact-banner.jpg"
        />
        <meta property="og:url" content="https://yourwebsite.com/contact" />
        <meta property="og:type" content="website" />

        {/* ---------- LOCAL BUSINESS / CONTACT SCHEMA ---------- */}
        <script type="application/ld+json">
          {`
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contact Page",
        "url": "https://yourwebsite.com/contact",
        "mainEntity": {
          "@type": "Person",
          "name": "Mourad Mhani",
          "jobTitle": "Full-Stack Web Developer",
          "email": "mailto:8erpplm60@gmail.com",
          "telephone": "+212696964341",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Casablanca",
            "addressRegion": "MA",
            "addressCountry": "Morocco"
            },
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "email": "8erpplm60@gmail.com",
            "telephone": "+212696964341"
            },
            "url": "https://yourwebsite.com",
            "sameAs": [
              "https://www.linkedin.com/in/your-profile",
              "https://github.com/your-github"
              ]
              }
              }
      `}
        </script>
      </Helmet>
      <section className={cls.section}>
        <div className={cls.container}>
          {/* ---------- HERO ---------- */}
          <motion.div
            className={cls.hero}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="primary--heading">Get in Touch</h1>
            <p>
              We&apos;d love to hear from you. Send us a message and we&apos;ll
              respond as soon as possible.
            </p>
          </motion.div>

          {/* ---------- GRID ---------- */}
          <motion.div
            className={cls.grid}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {/* ---- CONTACT FORM ---- */}
            <form className={cls.card} onSubmit={handleSubmit} noValidate>
              <div className={cls.field}>
                <label htmlFor="name">Full Name</label>
                <div className={cls.inputWrap}>
                  <Icon>
                    <UserIcon />
                  </Icon>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Jane Doe"
                    required
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={cls.field}>
                <label htmlFor="email">Email Address</label>
                <div className={cls.inputWrap}>
                  <Icon>
                    <MailIcon />
                  </Icon>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="jane@example.com"
                    required
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={cls.field}>
                <label htmlFor="phone">Phone Number</label>
                <div className={cls.inputWrap}>
                  <Icon>
                    <PhoneIcon />
                  </Icon>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+212 (6) 12-34-56-78"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={cls.field}>
                <label htmlFor="message">Message</label>
                <div className={cls.inputWrap}>
                  <Icon>
                    <MessageIcon />
                  </Icon>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Tell us a little about your project…"
                    required
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                className={cls.btn}
              >
                Send Message
              </motion.button>
            </form>

            {/* ---- CONTACT INFO ---- */}
            <aside className={cls.card}>
              <h3>Contact Information</h3>
              <ul className={cls.list}>
                {CONTACT_INFO.map((item) => (
                  <li key={item.label} className={cls.item}>
                    <span className={cls.itemIcon}>{item.icon}</span>
                    <div>
                      <strong>{item.label}</strong>
                      <p>{item.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </motion.div>
        </div>
      </section>
    </>
  );
}
