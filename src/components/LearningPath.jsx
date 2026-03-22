import styles from "./LearningPath.module.css";

const LearningPath = () => {
  return (
    <section className={styles.learningPath}>
      <div className="container">
        <h2 className="heading--secondary mb--md center-text">
          My Learning Journey
        </h2>
        <p className={styles.subtitle}>
          A continuous growth in both frontend and backend development.
        </p>

        <div className={styles.pathGrid}>
          {/* FRONTEND PATH */}
          <div className={`${styles.pathColumn} ${styles.frontend}`}>
            <h3 className="heading--tertiary mb--sl">🎨 Frontend Path</h3>
            <ul className={styles.pathList}>
              <li className={styles.pathItem}>
                <span className={styles.icon}>🧩</span>
                <div>
                  <h4>JavaScript Essentials</h4>
                  <p>
                    Mastered ES6+, DOM manipulation, and asynchronous logic.
                  </p>
                </div>
              </li>

              <li className={styles.pathItem}>
                <span className={styles.icon}>⚛️</span>
                <div>
                  <h4>React.js Framework</h4>
                  <p>
                    Built reusable components, managed state with Context API
                    and Redux Toolkit.
                  </p>
                </div>
              </li>

              <li className={styles.pathItem}>
                <span className={styles.icon}>💅</span>
                <div>
                  <h4>UI/UX & Styling</h4>
                  <p>
                    Designed clean UIs using Figma, CSS Grid/Flexbox, and
                    Tailwind CSS.
                  </p>
                </div>
              </li>

              <li className={styles.pathItem}>
                <span className={styles.icon}>🚀</span>
                <div>
                  <h4>Performance & SEO</h4>
                  <p>
                    Optimized loading speed, accessibility, and SEO for better
                    UX and visibility.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* BACKEND PATH */}
          <div className={`${styles.pathColumn} ${styles.backend}`}>
            <h3 className="tertiary--heading mb--sl">⚙️ Backend Path</h3>
            <ul className={styles.pathList}>
              <li className={styles.pathItem}>
                <span className={styles.icon}>🗄️</span>
                <div>
                  <h4>APIs & REST</h4>
                  <p>
                    Learned how to integrate and build RESTful APIs with JSON
                    data handling.
                  </p>
                </div>
              </li>

              <li className={styles.pathItem}>
                <span className={styles.icon}>🧠</span>
                <div>
                  <h4>Supabase / Firebase</h4>
                  <p>
                    Implemented authentication, CRUD operations, and real-time
                    data management.
                  </p>
                </div>
              </li>

              <li className={styles.pathItem}>
                <span className={styles.icon}>🔐</span>
                <div>
                  <h4>Authentication</h4>
                  <p>
                    Managed secure login, signup, and role-based access control.
                  </p>
                </div>
              </li>

              <li className={styles.pathItem}>
                <span className={styles.icon}>☁️</span>
                <div>
                  <h4>Deployment & Databases</h4>
                  <p>
                    Deployed apps using Vite + Hostinger, connected to Supabase
                    and PostgreSQL.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningPath;
