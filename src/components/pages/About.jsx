// import CoreValues from "";
import { Helmet } from "react-helmet";
import CoreValue from "../CoreValue";
import Learningpath from "../LearningPath";
import TrustedStack from "../TrustedStack";
import styles from "./About.module.css";

const About = () => {
  return (
    <>
      <Helmet>
        <title>
          About Me – Mourad Mhani | Full-Stack Web Developer in Casablanca
        </title>
        <meta
          name="description"
          content="Learn more about Mourad Mhani, a full-stack web developer based in Casablanca specializing in React.js, Node.js, performance optimization, and building fast, SEO-friendly digital products."
        />
        <meta
          name="keywords"
          content="about Mourad mhani, full-stack web developer Casablanca, React developer Morocco, JavaScript developer, portfolio developer Morocco, freelance developer Morocco"
        />
        <link rel="canonical" href="https://yourwebsite.com/about" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="About Me – Mourad Mhani | Full-Stack Web Developer"
        />
        <meta
          property="og:description"
          content="Full-stack web developer in Casablanca specializing in React.js, Node.js, and modern digital solutions. Learn more about my projects, skills, and experience."
        />
        <meta
          property="og:image"
          content="https://yourwebsite.com/assets/drawing-mourad.jpg"
        />
        <meta property="og:url" content="https://yourwebsite.com/about" />
        <meta property="og:type" content="profile" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Me – Mourad Mhani" />
        <meta
          name="twitter:description"
          content="Full-stack web developer in Casablanca specializing in React, Node, UI/UX, and SEO-friendly development."
        />
        <meta
          name="twitter:image"
          content="https://yourwebsite.com/assets/drawing-mourad.jpg"
        />

        {/* JSON-LD Schema (Person) */}
        <script type="application/ld+json">
          {`
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Mourad Mhani",
        "url": "https://yourwebsite.com/about",
        "image": "https://yourwebsite.com/assets/drawing-mourad.jpg",
        "jobTitle": "Full-Stack Web Developer",
        "description": "Full-stack developer in Casablanca specializing in React.js, Node.js, performance and SEO-friendly web development.",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Casablanca",
          "addressRegion": "MA",
          "addressCountry": "Morocco"
        },
        "knowsAbout": [
          "Web Development",
          "React.js",
          "Node.js",
          "JavaScript",
          "UI/UX",
          "SEO"
        ],
        "sameAs": [
          "https://www.linkedin.com/in/yourprofile/",
          "https://github.com/yourgithub/"
        ]
      }
    `}
        </script>
      </Helmet>
      <section
        id="about"
        className={styles["about-section"]}
        aria-labelledby="about-heading"
      >
        <div className={`${styles.about} container`}>
          <div className={styles["about--left"]}>
            <h2 id="about-heading" className="secondary--heading mb--lg">
              Crafting <span>Digital Experiences That Inspire and Engage</span>
            </h2>

            <p className={styles.lead}>
              I&apos;m <strong>Mourad Mhani</strong>, a{" "}
              <strong>full-stack web developer</strong> based in{" "}
              <strong>Casablanca, Morocco</strong>. I specialize in{" "}
              <strong>React.js</strong> and modern web technologies to build
              fast, responsive, and SEO-friendly websites that help businesses
              grow online.
            </p>

            <p className="mb--sl">
              Over the past few years, I&apos;ve created{" "}
              <strong>healthcare platforms</strong>,{" "}
              <strong>business websites</strong>, and{" "}
              <strong>portfolio projects</strong> focused on clean design,
              performance, and exceptional user experience. My goal is simple —
              to turn ideas into digital products that connect, inspire, and
              deliver results.
            </p>

            <ul className={`${styles.skills} mb--md`} aria-label="Core skills">
              <li>1) React.js, Node.js & JavaScript</li>
              <li>2) Responsive & Accessible UI</li>
              <li>3) Performance Optimization</li>
              <li>4) SEO-Friendly Web Development</li>
            </ul>

            <p className={styles.cta}>
              <a
                href="/work"
                title="See my projects"
                className={styles["about--link"]}
              >
                View My Work <span> &rarr;</span>
              </a>
              <a
                className={styles["about--link"]}
                href="mailto:8erpplm60@gmail.com"
                title="Contact Mourad Mhani"
              >
                Contact Me <span> &rarr;</span>
              </a>
            </p>
          </div>
          <div className={styles["about--right"]}>
            <img
              src="drawing-mourad.avif"
              alt="Mourad M'h, a full-stack web developer in Casablanca"
            />
          </div>
        </div>
      </section>
      <Learningpath />
      <TrustedStack />
      <CoreValue />
    </>
  );
};

export default About;
