"use client";
import { Printer } from "lucide-react";
import React from "react";

const Print = () => {
  return (
    <button className="cursor-pointer" onClick={() => window.print()}>
      <Printer className="ml-12 absolute right-8" />
    </button>
  );
};

export default Print;
