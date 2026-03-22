import styles from "./ChooseMe.module.css";

const ChooseMe = () => {
  return (
    <div className={styles.choose}>
      <div className={styles["choose--content"]}>
        <h2 className="secondary--heading center-text mb--lg">
          {" "}
          All-in-One Project Solution for Startups and Small Businesses
        </h2>
        <div className={`${styles["choose--container"]} container`}>
          <section className={styles["choose--left"]}>
            <h3 className="center-text tertiary--heading mb--md">How i work</h3>
            <ul role="list" className={styles["choose--list"]}>
              <li
                role="listitem"
                aria-labelledby="val-excellence"
                className={styles["choose--list__item"]}
              >
                <h4>Excellence</h4>
                <p>
                  I do things well. All client work is delivered to the highest
                  standard — accurate, polished, and built with professional
                  quality.
                </p>
              </li>

              <li
                role="listitem"
                aria-labelledby="val-speed"
                className={styles["choose--list__item"]}
              >
                <h4>Speed</h4>
                <p>
                  I work hard and fast while preserving quality. I understand
                  deadlines matter and plan to meet them.
                </p>
              </li>

              <li
                role="listitem"
                aria-labelledby="val-responsiveness"
                className={styles["choose--list__item"]}
              >
                <h4>Responsiveness</h4>
                <p>
                  You can rely on clear, timely communication throughout our
                  collaboration — I reply quickly and keep you informed.
                </p>
              </li>
            </ul>
          </section>
          <section className={styles["choose--right"]}>
            <img
              src="mourad-dev.png"
              alt="Mourad Mhani — freelance web developer in Casablanca delivering high-quality, fast, and responsive project solutions for startups and small businesses."
            />
          </section>
        </div>
      </div>
    </div>
  );
};

export default ChooseMe;
