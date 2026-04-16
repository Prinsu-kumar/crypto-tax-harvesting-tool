// src/utils/formatters.js

/**
 * Format a number as Indian Rupee (₹).
 */
export const fmtINR = (n) => {
  const abs = Math.abs(n);
  if (abs === 0) return "₹0.00";
  if (abs < 0.01) return "₹0.00"; // Treat tiny amounts as zero for UX
  
  return `₹${abs.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

/** Format a token quantity — handles very small / very large numbers */
export const fmtQty = (n) => {
  const abs = Math.abs(n);
  if (abs === 0) return "0";
  if (abs < 0.000001) return "< 0.000001";
  
  if (abs >= 1_000_000)
    return n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  if (abs >= 1000)
    return n.toLocaleString("en-IN", { maximumFractionDigits: 4 });
  return n.toLocaleString("en-IN", { maximumSignificantDigits: 6 });
};

/** Format a price in INR with appropriate decimal places */
export const fmtPrice = (p) => {
  const abs = Math.abs(p);
  if (abs === 0) return "₹0";
  if (abs < 0.00000001) return "< ₹0.00000001";
  
  if (abs >= 1000)
    return `₹${p.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
  if (abs >= 1) return `₹${p.toFixed(2)}`;
  return `₹${p.toFixed(6)}`;
};

/**
 * Compute "after harvesting" capital gains given base gains
 * and an array of selected holdings.
 */
export const computeAfterGains = (baseGains, holdings, selectedIndices) => {
  let sp = baseGains.stcg.profits;
  let sl = baseGains.stcg.losses;
  let lp = baseGains.ltcg.profits;
  let ll = baseGains.ltcg.losses;

  holdings.forEach((h, i) => {
    if (!selectedIndices.has(i)) return;

    // Short-term
    if (h.stcg.gain > 0) sp += h.stcg.gain;
    else if (h.stcg.gain < 0) sl += Math.abs(h.stcg.gain);

    // Long-term
    if (h.ltcg.gain > 0) lp += h.ltcg.gain;
    else if (h.ltcg.gain < 0) ll += Math.abs(h.ltcg.gain);
  });

  return {
    stcg: { profits: sp, losses: sl },
    ltcg: { profits: lp, losses: ll },
  };
};

/**
 * Format a number into the Indian numbering system (Lakh/Crore).
 * Useful for human-readable "at a glance" tooltips.
 */
export const fmtHumanPrice = (n) => {
  const abs = Math.abs(n);
  if (abs >= 10000000) return `₹${(abs / 10000000).toFixed(2)} Cr`;
  if (abs >= 100000) return `₹${(abs / 100000).toFixed(2)} Lakh`;
  if (abs >= 1000) return `₹${(abs / 1000).toFixed(2)} K`;
  return fmtINR(n);
};

/** Net gains = profits - losses */
export const netGains = (gains) =>
  gains.stcg.profits - gains.stcg.losses + (gains.ltcg.profits - gains.ltcg.losses);