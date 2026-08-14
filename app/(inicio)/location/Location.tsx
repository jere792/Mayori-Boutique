"use client";

import { useState } from "react";
import styles from "./location.module.scss";

const ADDRESS = "Parque Próceres de la Independencia, Jesús María, Lima";
const MAPS_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS,
)}`;
const MAPS_DIRECTIONS_URL = (lat: number, lng: number) =>
  `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${encodeURIComponent(
    ADDRESS,
  )}`;
const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  ADDRESS,
)}&z=15&output=embed`;
const ROUTE_EMBED_URL = (lat: number, lng: number) =>
  `https://maps.google.com/maps?saddr=${lat},${lng}&daddr=${encodeURIComponent(
    ADDRESS,
  )}&output=embed`;

const DETAILS = [
  {
    title: "Ubicación",
    text: "Parque Próceres de la Independencia – Jesús María",
  },
  {
    title: "Horarios",
    text: "12:00 p. m. – 9:00 p. m.",
  },
  {
    title: "Atención",
    text: "Escríbenos por WhatsApp para reservar tu diseño.",
  },
];

export default function Location() {
  const [mapUrl, setMapUrl] = useState(MAPS_EMBED_URL);
  const [status, setStatus] = useState<string | null>(null);

  const getRoute = () => {
    if (!navigator.geolocation) {
      setStatus("Tu navegador no soporta geolocalización.");
      return;
    }

    setStatus("Obteniendo tu ubicación…");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setMapUrl(ROUTE_EMBED_URL(latitude, longitude));
        setStatus(null);
        document
          .getElementById("ubicacion")
          ?.scrollIntoView({ behavior: "smooth" });
      },
      () => {
        setStatus(
          "No pudimos obtener tu ubicación. Actívala en tu navegador o usa la ruta en Google Maps.",
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    );
  };

  return (
    <section className={styles.section} id="ubicacion">
      <div className={styles.header}>
        <h2 className={styles.title}>Visítanos en la feria</h2>
        <p className={styles.subtitle}>
          Estamos en el stand 34 con todos nuestros polos y faldas.
        </p>
      </div>

      <div className={styles.mapWrap}>
        <iframe
          className={styles.map}
          src={mapUrl}
          title="Mapa: Parque Próceres de la Independencia"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {status && <p className={styles.status}>{status}</p>}

      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={getRoute}>
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
          </svg>
          Cómo llegar
        </button>
        <a
          href={MAPS_SEARCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2a10 10 0 0 0-8.66 15.1L12 22l8.66-4.9A10 10 0 0 0 12 2Zm0 13a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
          </svg>
          Abrir en Google Maps
        </a>
      </div>

      <div className={styles.card}>
        {DETAILS.map((detail) => (
          <div key={detail.title} className={styles.cardRow}>
            <span className={styles.cardLabel}>{detail.title}</span>
            <span className={styles.cardText}>{detail.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}