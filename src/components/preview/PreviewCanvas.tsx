'use client';

import React, { useMemo, useRef, useEffect, useState } from "react";
import { usePrintContext } from "@/store/PrintContext";
import { LabelCard } from "./LabelCard";

const MM_TO_PX = 3.7795275591; // 1mm at 96dpi

export function PreviewCanvas() {
  const { state } = usePrintContext();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [containerW, setContainerW] = useState(560);

  const p = state.selectedPaper;
  const pageW_px = p.pageW * MM_TO_PX;
  const pageH_px = p.pageH * MM_TO_PX;

  // Measure the wrapper itself — fires on mount and on every resize
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.offsetWidth;
      if (w > 0) setContainerW(w);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = Math.min(1, containerW / pageW_px);

  const scaledW = Math.round(pageW_px * scale);
  const scaledH = Math.round(pageH_px * scale);

  const labelsPerPage = p.cols * p.rows;

  const flatItems = useMemo(() => {
    const arr: any[] = [];
    const src = state.data.length
      ? state.data
      : [{ name: 'Sample Product', sku: 'SKU-001', barcode: '4901234567890', price: '$9.99', qty: 1 }];
    src.forEach(row => {
      for (let i = 0; i < (row.qty || 1); i++) arr.push(row);
    });
    return arr;
  }, [state.data]);

  const pageItems = useMemo(
    () => flatItems.slice(state.page * labelsPerPage, (state.page + 1) * labelsPerPage),
    [flatItems, state.page, labelsPerPage]
  );

  // Screen pixel positions (scaled)
  const lW = p.labelW * MM_TO_PX * scale;
  const lH = p.labelH * MM_TO_PX * scale;
  const pL = p.padL * MM_TO_PX * scale;
  const pT = p.padT * MM_TO_PX * scale;
  const gX = p.gapX * MM_TO_PX * scale;
  const gY = p.gapY * MM_TO_PX * scale;

  // Print pixel positions (unscaled, physical 96dpi)
  const lW_print = p.labelW * MM_TO_PX;
  const lH_print = p.labelH * MM_TO_PX;

  const cells = useMemo(() => {
    const out = [];
    for (let row = 0; row < p.rows; row++) {
      for (let col = 0; col < p.cols; col++) {
        const idx = row * p.cols + col;
        out.push({ row, col, idx, item: pageItems[idx] ?? null });
      }
    }
    return out;
  }, [p.rows, p.cols, pageItems]);

  return (
    // This wrapper fills the available column width; ResizeObserver reads it
    <div ref={wrapperRef} style={{ width: '100%' }}>

      {/* ── SCREEN PREVIEW ─────────────────────────────────────────── */}
      <div
        className="relative bg-white print:hidden"
        style={{ width: scaledW, height: scaledH }}
      >
        {cells.map(({ row, col, idx, item }) => (
          <div
            key={`s-${row}-${col}`}
            style={{
              position: 'absolute',
              left: pL + col * (lW + gX),
              top: pT + row * (lH + gY),
              width: lW,
              height: lH,
            }}
          >
            <LabelCard item={item} d={state.currentDesign} w={lW} h={lH} />
          </div>
        ))}
      </div>

      {/* ── PRINT LAYOUT — physical mm, no scale factor ────────────── */}
      <div
        className="hidden print:block"
        style={{
          position: 'relative',
          width: `${p.pageW}mm`,
          height: `${p.pageH}mm`,
          background: 'white',
          margin: 0,
          padding: 0,
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {cells.map(({ row, col, idx, item }) => (
          <div
            key={`p-${row}-${col}`}
            style={{
              position: 'absolute',
              left: `${p.padL + col * (p.labelW + p.gapX)}mm`,
              top: `${p.padT + row * (p.labelH + p.gapY)}mm`,
              width: `${p.labelW}mm`,
              height: `${p.labelH}mm`,
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
            <LabelCard item={item} d={state.currentDesign} w={lW_print} h={lH_print} />
          </div>
        ))}
      </div>

    </div>
  );
}