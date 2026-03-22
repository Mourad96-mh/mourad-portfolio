import { Helmet } from "react-helmet";

import ChooseMe from "../ChooseMe";
import Hero from "../UI/Hero";
import TechStack from "../TechStack";

import styles from "./Home.module.css";
import LatestWork from "../LatestWork";
import Testimonials from "../Testimonials";
// import WorkWith from "../../WorkWith";
import WorkWith from "../WorkWith";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Freelance Web Developer in Casablanca | Mourad Mhani</title>
        <meta
          name="description"
          content="Freelance web developer in Casablanca specializing in high-performance websites and custom web applications. I help startups and small businesses build fast, modern, and secure digital solutions using React, Node.js, and SEO-focused development."
        />
        <meta
          name="keywords"
          content="freelance web developer Casablanca, web development Morocco, React developer Morocco, full-stack developer, create website Morocco, custom websites, landing pages, SEO web developer, Node.js developer Morocco"
        />
        <link rel="canonical" href="https://yourwebsite.com/" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Freelance Web Developer in Casablanca – High-Performance Websites"
        />
        <meta
          property="og:description"
          content="I build modern, fast, and secure digital solutions for businesses. React, Node.js, web apps, SEO, landing pages, and branding."
        />
        <meta
          property="og:image"
          content="https://yourwebsite.com/assets/cover.jpg"
        />
        <meta property="og:url" content="https://yourwebsite.com/" />
        <meta property="og:type" content="website" />

        {/* JSON-LD Schema */}
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "Mourad Mhani – Freelance Web Developer",
            "url": "https://yourwebsite.com/",
            "image": "https://yourwebsite.com/assets/profile.jpg",
            "description": "Freelance web developer in Casablanca specializing in modern, high-performance websites.",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Casablanca",
              "addressRegion": "MA",
              "addressCountry": "Morocco"
            },
            "serviceType": "Web Development",
            "services": [
              "Custom Website Development",
              "React.js Development",
              "Node.js API Development",
              "SEO Optimization",
              "Landing Pages",
              "UI/UX Design"
            ]
            }
          `}
        </script>
      </Helmet>
      <div className={styles.home}>
        <Hero />
        <ChooseMe />
        <TechStack />
        <LatestWork />
        <Testimonials />
        <WorkWith />
      </div>
    </>
  );
};

export default Home;
