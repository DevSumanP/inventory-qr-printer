'use client';

import React from "react";
import { usePrintContext } from "@/store/PrintContext";
import clsx from "clsx";

const FORMATS = ['code128', 'ean13', 'code39', 'code93', 'itf', 'stf'];

export function BarcodeSettings() {
  const { state, updateState } = usePrintContext();

  const handleFormatChange = (fmt: string) => {
    updateState({ barcodeFormat: fmt });
    if (state.currentDesign.barcodeType !== null && state.currentDesign.barcodeType !== 'qr') {
      updateState({ currentDesign: { ...state.currentDesign, barcodeType: 'code128' } }); 
    }
  };

  return (
    <div className="flex flex-col gap-[20px]">
      <div className="flex flex-wrap gap-[8px]">
        {FORMATS.map((f) => (
          <button
            key={f}
            onClick={() => handleFormatChange(f)}
            className={clsx(
              "px-[12px] py-[6px] rounded-[20px] text-[12px] font-[600] leading-none transition-all cursor-pointer border",
              state.barcodeFormat === f
                ? "bg-[#4f67ff] border-[#4f67ff] text-white"
                : "bg-white border-[#E0E2E8] text-[#4A4D5A]"
            )}
          >
            {f === 'code128' ? 'Code 128' : f.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-[16px]">
        <label className="flex flex-col">
          <div className="text-[12px] font-[500] text-[#4A4D5A] mb-[6px] block">Width (%)</div>
          <input 
            type="number" 
            min="10" 
            max="200"
            value={state.bcWidthPct}
            onChange={(e) => updateState({ bcWidthPct: parseInt(e.target.value) || 100 })}
            className="w-full h-[36px] px-[12px] text-[13px] font-[500] text-[#1A1D27] border border-[#E0E2E8] rounded-[6px] outline-none transition-all focus:border-[#4f67ff] focus:ring-4 focus:ring-[#4f67ff]-100"
          />
        </label>
        <label className="flex flex-col">
          <div className="text-[12px] font-[500] text-[#4A4D5A] mb-[6px] block">Height (%)</div>
          <input 
            type="number" 
            min="10" 
            max="200"
            value={state.bcHeightPct}
            onChange={(e) => updateState({ bcHeightPct: parseInt(e.target.value) || 100 })}
            className="w-full h-[36px] px-[12px] text-[13px] font-[500] text-[#1A1D27] border border-[#E0E2E8] rounded-[6px] outline-none transition-all focus:border-[#4f67ff] focus:ring-4 focus:ring-[#4f67ff]-100"
          />
        </label>
      </div>
    </div>
  );
}
