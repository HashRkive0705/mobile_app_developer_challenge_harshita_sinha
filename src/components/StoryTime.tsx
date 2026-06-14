/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Sparkles, Volume2, Milestone, BookOpen, AlertCircle } from "lucide-react";
import { Story } from "../types";

interface StoryTimeProps {
  story: Story;
  characterName: string;
  onTakeQuiz: () => void;
  onExit: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const StoryTime: React.FC<StoryTimeProps> = ({
  story,
  characterName,
  onTakeQuiz,
  onExit,
  soundEnabled,
  onToggleSound
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [showWordTooltip, setShowWordTooltip] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentPageData = story.pages[currentPage] || story.pages[0];

  const handleSpeak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }

    const cleanText = text.replace(/[..."']/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.8; // Friendly, slow reading pace for young kids
    utterance.pitch = 1.15; // Slightly cheerful pitch

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Trigger voice narration automatically when page loads or transitions if sound is enabled
  useEffect(() => {
    if (soundEnabled && currentPageData) {
      handleSpeak(currentPageData.text);
    } else {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
    }
    setShowWordTooltip(null);

    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [currentPage, soundEnabled]);

  const handleNextPage = () => {
    if (currentPage < story.pages.length - 1) {
      setCurrentPage((prev) => prev + 1);
    } else {
      // Taken to the quiz
      onTakeQuiz();
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // Get decorative coloring context based on page settings
  const getThemeAccent = () => {
    if (story.themeColor && story.themeColor.startsWith("#")) {
      return story.themeColor;
    }
    return "#006491"; // Default sky blue
  };

  // Custom visual decoration wrapper for other character choices
  const getCharacterEmoji = (name: string) => {
    if (name.includes("Owl") || name.toLowerCase() === "luna") return "🦉";
    if (name.includes("Bear") || name.toLowerCase() === "barnaby") return "🐻";
    if (name.includes("Mouse") || name.toLowerCase() === "squeak") return "🐭";
    if (name.includes("Dragon") || name.toLowerCase() === "sparky") return "🐉";
    return "🤖"; // Pip helper Default
  };

  const isPipRobot = characterName.toLowerCase().includes("pip") || characterName === "Pip the Robot";

  // Splits page text to highlight specific vocabulary words
  const renderInteractiveText = (text: string, highlightWord: string) => {
    if (!highlightWord) return <span className="italic">{text}</span>;

    const regex = new RegExp(`(${highlightWord})`, "gi");
    const parts = text.split(regex);

    return (
      <span className="italic">
        {parts.map((part, index) => {
          if (part.toLowerCase() === highlightWord.toLowerCase()) {
            return (
              <span
                key={index}
                onClick={() => setShowWordTooltip(highlightWord)}
                className="relative text-[#006491] font-bold underline decoration-dashed decoration-2 decoration-[#abf0e2] underline-offset-4 hover:text-[#23695e] cursor-pointer inline-block mx-1 drop-shadow-sm group"
              >
                {part}
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#abf0e2] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#23695e]"></span>
                </span>
              </span>
            );
          }
          return part;
        })}
      </span>
    );
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      {/* 1. PROGRESS BAR ACCENT */}
      <div className="w-full h-2.5 bg-[#e5e3d8] rounded-full overflow-hidden mb-6 flex">
        {story.pages.map((_, i) => (
          <div
            key={i}
            className={`h-full flex-grow border-r border-[#fcf9ee] last:border-none transition-all duration-300 ${
              i <= currentPage ? "bg-[#23695e]" : "bg-[#e5e3d8]"
            }`}
          />
        ))}
      </div>

      {/* 2. HERO IMAGE CANVAS WITH SHADOW SPHERE */}
      <div className="relative w-full aspect-square max-w-[300px] md:max-w-[340px] mb-6 flex justify-center items-center">
        {/* Soft, fuzzy decorative depth sphere at back */}
        <div 
          className="absolute inset-0 rounded-full blur-3xl opacity-20 transform scale-90 transition-colors duration-500"
          style={{ backgroundColor: getThemeAccent() }}
        />

        {isPipRobot ? (
          <div className="relative z-10 w-full h-full p-2">
            <img
              alt="Pip the Robot"
              className="w-full h-full object-contain floating hover:scale-105 transition-transform"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE9OxoJNTdEAooQGwtOVq6GqlNeIb9RfdM7EUXDLTonOFTNeb_5LYtD-Z-4wAiHwaZ9jOqW10XMJqeiZvYnwzPcmr9I6g_m0iAQBR-8U0mlKLNaYLu2C414HOPuPazJblJjVzjfhs5VdOfonsdbbydBrSYBh6r8ptG2LEOzU8uurTZF5XZiKukhwjF3ZmxCL1krXFZBgb3psFcrDMyIZsrKQEgbIqd6DDBtI9vlJfOnsDKNWPE1H5Fc0GN4YGNS_xAI_DxK-aa2kms"
              referrerPolicy="no-referrer"
            />
            <div className="absolute right-12 top-10 font-headline text-3xl md:text-4xl text-[#1ca18d]/70 font-black tracking-wide bg-white/70 backdrop-blur-xs py-1 px-4 rounded-full border border-teal-50 shadow-xs">
              Pip
            </div>
          </div>
        ) : (
          /* Creative customizable SVG and emoji avatar for other generated targets */
          <div className="relative z-10 w-full aspect-square bg-white rounded-full flex flex-col items-center justify-center bento-shadow border-4 border-white duration-1000 floating p-6">
            <span className="text-8xl md:text-9xl mb-2 drop-shadow-md select-none">
              {getCharacterEmoji(characterName)}
            </span>
            <div 
              className="font-headline text-lg md:text-xl font-bold px-4 py-1.5 rounded-full text-white tracking-wide shadow-sm"
              style={{ backgroundColor: getThemeAccent() }}
            >
              {characterName.split(" ")[0]}
            </div>
          </div>
        )}

        {/* Floating background star rings */}
        <div className="absolute top-2 right-4 w-5 h-5 bg-[#d6b2fc]/40 rounded-full animate-bounce" />
        <div className="absolute bottom-6 left-2 w-7 h-7 bg-[#7bc9ff]/30 rounded-full animate-pulse" />
      </div>

      {/* 3. VOCABULARY ENHANCED STORY CARD */}
      <div className="w-full bg-[#f6f4e9] rounded-3xl p-6 md:p-8 bento-shadow relative overflow-hidden border-2 border-[#f1eee3]/80 mb-6">
        {/* Decorative left page bounding ribbon */}
        <div 
          className="absolute top-0 left-0 w-2.5 h-full"
          style={{ backgroundColor: getThemeAccent() }}
        />

        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold text-[#707880] tracking-wider uppercase bg-[#e5e3d8]/40 px-3 py-1 rounded-full">
            Page {currentPage + 1} of {story.pages.length}
          </span>
          <button
            onClick={() => handleSpeak(currentPageData.text)}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border cursor-pointer ${
              isSpeaking
                ? "bg-[#abf0e2] text-[#23695e] border-[#23695e] animate-pulse"
                : "bg-white text-[#006491] border-[#7bc9ff]/50 hover:bg-[#7bc9ff]/10"
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>{isSpeaking ? "Speaking..." : "Listen"}</span>
          </button>
        </div>

        <p className="font-headline text-lg md:text-xl text-[#40484f] leading-relaxed text-center py-4 px-2 min-h-[96px] flex items-center justify-center">
          {renderInteractiveText(currentPageData.text, currentPageData.highlightWord)}
        </p>

        {/* Word Definition Card modal block */}
        {showWordTooltip && (
          <div className="mt-4 p-4 bg-[#efdbff] border border-[#d6b2fc] rounded-2xl animate-fade-in flex flex-col gap-1 shadow-sm">
            <div className="flex items-center gap-2 text-[#5f4081] font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Word Power: <span className="underline uppercase">{showWordTooltip}</span></span>
            </div>
            <p className="text-[#1c1c16] text-xs font-medium italic">
              Let's read this word in a cheerful slow tone! It is key to Pip's awesome story.
            </p>
            <button
              onClick={() => setShowWordTooltip(null)}
              className="mt-2 text-3xs font-bold text-[#5f4081] self-end cursor-pointer uppercase tracking-wider hover:opacity-80"
            >
              Okay, got it! 🌟
            </button>
          </div>
        )}
      </div>

      {/* 4. SEAMLESS NAVIGATION BUTTONS */}
      <div className="w-full flex justify-between gap-4 mt-2">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 0}
          className={`flex-1 py-3.5 px-6 rounded-full font-headline font-bold flex items-center justify-center gap-2 border-2 transition-all cursor-pointer ${
            currentPage === 0
              ? "opacity-40 border-[#bfc7d0]/30 text-[#bfc7d0] bg-white cursor-not-allowed"
              : "border-[#bfc7d0] text-[#40484f] bg-white hover:bg-slate-50 hover:scale-102 active:translate-y-0.5"
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          onClick={handleNextPage}
          className={`flex-1 py-3.5 px-6 rounded-full font-headline font-bold flex items-center justify-center gap-2 border-none text-white transition-all cursor-pointer ${
            currentPage === story.pages.length - 1
              ? "bg-[#6f5092] shadow-[0_4px_0_#29074a] active:translate-y-1 hover:brightness-105 active:shadow-none"
              : "bg-[#23695e] hover:bg-[#1a5047] hover:scale-102 active:translate-y-0.5 tactile-button-green"
          }`}
        >
          <span>{currentPage === story.pages.length - 1 ? "Start Quiz!" : "Next Page"}</span>
          {currentPage === story.pages.length - 1 ? (
            <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: "10s" }} />
          ) : (
            <ArrowRight className="w-4 h-4" />
          )}
        </button>
      </div>

      <div className="mt-8 flex items-center gap-2 text-xs text-[#707880] bg-[#fcf9ee] px-4 py-2 rounded-xl border border-dotted border-[#bfc7d0]">
        <Milestone className="w-4 h-4 text-[#23695e]" />
        <span>Click the dotted underlined word to build your vocabulary!</span>
      </div>
    </div>
  );
};
