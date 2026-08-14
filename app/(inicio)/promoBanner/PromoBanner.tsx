import styles from "./promoBanner.module.scss";

export default function PromoBanner() {
  return (
    <section className={styles.banner} aria-label="Promoción">
      <p className={styles.text}>
        <span className={styles.strong}>¡Todo a S/ 25!</span>
        <span className={styles.separator} aria-hidden="true">
          ·
        </span>
        Polos y faldas con diseños anime, K-pop y kawaii
      </p>
    </section>
  );
}