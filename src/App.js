// src/App.js
import React, { useState, useEffect, useMemo } from "react";
import { fetchHoldings, fetchCapitalGains } from "./api/mockApi";
import { computeAfterGains, netGains } from "./utils/formatters";
import GainsCard from "./components/GainsCard";
import HoldingsPanel from "./components/HoldingsPanel";
import StickyBar from "./components/StickyBar";
import styles from "./App.module.css";

function Loader() {
  return (
    <div className={styles.loaderContainer}>
      <div className={styles.loader} />
      <p className={styles.loadingText}>INITIALISING_PORTFOLIO_LINK...</p>
    </div>
  );
}

export default function App() {
  const [holdings, setHoldings] = useState([]);
  const [baseGains, setBaseGains] = useState(null);
  const [selected, setSelected] = useState(new Set());
  const [loading, setLoading] = useState(true);

  // ---- NEW: expand/collapse state ----
  const [isExpanded, setIsExpanded] = useState(false);

  // ---- NEW: sorting state ----
  const [sortKey, setSortKey] = useState("stcg.gain"); // default sort by STCG gain absolute
  const [sortDir, setSortDir] = useState("desc");

  // Load both APIs in parallel
  useEffect(() => {
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([holdingsData, capitalGainsData]) => {
        setHoldings(holdingsData);
        setBaseGains(capitalGainsData.capitalGains);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API error:", err);
        setLoading(false);
      });
  }, []);

  // ---- Sorting logic (memoized) ----
  const sortedHoldings = useMemo(() => {
    if (!holdings.length) return [];
    const sorted = [...holdings];
    sorted.sort((a, b) => {
      let aVal, bVal;
      // Handle nested properties like stcg.gain
      if (sortKey.includes('.')) {
        const keys = sortKey.split('.');
        aVal = keys.reduce((obj, k) => obj?.[k], a);
        bVal = keys.reduce((obj, k) => obj?.[k], b);
      } else {
        aVal = a[sortKey];
        bVal = b[sortKey];
      }
      // Ensure numeric comparison for numbers
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
      }
      // String comparison
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [holdings, sortKey, sortDir]);

  // After gains calculation uses sorted holdings? Usually based on original order, but fine.
  const afterGains = useMemo(() => {
    if (!baseGains) return null;
    return computeAfterGains(baseGains, sortedHoldings, selected);
  }, [baseGains, sortedHoldings, selected]);

  const preRealised = baseGains ? netGains(baseGains) : 0;
  const afterRealised = afterGains ? netGains(afterGains) : 0;
  const savings = preRealised > afterRealised ? preRealised - afterRealised : null;

  // Selection handlers
  const toggleRow = (index) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
  };

  const toggleAll = (clear = false) => {
    if (clear) {
      setSelected(new Set());
      return;
    }
    // If you want to select only loss positions, modify here:
    const lossIndices = sortedHoldings.reduce((acc, h, idx) => {
      if (h.stcg?.gain < 0) acc.push(idx);
      return acc;
    }, []);
    const allSelected = selected.size === sortedHoldings.length;
    setSelected(allSelected ? new Set() : new Set(lossIndices));
  };

  // ---- NEW: sorting handler ----
  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className={styles.container}>
      <header className={`${styles.topbar} fade-up`}>
        <h1 className={styles.title}>
          AURORA_<span>NOIR</span>
        </h1>
        <span className="mono" style={{ fontSize: 12, opacity: 0.6 }}>
          SYSTEM_PORTFOLIO_V2.0
        </span>
      </header>

      <div className={`${styles.banner} fade-up stagger-1`} role="note">
        <span className={styles.bannerIcon}>⚡</span>
        <p className={styles.bannerText}>
          <strong>ACTION_REQUIRED:</strong> Select assets below to realise
          losses. This will offset your capital gains and reduce your tax liability.
          Updates reflected in real-time.
        </p>
      </div>

      <div className={`${styles.cardsGrid} fade-up stagger-2`}>
        <GainsCard title="PRE_HARVEST" data={baseGains} isDark={true} savings={null} />
        <GainsCard title="POST_HARVEST" data={afterGains} isDark={false} savings={savings} />
      </div>

      <div className="fade-up stagger-3">
        <HoldingsPanel
          holdings={sortedHoldings}          // use sorted array
          selected={selected}
          onToggleRow={toggleRow}
          onToggleAll={toggleAll}
          isExpanded={isExpanded}            // ✅ new prop
          onToggleExpand={() => setIsExpanded(prev => !prev)} // ✅ new prop
          sortKey={sortKey}                  // ✅ new prop
          sortDir={sortDir}                  // ✅ new prop
          onSort={handleSort}                // ✅ new prop
        />
      </div>

      <StickyBar savings={savings} />

      <footer className={styles.footer}>
        // TERMINAL_END // DATA_VERIFIED_2024
      </footer>

      {savings !== null && savings > 0 && <div style={{ height: 80 }} aria-hidden="true" />}
    </div>
  );
}