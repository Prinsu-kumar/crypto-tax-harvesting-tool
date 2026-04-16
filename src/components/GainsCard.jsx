// src/components/GainsCard.jsx
import React from "react";
import { fmtINR } from "../utils/formatters";
import styles from "./GainsCard.module.css";

/** Small "i" info badge */
const InfoBadge = () => <span className={styles.infoBadge} title="Based on your transaction history">i</span>;

/**
 * Displays capital gains data (pre or post harvesting).
 * @param {string}  title    - Card heading
 * @param {object}  data     - { stcg: {profits, losses}, ltcg: {profits, losses} }
 * @param {boolean} isDark   - dark background (pre) vs blue gradient (after)
 * @param {number|null} savings - tax savings amount; shown only when > 0 and !isDark
 */
export default function GainsCard({ title, data, isDark, savings }) {
  const stcgNet = data.stcg.profits - data.stcg.losses;
  const ltcgNet = data.ltcg.profits - data.ltcg.losses;
  const realised = stcgNet + ltcgNet;

  const gainClass = (v) =>
    v > 0 ? styles.positive : v < 0 ? styles.negative : styles.neutral;

  return (
    <div className={`${styles.card} ${isDark ? styles.dark : styles.blue}`}>
      {/* Decorative orbs */}
      <span className={styles.orb1} aria-hidden="true" />
      <span className={styles.orb2} aria-hidden="true" />

      <h3 className={styles.cardTitle}>
        <span className={styles.titleIcon}>{isDark ? "📋" : "✨"}</span>
        {title}
      </h3>

      {/* ── Short-Term ── */}
      <p className={styles.sectionLabel}>Short-Term Gains <InfoBadge /></p>
      <div className={styles.rowGroup}>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Profits</span>
          <span className={`${styles.rowVal} ${styles.positive}`}>{fmtINR(data.stcg.profits)}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Losses</span>
          <span className={`${styles.rowVal} ${styles.negative}`}>- {fmtINR(data.stcg.losses)}</span>
        </div>
        <div className={`${styles.row} ${styles.rowBold}`}>
          <span className={styles.rowLabel}>Net Capital Gains</span>
          <span className={`${styles.rowVal} ${gainClass(stcgNet)}`}>
            {stcgNet < 0 ? "- " : ""}{fmtINR(stcgNet)}
          </span>
        </div>
      </div>

      {/* ── Long-Term ── */}
      <p className={styles.sectionLabel}>Long-Term Gains <InfoBadge /></p>
      <div className={styles.rowGroup}>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Profits</span>
          <span className={`${styles.rowVal} ${styles.positive}`}>{fmtINR(data.ltcg.profits)}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Losses</span>
          <span className={`${styles.rowVal} ${styles.negative}`}>- {fmtINR(data.ltcg.losses)}</span>
        </div>
        <div className={`${styles.row} ${styles.rowBold}`}>
          <span className={styles.rowLabel}>Net Capital Gains</span>
          <span className={`${styles.rowVal} ${gainClass(ltcgNet)}`}>
            {ltcgNet < 0 ? "- " : ""}{fmtINR(ltcgNet)}
          </span>
        </div>
      </div>

      {/* ── Realised ── */}
      <div className={styles.realisedRow}>
        <span className={styles.realisedLabel}>Realised Capital Gains <InfoBadge /></span>
        <span className={`${styles.realisedVal} ${gainClass(realised)}`}>
          {realised < 0 ? "- " : ""}{fmtINR(realised)}
        </span>
      </div>

      {/* ── Savings pill (after-harvesting card only) ── */}
      {!isDark && savings !== null && savings > 0 && (
        <div className={styles.savingsPill}>
          <span className={styles.savingsEmoji}>🎉</span>
          <div className={styles.savingsText}>
            You're going to save{" "}
            <strong className={styles.savingsAmount}>{fmtINR(savings)}</strong>{" "}
            in taxes!
          </div>
        </div>
      )}
    </div>
  );
}