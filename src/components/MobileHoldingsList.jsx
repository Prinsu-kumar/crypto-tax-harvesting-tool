// src/components/MobileHoldingsList.jsx
import React from "react";
import Checkbox from "./Checkbox";
import { fmtINR, fmtQty, fmtPrice } from "../utils/formatters";
import styles from "./MobileHoldingsList.module.css";

const DEFAULT_LOGO =
  "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg";

export default function MobileHoldingsList({
  holdings,
  selected,
  onToggleRow,
  onToggleAll,
}) {
  const allSelected  = holdings.length > 0 && selected.size === holdings.length;
  const someSelected = selected.size > 0 && selected.size < holdings.length;

  return (
    <div className={styles.list}>
      {/* Select-all bar */}
      <div className={styles.selectAllBar}>
        <Checkbox
          checked={allSelected}
          indeterminate={someSelected}
          onChange={onToggleAll}
          label="Select all"
        />
        <span className={styles.selectAllLabel}>
          {allSelected ? "Deselect All" : "Select All"} ({holdings.length} assets)
        </span>
      </div>

      {/* Cards */}
      {holdings.map((h, i) => {
        const isSel = selected.has(i);
        return (
          <div
            key={`${h.coin}-${i}`}
            className={`${styles.card} ${isSel ? styles.cardSelected : ""}`}
            onClick={() => onToggleRow(i)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && onToggleRow(i)}
            aria-pressed={isSel}
          >
            <div className={styles.checkWrap}>
              <Checkbox
                checked={isSel}
                onChange={() => onToggleRow(i)}
                label={`Select ${h.coin}`}
              />
            </div>

            <img
              src={h.logo}
              alt={h.coin}
              className={styles.logo}
              onError={(e) => (e.target.src = DEFAULT_LOGO)}
            />

            <div className={styles.body}>
              {/* Top row: name + current price */}
              <div className={styles.topRow}>
                <div>
                  <div className={styles.coinSymbol}>{h.coin}</div>
                  <div className={styles.coinName}>{h.coinName}</div>
                </div>
                <div className={styles.priceBlock}>
                  <div className={styles.priceVal}>{fmtPrice(h.currentPrice)}</div>
                  <div className={styles.priceLabel}>Current Price</div>
                </div>
              </div>

              {/* Stat tiles */}
              <div className={styles.tiles}>
                <div className={styles.tile}>
                  <div className={styles.tileLabel}>Holdings</div>
                  <div className={styles.tileVal}>{fmtQty(h.totalHolding)} {h.coin}</div>
                  <div className={styles.tileSub}>Avg: {fmtPrice(h.averageBuyPrice)}</div>
                </div>

                <div className={styles.tile}>
                  <div className={styles.tileLabel}>ST Gain</div>
                  <div className={`${styles.tileVal} ${h.stcg.gain >= 0 ? styles.pos : styles.neg}`}>
                    {h.stcg.gain >= 0 ? "+" : "−"}{fmtINR(h.stcg.gain)}
                  </div>
                  <div className={styles.tileSub}>{fmtQty(h.stcg.balance)} {h.coin}</div>
                </div>

                {h.ltcg.balance > 0 && (
                  <div className={styles.tile}>
                    <div className={styles.tileLabel}>LT Gain</div>
                    <div className={`${styles.tileVal} ${h.ltcg.gain >= 0 ? styles.pos : styles.neg}`}>
                      {h.ltcg.gain >= 0 ? "+" : "−"}{fmtINR(h.ltcg.gain)}
                    </div>
                    <div className={styles.tileSub}>{fmtQty(h.ltcg.balance)} {h.coin}</div>
                  </div>
                )}
              </div>

              {/* Sell pill */}
              {isSel && (
                <div className={styles.sellPill}>
                  🛒 Sell: {fmtQty(h.totalHolding)} {h.coin}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}