/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowLeft, BookOpen, Volume2, VolumeX } from "lucide-react";

interface HeaderProps {
  title?: string;
  onBack?: () => void;
  showBack?: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title = "AI Story Buddy",
  onBack,
  showBack = false,
  soundEnabled,
  onToggleSound
}) => {
  return (
    <header className="fixed top-0 left-0 w-full rounded-b-lg shadow-sm bg-[#fcf9ee]/85 backdrop-blur-xl flex justify-between items-[#1c1c16] items-center px-4 md:px-8 py-3.5 z-50 border-b border-[#dddad0]/40">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/50 border border-[#dddad0]/50 hover:bg-[#7bc9ff]/20 text-[#006491] transition-all hover:scale-105 active:scale-95 cursor-pointer"
            title="Go Back"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
        ) : (
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#7bc9ff]/20 text-[#006491]">
            <BookOpen className="w-5 h-5 fill-current" />
          </div>
        )}
        <h1 className="font-headline text-lg md:text-xl font-bold tracking-tight text-[#006491]">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onToggleSound}
          className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all hover:scale-110 active:scale-90 cursor-pointer ${
            soundEnabled
              ? "bg-[#abf0e2]/30 text-[#23695e] border-[#abf0e2]"
              : "bg-[#e5e3d8]/30 text-[#40484f] border-[#bfc7d0]"
          }`}
          title={soundEnabled ? "Mute Read-Aloud Narration" : "Enable Read-Aloud Narration"}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};
