/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { Sparkles, RotateCcw, ArrowRight, Award } from "lucide-react";

interface SuccessStateProps {
  score: number;
  total: number;
  characterName: string;
  storyTitle: string;
  sticker: string;
  onNextStory: () => void;
  onPlayAgain: () => void;
}

export const SuccessState: React.FC<SuccessStateProps> = ({
  score,
  total,
  characterName,
  storyTitle,
  sticker,
  onNextStory,
  onPlayAgain
}) => {
  const isPipRobot = characterName.toLowerCase().includes("pip");

  // Play a beautiful chiming celebrate tone if sound is enabled
  useEffect(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const congratsText = `Great Job! You helped ${characterName.split(" ")[0]} complete the quiz!`;
      const utterance = new SpeechSynthesisUtterance(congratsText);
      utterance.rate = 0.95;
      utterance.pitch = 1.2;
      window.speechSynthesis.speak(utterance);
    }
  }, [characterName]);

  return (
    <div className="fixed inset-0 z-40 bg-[#fcf9ee] flex items-center justify-center p-4 overflow-hidden font-sans">
      
      {/* 1. HIGH-FIDELITY ANIMATED CONFETTI OVERLAY */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-75">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <g>
            {/* Blue falling confetti rectangles */}
            <rect fill="#7bc9ff" height="10" width="6" x="20" y="0">
              <animateTransform
                attributeName="transform"
                dur="3s"
                from="0 -20"
                to="0 220"
                type="translate"
                repeatCount="indefinite"
              />
              <animateTransform
                additive="sum"
                attributeName="transform"
                dur="1.5s"
                from="0 24 6"
                to="360 24 6"
                type="rotate"
                repeatCount="indefinite"
              />
            </rect>
            {/* Orange falling circle */}
            <circle cx="65" cy="-30" fill="#ffb74d" r="4.5">
              <animate attributeName="cy" dur="2.8s" from="-30" to="230" repeatCount="indefinite" />
            </circle>
            {/* Mint Green falling square */}
            <rect fill="#a5d6a7" height="8" width="8" x="110" y="-10">
              <animateTransform
                attributeName="transform"
                dur="2.4s"
                from="0 -20"
                to="0 220"
                type="translate"
                repeatCount="indefinite"
              />
              <animateTransform
                additive="sum"
                attributeName="transform"
                dur="2s"
                from="0 105 3"
                to="-360 105 3"
                type="rotate"
                repeatCount="indefinite"
              />
            </rect>
            {/* Purple circle */}
            <circle cx="155" cy="-50" fill="#ce93d8" r="3.5">
              <animate attributeName="cy" dur="3.5s" from="-50" to="250" repeatCount="indefinite" />
            </circle>
            {/* Yellow ribbon */}
            <rect fill="#fff59d" height="12" width="5" x="180" y="-20">
              <animateTransform
                attributeName="transform"
                dur="3.2s"
                from="0 -20"
                to="0 220"
                type="translate"
                repeatCount="indefinite"
              />
              <animateTransform
                additive="sum"
                attributeName="transform"
                dur="1.3s"
                from="0 183 5"
                to="360 183 5"
                type="rotate"
                repeatCount="indefinite"
              />
            </rect>
            {/* Center additional pieces */}
            <circle cx="95" cy="-10" fill="#7bc9ff" r="3">
              <animate attributeName="cy" dur="2.1s" from="-10" to="210" repeatCount="indefinite" />
            </circle>
            <rect fill="#ffab91" height="9" width="6" x="45" y="-40">
              <animateTransform
                attributeName="transform"
                dur="2.9s"
                from="0 -20"
                to="0 220"
                type="translate"
                repeatCount="indefinite"
              />
            </rect>
          </g>
        </svg>
      </div>

      {/* 2. SUCCESS CARD MAIN CANVAS */}
      <div className="relative z-20 w-full max-w-lg text-center flex flex-col items-center">
        
        {/* CHARACTER CHEER AVATAR */}
        <div className="w-56 h-56 md:w-64 md:h-64 mb-4 drop-shadow-2xl celebrate select-none">
          {isPipRobot ? (
            <img
              alt="Pip the Robot happily dancing"
              className="w-full h-full object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE9OxoJNTdEAooQGwtOVq6GqlNeIb9RfdM7EUXDLTonOFTNeb_5LYtD-Z-4wAiHwaZ9jOqW10XMJqeiZvYnwzPcmr9I6g_m0iAQBR-8U0mlKLNaYLu2C414HOPuPazJblJjVzjfhs5VdOfonsdbbydBrSYBh6r8ptG2LEOzU8uurTZF5XZiKukhwjF3ZmxCL1krXFZBgb3psFcrDMyIZsrKQEgbIqd6DDBtI9vlJfOnsDKNWPE1H5Fc0GN4YGNS_xAI_DxK-aa2kms"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full rounded-full bg-linear-to-tr from-[#efdbff] to-[#7bc9ff]/40 border-4 border-white flex items-center justify-center p-6 text-9xl">
              🌟
            </div>
          )}
        </div>

        {/* DETAILS CONTAINER CARD */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 md:p-8 bento-shadow border-2 border-white max-w-md w-full scale-102">
          <h2 className="font-headline text-3xl md:text-4xl text-[#006491] font-black tracking-tight mb-2">
            Great Job!
          </h2>

          <div className="flex justify-center items-center gap-1.5 mb-4 bg-[#abf0e2]/40 rounded-full px-4 py-1.5 self-center inline-flex border border-[#23695e]/20 animate-pulse">
            <span className="text-lg">{sticker}</span>
            <span className="font-headline text-[#005047] font-bold text-sm">
              Quiz Star Sticker Unlocked!
            </span>
          </div>

          <p className="font-sans text-sm md:text-base text-[#40484f] mb-6 leading-relaxed">
            You read the adventure <span className="font-bold text-[#1c1c16]">"{storyTitle}"</span> and scored <span className="font-bold text-[#23695e]">{score} out of {total}</span> correct clues on your journey!
          </p>

          {/* STAR RATING BADGE */}
          <div className="flex justify-center gap-2 mb-8">
            {Array.from({ length: total }).map((_, i) => (
              <span
                key={i}
                className={`text-2xl transition-all duration-300 ${
                  i < score ? "text-yellow-400 scale-120 animate-bounce" : "text-gray-300"
                }`}
                style={{ animationDelay: `${i * 150}ms` }}
              >
                ★
              </span>
            ))}
          </div>

          {/* ACTION BUTTONS ROW */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onPlayAgain}
              className="flex-1 py-3.5 px-6 rounded-full bg-[#abf0e2] text-[#005047] font-headline font-bold hover:bg-[#90d3c6]/40 transition-colors flex items-center justify-center gap-2 cursor-pointer border-none"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Read Again</span>
            </button>

            <button
              onClick={onNextStory}
              className="flex-1 py-3.5 px-6 rounded-full bg-[#006491] hover:bg-[#004c6e] text-white font-headline font-bold shadow-[0_4px_0_#001e2f] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer border-none"
            >
              <span>Library</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
