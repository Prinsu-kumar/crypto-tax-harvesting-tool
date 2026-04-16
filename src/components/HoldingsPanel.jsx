// src/components/HoldingsPanel.jsx
import React from "react";
import HoldingsTable from "./HoldingsTable";
import MobileHoldingsList from "./MobileHoldingsList";
import styles from "./HoldingsPanel.module.css";

export default function HoldingsPanel({
  holdings,
  selected,
  onToggleRow,
  onToggleAll,
  isExpanded,
  onToggleExpand,
  sortKey,
  sortDir,
  onSort,
}) {
  const handleClear = () => onToggleAll(true);
  const displayedHoldings = isExpanded ? holdings : holdings.slice(0, 4);

  return (
    <section className={styles.panel} aria-label="Holdings">
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Holdings</h2>
          <p className={styles.meta}>
            {selected.size === 0
              ? `${holdings.length} assets — select to harvest losses`
              : `${selected.size} of ${holdings.length} assets selected`}
          </p>
        </div>
        {selected.size > 0 && (
          <button className={styles.clearBtn} onClick={handleClear}>
            ✕ Clear All
          </button>
        )}
      </div>

      <div className={styles.desktopOnly}>
        <HoldingsTable
          holdings={displayedHoldings}
          selected={selected}
          onToggleRow={onToggleRow}
          onToggleAll={() => onToggleAll(false)}
          sortKey={sortKey}
          sortDir={sortDir}
          onSort={onSort}
        />
      </div>

      <div className={styles.mobileOnly}>
        <MobileHoldingsList
          holdings={displayedHoldings}
          selected={selected}
          onToggleRow={onToggleRow}
          onToggleAll={() => onToggleAll(false)}
        />
      </div>

      {holdings.length > 4 && (
        <div className={styles.viewAllContainer}>
          <button className={styles.viewAllBtn} onClick={onToggleExpand}>
            {isExpanded ? 'Show Less' : `View All Holdings (${holdings.length})`}
          </button>
        </div>
      )}

      <div className={styles.footer}>
        <span className={styles.hint}>Tap / click a row to select it for harvesting</span>
        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <span className={`${styles.dot} ${styles.dotGreen}`} /> Gains
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.dot} ${styles.dotRed}`} /> Losses
          </span>
          {selected.size > 0 && (
            <span className={`${styles.legendItem} ${styles.legendSelected}`}>
              ✓ {selected.size} selected
            </span>
          )}
        </div>
      </div>
    </section>
  );
}