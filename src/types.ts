/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StoryPage {
  pageNum: number;
  text: string;
  highlightWord: string;
  illustrationPrompt: string;
  sceneType: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Story {
  title: string;
  themeColor?: string;
  pages: StoryPage[];
  quiz: QuizQuestion[];
}

export interface CompletedStoryLog {
  title: string;
  character: string;
  completedAt: string;
  score: number;
  total: number;
  sticker: string;
}

export interface ReaderSettings {
  name: string;
  ageGroup: string;
  voiceSpeed: number; // e.g. 0.8 to 1.2
  autoRead: boolean;
}
