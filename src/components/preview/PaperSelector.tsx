'use client';

import React from "react";
import { usePrintContext } from "@/store/PrintContext";
import { ArrowDown, ChevronDown } from "lucide-react";
import { LABEL_SHEETS, THERMAL_LABELS } from "@/lib/constants";
import clsx from "clsx";

export function PaperSelector() {
  const { state, updateState } = usePrintContext();

  const handleTypeChange = (type: 'sheet' | 'thermal' | 'custom') => {
    let initialPaper = state.selectedPaper;
    if (type === 'thermal') initialPaper = THERMAL_LABELS[0];
    else if (type === 'sheet') initialPaper = LABEL_SHEETS[3];
    updateState({ paperType: type, selectedPaper: initialPaper, page: 0 });
  };

  const currentList = state.paperType === 'sheet' ? LABEL_SHEETS : THERMAL_LABELS;

  return (
    <div>
      {/* Radio Tabs */}
      <div className="flex items-center gap-[28px] mb-[18px]">
        {(['sheet', 'thermal', 'custom'] as const).map((t) => (
          <label key={t} className="flex items-center gap-[8px] cursor-pointer select-none">
            <input
              type="radio"
              name="paperType"
              className="peer sr-only"
              checked={state.paperType === t}
              onChange={() => handleTypeChange(t)}
            />
            <div className="w-[18px] h-[18px] rounded-full border-[2px] border-[#C8CAD4] bg-white flex items-center justify-center shrink-0 transition-colors peer-checked:border-[#4f67ff]">
              {state.paperType === t && <div className="w-[8px] h-[8px] rounded-full bg-[#4f67ff]" />}
            </div>
            <span className="text-[13px] font-[500] text-[#1A1D27] capitalize">
              {t === 'sheet' ? 'Label Sheet' : t === 'thermal' ? 'Thermal Label' : 'Custom'}
            </span>
          </label>
        ))}
      </div>

      {/* Conditional Content */}
      {state.paperType === 'sheet' && (
        <div className="relative mb-[16px]">
          <select
            className="w-full appearance-none pt-[11px] pr-[38px] pb-[11px] pl-[14px] text-[13px] font-[500] text-[#1A1D27] bg-white border border-[#E0E2E8] rounded-[7px] cursor-pointer outline-none transition-all hover:border-[#C8CAD4] focus:border-[#4f67ff] focus:ring-1 focus:ring-[#4f67ff]-100"
            value={LABEL_SHEETS.findIndex(p => p.id === state.selectedPaper.id)}
            onChange={(e) => updateState({ selectedPaper: LABEL_SHEETS[parseInt(e.target.value)], page: 0 })}
          >
            {LABEL_SHEETS.map((p, i) => (
              <option key={p.id} value={i}>{p.name} ({p.cols}x{p.rows})</option>
            ))}
          </select>
          <div className="pointer-events-none text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 text-xs"><ChevronDown /></div>
        </div>
      )}

      {state.paperType !== 'custom' && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-[10px] mt-[16px]">
          {currentList.map((p) => (
            <div
              key={p.id}
              onClick={() => updateState({ selectedPaper: p, page: 0 })}
              className={clsx(
                "p-[12px] rounded-[6px] border-[2px] cursor-pointer bg-white transition-all",
                state.selectedPaper.id === p.id
                  ? "border-[#4f67ff] shadow-[0_4px_12px_rgba(79,103,255,0.15)]"
                  : "border-[#E0E2E8] hover:border-[#C8CAD4]"
              )}
            >
              <div className="text-[13px] font-[600] text-[#1A1D27] mb-[4px] truncate">{p.name}</div>
              <div className="text-[11px] text-[#888B99] mb-[2px] truncate">{p.info}</div>
              <div className="text-[11px] text-[#AEAFC0] truncate">{p.brand}</div>
            </div>
          ))}
        </div>
      )}

      {state.paperType === 'custom' && (
        <div className="text-[13px] text-gray-500 p-4 border border-dashed rounded text-center">
          Custom paper setup placeholder
        </div>
      )}
    </div>
  );
}
