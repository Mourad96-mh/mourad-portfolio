import styles from "./TrustedStack.module.css";
// import stackImg from "../assets/stack-illustration.webp"; // replace with your image path

const STACK = [
  { id: 1, name: "React", years: "3 years of experience" },
  { id: 2, name: "TypeScript", years: "2 years of experience" },
  { id: 3, name: "Node.js", years: "2 years of experience" },
  { id: 4, name: "PostgreSQL", years: "2 years of experience" },
  { id: 5, name: "Sass", years: "2 years of experience" },
  { id: 6, name: "React Native", years: "2 years of experience" },
];

const TrustedStack = () => {
  return (
    <section className={styles.trustedStack}>
      <div className={styles.container}>
        <h2 className="secondary--heading mb--md">
          A simple stack that you can always trust
        </h2>
        <p className={styles.description}>
          I've been a software developer for over 5 years, and while my stack
          has shifted over the years, I kept coming back to the same
          technologies. Here's the lineup I've fine-tuned over the years.
        </p>
        <p className={`${styles.note} mb--lg `}>
          <strong>PS:</strong> There is no technology that works for everything!
        </p>

        <div className={styles.contentGrid}>
          {/* LEFT SIDE - STACK LIST */}
          <div className={styles.stackList}>
            {STACK.map((tech, index) => (
              <div key={tech.id} className={styles.stackItem}>
                <div className={styles.number}>{index + 1}</div>
                <div className={styles.stackContent}>
                  <h4 className={styles.techName}>{tech.name}</h4>
                  <p className={styles.techYears}>{tech.years}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE - IMAGE */}
          <div className={styles.imageSide}>
            <img
              src="stack.avif"
              alt="Mourad Mhani freelance web developer showcasing a trusted technology stack including React, TypeScript, Node.js, PostgreSQL, Sass, and React Native for professional front-end and back-end development projects"
              className={styles.stackImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedStack;
