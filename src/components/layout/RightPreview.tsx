'use client';

import React from "react";
import { usePrintContext } from "@/store/PrintContext";
import { PreviewCanvas } from "../preview/PreviewCanvas";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function RightPreview() {
  const { state, updateState } = usePrintContext();

  return (
    <div className="flex-1 bg-[#F5F6FA] flex flex-col h-full overflow-hidden">
      {/* ── Toolbar ── */}
      <div className="h-[50px] shrink-0 flex items-center justify-between px-[24px] border-b border-[#E0E2E8] bg-white print:hidden">
        <div className="font-[600] text-[#1A1D27] text-[15px]">Page Preview</div>
        <div className="flex items-center gap-[12px]">
          <div className="text-[13px] font-[500] text-[#4A4D5A]">
            {state.page + 1} / {state.totalPages}
          </div>
          <div className="flex items-center gap-[4px]">
            <button
              onClick={() => state.page > 0 && updateState({ page: state.page - 1 })}
              disabled={state.page === 0}
              className="w-[28px] h-[28px] flex items-center justify-center rounded border border-[#E0E2E8] text-[#4A4D5A] bg-white disabled:opacity-50 hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => state.page < state.totalPages - 1 && updateState({ page: state.page + 1 })}
              disabled={state.page >= state.totalPages - 1}
              className="w-[28px] h-[28px] flex items-center justify-center rounded border border-[#E0E2E8] text-[#4A4D5A] bg-white disabled:opacity-50 hover:bg-gray-100 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/*
        ── Canvas area ──
        overflow-auto + flex column + items-center centers the white page card.
        The inner wrapper has a fixed max-width so the canvas doesn't stretch
        past A4 width, but still shrinks on narrow viewports.
        print: strip all padding/bg so the print div renders flush.
      */}
      <div className="flex-1 overflow-auto p-[32px] flex flex-col items-center bg-[#F5F6FA] custom-scrollbar print:p-0 print:bg-white print:block print:overflow-visible">
        {/*
          This div sets the actual pixel width the PreviewCanvas will measure.
          max-w keeps it from going wider than needed; w-full lets it shrink.
        */}
        <div
          className="w-full print:w-auto print:m-0 print:shadow-none"
          style={{ maxWidth: 794 }} /* 794px ≈ A4 at 96dpi */
        >
          <div className="bg-white shadow-[0_1px_4px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.04)] print:shadow-none">
            <PreviewCanvas />
          </div>
        </div>
      </div>
    </div>
  );
}