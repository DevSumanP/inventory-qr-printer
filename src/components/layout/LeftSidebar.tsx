'use client';

import React from "react";
import { PaperSelector } from "../preview/PaperSelector";
import { DesignSelector } from "../preview/DesignSelector";
import { BarcodeSettings } from "../settings/BarcodeSettings";
import { TextSettings } from "../settings/TextSettings";
import { DataUploader } from "../preview/DataUploader";

export function LeftSidebar() {
  return (
    <div className="w-[648px] bg-white border-r border-[#E0E2E8] flex flex-col h-full shrink-0">
      <div className="flex-1 overflow-y-auto pb-[40px] custom-scrollbar">
        <div className="flex flex-col">
          <Section step={1} title="Select Paper">
            <PaperSelector />
          </Section>

          <Section step={2} title="Select Design">
            <DesignSelector />
          </Section>

          <Section step={3} title="Barcode Settings">
            <BarcodeSettings />
          </Section>

          <Section step={4} title="Barcode Text Settings">
            <TextSettings />
          </Section>

          <Section step={5} title="Data" action={<DataDownloadTemplateBtn />}>
            <DataUploader />
          </Section>
        </div>
      </div>

      {/* Print Button Wrapper styled natively */}
      <div className="h-[70px] shrink-0 border-t border-[#E0E2E8] bg-white flex items-center px-[28px]">
        <button
          onClick={() => window.print()}
          className="h-[42px] px-8 bg-[#4f67ff] text-white font-bold rounded-md text-[14px] hover:bg-[#3E52D6] transition-colors"
        >
          Print
        </button>
      </div>
    </div>
  );
}

function DataDownloadTemplateBtn() {
  const handleDownload = () => {
    import("xlsx").then((XLSX) => {
      const ws = XLSX.utils.aoa_to_sheet([
        ["name", "sku", "barcode", "price", "qty"],
        ["Product Name", "Category", "1234567890123", "", "1"],
      ]);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Template");
      XLSX.writeFile(wb, "template.xlsx");
    });
  };

  return (
    <button
      onClick={handleDownload}
      className="text-[14px] leading-[20px] font-[500] text-[#4f67ff] hover:text-[#3E52D6]"
    >
      Download Template
    </button>
  );
}

function Section({ step, title, children, action }: { step: number; title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className={`pt-[24px] pr-[28px] pl-[28px] ${step === 5 ? 'border-none' : 'border-b border-[#E0E2E8] pb-[22px]'}`}>
      <div className="flex items-center justify-between mb-[24px]">
        <div className="flex items-center gap-[4px] font-[600] text-[18px] text-[#1A1D27] leading-none">
          <span className="text-[#4f67ff]">{step}.</span> {title}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
}
