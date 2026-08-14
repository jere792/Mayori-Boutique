import Image from "next/image";
import styles from "./about.module.scss";

const LOGO_URL =
  "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786656403/logotipo-mayuri_r6wzbd.png";

export default function About() {
  return (
    <section className={styles.section} id="nosotros">
      <div className={styles.header}>
        <h2 className={styles.title}>Conócenos mejor</h2>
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
            expreses tu estilo único. Contamos con polos para niñas,
            adolescentes y jóvenes y prendas para mujer, ideales para el día a
            día, eventos y ferias.
          </p>
          <p className={styles.text}>
            Nos encanta acercarte productos divertidos, modernos y accesibles,
            con una atención cercana para que encuentres ese diseño que va
            contigo.
          </p>
        </div>

        <div className={styles.visual}>
          <div className={styles.logoFrame}>
            <Image
              className={styles.logo}
              src={LOGO_URL}
              alt="Mayori Boutique"
              width={360}
              height={360}
            />
          </div>
        </div>
      </div>
    </section>
  );
}