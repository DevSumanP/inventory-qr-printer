'use client';

import { Header } from "@/components/layout/Header";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { RightPreview } from "@/components/layout/RightPreview";

export default function Home() {
  return (
    // print: let the page flow naturally so the print canvas renders correctly
    <div className="flex flex-col h-screen overflow-hidden print:h-auto print:overflow-visible print:block">
      {/* Hide header and sidebar on print */}
      <div className="print:hidden">
        <Header />
      </div>
      <div className="flex flex-1 overflow-hidden h-[calc(100vh-48px)] print:block print:h-auto print:overflow-visible">
        <div className="print:hidden">
          <LeftSidebar />
        </div>
        <RightPreview />
      </div>
    </div>
  );
}