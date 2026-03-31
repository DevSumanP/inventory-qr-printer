'use client';

import React from "react";
import { usePrintContext } from "@/store/PrintContext";
import Barcode from "react-barcode";
import { QRCodeSVG } from "qrcode.react";

type LabelCardProps = {
  item: any;
  d: any;
  w: number;
  h: number;
};

export function LabelCard({ item, d, w, h }: LabelCardProps) {
  const { state } = usePrintContext();
  const tTitle = state.titleSettings;
  const tSub   = state.subtitleSettings;
  const tBc    = state.barcodeTextSettings;

  const scale = w / 285;
  const designH = 109 * scale;

  const borderStyle = state.cutlines
    ? '1px dashed #ccc'
    : '1px solid #d2d4da';

  if (!item) {
    return (
      <div
        style={{
          width: '100%',
          height: `${designH.toFixed(1)}px`,
          background: 'white',
          border: borderStyle,
          borderRadius: 4,
        }}
      />
    );
  }

  // ── Typography sizes — driven by per-element settings ─────────────────
  const fTitle = Math.max(4, tTitle.fontSize * scale);
  const fSub   = Math.max(4, tSub.fontSize   * scale);
  const fNum   = Math.max(4, tBc.fontSize    * scale);

  const barcodeValue = item.barcode || item.sku || '0000000000';

  // ── Barcode rendered dimensions ─────────────────────────────────────────
  // Base barcode (react-barcode width=1) produces ~1px per bar.
  // For CODE128, a 13-digit value ≈ 120 bars → native width ≈ 120px at width=1.
  // We want the final rendered barcode to fill `targetBcW` px.
  //
  // Strategy: pass `width` prop (bar width in px) so react-barcode natively
  // renders at the right size — no CSS transform needed.

  const targetBcW = Math.round(238 * scale * (state.bcWidthPct / 100));
  const targetBcH = Math.round(33 * scale * (state.bcHeightPct / 100));

  // Estimate bar count for the value to derive barWidth
  // CODE128-B: each char = 11 modules + start(11) + stop(13) + check(11) ≈ 35 + 11*len
  const estimatedBars = 35 + 11 * barcodeValue.length;
  const barWidth = Math.max(1, targetBcW / estimatedBars);

  // QR size: just pass the pixel size directly
  const qrSize = Math.round(targetBcH * 1.5);

  const bcAlign =
    tBc.align === 'right' ? 'flex-end' :
      tBc.align === 'center' ? 'center' : 'flex-start';

  return (
    <div
      style={{
        width: '100%',
        height: `${designH.toFixed(1)}px`,
        padding: `${Math.round(8 * scale)}px ${Math.round(12 * scale)}px`,
        boxSizing: 'border-box',
        background: 'white',
        border: borderStyle,
        borderRadius: 4,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* ── Product name ── */}
      {d.fields.includes('title') && (
        <div
          style={{
            fontSize: `${fTitle.toFixed(2)}px`,
            fontWeight: tTitle.bold ? 700 : 400,
            fontStyle: tTitle.italic ? 'italic' : 'normal',
            letterSpacing: '-0.02em',
            textAlign: tTitle.align,
            color: '#111',
            lineHeight: 1.25,
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: tTitle.maxLines,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {item.name}
        </div>
      )}

      {/* ── SKU line ── */}
      {d.showSku && item.sku && (
        <div
          style={{
            fontSize: `${fSub.toFixed(2)}px`,
            fontWeight: tSub.bold ? 700 : 400,
            fontStyle: tSub.italic ? 'italic' : 'normal',
            letterSpacing: '-0.04em',
            textAlign: tSub.align,
            color: '#555',
            lineHeight: 1.3,
            marginTop: `${Math.round(2 * scale)}px`,
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: tSub.maxLines,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {item.sku}
        </div>
      )}

      {/* ── Price line ── */}
      {d.showPrice && item.price && (
        <div
          style={{
            fontSize: `${fSub.toFixed(2)}px`,
            fontWeight: tSub.bold ? 700 : 600,
            fontStyle: tSub.italic ? 'italic' : 'normal',
            textAlign: tSub.align,
            color: '#111',
            lineHeight: 1.3,
            marginTop: `${Math.round(2 * scale)}px`,
          }}
        >
          {item.price}
        </div>
      )}

      {/* ── Barcode / QR ── */}
      {d.barcodeType && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: bcAlign,
            width: '100%',
            marginTop: `${Math.round(5 * scale)}px`,
            overflow: 'hidden',
          }}
        >
          {d.barcodeType === 'qr' ? (
            /* QR: size prop sets exact pixel dimensions — no transform needed */
            <QRCodeSVG
              value={barcodeValue}
              size={qrSize}
              level="M"
              includeMargin={false}
              style={{ display: 'block', flexShrink: 0 }}
            />
          ) : (
            /*
             * Wrapper to center the barcode div perfectly within 100% label width.
             */
            <div
              style={{
                width: '100%',
                height: `${targetBcH}px`,
                display: 'flex',
                justifyContent: bcAlign,
                overflow: 'hidden',
                lineHeight: 0,
              }}
            >
              <div
                style={{

                  height: '100%',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}
              >
                <Barcode
                  value={barcodeValue}
                  format={state.barcodeFormat.toUpperCase() as any}
                  width={barWidth}
                  height={targetBcH}
                  displayValue={false}
                  background="transparent"
                  margin={0}
                />
              </div>
            </div>
          )}

          {/* Barcode number text */}
          <div
            style={{
              fontSize: `${fNum.toFixed(2)}px`,
              fontWeight: tBc.bold ? 700 : 400,
              fontStyle: tBc.italic ? 'italic' : 'normal',
              letterSpacing: '-0.04em',
              color: '#111',
              marginTop: `${Math.round(2 * scale)}px`,
              fontFamily: 'monospace',
              textAlign: tBc.align,
              width: '100%',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
            }}
          >
            {barcodeValue}
          </div>
        </div>
      )}
    </div>
  );
}