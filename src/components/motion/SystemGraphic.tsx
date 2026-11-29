import styles from "./SystemGraphic.module.css";

/**
 * Abstract diagram for the software + hardware statement: two domains joined
 * through a shared system. It is a concept figure, not a depiction of any
 * product. The labels come from the section's own copy.
 */
export function SystemGraphic() {
  return (
    <figure className={styles.figure}>
      <div className={styles.diagram} aria-hidden="true">
        <div className={styles.tile}>
          {/* Layered frames: digital experiences. */}
          <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.25">
            <rect x="14" y="30" width="52" height="40" rx="3" strokeOpacity="0.35" />
            <rect x="22" y="23" width="52" height="40" rx="3" strokeOpacity="0.6" />
            <rect x="30" y="16" width="52" height="40" rx="3" fill="#101419" />
            <path d="M30 26h52M38 36h22M38 44h34" strokeOpacity="0.55" />
          </svg>
        </div>

        <div className={styles.link}>
          <span className={styles.pulse} />
        </div>

        <div className={`${styles.tile} ${styles.hub}`}>
          {/* Shared system at the centre. */}
          <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.25">
            <circle cx="48" cy="48" r="34" strokeOpacity="0.3" strokeDasharray="2 5" />
            <circle cx="48" cy="48" r="21" strokeOpacity="0.6" />
            <circle cx="48" cy="48" r="6" className={styles.hubCore} />
          </svg>
        </div>

        <div className={styles.link} data-reverse="">
          <span className={styles.pulse} />
        </div>

        <div className={styles.tile}>
          {/* Component with contacts: devices. */}
          <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.25">
            <path
              d="M34 14v12M48 14v12M62 14v12M34 70v12M48 70v12M62 70v12M14 34h12M14 48h12M14 62h12M70 34h12M70 48h12M70 62h12"
              strokeOpacity="0.5"
            />
            <rect x="26" y="26" width="44" height="44" rx="4" fill="#101419" />
            <rect x="38" y="38" width="20" height="20" rx="2" strokeOpacity="0.6" />
          </svg>
        </div>
      </div>

      <figcaption className={styles.labels}>
        <span>Digital experiences</span>
        <span>Systems</span>
        <span>Devices</span>
      </figcaption>
    </figure>
  );
}
