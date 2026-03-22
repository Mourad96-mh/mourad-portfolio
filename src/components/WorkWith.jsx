import styles from "./WorkWith.module.css";

const WorkWith = () => {
  return (
    <div className={styles["work-with"]}>
      <h2 className="secondary--heading center-text mb--lg">
        These are some companies i have worked with
      </h2>
      <ul className={styles["companies--list"]}>
        <li className={styles["company--item"]}>
          <img src="lafarge.webp" alt="lafargeHolcim" loading="lazy" />
          <p>LafargeHolcim</p>
        </li>
        <li className={styles["company--item"]}>
          <img src="bp.webp" alt="banque populaire" loading="lazy" />
          <p>Banque populaire</p>
        </li>
        <li className={styles["company--item"]}>
          <img src="celerinc_logo.webp" alt="celerinc" loading="lazy" />
          <p>Celerinc</p>
        </li>
        <li className={styles["company--item"]}>
          <img src="pca.webp" alt="pca" loading="lazy" />
          <p>PCA - Payment Center for Africa</p>
        </li>
        <li className={styles["company--item"]}>
          <img src="BCG.webp" alt="BCG" loading="lazy" />
          <p>BCG - Boston Consulting Group</p>
        </li>
      </ul>
    </div>
  );
};

export default WorkWith;
