import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  Building2,
  MapPin,
  Clock,
  Train,
  Zap,
  FileText,
  ExternalLink,
  Maximize2,
  X,
  Check,
  CheckCircle2,
  AlertTriangle,
  Info,
  Trash2,
  RotateCcw,
  ShieldCheck,
  Layers,
  BedDouble,
  Bath,
  Sun,
  Snowflake,
  Compass,
  Crosshair,
  Scale,
  Calculator,
  SlidersHorizontal,
  Pin,
} from "lucide-react";
import { ZONE_STYLES, SOCIETIES } from "./Societies";
import { formatINR, formatRangeINR, formatLakhs, formatLakhsRange} from "./Utils";

/**
 * ============================================================================
 * VERIFIED DATASET (16 SOCIETIES, 52 FLOOR CONFIGURATIONS)
 * 100% Direct Single-Unit Listings Only (99acres spid-...). Zero society feeds.
 * Rent ranges are NEVER hardcoded — always computed via computeTierMetrics().
 * ============================================================================
 */


// Flat lookup array (each entry holds layout + parent society reference)
const ALL_LAYOUT_ENTRIES = SOCIETIES.flatMap((society) =>
  society.layouts.map((layout) => ({
    layout,
    society,
  }))
);

/**
 * ============================================================================
 * PURE COMPUTATION ENGINE — STRICT LINK-TO-PRICE INTEGRITY (100% DIRECT UNITS)
 * ============================================================================
 */
function computeTierMetrics(layout, tier) {
  const source = layout[tier] || [];
  if (source.length === 0) return null;

  const listings = source.map((l) => {
    const maint = l.maintIncluded
      ? 0
      : l.customMaint !== undefined
      ? l.customMaint
      : layout.estMaint;
    const allIn = l.rent + maint;
    const base = l.rent;
    return {
      ...l,
      maint,
      allIn,
      base,
    };
  });

  const bases = listings.map((x) => x.base);
  const allIns = listings.map((x) => x.allIn);
  const maints = listings.map((x) => x.maint);

  const minBase = Math.min(...bases);
  const maxBase = Math.max(...bases);
  const minAllIn = Math.min(...allIns);
  const maxAllIn = Math.max(...allIns);
  const midAllIn = Math.round((minAllIn + maxAllIn) / 2);
  const minMaint = Math.min(...maints);
  const maxMaint = Math.max(...maints);
  const allMaintIncluded = listings.every((x) => x.maintIncluded);

  return {
    count: listings.length,
    listings,
    minBase,
    maxBase,
    minAllIn,
    maxAllIn,
    midAllIn,
    minMaint,
    maxMaint,
    allMaintIncluded,
    minPerSqft: Math.round(minAllIn / layout.sba),
    maxPerSqft: Math.round(maxAllIn / layout.sba),
    total24Min: minAllIn * 24,
    total24Max: maxAllIn * 24,
    total24Mid: Math.round(((minAllIn + maxAllIn) / 2) * 24),
  };
}








/**
 * ============================================================================
 * SUB-COMPONENT: CARD C — OFFICIAL BUILDER FLOOR PLAN VIEWER (ZERO FAKE SVGs)
 * ============================================================================
 */
