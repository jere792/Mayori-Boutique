import Image from "next/image";
import styles from "./about.module.scss";

const LOGO_URL =
  "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786656403/logotipo-mayuri_r6wzbd.png";

const FEATURES = [
  {
    title: "Diseños únicos",
    description:
      "Modelos originales y llenos de personalidad inspirados en anime, K-pop y kawaii.",
  },
  {
    title: "Para todos",
    description:
      "Polos y prendas para niños, adolescentes y jóvenes, para el día a día y eventos.",
  },
  {
    title: "Atención cercana",
    description:
      "Te ayudamos a encontrar ese diseño que va contigo, con atención amable.",
  },
];

export default function About() {
  return (
    <section className={styles.section} id="nosotros">
      <div className={styles.header}>
        <h2 className={styles.title}>Sobre nosotros</h2>
      </div>

      <div className={styles.layout}>
        <div className={styles.content}>
          <p className={styles.lead}>
            Mayuri Boutique es una tienda peruana de ropa y productos con
            diseños inspirados en anime, K-pop, personajes kawaii y las
            tendencias favoritas de nuestros clientes.
          </p>
          <p className={styles.text}>
            Seleccionamos modelos originales y llenos de personalidad para que
            expreses tu estilo único. Contamos con polos y prendas para niños,
            adolescentes y jóvenes, ideales para el día a día, eventos y ferias.
          </p>
          <p className={styles.text}>
            Nos encanta acercarte productos divertidos, modernos y accesibles,
            con una atención cercana para que encuentres ese diseño que va
            contigo.
          </p>
        </div>

        <div className={styles.visual}>
          <Image
            className={styles.logo}
            src={LOGO_URL}
            alt="Mayori Boutique"
            width={360}
            height={360}
          />
        </div>
      </div>

      <div className={styles.features}>
        {FEATURES.map((feature) => (
          <article key={feature.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{feature.title}</h3>
            <p className={styles.cardText}>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}