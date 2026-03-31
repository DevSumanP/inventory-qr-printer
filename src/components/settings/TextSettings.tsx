'use client';

import React from "react";
import { usePrintContext, TextElementSettings } from "@/store/PrintContext";
import { Bold, Italic, AlignLeft, AlignCenter, AlignRight } from "lucide-react";
import clsx from "clsx";

type SettingsKey = 'titleSettings' | 'subtitleSettings' | 'barcodeTextSettings';

const ROWS: { key: SettingsKey; label: string }[] = [
  { key: 'titleSettings', label: 'Title' },
  { key: 'subtitleSettings', label: 'Description' },
  { key: 'barcodeTextSettings', label: 'Barcode Text' },
];

/** Shared button-group button base — mirrors the design system class */
const groupBtn = (active: boolean) =>
  clsx(
    // reset + sizing
    "flex items-center justify-center w-[36px] h-[36px] outline-none cursor-pointer transition-colors",
    // border + collapsed borders
    "border border-[#1a1a1a] [&:not(:first-child)]:-ml-[1px]",
    // rounded only on the outer edges
    "[&:first-child]:rounded-tl-[6px] [&:first-child]:rounded-bl-[6px]",
    "[&:last-child]:rounded-tr-[6px] [&:last-child]:rounded-br-[6px]",
    // focus / active ring
    "focus:ring-[2px] focus:ring-[#4f67ff]/25 active:ring-[2px] active:ring-[#4f67ff]/25",
    // active vs idle colour
    active
      ? "bg-[#F1F1F4] text-[#4f67ff] z-10"
      : "bg-white text-[#888B99] hover:bg-[#F8F8FA] hover:text-[#1A1D27]"
  );

export function TextSettings() {
  const { state, updateState } = usePrintContext();

  const update = (key: SettingsKey, patch: Partial<TextElementSettings>) => {
    updateState({ [key]: { ...state[key], ...patch } });
  };

  return (
    <div className="flex flex-col">
      {ROWS.map(({ key, label }, idx) => {
        const ts = state[key];
        return (
          <div
            key={key}
            className={clsx(
              "py-[18px]",
              idx < ROWS.length - 1 && "border-b border-[#F1F1F4]"
            )}
          >
            {/* Row label */}
            <div className="text-[15px] font-[500] text-[#4A4D5A] mb-[10px]">{label}</div>

            {/* Controls row */}
            <div className="flex items-center gap-[8px] flex-wrap">

              {/* Font size — standalone pill input */}
              <div className="flex items-center h-[36px] border border-[#F1F1F4] rounded-[6px] overflow-hidden bg-white">
                <input
                  type="number"
                  min={4}
                  max={72}
                  value={ts.fontSize}
                  onChange={(e) => update(key, { fontSize: parseInt(e.target.value) || ts.fontSize })}
                  className="w-[52px] h-full px-[10px] text-[15px] font-[500] text-[#1A1D27] outline-none border-none bg-transparent"
                />
                <span className="pr-[10px] text-[12px] text-[#AEAFC0] font-[400] select-none">pt</span>
              </div>

              {/* Bold / Italic group */}
              <div className="flex">
                <button onClick={() => update(key, { bold: !ts.bold })} className={groupBtn(ts.bold)}>
                  <Bold size={14} strokeWidth={ts.bold ? 3 : 2} />
                </button>
                <button onClick={() => update(key, { italic: !ts.italic })} className={groupBtn(ts.italic)}>
                  <Italic size={14} />
                </button>
              </div>

              {/* Max lines — standalone pill input */}
              <div className="flex items-center h-[36px] border border-[#F1F1F4] rounded-[6px] overflow-hidden bg-white">
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={ts.maxLines}
                  onChange={(e) => update(key, { maxLines: parseInt(e.target.value) || 1 })}
                  className="w-[36px] h-full px-[10px] text-[15px] font-[500] text-[#1A1D27] outline-none border-none bg-transparent"
                />
                <span className="pr-[10px] text-[12px] text-[#AEAFC0] font-[400] select-none">line</span>
              </div>

              {/* Alignment group */}
              <div className="flex">
                {(['left', 'center', 'right'] as const).map((align) => (
                  <button
                    key={align}
                    onClick={() => update(key, { align })}
                    className={groupBtn(ts.align === align)}
                  >
                    {align === 'left' && <AlignLeft size={14} />}
                    {align === 'center' && <AlignCenter size={14} />}
                    {align === 'right' && <AlignRight size={14} />}
                  </button>
                ))}
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}