function OfficialBrochureViewer({ society, selectedLayout }) {
  const [embedMode, setEmbedMode] = useState("inline"); // 'inline' (gdocs) | 'native'
  const [pdfIdx, setPdfIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Reset PDF index when switching society
  useEffect(() => {
    setPdfIdx(0);
  }, [society.id]);

  const activePdf = society.pdfs[pdfIdx] || society.pdfs[0];
  const gdocsSrc = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
    activePdf.url
  )}`;
  const iframeSrc = embedMode === "inline" ? gdocsSrc : `${activePdf.url}#view=FitH`;

  return (
    <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      {/* Header Row */}
      <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 mt-0.5 shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
              Official Builder Floor Plan Viewer — {selectedLayout.label}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Inspect actual room placement, washrooms, kitchen, and balcony walls directly from the official UP-RERA drawings or builder brochure.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          Audit: Official Floor Plan PDF
        </span>
      </div>

      {/* Toolbar */}
      <div className="px-5 py-3 bg-slate-50/70 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Embed Engine Switch */}
          <div className="inline-flex rounded-lg bg-white p-0.5 border border-slate-200 shadow-sm text-xs font-semibold">
            <button
              type="button"
              onClick={() => setEmbedMode("inline")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                embedMode === "inline"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Official PDF (Inline)
            </button>
            <button
              type="button"
              onClick={() => setEmbedMode("native")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                embedMode === "native"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Native PDF Embed
            </button>
          </div>

          {/* Alternate PDF Selector */}
          {society.pdfs.length > 1 && (
            <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-white p-0.5 border border-slate-200 text-xs">
              {society.pdfs.map((pdf, i) => (
                <button
                  key={pdf.url}
                  type="button"
                  onClick={() => setPdfIdx(i)}
                  className={`px-2.5 py-1.5 rounded-md font-semibold transition-colors ${
                    pdfIdx === i
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {pdf.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Expand Fullscreen
          </button>
          <a
            href={activePdf.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
          >
            Open Official PDF in New Tab
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Brochure Lookup Banner */}
      <div className="px-5 py-2.5 bg-indigo-50/70 border-b border-indigo-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-slate-700">
          <Layers className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span>
            <strong className="text-slate-900">Document Lookup:</strong> Inspect{" "}
            <strong className="text-indigo-700">{selectedLayout.label}</strong>{" "}
            <span className="text-slate-600">({selectedLayout.areaNote}).</span>
          </span>
        </div>
        <span className="text-[11px] text-slate-500">
          Blank frame? Switch to <strong>Native PDF Embed</strong> or open in a new tab.
        </span>
      </div>

      {/* Embedded PDF Viewer */}
      <div className="w-full h-[520px] bg-slate-100 relative">
        <iframe
          key={`${embedMode}-${activePdf.url}`}
          src={iframeSrc}
          title={`${society.name} — ${activePdf.label}`}
          className="w-full h-full border-0"
        />
      </div>

      {/* Official CAD Floor-Plan Portal Links Footer */}
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Verified CAD Portals:
          </span>
          {society.cadLinks.map((cad) => (
            <a
              key={cad.url}
              href={cad.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold transition-colors"
            >
              {cad.label}
              <ExternalLink className="w-3 h-3 opacity-75" />
            </a>
          ))}
        </div>
        <span className="text-[11px] text-slate-400 font-mono truncate max-w-xs">
          {activePdf.label}
        </span>
      </div>

      {/* Fullscreen Modal Overlay */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[92vh] flex flex-col overflow-hidden border border-slate-700">
            <div className="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-300" />
                <span className="text-sm font-bold">
                  {society.name} — {selectedLayout.label} ({activePdf.label})
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg bg-slate-800 p-0.5 border border-slate-700 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setEmbedMode("inline")}
                    className={`px-2.5 py-1 rounded-md ${
                      embedMode === "inline" ? "bg-indigo-600 text-white" : "text-slate-300"
                    }`}
                  >
                    Inline Viewer
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmbedMode("native")}
                    className={`px-2.5 py-1 rounded-md ${
                      embedMode === "native" ? "bg-indigo-600 text-white" : "text-slate-300"
                    }`}
                  >
                    Native Embed
                  </button>
                </div>
                <a
                  href={activePdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                >
                  Open PDF
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsFullscreen(false)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white transition-colors"
                  aria-label="Close fullscreen modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-100">
              <iframe
                key={`modal-${embedMode}-${activePdf.url}`}
                src={iframeSrc}
                title={`${society.name} Fullscreen Official Brochure`}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/**
 * ============================================================================
 * SUB-COMPONENT: TAB 2 — RENT VS. COMMUTE RADAR
 * Plots strictly verified direct unit layouts matching current filters
 * ============================================================================
 */
function RentCommuteRadar({
  activeTier,
  zoneFilter,
  configFilter,
  maxBudget,
  dgAcOnly,
  onSelectFromRadar,
}) {
  const [hoveredId, setHoveredId] = useState(null);

  const { plotted, unpricedCount } = useMemo(() => {
    const rawPlotted = [];
    let unpriced = 0;
    const commuteSlots = {};

    ALL_LAYOUT_ENTRIES.forEach(({ layout, society }) => {
      if (zoneFilter !== "All Zones" && society.zone !== zoneFilter) return;
      if (configFilter !== "All Configs" && layout.category !== configFilter) return;
      if (dgAcOnly && !society.dgAcBackup) return;

      const metrics = computeTierMetrics(layout, activeTier);
      if (!metrics) {
        unpriced += 1;
        return;
      }
      if (metrics.minAllIn > maxBudget) return;

      const key = String(society.commuteMid);
      commuteSlots[key] = (commuteSlots[key] || 0) + 1;
      rawPlotted.push({
        layout,
        society,
        metrics,
        slotIdx: commuteSlots[key] - 1,
      });
    });

    const withJitter = rawPlotted.map((item) => {
      const key = String(item.society.commuteMid);
      const countAtSlot = commuteSlots[key];
      const offset =
        countAtSlot > 1 ? (item.slotIdx - (countAtSlot - 1) / 2) * 0.55 : 0;
      return {
        ...item,
        plotX: Math.max(12.5, Math.min(37.5, item.society.commuteMid + offset)),
      };
    });

    withJitter.sort((a, b) => a.metrics.midAllIn - b.metrics.midAllIn);
    return { plotted: withJitter, unpricedCount: unpriced };
  }, [activeTier, zoneFilter, configFilter, maxBudget, dgAcOnly]);

  const hoveredItem = hoveredId ? plotted.find((p) => p.layout.id === hoveredId) : null;

  const width = 760;
  const height = 400;
  const pad = { top: 28, right: 32, bottom: 52, left: 68 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const minX = 12;
  const maxX = 38;
  const minY = 20000;
  const maxY = useMemo(() => {
    const highest = plotted.reduce((m, p) => Math.max(m, p.metrics.maxAllIn), 60000);
    if (highest > 95000) return 135000;
    if (highest > 65000) return 95000;
    return 65000;
  }, [plotted]);

  const sx = (mins) => pad.left + ((mins - minX) / (maxX - minX)) * plotW;
  const sy = (rs) =>
    pad.top + plotH - ((Math.max(minY, Math.min(maxY, rs)) - minY) / (maxY - minY)) * plotH;

  const xTicks = [15, 20, 25, 30, 35];
  const yTicks =
    maxY > 95000
      ? [20000, 45000, 70000, 95000, 120000, 135000]
      : maxY > 65000
      ? [20000, 35000, 50000, 65000, 80000, 95000]
      : [20000, 30000, 40000, 50000, 60000, 65000];
  const tierLabel = activeTier === "semi" ? "Semi-Furnished" : "Fully Furnished";

  return (
    <div className="space-y-5">
      {/* Scatter Plot Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-indigo-600" />
              Rent vs. Commute Radar — {tierLabel}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Showing <strong>{plotted.length} verified priced layouts</strong> ({unpricedCount} unpriced layouts excluded; zero fabricated points). Click any dot to inspect its brochure & live links in Explorer.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            {Object.entries(ZONE_STYLES).map(([z, st]) => (
              <span key={z} className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: st.dot }} />
                {z}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 font-medium text-rose-700">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-dashed border-rose-500 bg-rose-50" />
              No AC on DG
            </span>
          </div>
        </div>

        {plotted.length === 0 ? (
          <div className="h-[340px] flex flex-col items-center justify-center rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center p-6">
            <AlertTriangle className="w-8 h-8 text-amber-500 mb-2" />
            <p className="text-sm font-bold text-slate-700">
              No verified priced layouts match your current filter settings
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Try raising Max All-In Budget or switching the furnishing tier.
            </p>
          </div>
        ) : (
          <div className="relative">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto select-none"
              role="img"
              aria-label="Scatter plot comparing Commute Time to Sector 18 against Midpoint True All-In Monthly Outflow"
            >
              <rect
                x={sx(12)}
                y={sy(38000)}
                width={sx(25) - sx(12)}
                height={sy(20000) - sy(38000)}
                fill="#ecfdf5"
                opacity="0.7"
              />
              <text x={sx(12.6)} y={sy(21400)} fontSize="10" fontWeight="700" fill="#047857">
                SWEET SPOT: ≤₹38k ALL-IN · ≤25m RIDE
              </text>

              {yTicks.map((val) => {
                const y = sy(val);
                return (
                  <g key={`y-${val}`}>
                    <line
                      x1={pad.left}
                      y1={y}
                      x2={width - pad.right}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray="3 3"
                    />
                    <text x={pad.left - 10} y={y + 4} textAnchor="end" fontSize="11" fill="#64748b">
                      ₹{val / 1000}k
                    </text>
                  </g>
                );
              })}

              {xTicks.map((val) => {
                const x = sx(val);
                return (
                  <g key={`x-${val}`}>
                    <line
                      x1={x}
                      y1={pad.top}
                      x2={x}
                      y2={height - pad.bottom}
                      stroke="#e2e8f0"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={x}
                      y={height - pad.bottom + 18}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#64748b"
                    >
                      {val}m
                    </text>
                  </g>
                );
              })}

              <line
                x1={pad.left}
                y1={pad.top}
                x2={pad.left}
                y2={height - pad.bottom}
                stroke="#94a3b8"
                strokeWidth="1.2"
              />
              <line
                x1={pad.left}
                y1={height - pad.bottom}
                x2={width - pad.right}
                y2={height - pad.bottom}
                stroke="#94a3b8"
                strokeWidth="1.2"
              />

              <text
                x={pad.left + plotW / 2}
                y={height - 10}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="#334155"
              >
                Commute Time to Sector 18 (Wave One) — Minutes
              </text>
              <text
                x={18}
                y={pad.top + plotH / 2}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="#334155"
                transform={`rotate(-90 18 ${pad.top + plotH / 2})`}
              >
                Midpoint True All-In Monthly Outflow (₹)
              </text>

              {plotted.map((item) => {
                const { layout, society, metrics, plotX } = item;
                const cx = sx(plotX);
                const cyMid = sy(metrics.midAllIn);
                const cyMin = sy(metrics.minAllIn);
                const cyMax = sy(metrics.maxAllIn);
                const dotColor = ZONE_STYLES[society.zone].dot;
                const isHover = hoveredId === layout.id;

                return (
                  <g
                    key={layout.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredId(layout.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => onSelectFromRadar(society.id, layout.id)}
                  >
                    {metrics.minAllIn !== metrics.maxAllIn && (
                      <>
                        <line
                          x1={cx}
                          y1={cyMax}
                          x2={cx}
                          y2={cyMin}
                          stroke={dotColor}
                          strokeWidth={isHover ? 3 : 2}
                          opacity="0.6"
                        />
                        <line
                          x1={cx - 4}
                          y1={cyMax}
                          x2={cx + 4}
                          y2={cyMax}
                          stroke={dotColor}
                          strokeWidth="2"
                        />
                        <line
                          x1={cx - 4}
                          y1={cyMin}
                          x2={cx + 4}
                          y2={cyMin}
                          stroke={dotColor}
                          strokeWidth="2"
                        />
                      </>
                    )}

                    {!society.dgAcBackup && (
                      <circle
                        cx={cx}
                        cy={cyMid}
                        r={isHover ? 13 : 11}
                        fill="none"
                        stroke="#e11d48"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                      />
                    )}

                    {isHover && (
                      <circle cx={cx} cy={cyMid} r={15} fill={dotColor} opacity="0.16" />
                    )}

                    <circle
                      cx={cx}
                      cy={cyMid}
                      r={isHover ? 8.5 : 6.5}
                      fill={dotColor}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </svg>

            <div className="mt-3 min-h-[54px] px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs flex flex-wrap items-center justify-between gap-3">
              {hoveredItem ? (
                <>
                  <div>
                    <span className="font-bold text-white">{hoveredItem.society.name}</span>
                    <span className="text-slate-300"> · {hoveredItem.layout.label}</span>
                    <span className="text-slate-400"> ({hoveredItem.layout.sbaDisplay})</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 tabular-nums">
                    <span className="font-bold text-emerald-300">
                      All-In: {formatRangeINR(hoveredItem.metrics.minAllIn, hoveredItem.metrics.maxAllIn)}/mo
                    </span>
                    <span className="text-indigo-300 font-semibold">
                      {hoveredItem.society.commuteMid}m ({hoveredItem.society.commuteText})
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-semibold ${
                        hoveredItem.society.dgAcBackup
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-rose-500/20 text-rose-300"
                      }`}
                    >
                      {hoveredItem.society.dgAcBackup ? "DG AC: Yes" : "DG AC: No"}
                    </span>
                  </div>
                </>
              ) : (
                <span className="text-slate-400">
                  Hover over any plotted circle for live details · Click a point to jump straight into its official brochure & rental links.
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Clickable Table of Plotted Layouts Sorted by All-In Rent */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Verified Plotted Layouts — Sorted by All-In Outflow ({plotted.length})
          </h3>
          <span className="text-[11px] text-slate-500">Click any row to open in Explorer</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px] text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <th className="px-4 py-2.5 font-semibold">Society & Zone</th>
                <th className="px-4 py-2.5 font-semibold">Floor Configuration</th>
                <th className="px-4 py-2.5 font-semibold">Super Area</th>
                <th className="px-4 py-2.5 font-semibold">Commute</th>
                <th className="px-4 py-2.5 font-semibold">DG AC</th>
                <th className="px-4 py-2.5 font-semibold text-right">All-In Monthly ({tierLabel})</th>
                <th className="px-4 py-2.5 font-semibold text-right">₹/sq.ft</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {plotted.map(({ layout, society, metrics }) => (
                <tr
                  key={layout.id}
                  onClick={() => onSelectFromRadar(society.id, layout.id)}
                  className="hover:bg-indigo-50/50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="font-bold text-slate-900">{society.name}</div>
                    <span
                      className={`inline-block mt-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        ZONE_STYLES[society.zone].pill
                      }`}
                    >
                      {society.zone} · {society.sector}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-indigo-700">{layout.label}</td>
                  <td className="px-4 py-3 text-slate-600">{layout.sbaDisplay}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 tabular-nums">
                    {society.commuteMid}m{" "}
                    <span className="text-slate-400 font-normal">({society.commuteText})</span>
                  </td>
                  <td className="px-4 py-3">
                    {society.dgAcBackup ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Yes
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-700 font-semibold">
                        <AlertTriangle className="w-3.5 h-3.5" /> No
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900 tabular-nums">
                    {formatRangeINR(metrics.minAllIn, metrics.maxAllIn)}
                    <div className="text-[10px] font-normal text-slate-400">
                      {metrics.count} direct unit{metrics.count > 1 ? "s" : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700 tabular-nums">
                    ₹{metrics.minPerSqft}
                    {metrics.minPerSqft !== metrics.maxPerSqft ? `–${metrics.maxPerSqft}` : ""}
                  </td>
                </tr>
              ))}
              {plotted.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                    No layouts to display for current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * SUB-COMPONENT: TAB 3 — SIDE-BY-SIDE COMPARE (UP TO 4 LAYOUTS)
 * ============================================================================
 */
function CompareTab({
  pinnedIds,
  activeTier,
  onTogglePin,
  onResetDefaults,
  onClearAll,
  onInspectLayout,
  onSimulateLayout,
}) {
  const [dropdownId, setDropdownId] = useState("");
  const tierLabel = activeTier === "semi" ? "Semi-Furnished" : "Fully Furnished";

  const compared = useMemo(
    () =>
      pinnedIds
        .map((id) => ALL_LAYOUT_ENTRIES.find((e) => e.layout.id === id))
        .filter(Boolean)
        .map(({ layout, society }) => ({
          layout,
          society,
          semi: computeTierMetrics(layout, "semi"),
          furnished: computeTierMetrics(layout, "furnished"),
          active: computeTierMetrics(layout, activeTier),
        })),
    [pinnedIds, activeTier]
  );

  const shortestCommute = useMemo(() => {
    if (compared.length < 2) return null;
    return Math.min(...compared.map((c) => c.society.commuteMid));
  }, [compared]);

  const lowestActiveAllIn = useMemo(() => {
    const vals = compared.filter((c) => c.active !== null).map((c) => c.active.minAllIn);
    return vals.length >= 2 ? Math.min(...vals) : null;
  }, [compared]);

  const availableOptions = ALL_LAYOUT_ENTRIES.filter((e) => !pinnedIds.includes(e.layout.id));

  const handleAdd = () => {
    if (dropdownId && pinnedIds.length < 4) {
      onTogglePin(dropdownId);
      setDropdownId("");
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Scale className="w-4 h-4 text-indigo-600" />
            Side-by-Side Compare ({compared.length}/4)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Active Tier for ₹/sq.ft & 24-Month Spend: <strong className="text-indigo-700">{tierLabel}</strong> · Highlights lowest All-In rent and shortest commute.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {pinnedIds.length < 4 && (
            <div className="flex items-center gap-1.5">
              <select
                value={dropdownId}
                onChange={(e) => setDropdownId(e.target.value)}
                className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-700 max-w-[260px]"
              >
                <option value="">+ Add layout to compare...</option>
                {availableOptions.map(({ layout, society }) => (
                  <option key={layout.id} value={layout.id}>
                    {society.name} — {layout.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAdd}
                disabled={!dropdownId}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 disabled:bg-slate-300 text-white text-xs font-semibold hover:bg-indigo-500"
              >
                Add
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset 4 Defaults
          </button>

          {pinnedIds.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>

      {compared.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <Scale className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-bold text-slate-700">No layouts pinned for comparison</p>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            Select up to 4 layouts from the dropdown above or click "Pin to Compare" inside Explorer.
          </p>
          <button
            type="button"
            onClick={onResetDefaults}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500"
          >
            Load 4 Verified Cross-Zone Defaults
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80">
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500 w-44">
                  Parameter
                </th>
                {compared.map(({ layout, society }) => (
                  <th key={layout.id} className="p-4 align-top border-l border-slate-200">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border mb-1 ${
                            ZONE_STYLES[society.zone].pill
                          }`}
                        >
                          {society.zone} · {society.sector}
                        </span>
                        <div className="text-sm font-bold text-slate-900">{society.name}</div>
                        <div className="text-xs font-semibold text-indigo-700 mt-0.5">
                          {layout.label}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onTogglePin(layout.id)}
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        title="Unpin from Compare"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Configuration & SBA
                </td>
                {compared.map(({ layout }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200">
                    <div className="font-bold text-slate-900">{layout.category}</div>
                    <div className="text-slate-700 mt-0.5">{layout.sbaDisplay}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{layout.areaNote}</div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">Carpet Area</td>
                {compared.map(({ layout }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200 font-medium text-slate-800">
                    {layout.carpet ? `${layout.carpet.toLocaleString("en-IN")} sq. ft.` : "Not verified"}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Washrooms & Balconies
                </td>
                {compared.map(({ layout }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200 text-slate-800">
                    <span className="font-semibold">{layout.baths} Washrooms</span> · Balconies:{" "}
                    <span className="font-semibold">{layout.balconies}</span>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Commute & Nearest Metro
                </td>
                {compared.map(({ layout, society }) => {
                  const isShortest = shortestCommute === society.commuteMid;
                  return (
                    <td
                      key={layout.id}
                      className={`p-3.5 border-l border-slate-200 ${
                        isShortest ? "bg-emerald-50/60" : ""
                      }`}
                    >
                      <div className="font-bold text-slate-900 flex flex-wrap items-center gap-1.5">
                        {society.commuteText} ({society.distance})
                        {isShortest && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                            Shortest
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{society.metro}</div>
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">ACs on DG Backup</td>
                {compared.map(({ layout, society }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200">
                    {society.dgAcBackup ? (
                      <div className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Yes
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 text-rose-700 font-bold">
                        <AlertTriangle className="w-3.5 h-3.5" /> No (Lights/Fans Only)
                      </div>
                    )}
                    <div className="text-[11px] text-slate-500 mt-0.5">{society.dgNote}</div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Semi-Furnished All-In
                </td>
                {compared.map(({ layout, semi }) => {
                  const isLowest =
                    activeTier === "semi" && semi && lowestActiveAllIn === semi.minAllIn;
                  return (
                    <td
                      key={layout.id}
                      className={`p-3.5 border-l border-slate-200 tabular-nums ${
                        isLowest ? "bg-emerald-50/60" : ""
                      }`}
                    >
                      {semi ? (
                        <div>
                          <div className="text-sm font-bold text-slate-900 flex flex-wrap items-center gap-1.5">
                            {formatRangeINR(semi.minAllIn, semi.maxAllIn)}/mo
                            {isLowest && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                                Lowest
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Base: {formatRangeINR(semi.minBase, semi.maxBase)} · {semi.count} unit
                            {semi.count > 1 ? "s" : ""}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">No verified direct units</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Fully Furnished All-In
                </td>
                {compared.map(({ layout, furnished }) => {
                  const isLowest =
                    activeTier === "furnished" &&
                    furnished &&
                    lowestActiveAllIn === furnished.minAllIn;
                  return (
                    <td
                      key={layout.id}
                      className={`p-3.5 border-l border-slate-200 tabular-nums ${
                        isLowest ? "bg-emerald-50/60" : ""
                      }`}
                    >
                      {furnished ? (
                        <div>
                          <div className="text-sm font-bold text-slate-900 flex flex-wrap items-center gap-1.5">
                            {formatRangeINR(furnished.minAllIn, furnished.maxAllIn)}/mo
                            {isLowest && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                                Lowest
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Base: {formatRangeINR(furnished.minBase, furnished.maxBase)} ·{" "}
                            {furnished.count} unit{furnished.count > 1 ? "s" : ""}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">No verified direct units</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Effective ₹/sq.ft ({tierLabel})
                </td>
                {compared.map(({ layout, active }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200 font-bold text-slate-900 tabular-nums">
                    {active
                      ? `₹${active.minPerSqft}${
                          active.minPerSqft !== active.maxPerSqft ? ` – ₹${active.maxPerSqft}` : ""
                        }/sq.ft`
                      : "—"}
                  </td>
                ))}
              </tr>

              <tr className="bg-slate-50/60">
                <td className="p-3.5 font-bold text-slate-800">
                  24-Month Total Outflow ({tierLabel})
                </td>
                {compared.map(({ layout, active }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200 tabular-nums">
                    {active ? (
                      <div>
                        <div className="text-sm font-extrabold text-emerald-800">
                          {formatLakhsRange(active.total24Min, active.total24Max)}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Midpoint: {formatLakhs(active.total24Mid)}
                        </div>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">Actions</td>
                {compared.map(({ layout, society }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200">
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => onInspectLayout(society.id, layout.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-semibold hover:bg-slate-800"
                      >
                        Brochure & Links
                      </button>
                      <button
                        type="button"
                        onClick={() => onSimulateLayout(layout.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-semibold hover:bg-indigo-100"
                      >
                        Simulate 24m
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * SUB-COMPONENT: TAB 4 — SEMI-FURNISHED + FURNITURE RENTAL SIMULATOR (24M)
 * ============================================================================
 */
/**
 * ============================================================================
 * MAIN APPLICATION COMPONENT
 * ============================================================================
 */
export default function App() {
  const [activeTab, setActiveTab] = useState("explorer"); // 'explorer' | 'radar' | 'compare' | 'simulator'

  // Shared Filter Bar State (Explorer & Radar)
  const [zoneFilter, setZoneFilter] = useState("All Zones");
  const [configFilter, setConfigFilter] = useState("All Configs");
  const [activeTier, setActiveTier] = useState("semi"); // 'semi' | 'furnished'
  const [maxBudget, setMaxBudget] = useState(135000);
  const [includeEmpty, setIncludeEmpty] = useState(true);
  const [dgAcOnly, setDgAcOnly] = useState(false);

  // Master-Detail Selection State (Grouped by Society -> Floor Configuration)
  const [selectedSocietyId, setSelectedSocietyId] = useState("gaurcity2");
  const [selectedLayoutId, setSelectedLayoutId] = useState("gaur-16-1500");

  // Pinned Comparison Tray (preloaded with 4 verified layouts across all 3 zones)
  const [pinnedIds, setPinnedIds] = useState([
    "capetown-1625",
    "wisteria-1385",
    "kosmos-1310",
    "gaur-16-1500",
  ]);
  const [pinNotice, setPinNotice] = useState(null);

  // Preload layout for Furniture Rental Simulator
  const [simPreloadId, setSimPreloadId] = useState("kosmos-1310");

  // Total verified direct unit count for header badge
  const totalDirectUnits = useMemo(() => {
    return ALL_LAYOUT_ENTRIES.reduce(
      (sum, { layout }) => sum + layout.semi.length + layout.furnished.length,
      0
    );
  }, []);

  // Build grouped visible societies list for Explorer sidebar, sorted by lowest verified All-In rent ascending
  const visibleSocieties = useMemo(() => {
    const groups = [];

    SOCIETIES.forEach((society) => {
      if (zoneFilter !== "All Zones" && society.zone !== zoneFilter) return;
      if (dgAcOnly && !society.dgAcBackup) return;

      const matchingLayouts = society.layouts
        .map((layout) => {
          const metrics = computeTierMetrics(layout, activeTier);
          return { layout, metrics };
        })
        .filter(({ layout, metrics }) => {
          if (configFilter !== "All Configs" && layout.category !== configFilter) return false;
          if (!metrics) return includeEmpty;
          return metrics.minAllIn <= maxBudget;
        });

      if (matchingLayouts.length === 0) return;

      const priced = matchingLayouts.filter((x) => x.metrics !== null);
      let lowestEntry = null;
      if (priced.length > 0) {
        lowestEntry = priced.reduce((best, curr) =>
          curr.metrics.minAllIn < best.metrics.minAllIn ? curr : best
        );
      }

      groups.push({
        society,
        matchingLayouts,
        totalPlans: society.layouts.length,
        lowestMetrics: lowestEntry ? lowestEntry.metrics : null,
        lowestLayout: lowestEntry ? lowestEntry.layout : null,
      });
    });

    groups.sort((a, b) => {
      if (a.lowestMetrics && b.lowestMetrics) {
        if (a.lowestMetrics.minAllIn !== b.lowestMetrics.minAllIn) {
          return a.lowestMetrics.minAllIn - b.lowestMetrics.minAllIn;
        }
        return a.society.commuteMid - b.society.commuteMid;
      }
      if (a.lowestMetrics && !b.lowestMetrics) return -1;
      if (!a.lowestMetrics && b.lowestMetrics) return 1;
      return a.society.commuteMid - b.society.commuteMid;
    });

    return groups;
  }, [zoneFilter, configFilter, activeTier, includeEmpty, maxBudget, dgAcOnly]);

  const totalMatchingPlans = useMemo(
    () => visibleSocieties.reduce((sum, g) => sum + g.matchingLayouts.length, 0),
    [visibleSocieties]
  );

  // Auto-synchronize selectedSocietyId and selectedLayoutId whenever filters change
  useEffect(() => {
    if (visibleSocieties.length === 0) return;

    const currentGroup = visibleSocieties.find((g) => g.society.id === selectedSocietyId);
    if (!currentGroup) {
      const firstGroup = visibleSocieties[0];
      setSelectedSocietyId(firstGroup.society.id);
      setSelectedLayoutId(firstGroup.matchingLayouts[0].layout.id);
      return;
    }

    const layoutStillVisible = currentGroup.matchingLayouts.some(
      (m) => m.layout.id === selectedLayoutId
    );
    if (!layoutStillVisible) {
      setSelectedLayoutId(currentGroup.matchingLayouts[0].layout.id);
    }
  }, [visibleSocieties, selectedSocietyId, selectedLayoutId]);

  const activeGroup = useMemo(() => {
    return (
      visibleSocieties.find((g) => g.society.id === selectedSocietyId) ||
      visibleSocieties[0] ||
      null
    );
  }, [visibleSocieties, selectedSocietyId]);

  const activeLayoutObj = useMemo(() => {
    if (!activeGroup) return null;
    const found = activeGroup.matchingLayouts.find((m) => m.layout.id === selectedLayoutId);
    return found || activeGroup.matchingLayouts[0] || null;
  }, [activeGroup, selectedLayoutId]);

  const selectedSemiMetrics = useMemo(() => {
    if (!activeLayoutObj) return null;
    return computeTierMetrics(activeLayoutObj.layout, "semi");
  }, [activeLayoutObj]);

  const selectedFurnishedMetrics = useMemo(() => {
    if (!activeLayoutObj) return null;
    return computeTierMetrics(activeLayoutObj.layout, "furnished");
  }, [activeLayoutObj]);

  const activeKpiMetrics = activeTier === "semi" ? selectedSemiMetrics : selectedFurnishedMetrics;
  const activeTierLabel = activeTier === "semi" ? "Semi-Furnished" : "Fully Furnished";
  const activeTierShort = activeTier === "semi" ? "Semi" : "Furnished";

  const handleSelectSociety = (group) => {
    setSelectedSocietyId(group.society.id);
    const existing = group.matchingLayouts.find((m) => m.layout.id === selectedLayoutId);
    setSelectedLayoutId(existing ? existing.layout.id : group.matchingLayouts[0].layout.id);
  };

  const handleTogglePin = (layoutId) => {
    setPinNotice(null);
    setPinnedIds((prev) => {
      if (prev.includes(layoutId)) {
        return prev.filter((id) => id !== layoutId);
      }
      if (prev.length >= 4) {
        setPinNotice(
          "You can compare up to 4 layouts at a time. Remove one in the Compare tab first."
        );
        return prev;
      }
      return [...prev, layoutId];
    });
  };

  const handleJumpToExplorer = (societyId, layoutId) => {
    setSelectedSocietyId(societyId);
    setSelectedLayoutId(layoutId);
    setActiveTab("explorer");
  };

  const handleJumpToSimulator = (layoutId) => {
    setSimPreloadId(layoutId);
    setActiveTab("simulator");
  };

  const renderLiveListingColumn = (title, metrics, accent) => {
    const headerTone =
      accent === "indigo"
        ? "bg-indigo-50/70 border-indigo-100 text-indigo-950"
        : "bg-emerald-50/70 border-emerald-100 text-emerald-950";

    const getTagStyle = (tag) => {
      const lower = tag.toLowerCase();
      if (
        lower.includes("owner") ||
        lower.includes("no brokerage") ||
        lower.includes("verified")
      ) {
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      }
      if (lower.includes("negotiable") || lower.includes("1-mo") || lower.includes("nov")) {
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      }
      return "bg-white text-slate-600 border-slate-200";
    };

    return (
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
        <div
          className={`px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${headerTone}`}
        >
          <div>
            <div className="text-xs font-bold">{title}</div>
            {metrics ? (
              <div className="text-[11px] text-slate-600 mt-0.5 tabular-nums">
                Base: <strong>{formatRangeINR(metrics.minBase, metrics.maxBase)}</strong> · All-In:{" "}
                <strong className="text-slate-900">
                  {formatRangeINR(metrics.minAllIn, metrics.maxAllIn)}/mo
                </strong>
              </div>
            ) : (
              <div className="text-[11px] text-slate-500 mt-0.5">Range: —</div>
            )}
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 tabular-nums">
            {metrics ? `${metrics.count} direct unit${metrics.count > 1 ? "s" : ""}` : "0 units"}
          </span>
        </div>

        <div className="p-3.5 flex-1">
          {!metrics ? (
            <div className="py-8 px-4 text-center rounded-xl bg-slate-50 border border-dashed border-slate-200">
              <p className="text-xs font-bold text-slate-600">
                No verified direct unit listings found
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Explicitly left empty — zero fabricated prices or placeholder links.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {metrics.listings.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-indigo-300 hover:shadow-sm transition-all space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-900">{item.portal}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono">
                        Direct Unit #{item.id}
                      </span>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold transition-colors shrink-0"
                    >
                      Open Unit
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200/70 tabular-nums">
                    <div>
                      <span className="text-base font-extrabold text-slate-900">
                        {formatINR(item.allIn)}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">/mo all-in</span>
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Base: <strong className="text-slate-900">{formatINR(item.base)}</strong> ·{" "}
                      {item.maintIncluded ? (
                        <span className="text-emerald-700 font-semibold">Maint. Included</span>
                      ) : (
                        <span>+ {formatINR(item.maint)} maint.</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    {item.floor && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80">
                        <span className="text-slate-400">Floor:</span>{" "}
                        <strong className="text-slate-800">{item.floor}</strong>
                      </span>
                    )}
                    {item.area && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80">
                        <span className="text-slate-400">Area:</span>{" "}
                        <strong className="text-slate-800">{item.area}</strong>
                      </span>
                    )}
                    {item.deposit && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200/80 tabular-nums">
                        <span className="text-amber-700">Deposit:</span>{" "}
                        <strong>{item.deposit}</strong>
                      </span>
                    )}
                  </div>

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={`${item.id}-tag-${tIdx}`}
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getTagStyle(
                            tag
                          )}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* =====================================================================
          GLOBAL HEADER & 4 NAVIGATION TABS
          ===================================================================== */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-3.5 pb-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-sm shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
                  Noida & GNW Rental Intelligence
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  3-Adult Family Shortlist · Commute to Sector 18 (Wave One) · Complete Verified Dataset ({SOCIETIES.length} Societies, {ALL_LAYOUT_ENTRIES.length} Plans)
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Direct Unit Pages</span>
              <span className="px-1.5 py-0.5 rounded-md bg-white border border-emerald-200 text-[10px] font-bold text-emerald-800 tabular-nums">
                {totalDirectUnits} verified
              </span>
            </div>
          </div>

          <nav className="mt-3 flex items-center gap-1 overflow-x-auto">
            {[
              { id: "explorer", label: "Explorer & Official Floor Plans", icon: Compass },
              { id: "radar", label: "Rent vs. Commute Radar", icon: Crosshair },
              { id: "compare", label: `Side-by-Side Compare (${pinnedIds.length}/4)`, icon: Scale },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {pinNotice && (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-3">
          <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs font-semibold flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              {pinNotice}
            </span>
            <button
              type="button"
              onClick={() => setPinNotice(null)}
              className="text-amber-700 hover:text-amber-950"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* =====================================================================
          MAIN WORKSPACE
          ===================================================================== */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 space-y-5">
        {(activeTab === "explorer" || activeTab === "radar") && (
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 inline-flex items-center gap-1">
                  <SlidersHorizontal className="w-3 h-3" /> Zone
                </span>
                {["All Zones", "Central Noida", "Noida Expressway", "Greater Noida West"].map(
                  (z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZoneFilter(z)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        zoneFilter === z
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {z}
                    </button>
                  )
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200 text-xs font-semibold">
                  {["All Configs", "2.5 BHK", "3 BHK"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setConfigFilter(c)}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        configFilter === c
                          ? "bg-white text-indigo-700 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                <div className="inline-flex rounded-lg bg-indigo-50 p-0.5 border border-indigo-200 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTier("semi")}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      activeTier === "semi"
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "text-indigo-800 hover:bg-indigo-100"
                    }`}
                  >
                    Semi-Furnished
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTier("furnished")}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      activeTier === "furnished"
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "text-indigo-800 hover:bg-indigo-100"
                    }`}
                  >
                    Fully Furnished
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-semibold text-slate-600 whitespace-nowrap tabular-nums">
                  Max All-In Budget:{" "}
                  <strong className="text-indigo-700">{formatINR(maxBudget)}/mo</strong>
                </label>
                <input
                  type="range"
                  min="25000"
                  max="135000"
                  step="1000"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="w-36 sm:w-48 accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeEmpty}
                    onChange={(e) => setIncludeEmpty(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  Include Empty/Unpriced Layouts
                </label>

                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dgAcOnly}
                    onChange={(e) => setDgAcOnly(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <Zap className="w-3.5 h-3.5 text-emerald-600" />
                  ACs on DG Backup Only
                </label>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 1: EXPLORER & OFFICIAL FLOOR PLANS (GROUPED BY SOCIETY UX)
            =================================================================== */}
        {activeTab === "explorer" && (
          <div className="flex flex-col lg:flex-row gap-5 items-start">
            <aside className="w-full lg:w-[360px] xl:w-[375px] shrink-0 lg:sticky lg:top-[128px] lg:max-h-[calc(100vh-148px)] flex flex-col">
              <div className="flex items-center justify-between px-1 pb-2.5 text-xs">
                <span className="font-semibold text-slate-600 tabular-nums">
                  {visibleSocieties.length} societies · {totalMatchingPlans} plans
                </span>
                <span className="font-semibold text-slate-500">{activeTierLabel}</span>
              </div>

              <div className="space-y-2.5 overflow-y-auto pr-1 pb-2">
                {visibleSocieties.length === 0 ? (
                  <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center">
                    <p className="text-sm font-bold text-slate-700">No societies match filters</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Increase Max All-In Budget or enable "Include Empty/Unpriced Layouts".
                    </p>
                  </div>
                ) : (
                  visibleSocieties.map((group) => {
                    const { society, matchingLayouts, totalPlans, lowestMetrics } = group;
                    const isSelected = activeGroup?.society.id === society.id;
                    const zoneStyle = ZONE_STYLES[society.zone];

                    return (
                      <button
                        key={society.id}
                        type="button"
                        onClick={() => handleSelectSociety(group)}
                        className={`w-full text-left p-4 rounded-2xl transition-all ${
                          isSelected
                            ? "border-2 border-indigo-600 bg-indigo-50/40 shadow-sm"
                            : "border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${zoneStyle.pill}`}
                          >
                            {society.zone}
                          </span>

                          <div className="text-right tabular-nums shrink-0">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              FROM
                            </div>
                            {lowestMetrics ? (
                              <>
                                <div className="text-base font-extrabold text-indigo-700 leading-tight">
                                  {formatINR(lowestMetrics.minAllIn)}
                                </div>
                                <div className="text-[11px] text-slate-400 font-medium">
                                  ₹{lowestMetrics.minPerSqft}/sqft
                                </div>
                              </>
                            ) : (
                              <div className="text-xs font-semibold text-slate-400 mt-0.5">
                                No live data
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-1.5 pr-2">
                          <div className="text-sm font-extrabold text-slate-900 leading-snug">
                            {society.name}
                          </div>
                          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <span>{society.sector}</span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold tabular-nums">
                              <Clock className="w-3 h-3" />
                              {society.commuteMid}m
                            </span>
                            {!society.dgAcBackup && (
                              <>
                                <span>·</span>
                                <span className="text-rose-600 font-semibold text-[11px]">
                                  No DG AC
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                            <FileText className="w-3.5 h-3.5" />
                            {society.pdfs.length > 1
                              ? `${society.pdfs.length} Official PDFs`
                              : "Official PDF"}
                          </span>
                          <span className="font-bold text-slate-600 tabular-nums">
                            {matchingLayouts.length}/{totalPlans} plans
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            <div className="flex-1 min-w-0 space-y-5">
              {!activeGroup || !activeLayoutObj ? (
                <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
                  <p className="text-sm font-bold text-slate-700">Select a society to inspect</p>
                </div>
              ) : (
                <>
                  {/* CARD A — SOCIETY OVERVIEW HEADER */}
                  <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                              ZONE_STYLES[activeGroup.society.zone].pill
                            }`}
                          >
                            {activeGroup.society.zone}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {activeGroup.society.sector}
                          </span>
                        </div>
                        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                          {activeGroup.society.name}
                        </h2>
                      </div>

                      {activeGroup.society.dgAcBackup ? (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <div>
                            <div>ACs on DG Backup: Yes</div>
                            <div className="text-[11px] font-medium text-emerald-700">
                              {activeGroup.society.dgNote}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold">
                          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                          <div>
                            <div>ACs on DG Backup: No</div>
                            <div className="text-[11px] font-medium text-rose-700">
                              {activeGroup.society.dgNote}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-0.5">
                          <Clock className="w-3 h-3" /> Commute to Sec 18 (Wave One)
                        </div>
                        <div className="font-bold text-slate-900">
                          {activeGroup.society.commuteText} · {activeGroup.society.distance}
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-0.5">
                          <Train className="w-3 h-3" /> Nearest Metro
                        </div>
                        <div className="font-bold text-slate-900">
                          {activeGroup.society.metro}
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-0.5">
                          <MapPin className="w-3 h-3" /> Est. Maintenance Rate
                        </div>
                        <div className="font-bold text-slate-900">
                          {activeGroup.society.maintNote}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 mb-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Verified Strengths
                        </div>
                        <ul className="space-y-1.5 text-xs text-emerald-950/90">
                          {activeGroup.society.strengths.map((s, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-emerald-600 font-bold mt-0.5">•</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/80">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 mb-2">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          Real Watch-Outs
                        </div>
                        <ul className="space-y-1.5 text-xs text-amber-950/90">
                          {activeGroup.society.watchOuts.map((w, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-amber-600 font-bold mt-0.5">•</span>
                              <span>{w}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* CARD B — SELECT FLOOR CONFIGURATION (N) + 4 KPI BOXES */}
                  <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                          <Layers className="w-4 h-4 text-indigo-600" />
                          Select Floor Configuration ({activeGroup.matchingLayouts.length})
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Exact official brochure labels, original vs. revised areas, and verified live All-In rent bands.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleTogglePin(activeLayoutObj.layout.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                            pinnedIds.includes(activeLayoutObj.layout.id)
                              ? "bg-indigo-50 text-indigo-700 border-indigo-300"
                              : "bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50"
                          }`}
                        >
                          {pinnedIds.includes(activeLayoutObj.layout.id) ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Pinned ✓
                            </>
                          ) : (
                            <>
                              <Pin className="w-3.5 h-3.5" /> Pin to Compare
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleJumpToSimulator(activeLayoutObj.layout.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                        >
                          <Calculator className="w-3.5 h-3.5" />
                          Simulate 24m
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                      {activeGroup.matchingLayouts.map(({ layout, metrics }) => {
                        const isSelected = activeLayoutObj.layout.id === layout.id;
                        return (
                          <button
                            key={layout.id}
                            type="button"
                            onClick={() => setSelectedLayoutId(layout.id)}
                            className={`text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between min-h-[96px] ${
                              isSelected
                                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                                : "bg-slate-50 text-slate-900 border-slate-200 hover:bg-white hover:border-indigo-300"
                            }`}
                          >
                            <div>
                              <div
                                className={`text-xs font-bold leading-snug ${
                                  isSelected ? "text-white" : "text-slate-900"
                                }`}
                              >
                                {layout.label}
                              </div>
                              <div
                                className={`text-[11px] mt-0.5 ${
                                  isSelected ? "text-indigo-100" : "text-slate-500"
                                }`}
                              >
                                {layout.sbaDisplay}
                              </div>
                            </div>

                            <div
                              className={`mt-2.5 text-xs font-extrabold tabular-nums ${
                                isSelected
                                  ? "text-white"
                                  : metrics
                                  ? "text-indigo-600"
                                  : "text-slate-400 font-semibold"
                              }`}
                            >
                              {metrics
                                ? `${formatRangeINR(metrics.minAllIn, metrics.maxAllIn)}/mo`
                                : "No verified listings"}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4 tabular-nums">
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-[11px] font-semibold text-slate-500">
                          Base Rent ({activeTierShort})
                        </div>
                        <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">
                          {activeKpiMetrics
                            ? formatRangeINR(activeKpiMetrics.minBase, activeKpiMetrics.maxBase)
                            : "No verified listings"}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {activeKpiMetrics
                            ? `From ${activeKpiMetrics.count} direct unit${
                                activeKpiMetrics.count > 1 ? "s" : ""
                              }`
                            : "0 direct units"}
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-[11px] font-semibold text-slate-500">
                          Est. Maintenance
                        </div>
                        <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">
                          {activeKpiMetrics && activeKpiMetrics.allMaintIncluded
                            ? "Included (₹0)"
                            : `${formatINR(activeLayoutObj.layout.estMaint)}/mo`}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {activeKpiMetrics && activeKpiMetrics.allMaintIncluded
                            ? `Est. ${formatINR(activeLayoutObj.layout.estMaint)} absorbed in rent`
                            : activeLayoutObj.layout.maintFormula}
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200">
                        <div className="text-[11px] font-semibold text-indigo-700">
                          True All-In Monthly
                        </div>
                        <div className="text-sm sm:text-base font-extrabold text-indigo-950 mt-1">
                          {activeKpiMetrics
                            ? formatRangeINR(activeKpiMetrics.minAllIn, activeKpiMetrics.maxAllIn)
                            : "—"}
                        </div>
                        <div className="text-[11px] text-indigo-700 font-medium mt-0.5">
                          {activeKpiMetrics
                            ? `Effective ₹${activeKpiMetrics.minPerSqft}${
                                activeKpiMetrics.minPerSqft !== activeKpiMetrics.maxPerSqft
                                  ? `–₹${activeKpiMetrics.maxPerSqft}`
                                  : ""
                              }/sq.ft`
                            : "No verified range"}
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                        <div className="text-[11px] font-semibold text-emerald-700">
                          24-Month Total Spend
                        </div>
                        <div className="text-sm sm:text-base font-extrabold text-emerald-950 mt-1">
                          {activeKpiMetrics
                            ? formatLakhsRange(
                                activeKpiMetrics.total24Min,
                                activeKpiMetrics.total24Max
                              )
                            : "—"}
                        </div>
                        <div className="text-[11px] text-emerald-700 font-medium mt-0.5">
                          {activeKpiMetrics
                            ? `Midpoint: ${formatLakhs(activeKpiMetrics.total24Mid)}`
                            : "No verified range"}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold">
                        <BedDouble className="w-3.5 h-3.5 text-slate-500" />
                        Beds: {activeLayoutObj.layout.beds}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold">
                        <Bath className="w-3.5 h-3.5 text-slate-500" />
                        Washrooms: {activeLayoutObj.layout.baths}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold">
                        Balconies: {activeLayoutObj.layout.balconies}
                      </span>
                      {activeLayoutObj.layout.carpet !== null && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                          Verified Carpet: {activeLayoutObj.layout.carpet.toLocaleString("en-IN")} sq. ft.
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50/70 text-indigo-800 border border-indigo-100 font-medium">
                        Area: {activeLayoutObj.layout.areaNote}
                      </span>
                    </div>

                    {activeLayoutObj.layout.auditNote && (
                      <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-950">
                        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{activeLayoutObj.layout.auditNote}</span>
                      </div>
                    )}
                  </section>

                  {/* CARD C — OFFICIAL BUILDER FLOOR PLAN VIEWER */}
                  <OfficialBrochureViewer
                    society={activeGroup.society}
                    selectedLayout={activeLayoutObj.layout}
                  />

                  {/* CARD D — LIVE RENTAL LISTINGS PANEL (SPLIT SEMI VS FURNISHED) */}
                  <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900">
                          Verified Live Rental Listings — {activeLayoutObj.layout.label}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Every rent range shown in this tool is dynamically computed strictly from the verified individual unit listings below (zero society search feeds).
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {renderLiveListingColumn("Semi-Furnished", selectedSemiMetrics, "indigo")}
                      {renderLiveListingColumn(
                        "Fully Furnished",
                        selectedFurnishedMetrics,
                        "emerald"
                      )}
                    </div>
                  </section>
                </>
              )}
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 2: RENT VS. COMMUTE RADAR
            =================================================================== */}
        {activeTab === "radar" && (
          <RentCommuteRadar
            activeTier={activeTier}
            zoneFilter={zoneFilter}
            configFilter={configFilter}
            maxBudget={maxBudget}
            dgAcOnly={dgAcOnly}
            onSelectFromRadar={handleJumpToExplorer}
          />
        )}

        {/* ===================================================================
            TAB 3: SIDE-BY-SIDE COMPARE (UP TO 4 LAYOUTS)
            =================================================================== */}
        {activeTab === "compare" && (
          <CompareTab
            pinnedIds={pinnedIds}
            activeTier={activeTier}
            onTogglePin={handleTogglePin}
            onResetDefaults={() =>
              setPinnedIds(["capetown-1625", "wisteria-1385", "kosmos-1310", "gaur-16-1500"])
            }
            onClearAll={() => setPinnedIds([])}
            onInspectLayout={handleJumpToExplorer}
            onSimulateLayout={handleJumpToSimulator}
          />
        )}

      </main>
    </div>
  );
}