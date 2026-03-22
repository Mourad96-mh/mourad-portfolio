import { useEffect, useState } from "react";
import styles from "./Testimonials.module.css";

const TEMOIGNES = [
  {
    id: 1,
    name: "Sara El Amrani",
    image: "customer-1.png",
    overview:
      "Je suis très satisfaite du site web réalisé par Mourad. Il a parfaitement compris mes besoins et a livré un site moderne, rapide et bien structuré. Un vrai professionnel, réactif et à l’écoute.",
  },
  {
    id: 2,
    name: "Youssef Karimi",
    image: "customer-2.png",
    overview:
      "Mourad a développé notre site vitrine pour notre cabinet médical. Le résultat est impeccable, conforme à nos attentes et optimisé pour Google. Communication fluide et respect des délais.",
  },
  {
    id: 3,
    name: "Lamia Bouziane",
    image: "customer-3.png",
    overview:
      "Un grand merci à Mourad pour son travail exceptionnel. Il a su transformer nos idées en un site professionnel et attractif. Je recommande vivement ses services à toute entreprise cherchant à améliorer sa présence en ligne.",
  },
  {
    id: 4,
    name: "Omar Ait Lahcen",
    image: "customer-4.png",
    overview:
      "Très bonne expérience avec Mourad. Il a créé notre site e-commerce avec beaucoup de soin et de professionnalisme. Toujours disponible pour répondre à nos questions et nous conseiller.",
  },
  {
    id: 5,
    name: "Imane Rahmouni",
    image: "customer-5.png",
    overview:
      "Grâce au site conçu par Mourad, notre activité a gagné en visibilité et en crédibilité. Il a su proposer des solutions adaptées à notre budget tout en gardant une excellente qualité de travail.",
  },
  {
    id: 6,
    name: "Hassan El Idrissi",
    image: "customer-6.png",
    overview:
      "Mourad a refait complètement notre ancien site et le résultat est bluffant. Design moderne, chargement rapide et référencement bien travaillé. Je recommande sans hésiter ses services.",
  },
];

const Testimonials = () => {
  const [step, setStep] = useState(0);

  const increaseStepHandler = () => {
    setStep((prev) => prev + 1);
  };

  const decreaseStepHandler = () => {
    setStep((prev) => prev - 1);
  };

  const setStepHandler = (val) => {
    setStep(val);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prevStep) => (prevStep + 1) % TEMOIGNES.length);
    }, 3000);

    // Cleanup interval on unmount
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.temoignes}>
      <span
        className={`${styles.after} ${
          step >= TEMOIGNES.length - 1 ? styles["block"] : ""
        }`}
        onClick={() => increaseStepHandler()}
      >
        {" "}
        &rsaquo;
      </span>
      <div className={styles["temoignes__container"]}>
        <h2 className="secondary--heading mb--lg center-text">Témoignages</h2>
        <div className="overview mb--lg">
          <div className="center-text mb--sl">
            <img src={TEMOIGNES[step].image} alt="temoigne img" />
          </div>
          <p className={`${styles["temoigne__description"]} mb--sl`}>
            {TEMOIGNES[step].overview}
          </p>
          <h3 className="tertiary--heading center-text">
            {TEMOIGNES[step].name}
          </h3>
        </div>
        <ul className={styles.bullets}>
          {TEMOIGNES.map((temoigne, i) => (
            <li
              key={i}
              className={`${styles["bullet__item"]} ${
                step === i ? styles["active"] : ""
              }`}
              onClick={() => setStepHandler(i)}
            >
              &nbsp;
            </li>
          ))}
        </ul>
      </div>
      <span
        className={`${styles.before} ${step <= 0 ? styles["block"] : ""}`}
        onClick={() => decreaseStepHandler()}
      >
        {" "}
        &lsaquo;
      </span>
    </div>
  );
};

export default Testimonials;
