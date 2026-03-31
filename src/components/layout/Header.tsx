'use client';

import { Printer } from "lucide-react";

export function Header() {
  return (
    <div className="flex items-center justify-between h-[50px] bg-white border-b border-[#E0E2E8] px-[22px] shrink-0 z-[100]">
      <div className="flex items-center gap-[8px] no-underline">
        <Printer className="w-[24px] h-[24px] text-[#1A1D27]" />
        <span className="font-[700] text-[15px] text-[#1A1D27] tracking-[-0.02em]">Barcode Printing</span>
      </div>
      <div>
        <a 
          href="#" 
          className="text-[#4880EE] font-medium text-[13px] hover:underline flex items-center gap-1"
        >
          Customer Service <span className="text-[10px]">↗</span>
        </a>
      </div>
    </div>
  );
}
