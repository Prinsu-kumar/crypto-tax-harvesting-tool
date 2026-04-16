// src/components/StickyBar.jsx
import React from "react";
import { fmtINR } from "../utils/formatters";
import styles from "./StickyBar.module.css";

/**
 * Fixed bottom savings bar — visible only when savings > 0.
 */
export default function StickyBar({ savings }) {
  if (!savings || savings <= 0) return null;
  return (
    <div className={styles.bar} role="status" aria-live="polite">
      <div>
        <div className={styles.label}>Estimated Tax Savings</div>
        <div className={styles.amount}>{fmtINR(savings)}</div>
      </div>
      <span className={styles.emoji}>🎉</span>
    </div>
  );
}