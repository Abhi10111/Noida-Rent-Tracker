export const formatINR = (val) => {
  if (val === null || val === undefined || Number.isNaN(val)) return "—";
  return `₹${Math.round(val).toLocaleString("en-IN")}`;
};


export const formatRangeINR = (minVal, maxVal) => {
  if (minVal === null || maxVal === null || minVal === undefined || maxVal === undefined) {
    return "—";
  }
  if (minVal === maxVal) return formatINR(minVal);
  return `${formatINR(minVal)} – ${formatINR(maxVal)}`;
};

export const formatLakhs = (val) => {
  if (val === null || val === undefined || Number.isNaN(val)) return "—";
  return `₹${(val / 100000).toFixed(2)}L`;
};


export const formatLakhsRange = (minVal, maxVal) => {
  if (minVal === null || maxVal === null) return "—";
  if (minVal === maxVal) return formatLakhs(minVal);
  return `${formatLakhs(minVal)} – ${formatLakhs(maxVal)}`;
};
