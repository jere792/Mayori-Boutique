import Image from "next/image";
import Link from "next/link";
import styles from "./hero.module.scss";

const LOGO_URL =
  "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786646526/c6530b7d-5b86-4081-8523-580c0a69c40c_a86oe5.png";

const COLLAB_LOGO_URL =
  "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786651310/616017746_873100152376256_3353833772125340455_n_jhnz0i.jpg";

export default function Hero() {
  return (
    <section className={styles.hero} id="inicio">
      <div className={styles.shapes} aria-hidden="true">
        <div className={styles.blobBlue} />
        <div className={styles.blobCoral} />
      </div>

      <div className={styles.content}>
        <span className={styles.badge}>Estamos en la feria · Stand 34</span>
        <h1 className={styles.title}>Descubre tu estilo</h1>
        <p className={styles.subtitle}>
          Polos anime, K-pop y diseños kawaii
        </p>
        <p className={styles.description}>
          Encuentra piezas únicas y adorables para expresar tu personalidad:
          ropa, accesorios y mucho más con un toque lleno de ternura.
        </p>
        <Link href="#productos" className={styles.cta}>
          Descubre nuestro catálogo
          <svg
            className={styles.ctaIcon}
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </div>

      <div className={styles.visual}>
        <div className={styles.logoCard}>
          <div className={styles.logoBox}>
            <Image
              className={styles.logo}
              src={LOGO_URL}
              alt="Mayori Boutique"
              width={160}
              height={160}
            />
          </div>
          <span className={styles.plus} aria-hidden="true">
            +
          </span>
          <div className={styles.logoBox}>
            <Image
              className={styles.logo}
              src={COLLAB_LOGO_URL}
              alt="Marca colaboradora"
              width={160}
              height={160}
            />
          </div>
        </div>
      </div>
    </section>
  );
}