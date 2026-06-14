/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BookOpen, Sparkles, History, Settings } from "lucide-react";

interface BottomNavProps {
  activeTab: "library" | "create" | "journal" | "settings";
  onChangeTab: (tab: "library" | "create" | "journal" | "settings") => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onChangeTab }) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-[#fcf9ee]/90 backdrop-blur-xl border-t border-[#bfc7d0]/30 shadow-[0_-4px_20px_rgba(163,150,131,0.08)]">
      <button
        onClick={() => onChangeTab("library")}
        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all active:scale-95 cursor-pointer ${
          activeTab === "library"
            ? "text-[#006491] scale-105 font-bold"
            : "text-[#40484f] hover:text-[#006491]"
        }`}
      >
        <BookOpen className={`w-6 h-6 ${activeTab === "library" ? "fill-[#006491]/10 stroke-[2.5]" : "stroke-[2]"}`} />
        <span className="font-sans text-xs font-semibold mt-1">Library</span>
      </button>

      {/* Magical Create Tab with heavy tactile pill styling */}
      <button
        onClick={() => onChangeTab("create")}
        className={`flex flex-col items-center justify-center transition-all active:scale-90 cursor-pointer ${
          activeTab === "create"
            ? "bg-[#abf0e2] text-[#00201b] rounded-2xl px-5 py-2 shadow-[0_3px_0_#23695e] font-bold"
            : "text-[#40484f] hover:text-[#006491]"
        }`}
      >
        <div className="flex items-center gap-1.5">
          <Sparkles className={`w-5 h-5 ${activeTab === "create" ? "text-[#005047] fill-[#005047]/10" : ""}`} />
          <span className="font-sans text-xs font-bold">Create</span>
        </div>
      </button>

      <button
        onClick={() => onChangeTab("journal")}
        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all active:scale-95 cursor-pointer ${
          activeTab === "journal"
            ? "text-[#006491] scale-105 font-bold"
            : "text-[#40484f] hover:text-[#006491]"
        }`}
      >
        <History className={`w-6 h-6 ${activeTab === "journal" ? "stroke-[2.5]" : "stroke-[2]"}`} />
        <span className="font-sans text-xs font-semibold mt-1">Journal</span>
      </button>

      <button
        onClick={() => onChangeTab("settings")}
        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all active:scale-95 cursor-pointer ${
          activeTab === "settings"
            ? "text-[#006491] scale-105 font-bold"
            : "text-[#40484f] hover:text-[#006491]"
        }`}
      >
        <Settings className={`w-6 h-6 ${activeTab === "settings" ? "stroke-[2.5]" : "stroke-[2]"}`} />
        <span className="font-sans text-xs font-semibold mt-1">Settings</span>
      </button>
    </nav>
  );
};
