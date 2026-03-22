import { Link } from "react-router-dom";
import styles from "./LatestWork.module.css";

const LatestWork = () => {
  return (
    <section className={`${styles.latest}`}>
      <div className="container">
        <div className="mb--lg">
          <h2 className="secondary--heading center-text mb--md">
            Check out my latest work
          </h2>
          <p className="center-text">
            My recent projects highlight my passion for crafting modern,
            user-friendly digital solutions. Every website I design is built to
            enhance user experience and deliver real value.
          </p>
        </div>
        <ul className={styles["projects--list"]}>
          <li className={styles["project--item"]}>
            <div className={styles["project--item__description"]}>
              <h3 className="tertiary--heading mb--lg">
                Mobile Healthcare: Digital Solutions for Home Medical Care
                Services
              </h3>
              <p className="mb--sl">
                Empowering In-Home Medical Care Services in Morocco to Grow
                Their Digital Presence.
              </p>
              <Link
                to="https://www.mobile-healthcare.org"
                className={styles["project--link"]}
              >
                View Details <span>&rarr;</span>
              </Link>
            </div>
            <div className={styles["project--item__img"]}>
              <img
                src="mobile-healthcare-portfolio.avif"
                className={styles["project--img"]}
                alt="Website created by Mourad Mhani for Mobile Healthcare, showcasing modern web design and digital presence for home medical care services in Casablanca"
              />
            </div>
          </li>
          <li className={styles["project--item"]}>
            <div className={styles["project--item__img"]}>
              <img
                src="earth-wheels.avif"
                className={styles["project--img"]}
                alt="Professional freelance web developer project: EarthWheels car rental and transport booking website built using React, demonstrating clean UI/UX design and responsive development for modern business solutions."
              />
            </div>
            <div className={styles["project--item__description"]}>
              <h3 className="tertiary--heading mb--lg">
                EarthWheels: Personalized Car Rental & Transport Booking
                Platform
              </h3>
              <p className="mb--sl">
                A Modern React Application for Streamlining Tourist and Personal
                Transport Services, Focusing on Secure Booking and Quote
                Generation.
              </p>
              <Link
                to="https://earth-w.netlify.app/"
                className={styles["project--link"]}
              >
                View Details <span>&rarr;</span>
              </Link>
            </div>
          </li>
          <li className={styles["project--item"]}>
            <div className={styles["project--item__description"]}>
              <h3 className="tertiary--heading mb--lg">
                MouDEV: Digital Agency Platform for Web Creation and Marketing
                Solutions
              </h3>
              <p className="mb--sl">
                Developing a High-Performance Digital Presence for a Web Agency,
                Strategically Designed to Showcase Services, Process, and
                Expertise in SEO and Google Ads.
              </p>
              <Link
                to="https://www.moudevpro.com/"
                className={styles["project--link"]}
              >
                View Details <span>&rarr;</span>
              </Link>
            </div>
            <div className={styles["project--item__img"]}>
              <img
                src="moudev.avif"
                className={styles["project--img"]}
                alt="Professional freelance web developer project: MouDEV web agency website built with modern technologies, demonstrating expert-level UI/UX design and SEO implementation for high-impact digital presence."
              />
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default LatestWork;
