import styles from "./CoreValue.module.css";

/**
 * CoreValues.jsx
 * Styled with CoreValues.module.css for a clean, semantic layout
 */

export default function CoreValues({ className = "", id = "core-values" }) {
  const values = [
    {
      id: 1,
      title: "Hard Work",
      desc: "As a dedicated freelance web developer based in Casablanca, I put 100% effort into every project — from design to deployment — to deliver results that exceed expectations.",
    },
    {
      id: 2,
      title: "Transparency",
      desc: "I believe in honest communication and clear project timelines. My clients always know what’s happening behind the scenes — no surprises, just trust.",
    },
    {
      id: 3,
      title: "Innovation",
      desc: "Using modern technologies like React.js and advanced web tools, I create fast, responsive, and creative websites tailored to each client’s needs.",
    },
    {
      id: 4,
      title: "Growth",
      desc: "The web evolves every day — and so do I. I continuously learn and adopt new development trends to offer the best digital solutions to my clients.",
    },
    {
      id: 5,
      title: "Collaboration",
      desc: "I work hand in hand with clients to transform their ideas into functional, high-quality websites that reflect their brand identity and goals.",
    },
    {
      id: 6,
      title: "Passion",
      desc: "Web development isn’t just my job — it’s my passion. That energy drives me to create digital experiences that inspire, engage, and perform.",
    },
  ];

  return (
    <section
      id={id}
      className={`${styles.section} ${className}`}
      aria-labelledby="core-values-title"
    >
      <div className="container">
        <header className={styles.header}>
          <p className={styles.subtitle}>Guiding Principles</p>
          <h2 id="core-values-title" className={"secondary--heading"}>
            The Core Values That Drive My Work
          </h2>
          <p className={styles.description}>
            Principles that shape my journey as a freelance web developer in
            Casablanca — focused on modern website creation with React.js and a
            client-first approach.
          </p>
        </header>

        <ul className={styles.grid}>
          {values.map((v) => (
            <li key={v.id} className={styles.card}>
              <div className={styles.icon}>
                <svg
                  className="w-6 h-6 text-indigo-600"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M12 2v6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.5 7.5L12 12l5.5-4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6 21h12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div>
                <h3 className={`${styles.cardTitle} tertiary--heading`}>
                  {v.title}
                </h3>
                <p className={styles.cardDesc}>{v.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
