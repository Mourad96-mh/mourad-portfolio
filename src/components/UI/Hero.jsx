import { Link } from "react-router-dom";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <div className={`${styles["hero"]} container`}>
      <div className={styles["hero--left"]}>
        <h1 className="primary--heading mb--lg">
          Building High-Performance Digital Solutions for Modern Businesses
        </h1>
        <div>
          <p className={styles["hero--text"]}>
            Have a great business idea but don&apos;t know where to start?{" "}
            <br />
            I&apos;ll help you turn your vision into a powerful digital reality.
          </p>
          <Link className={styles["cal--link"]}>Book a call with me</Link>
        </div>
      </div>
      <div className={styles["hero--right"]}>
        <img
          src="myImg.avif"
          alt="Mourad Mhani – Freelance Web Developer in Casablanca helping businesses build high-performing websites"
        />
        <span className={styles["hero--right__text"]}>
          💻 5 years of experience
        </span>
      </div>
    </div>
  );
};

export default Hero;
