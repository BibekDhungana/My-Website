"use client";

import { Printer } from "lucide-react";

const PrintButton = () => (
  <button type="button" className="btn btn-primary" onClick={() => window.print()}>
    <Printer className="h-4 w-4" aria-hidden />
    Print or save as PDF
  </button>
);

export default PrintButton;
