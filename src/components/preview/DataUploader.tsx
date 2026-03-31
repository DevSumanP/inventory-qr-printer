'use client';

import React, { useRef } from "react";
import { usePrintContext } from "@/store/PrintContext";
import * as XLSX from "xlsx";

export function DataUploader() {
  const { state, updateState } = usePrintContext();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processRows = (rows: string[][]) => {
    if (rows.length === 0) return;

    // Detect if first row is a header
    const firstRow = rows[0].map(c => c.toLowerCase().trim());
    const hasHeader =
      firstRow.includes("name") ||
      firstRow.includes("title") ||
      firstRow.includes("sku") ||
      firstRow.includes("barcode");

    const dataRows = hasHeader ? rows.slice(1) : rows;

    const parsed = dataRows
      .filter(r => r.some(c => c.trim() !== ""))
      .map(parts => ({
        name: parts[0]?.trim() || "Unknown",
        sku: parts[1]?.trim() || "",
        barcode: parts[2]?.trim() || parts[1]?.trim() || "",
        price: parts[3]?.trim() || "",
        qty: parseInt(parts[4]?.trim()) || 1,
      }));

    updateState({ data: parsed, page: 0 });
  };

  const handleFile = (file: File) => {
    const ext = file.name.split(".").pop()?.toLowerCase();

    if (ext === "xlsx" || ext === "xls") {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows: string[][] = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" }) as string[][];
        processRows(rows);
      };
      reader.readAsArrayBuffer(file);
    } else {
      // CSV / TXT
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        const lines = text.split(/\r?\n/).filter(l => l.trim() !== "");
        const rows = lines.map(l =>
          l.split(/[,\t]/).map(p => p.trim().replace(/^["']|["']$/g, ""))
        );
        processRows(rows);
      };
      reader.readAsText(file);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="flex flex-col">
      <input
        type="file"
        ref={fileInputRef}
        onChange={onFileChange}
        accept=".csv,.txt,.xlsx,.xls"
        className="hidden"
      />

      {/* Spreadsheet-style table */}
      <div className="border border-[#E0E2E8] rounded-[8px] overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-[2fr_1.2fr_1.5fr] bg-[#E0E0E3] border-b border-[#E0E2E8]">
          <div className="px-[14px] py-[10px] text-[15px] leading-[24px] font-[600] text-[#1A1D27]">Title</div>
          <div className="px-[14px] py-[10px] text-[15px] leading-[24px] font-[600] text-[#1A1D27] border-l border-[#E0E2E8]">Description</div>
          <div className="px-[14px] py-[10px] text-[15px] leading-[24px] font-[600] text-[#1A1D27] border-l border-[#E0E2E8] truncate">Code</div>
        </div>

        {/* Data rows */}
        <div className="max-h-[280px] overflow-y-auto custom-scrollbar">
          {state.data.length > 0 ? (
            state.data.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-[2fr_1.2fr_1.5fr] border-b border-[#F0F1F5] last:border-0 hover:bg-[#F9FAFE] transition-colors"
              >
                <div className="px-[14px] py-[10px] text-[14px] text-[#000000] truncate">{row.name}</div>
                <div className="px-[14px] py-[10px] text-[14px] text-[#000000] border-l border-[#F0F1F5] truncate">{row.sku}</div>
                <div className="px-[14px] py-[10px] text-[14px] text-[#000000] border-l border-[#F0F1F5] truncate">{row.barcode}</div>
              </div>
            ))
          ) : null}
        </div>

        {/* Drag & Drop row — fixed at the bottom, always visible */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
          className="border-t border-[#E0E2E8] px-[14px] py-[12px] text-center cursor-pointer hover:bg-[#EEF3FD] transition-colors"
        >
          <span className="text-[14px] leading-[20px] font-[500] text-[#4f67ff]">
            Drag and drop or click here to select an Excel file
          </span>
        </div>
      </div>

      {/* Clear button when data is loaded */}
      {state.data.length > 0 && (
        <div className="flex items-center justify-between mt-[10px]">
          <span className="text-[14px] text-[#888B99]">{state.data.length} items loaded</span>
          <button
            onClick={() => updateState({ data: [] })}
            className="text-[14px] font-[500] text-red-500 hover:underline"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
