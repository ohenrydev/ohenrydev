"use client";

import { PrinterIcon } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center bg-olive text-white hover:bg-olive-dark px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer print:hidden"
    >
      <PrinterIcon className="w-4 h-4 mr-2" />
      Save as PDF
    </button>
  );
}
