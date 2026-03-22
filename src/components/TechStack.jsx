import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaDatabase,
} from "react-icons/fa";
import {
  SiJavascript,
  SiRedux,
  SiSupabase,
  SiVite,
  SiFigma,
  SiExpress,
  SiPostgresql,
  SiJsonwebtokens,
  SiNodemon,
} from "react-icons/si";
import styles from "./TechStack.module.css";

const TechStack = () => {
  return (
    <section className={styles.tech}>
      <div className="container">
        <h2 className="secondary--heading center-text mb--lg">
          My Web Development Tech Stack
        </h2>
        <p className={`${styles.text} center-text mb--md`}>
          I build modern, fast, and secure web applications using a powerful
          combination of front-end and back-end technologies.
        </p>

        <ul role="list" className={styles["tech--grid"]}>
          {/* Frontend */}
          <li>
            <FaReact className={styles.icon} />
            <span>React.js</span>
          </li>
          <li>
            <SiRedux className={styles.icon} />
            <span>Redux Toolkit</span>
          </li>
          <li>
            <SiVite className={styles.icon} />
            <span>Vite</span>
          </li>
          <li>
            <SiJavascript className={styles.icon} />
            <span>JavaScript (ES6+)</span>
          </li>
          <li>
            <FaHtml5 className={styles.icon} />
            <span>HTML5</span>
          </li>
          <li>
            <FaCss3Alt className={styles.icon} />
            <span>CSS3</span>
          </li>

          {/* Backend */}
          <li>
            <FaNodeJs className={styles.icon} />
            <span>Node.js</span>
          </li>
          <li>
            <SiExpress className={styles.icon} />
            <span>Express.js</span>
          </li>
          <li>
            <SiPostgresql className={styles.icon} />
            <span>PostgreSQL</span>
          </li>
          <li>
            <SiSupabase className={styles.icon} />
            <span>Supabase</span>
          </li>
          <li>
            <SiJsonwebtokens className={styles.icon} />
            <span>JWT Authentication</span>
          </li>
          <li>
            <SiNodemon className={styles.icon} />
            <span>Nodemon</span>
          </li>
          <li>
            <FaDatabase className={styles.icon} />
            <span>RESTful APIs</span>
          </li>

          {/* Tools */}
          <li>
            <FaGitAlt className={styles.icon} />
            <span>Git & GitHub</span>
          </li>
          <li>
            <SiFigma className={styles.icon} />
            <span>Figma</span>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default TechStack;
