/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CheckCircle2, AlertOctagon, Sparkles, HelpCircle } from "lucide-react";
import { QuizQuestion } from "../types";

interface StoryQuizProps {
  quiz: QuizQuestion[];
  onQuizCompleted: (score: number, total: number) => void;
  themeColor: string;
}

export const StoryQuiz: React.FC<StoryQuizProps> = ({ quiz, onQuizCompleted, themeColor }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResultFeedback, setShowResultFeedback] = useState<boolean | null>(null);
  const [scores, setScores] = useState<number>(0);
  const [firstAttemptErrors, setFirstAttemptErrors] = useState<Record<number, boolean>>({});

  const questionData = quiz[currentQuestionIndex];

  const handleOptionSelect = (option: string) => {
    if (showResultFeedback) return; // Wait during transition delay

    setSelectedOption(option);
    const isCorrect = option === questionData.correctAnswer;
    setShowResultFeedback(isCorrect);

    // Haptic buzz feedback on mobile devices
    if ("vibrate" in navigator) {
      navigator.vibrate(isCorrect ? [100] : [250]);
    }

    if (isCorrect) {
      // If correct on first attempt of active question, increment score
      if (!firstAttemptErrors[currentQuestionIndex]) {
        setScores((prev) => prev + 1);
      }

      // Short beautiful delay before advancing
      setTimeout(() => {
        if (currentQuestionIndex < quiz.length - 1) {
          setCurrentQuestionIndex((prev) => prev + 1);
          setSelectedOption(null);
          setShowResultFeedback(null);
        } else {
          // Final complete callback
          const finalScore = scores + (!firstAttemptErrors[currentQuestionIndex] ? 1 : 0);
          onQuizCompleted(finalScore, quiz.length);
        }
      }, 1500);
    } else {
      // Wrong answer
      setFirstAttemptErrors((prev) => ({ ...prev, [currentQuestionIndex]: true }));
      // Give them a brief moment to see it's wrong, then clear so they can try again
      setTimeout(() => {
        setSelectedOption(null);
        setShowResultFeedback(null);
      }, 1200);
    }
  };

  // Maps options to specific design templates in the images
  const getOptionColorStyles = (optionName: string, idx: number) => {
    // If feedback is shown for THIS option
    if (selectedOption === optionName) {
      if (showResultFeedback === true) {
        return "border-[#23695e] bg-[#abf0e2]/30 shadow-md scale-98";
      }
      if (showResultFeedback === false) {
        return "border-[#f59e0b] bg-[#ffdad6]/40 animate-shake shadow-xs";
      }
    }

    // Default stylized button groups
    if (idx === 0) {
      return "border-[#7bc9ff] hover:border-[#006491] hover:bg-[#c9e6ff]/10 focus:border-[#006491]/80";
    }
    if (idx === 1) {
      return "border-[#bfc7d0]/70 hover:border-[#f59e0b] hover:bg-[#ffdad6]/10 focus:border-[#f59e0b]/80";
    }
    return "border-[#bfc7d0]/70 hover:border-[#23695e] hover:bg-[#abf0e2]/10 focus:border-[#23695e]/80";
  };

  const getBubbleThemeIdx = (idx: number) => {
    if (idx === 0) {
      return {
        bg: "bg-[#7bc9ff]",
        dot: "bg-[#006491]"
      };
    }
    if (idx === 1) {
      return {
        bg: "bg-[#fff3cd]",
        dot: "bg-[#f59e0b]"
      };
    }
    return {
      bg: "bg-[#abf0e2]",
      dot: "bg-[#23695e]"
    };
  };

  const currentThemeHex = themeColor && themeColor.startsWith("#") ? themeColor : "#006491";

  return (
    <div className="w-full max-w-lg mx-auto font-sans animate-fade-in px-2">
      <div className="bg-white rounded-3xl p-6 md:p-8 bento-shadow flex flex-col items-center text-center border border-[#f1eee3]/60">
        
        {/* PROGRESS LOADER INDICATOR */}
        <div className="w-full h-3 bg-[#e5e3d8] rounded-full mb-8 overflow-hidden flex">
          <div 
            className="h-full bg-[#23695e] rounded-full transition-all duration-500"
            style={{ width: `${((currentQuestionIndex) / quiz.length) * 100}%` }}
          />
        </div>

        {/* QUESTION DETAILS */}
        <div className="mb-6 flex flex-col items-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#efdbff] text-[#5f4081] font-headline text-xs font-bold mb-4 drop-shadow-3xs">
            Question {currentQuestionIndex + 1} of {quiz.length}
          </span>
          <h2 className="font-headline text-lg md:text-xl font-bold text-[#1c1c16] leading-snug px-2 min-h-[64px] flex items-center justify-center">
            {questionData.question}
          </h2>
        </div>

        {/* ANSWERS MULTIPLE CHOICE GRID */}
        <div className="grid grid-cols-1 gap-3.5 w-full">
          {questionData.options.map((option, idx) => {
            const bubble = getBubbleThemeIdx(idx);
            const isSelectedThis = selectedOption === option;

            return (
              <button
                key={option}
                disabled={showResultFeedback === true}
                onClick={() => handleOptionSelect(option)}
                className={`answer-btn group flex items-center gap-4 w-full p-5 rounded-2xl bg-white border-2 bento-shadow text-left transition-all hover:scale-101 cursor-pointer outline-none relative overflow-hidden ${getOptionColorStyles(
                  option,
                  idx
                )}`}
              >
                {/* Visual bubble element representing color codes */}
                <div className={`w-11 h-11 rounded-full ${bubble.bg} flex items-center justify-center p-2 shadow-xs transition-transform duration-300 group-hover:scale-110`}>
                  <div className={`w-5 h-5 rounded-full ${bubble.dot}`} />
                </div>

                <span className="font-headline text-sm md:text-md font-bold text-[#1c1c16]">
                  {option}
                </span>

                {/* Validation indicators on right side */}
                <div className="ml-auto flex items-center">
                  {isSelectedThis && showResultFeedback === true && (
                    <CheckCircle2 className="w-6 h-6 text-[#23695e] animate-bounce" />
                  )}
                  {isSelectedThis && showResultFeedback === false && (
                    <AlertOctagon className="w-6 h-6 text-[#f59e0b] animate-pulse" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic educational hint messages at bottom */}
        <div className="mt-8 flex items-center gap-2.5 text-xs text-[#707880] justify-center text-center">
          <HelpCircle className="w-4 h-4 text-[#7bc9ff]" />
          <span>No pressure! Take your time to discover the correct clue. ✨</span>
        </div>
      </div>
    </div>
  );
};
