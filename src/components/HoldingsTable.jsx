// src/components/HoldingsTable.jsx
import React from "react";
import Checkbox from "./Checkbox";
import { fmtINR, fmtQty, fmtPrice } from "../utils/formatters";
import styles from "./HoldingsTable.module.css";

const DEFAULT_LOGO =
  "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg";

export default function HoldingsTable({ holdings, selected, onToggleRow, onToggleAll }) {
  const allSelected  = holdings.length > 0 && selected.size === holdings.length;
  const someSelected = selected.size > 0 && selected.size < holdings.length;

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.thCheck}>
              <Checkbox
                checked={allSelected}
                indeterminate={someSelected}
                onChange={onToggleAll}
                label="Select all holdings"
              />
            </th>
            <th className={styles.thLeft}>Asset</th>
            <th className={styles.thRight}>Holdings / Avg Buy Price</th>
            <th className={styles.thRight}>Current Price</th>
            <th className={styles.thRight}>Short-Term Gain</th>
            <th className={styles.thRight}>Long-Term Gain</th>
            <th className={styles.thRight}>Amount to Sell</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((h, i) => {
            const isSel = selected.has(i);
            return (
              <tr
                key={`${h.coin}-${i}`}
                className={isSel ? styles.rowSelected : styles.row}
                onClick={() => onToggleRow(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && onToggleRow(i)}
                aria-pressed={isSel}
              >
                {/* Checkbox */}
                <td className={styles.tdCheck}>
                  <Checkbox
                    checked={isSel}
                    onChange={() => onToggleRow(i)}
                    label={`Select ${h.coin}`}
                  />
                </td>

                {/* Asset */}
                <td>
                  <div className={styles.assetCell}>
                    <img
                      src={h.logo}
                      alt={h.coin}
                      className={styles.logo}
                      onError={(e) => (e.target.src = DEFAULT_LOGO)}
                    />
                    <div>
                      <div className={styles.coinSymbol}>{h.coin}</div>
                      <div className={styles.coinName}>{h.coinName}</div>
                    </div>
                  </div>
                </td>

                {/* Holdings / Avg Buy Price */}
                <td className={styles.tdRight}>
                  <div className={styles.mainVal}>{fmtQty(h.totalHolding)} {h.coin}</div>
                  <div className={styles.subVal}>Avg: {fmtPrice(h.averageBuyPrice)}</div>
                </td>

                {/* Current Price */}
                <td className={`${styles.tdRight} ${styles.bold}`}>
                  {fmtPrice(h.currentPrice)}
                </td>

                {/* Short-Term Gain */}
                <td className={styles.tdRight}>
                  <div className={`${styles.gainVal} ${h.stcg.gain >= 0 ? styles.pos : styles.neg}`}>
                    {h.stcg.gain >= 0 ? "+" : "−"}{fmtINR(h.stcg.gain)}
                  </div>
                  <div className={styles.subVal}>{fmtQty(h.stcg.balance)} {h.coin}</div>
                </td>

                {/* Long-Term Gain */}
                <td className={styles.tdRight}>
                  {h.ltcg.balance > 0 ? (
                    <>
                      <div className={`${styles.gainVal} ${h.ltcg.gain >= 0 ? styles.pos : styles.neg}`}>
                        {h.ltcg.gain >= 0 ? "+" : "−"}{fmtINR(h.ltcg.gain)}
                      </div>
                      <div className={styles.subVal}>{fmtQty(h.ltcg.balance)} {h.coin}</div>
                    </>
                  ) : (
                    <span className={styles.dash}>—</span>
                  )}
                </td>

                {/* Amount to Sell */}
                <td className={styles.tdRight}>
                  {isSel ? (
                    <span className={styles.sellPill}>
                      {fmtQty(h.totalHolding)} {h.coin}
                    </span>
                  ) : (
                    <span className={styles.dash}>—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}