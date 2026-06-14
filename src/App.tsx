/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Library, 
  Play, 
  Award, 
  Trash2, 
  Check, 
  BookOpen, 
  History, 
  Volume2, 
  VolumeX, 
  User, 
  GraduationCap, 
  Clock, 
  NotebookPen 
} from "lucide-react";

import { PRESET_STORIES, STICKERS, AGE_GROUPS } from "./data";
import { Story, CompletedStoryLog, ReaderSettings } from "./types";
import { Header } from "./components/Header";
import { BottomNav } from "./components/BottomNav";
import { CreateStory } from "./components/CreateStory";
import { StoryTime } from "./components/StoryTime";
import { StoryQuiz } from "./components/StoryQuiz";
import { SuccessState } from "./components/SuccessState";

export default function App() {
  const [activeTab, setActiveTab] = useState<"library" | "create" | "journal" | "settings">("create");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  
  // Storage settings keys
  const [readerSettings, setReaderSettings] = useState<ReaderSettings>(() => {
    const saved = localStorage.getItem("reader_settings_v1");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      name: "Harshita",
      ageGroup: "Early Reader (6-8 years)",
      voiceSpeed: 0.85,
      autoRead: true
    };
  });

  const [completedLogs, setCompletedLogs] = useState<CompletedStoryLog[]>(() => {
    const saved = localStorage.getItem("completed_stories_v1");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    
    // Friendly initial badge so they can see how it works instantly!
    return [
      {
        title: "Pip the Robot and the Lost Blue Gear",
        character: "Pip the Robot",
        completedAt: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" }),
        score: 4,
        total: 4,
        sticker: "🌟"
      }
    ];
  });

  // Story playing sessions states
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [activeCharacter, setActiveCharacter] = useState<string>("");
  const [playingQuiz, setPlayingQuiz] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<{ score: number; total: number } | null>(null);
  const [storyCompleted, setStoryCompleted] = useState<boolean>(false);
  const [stickerEarned, setStickerEarned] = useState<string>("🌟");

  // Save settings automatically when changing
  useEffect(() => {
    localStorage.setItem("reader_settings_v1", JSON.stringify(readerSettings));
  }, [readerSettings]);

  // Save logs automatically when changing 
  useEffect(() => {
    localStorage.setItem("completed_stories_v1", JSON.stringify(completedLogs));
  }, [completedLogs]);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => !prev);
  };

  const handleStartStory = (story: Story, character: string) => {
    setActiveStory(story);
    setActiveCharacter(character);
    setPlayingQuiz(false);
    setQuizScore(null);
    setStoryCompleted(false);
  };

  const handleExitStorySession = () => {
    setActiveStory(null);
    setActiveCharacter("");
    setPlayingQuiz(false);
    setQuizScore(null);
    setStoryCompleted(false);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleTakeQuiz = () => {
    setPlayingQuiz(true);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleQuizCompleted = (score: number, total: number) => {
    setQuizScore({ score, total });
    
    // Choose a sweet random reward sticker
    const randomSticker = STICKERS[Math.floor(Math.random() * STICKERS.length)];
    setStickerEarned(randomSticker);

    if (activeStory) {
      const newLog: CompletedStoryLog = {
        title: activeStory.title,
        character: activeCharacter || "My Buddy",
        completedAt: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" }),
        score,
        total,
        sticker: randomSticker
      };
      setCompletedLogs((prev) => [newLog, ...prev]);
    }

    setStoryCompleted(true);
  };

  const clearHistoryLog = () => {
    if (window.confirm("Do you want to clear your sticker collection? Let's start a fresh quest!")) {
      setCompletedLogs([]);
    }
  };

  // Play again - restart narration
  const handlePlayStoryAgain = () => {
    setPlayingQuiz(false);
    setQuizScore(null);
    setStoryCompleted(false);
  };

  // Main layout switchers
  const renderTabContent = () => {
    switch (activeTab) {
      case "library":
        return (
          <div className="w-full max-w-2xl mx-auto flex flex-col gap-6 animate-fade-in font-sans">
            <div className="mb-4">
              <span className="text-xs font-bold text-[#00547a] bg-[#c9e6ff] px-3 py-1 bg-opacity-65 rounded-full uppercase tracking-wider">
                Reading Shelf
              </span>
              <h2 className="font-headline text-3xl font-black text-[#1c1c16] mt-3">
                Choose a Whimsical Book
              </h2>
              <p className="text-[#40484f] text-sm mt-1">
                Select from our cozy selection of preset adventure quizzes featuring beloved buddies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PRESET_STORIES.map((story) => {
                const isPip = story.id === "pip-robot";
                const themeCol = story.themeColor || "#006491";

                return (
                  <div
                    key={story.id}
                    className="bg-white rounded-3xl p-5 bento-shadow flex flex-col justify-between border-2 border-[#f1eee3]/60 relative overflow-hidden transition-all hover:scale-101 hover:border-[#7bc9ff]"
                  >
                    {/* Character accent icon top corner */}
                    <div 
                      className="absolute top-0 right-0 w-3 h-full opacity-75"
                      style={{ backgroundColor: themeCol }}
                    />

                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl select-none">
                          {isPip ? "🤖" : story.id === "luna-owl" ? "🦉" : "🐻"}
                        </span>
                        <span className="text-2xs font-bold text-[#707880] tracking-wider uppercase bg-[#e5e3d8]/40 px-2.5 py-1 rounded-full">
                          {story.character}
                        </span>
                      </div>

                      <h3 className="font-headline text-lg font-black text-[#1c1c16] mb-1.5 leading-tight">
                        {story.title}
                      </h3>
                      <p className="text-[#40484f] text-xs leading-relaxed mb-4">
                        {story.summary}
                      </p>
                    </div>

                    <button
                      onClick={() => handleStartStory(story, story.character)}
                      className="w-full max-w-xs py-3 rounded-full text-white font-headline text-xs font-bold shadow-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer border-none"
                      style={{ backgroundColor: themeCol }}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Read Story Book</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Custom AI summon helper prompt */}
            <div className="bg-[#efdbff]/40 p-5 rounded-3xl border border-[#d6b2fc]/40 flex flex-col sm:flex-row items-center gap-4 mt-8">
              <div className="w-12 h-12 bg-[#d6b2fc] rounded-2xl flex items-center justify-center text-2xl shadow-xs">
                ✨
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h4 className="font-headline text-md font-bold text-[#5f4081]">
                  Want custom characters or items?
                </h4>
                <p className="text-xs text-[#755099]">
                  Go to the <b>Create Tab</b>! Our AI companion Gemini will build a completely new puzzle book for any prompt!
                </p>
              </div>
              <button
                onClick={() => setActiveTab("create")}
                className="px-5 py-2.5 rounded-full bg-[#6f5092] hover:bg-[#573878] text-white font-headline text-xs font-bold cursor-pointer transition-all border-none"
              >
                Let's Create!
              </button>
            </div>
          </div>
        );

      case "create":
        return (
          <CreateStory
            onStoryGenerated={(newStory, name) => handleStartStory(newStory, name)}
            ageGroup={readerSettings.ageGroup}
            readerName={readerSettings.name}
          />
        );

      case "journal":
        return (
          <div className="w-full max-w-xl mx-auto flex flex-col gap-6 animate-fade-in font-sans">
            <div className="mb-4 flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-[#573878] bg-[#efdbff] px-3 py-1.5 rounded-full uppercase tracking-wider">
                  Achievement Logs
                </span>
                <h2 className="font-headline text-3xl font-black text-[#1c1c16] mt-3">
                  Your Sticker Bag
                </h2>
                <p className="text-[#40484f] text-sm mt-1">
                  Earn awesome starry stickers by answering quiz riddles about stories!
                </p>
              </div>

              {completedLogs.length > 0 && (
                <button
                  onClick={clearHistoryLog}
                  className="px-3 py-1.5 text-xs font-bold text-[#ba1a1a] hover:bg-[#ffdad6] rounded-xl transition-all flex items-center gap-1 cursor-pointer border-none"
                  title="Clear Logs"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {completedLogs.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 bento-shadow text-center flex flex-col items-center justify-center py-12 min-h-[300px]">
                <div className="text-5xl mb-4 select-none">🏆</div>
                <h4 className="font-headline text-lg font-bold text-[#1c1c16] mb-1">
                  No Stickers Earned Yet
                </h4>
                <p className="text-xs text-[#707880] max-w-xs mb-6">
                  Complete your first bedtime reading quest and answering quizzes to unlock your first golden award!
                </p>
                <button
                  onClick={() => setActiveTab("create")}
                  className="px-6 py-3 rounded-full bg-[#23695e] text-white font-headline text-xs font-bold tactile-button-green border-none cursor-pointer"
                >
                  Start Reading Adventure
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {/* Showcase sticky board */}
                <div className="bg-[#f6f4e9] rounded-3xl p-5 border-2 border-[#f1eee3] mb-4">
                  <h3 className="font-headline text-xs font-black text-[#707880] uppercase tracking-wide mb-3 text-center">
                    Your Sticky Collection Board
                  </h3>
                  <div className="flex flex-wrap justify-center gap-3 py-2">
                    {completedLogs.map((log, idx) => (
                      <div
                        key={idx}
                        className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm hover:scale-115 active:scale-95 transition-all cursor-pointer relative group"
                        title={log.title}
                      >
                        <span>{log.sticker}</span>
                        {/* Rating popup mini badge */}
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#23695e] rounded-full text-[10px] font-black text-white flex items-center justify-center shadow-xs">
                          {log.score}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Listing detailed log events */}
                <h3 className="font-headline text-sm font-bold text-[#1c1c16] mb-1">
                  Adventure Walk Logs
                </h3>

                <div className="flex flex-col gap-3.5">
                  {completedLogs.map((log, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-4.5 bento-shadow flex items-center justify-between border border-[#dddad0]/30 transition-shadow hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-4xl bg-[#c9e6ff]/35 w-12 h-12 rounded-xl flex items-center justify-center select-none shadow-xs">
                          {log.sticker}
                        </div>
                        <div>
                          <h4 className="font-headline text-sm font-bold text-[#1c1c16] leading-tight">
                            {log.title}
                          </h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] bg-[#e5e3d8]/40 px-2 py-0.5 rounded-full text-[#707880] uppercase font-bold tracking-tight">
                              {log.character}
                            </span>
                            <span className="text-3xs text-[#707880]">{log.completedAt}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-headline text-md font-black text-[#23695e]">
                          {log.score}
                        </span>
                        <span className="text-xs text-[#707880]"> / {log.total} Clues</span>
                        <div className="text-[10px] text-teal-700 font-bold uppercase mt-0.5">
                          {log.score === log.total ? "Perfect ⭐" : "Helper 🌸"}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case "settings":
        return (
          <div className="w-full max-w-md mx-auto flex flex-col gap-6 animate-fade-in font-sans">
            <div className="mb-4">
              <span className="text-xs font-bold text-[#00547a] bg-[#c9e6ff] px-3 py-1.5 rounded-full uppercase tracking-wider">
                Control panel
              </span>
              <h2 className="font-headline text-3xl font-black text-[#1c1c16] mt-3">
                Reader Settings
              </h2>
              <p className="text-[#40484f] text-sm mt-1">
                Customize kid preferences, vocabulary level, and narrator volume rates.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 bento-shadow border border-[#f1eee3]/60 flex flex-col gap-5">
              
              {/* Reader Name */}
              <div>
                <label className="block text-xs font-bold text-[#1c1c16] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#006491]" />
                  <span>Reader Name</span>
                </label>
                <input
                  type="text"
                  value={readerSettings.name}
                  onChange={(e) => setReaderSettings({ ...readerSettings, name: e.target.value })}
                  placeholder="Writer name..."
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-[#bfc7d0]/40 focus:border-[#006491] outline-none text-sm"
                />
              </div>

              {/* Education Level */}
              <div>
                <label className="block text-xs font-bold text-[#1c1c16] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#23695e]" />
                  <span>Vocabulary level Grade</span>
                </label>
                <select
                  value={readerSettings.ageGroup}
                  onChange={(e) => setReaderSettings({ ...readerSettings, ageGroup: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-[#bfc7d0]/40 focus:border-[#23695e] bg-white outline-none text-xs text-[#1c1c16] font-sans h-11"
                >
                  {AGE_GROUPS.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
                <p className="text-3xs text-[#707880] mt-1.5 leading-normal">
                  Our server-side Gemini AI models customize speech length and list challenges to fit your age selections!
                </p>
              </div>

              {/* Voice Rate */}
              <div>
                <label className="block text-xs font-bold text-[#1c1c16] uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#6f5092]" />
                    <span>Narration Speed</span>
                  </span>
                  <span className="text-[#5f4081] font-black">{readerSettings.voiceSpeed === 0.7 ? "Slow" : readerSettings.voiceSpeed === 0.85 ? "Medium" : "Sprightly"}</span>
                </label>
                <input
                  type="range"
                  min="0.7"
                  max="1.1"
                  step="0.15"
                  value={readerSettings.voiceSpeed}
                  onChange={(e) => setReaderSettings({ ...readerSettings, voiceSpeed: parseFloat(e.target.value) })}
                  className="w-full accent-[#6f5092] h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-4xs text-[#707880] mt-1">
                  <span>Advisable (Slow)</span>
                  <span>Standard</span>
                  <span>Pro (Active)</span>
                </div>
              </div>

              {/* Auto Read Speech Synthesis */}
              <div className="flex items-center justify-between bg-[#f6f4e9]/50 p-4 rounded-2xl border border-[#dddad0]/35 hover:bg-[#f6f4e9]/90 transition-all duration-300">
                <div className="flex-1">
                  <span className="text-xs font-bold text-[#1c1c16] block mb-0.5">Auto-Voice Narration</span>
                  <span className="text-3xs text-[#707880] leading-snug block">Automatically plays Text-To-Speech audio when opening a book page.</span>
                </div>
                <button
                  onClick={() => setReaderSettings({ ...readerSettings, autoRead: !readerSettings.autoRead })}
                  className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                    readerSettings.autoRead ? "bg-[#23695e]" : "bg-[#bfc7d0]"
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                      readerSettings.autoRead ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Success Badge */}
              <div className="flex items-center gap-2.5 p-3.5 bg-[#abf0e2]/35 text-[#23695e] rounded-2xl text-xs font-semibold leading-relaxed border border-[#abf0e2]/80">
                <Check className="w-4 h-4 text-[#23695e] flex-shrink-0" />
                <span>Happy learning {readerSettings.name || "friend"}! Your preferences are fully saved locally on this machine.</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcf9ee] text-[#1c1c16] transition-colors duration-500 pb-32">
      
      {/* 2. HEADER BAR */}
      <Header
        title={activeStory ? activeStory.title : "AI Story Buddy"}
        showBack={activeStory !== null}
        onBack={handleExitStorySession}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* 3. MAIN CONTAINER STAGE */}
      <main className="max-w-4xl mx-auto px-4 md:px-8 pt-24 pb-16">
        
        {/* STORY WORKPLACE ENGAGED */}
        {activeStory ? (
          <div>
            {storyCompleted ? (
              <SuccessState
                score={quizScore?.score || 0}
                total={quizScore?.total || 4}
                characterName={activeCharacter}
                storyTitle={activeStory.title}
                sticker={stickerEarned}
                onNextStory={() => {
                  handleExitStorySession();
                  setActiveTab("library");
                }}
                onPlayAgain={handlePlayStoryAgain}
              />
            ) : playingQuiz ? (
              <StoryQuiz
                quiz={activeStory.quiz}
                themeColor={activeStory.themeColor || "#006491"}
                onQuizCompleted={handleQuizCompleted}
              />
            ) : (
              <StoryTime
                story={activeStory}
                characterName={activeCharacter}
                onTakeQuiz={handleTakeQuiz}
                onExit={handleExitStorySession}
                soundEnabled={soundEnabled && readerSettings.autoRead}
                onToggleSound={handleToggleSound}
              />
            )}
          </div>
        ) : (
          renderTabContent()
        )}
      </main>

      {/* 4. STATIC FLOATER BOTTOM NAVIGATION BAR */}
      {!activeStory && (
        <BottomNav
          activeTab={activeTab}
          onChangeTab={(tab) => {
            setActiveTab(tab);
          }}
        />
      )}
    </div>
  );
}
