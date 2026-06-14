/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sparkles, MessageSquare, Info, AlertOctagon } from "lucide-react";
import { CHARACTER_OPTIONS, SETTING_OPTIONS, ITEM_OPTIONS, TONE_OPTIONS, AGE_GROUPS } from "../data";
import { Story } from "../types";

interface CreateStoryProps {
  onStoryGenerated: (story: Story, characterName: string) => void;
  ageGroup: string;
  readerName: string;
}

export const CreateStory: React.FC<CreateStoryProps> = ({ onStoryGenerated, ageGroup, readerName }) => {
  const [character, setCharacter] = useState(CHARACTER_OPTIONS[0].value);
  const [setting, setSetting] = useState(SETTING_OPTIONS[0].value);
  const [item, setItem] = useState(ITEM_OPTIONS[0].value);
  const [tone, setTone] = useState(TONE_OPTIONS[0].value);
  const [customTwist, setCustomTwist] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const loadingMessages = [
    "Warming up the storytelling gears...",
    "Whispering story secrets to the forest winds...",
    "Sprinkling sparkling stardust over the pages...",
    "Summoning cute illustrated critters...",
    "Polishing the magical puzzle questions..."
  ];

  const handleGenerate = async () => {
    setIsLoading(true);
    setErrorStatus(null);
    setLoadingStep(0);

    // Dynamic message carousel
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
    }, 1800);

    try {
      const response = await fetch("/api/story/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          character,
          setting,
          item,
          tone,
          ageGroup,
          promptOverride: customTwist
        })
      });

      if (!response.ok) {
        throw new Error("Story server didn't respond correctly. Let's try again!");
      }

      const generatedStory = await response.json();
      onStoryGenerated(generatedStory, character);
    } catch (err: any) {
      console.error(err);
      setErrorStatus(err.message || "Failed to summon the story helper. Check connection!");
    } finally {
      clearInterval(interval);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-lg mx-auto bg-white rounded-3xl p-8 bento-shadow flex flex-col items-center justify-center text-center animate-pulse min-h-[480px]">
        {/* Animated robot/fairy floating emblem */}
        <div className="relative w-40 h-40 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 bg-[#7bc9ff]/20 rounded-full blur-2xl animate-ping" />
          <div className="w-24 h-24 rounded-full bg-[#abf0e2] flex items-center justify-center border-4 border-[#23695e] shadow-lg animate-bounce duration-1000">
            <Sparkles className="w-12 h-12 text-[#23695e] animate-spin" style={{ animationDuration: "5s" }} />
          </div>
          {/* Miniature orbit particle */}
          <div className="absolute w-4 h-4 bg-[#7bc9ff] rounded-full top-4 left-6 animate-bounce" />
          <div className="absolute w-5.5 h-5.5 bg-[#d6b2fc] rounded-full bottom-8 right-6 animate-pulse" />
        </div>

        <h3 className="font-headline text-2xl font-bold text-[#006491] mb-2">
          Summoning Your Fairy Tale...
        </h3>
        <p className="font-sans text-lg text-[#23695e] font-medium h-12">
          {loadingMessages[loadingStep]}
        </p>

        <div className="mt-8 w-full max-w-xs h-3 bg-[#e5e3d8] rounded-full overflow-hidden">
          <div 
            className="h-full bg-linear-to-r from-[#23695e] to-[#7bc9ff] rounded-full transition-all duration-500"
            style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
          />
        </div>
        <p className="text-xs text-[#707880] mt-3">This magical prompt usually takes 2-5 seconds!</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-6 font-sans">
      <div className="bg-white rounded-3xl p-6 bento-shadow border border-[#f1eee3]/60">
        <div className="mb-6">
          <span className="text-xs font-bold text-[#5f4081] bg-[#efdbff] px-3 py-1.5 rounded-full uppercase tracking-wider">
            AI Magic Workshop
          </span>
          <h2 className="font-headline text-2xl font-bold text-[#1c1c16] mt-3">
            Hey {readerName || "little friend"}! Let's build a brand new story!
          </h2>
          <p className="text-[#40484f] text-sm mt-1">
            Pick your character, setting, item, and mood to generate a fully voiced adventure quiz book!
          </p>
        </div>

        {errorStatus && (
          <div className="mb-6 p-4 bg-[#ffdad6] text-[#93000a] text-sm font-semibold rounded-2xl flex items-center gap-3 border border-[#ba1a1a]/25">
            <AlertOctagon className="w-5 h-5 flex-shrink-0" />
            <span>{errorStatus}</span>
          </div>
        )}

        {/* 1. CHARACTER SELECTOR */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-[#1c1c16] mb-3 uppercase tracking-wide">
            1. Select Your Main Character
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CHARACTER_OPTIONS.map((itemValue) => (
              <button
                key={itemValue.value}
                onClick={() => setCharacter(itemValue.value)}
                className={`p-3.5 rounded-2xl border-2 flex flex-col items-center text-center gap-1.5 transition-all outline-none cursor-pointer ${
                  character === itemValue.value
                    ? "border-[#006491] bg-[#c9e6ff]/35 shadow-md scale-102"
                    : "border-[#bfc7d0]/40 hover:border-[#006491]/65 hover:bg-[#c9e6ff]/10 bg-white"
                }`}
              >
                <span className="text-3xl leading-none">{itemValue.emoji}</span>
                <span className="font-headline text-sm font-bold text-[#1c1c16] leading-tight">
                  {itemValue.value.split(" ")[0]} {/* Shorten name */}
                </span>
                <span className="text-3xs text-[#707880] leading-none block">{itemValue.value.split(" ").slice(1).join(" ")}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. SETTING SELECTOR */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-[#1c1c16] mb-3 uppercase tracking-wide">
            2. Choose Your Setting
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {SETTING_OPTIONS.map((itemValue) => (
              <button
                key={itemValue.value}
                onClick={() => setSetting(itemValue.value)}
                className={`p-3 rounded-2xl border-2 flex items-center gap-2.5 transition-all text-left outline-none cursor-pointer ${
                  setting === itemValue.value
                    ? "border-[#23695e] bg-[#abf0e2]/35 shadow-md scale-102"
                    : "border-[#bfc7d0]/40 hover:border-[#23695e]/60 hover:bg-[#abf0e2]/10 bg-white"
                }`}
              >
                <span className="text-2xl leading-none">{itemValue.emoji}</span>
                <div>
                  <span className="font-headline text-xs font-bold text-[#1c1c16] block leading-tight">
                    {itemValue.value}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 3. ITEM & TONE PICKERS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          <div>
            <label className="block text-sm font-bold text-[#1c1c16] mb-3 uppercase tracking-wide">
              3. Spot the Magic Item
            </label>
            <div className="flex flex-col gap-2">
              {ITEM_OPTIONS.map((itemValue) => (
                <button
                  key={itemValue.value}
                  onClick={() => setItem(itemValue.value)}
                  className={`p-3.5 rounded-xl border-2 flex items-center gap-3 transition-all text-left outline-none cursor-pointer ${
                    item === itemValue.value
                      ? "border-[#006491] bg-[#c9e6ff]/35"
                      : "border-[#bfc7d0]/40 hover:border-[#006491]/65 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-xl leading-none">{itemValue.emoji}</span>
                  <span className="font-headline text-xs font-bold text-[#1c1c16]">
                    {itemValue.value}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1c1c16] mb-3 uppercase tracking-wide">
              4. Pick Story Tone
            </label>
            <div className="flex flex-col gap-2">
              {TONE_OPTIONS.map((itemValue) => (
                <button
                  key={itemValue.value}
                  onClick={() => setTone(itemValue.value)}
                  className={`p-3.5 rounded-xl border-2 flex flex-col transition-all text-left outline-none cursor-pointer ${
                    tone === itemValue.value
                      ? "border-[#6f5092] bg-[#efdbff]/45"
                      : "border-[#bfc7d0]/40 hover:border-[#6f5092]/60 hover:bg-slate-50"
                  }`}
                >
                  <span className="font-headline text-xs font-bold text-[#1c1c16]">
                    {itemValue.value}
                  </span>
                  <span className="text-4xs text-[#707880] mt-0.5 leading-tight">{itemValue.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. CUSTOM TWIST INPUT CONTAINER */}
        <div className="mb-8">
          <label className="flex items-center gap-2 text-sm font-bold text-[#1c1c16] mb-2 uppercase tracking-wide">
            <MessageSquare className="w-4 h-4 text-[#5f4081]" />
            <span>5. Add a Custom Twist? (Optional)</span>
          </label>
          <input
            type="text"
            value={customTwist}
            onChange={(e) => setCustomTwist(e.target.value)}
            placeholder="e.g., 'Make the moon be made of real cream cheese' or 'Add a dancing bear'"
            className="w-full px-4 py-3 rounded-xl border-2 border-[#bfc7d0]/40 focus:border-[#5f4081] focus:ring-0 outline-none text-[#1c1c16] placeholder-[#707880] text-sm bg-[#fcf9ee]/30 transition-all font-sans"
          />
          <div className="flex items-center gap-1.5 text-xs text-[#707880] mt-1 bg-[#f6f4e9]/60 p-2 rounded-lg">
            <Info className="w-3.5 h-3.5 text-[#006491] flex-shrink-0" />
            <span>Adds high-relevancy triggers so Gemini formats your creative custom inputs!</span>
          </div>
        </div>

        {/* CHUNKY TACTILE LAUNCH BUTTON */}
        <button
          onClick={handleGenerate}
          className="w-full py-4 px-6 rounded-full bg-linear-to-r from-[#23695e] to-[#006491] text-white font-headline font-bold text-lg shadow-[0_4px_0_#00201b] active:shadow-none hover:scale-101 hover:brightness-105 active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-5 h-5 animate-pulse" />
          <span>✨ Build My Story Book ✨</span>
        </button>
      </div>
    </div>
  );
};
