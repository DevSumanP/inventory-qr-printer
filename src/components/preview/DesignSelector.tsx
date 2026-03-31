'use client';

import React from "react";
import { usePrintContext } from "@/store/PrintContext";
import { DESIGNS } from "@/lib/constants";
import clsx from "clsx";

export function DesignSelector() {
  const { state, updateState } = usePrintContext();
  
  // Custom images mapping
  const images = ['/barcode-type1.png', '/barcode-type2.png', '/qrcode-type1.png', '/qrcode-type2.png', '/qrcode-type3.png'];

  return (
    <div className="flex gap-[14px] overflow-x-auto pb-[12px] snap-x snap-mandatory custom-scrollbar pt-1 pl-1 -ml-1">
      {DESIGNS.map((d, i) => (
        <div 
          key={d.id}
          onClick={() => updateState({ selectedDesign: d, currentDesign: { ...d } })}
          className={clsx(
            "relative shrink-0 snap-always snap-start h-[120px] w-auto rounded-[8px] border-[2px] overflow-hidden cursor-pointer transition-all bg-white p-2",
            state.selectedDesign.id === d.id 
              ? "border-[#4f67ff] shadow-[0_4px_12px_rgba(79,103,255,0.15)]" 
              : "border-[#E0E2E8]"
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={images[i] || images[0]} 
            alt={d.name}
            className="h-full w-auto object-contain pointer-events-none"
          />
        </div>
      ))}
    </div>
  );
}
