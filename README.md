# AI Story Buddy – Peblo Mobile App Developer Challenge

## Overview

AI Story Buddy is an interactive children's storytelling application built with React, TypeScript, and Vite.

The application allows children to read illustrated stories, listen to narration, learn vocabulary through highlighted words, and complete a comprehension quiz after finishing the story.

This submission implements the Peblo Mobile App Developer Challenge requirements using a reusable story engine that supports multiple stories, characters, quizzes, and themes.

---

## Features

### Interactive Story Reading

- Multi-page story experience
- Character-based storytelling
- Progress tracking through story pages
- Navigation between pages
- Responsive mobile-friendly interface

### Text-to-Speech Narration

- Browser Speech Synthesis API integration
- Read-aloud functionality for every story page
- Accessible reading experience for young learners

### Vocabulary Learning

- Highlighted vocabulary words
- Context-based learning
- Interactive word discovery experience

### Story Completion Quiz

- Multiple-choice comprehension quiz
- Automatically shown after story completion
- Progress indicator
- Correct and incorrect answer feedback
- First-attempt scoring system

### Quiz Feedback

- Correct answer animations
- Wrong-answer feedback state
- Retry support after incorrect answers
- Final score calculation

### Completion Experience

- Success screen
- Achievement celebration
- Confetti effects
- Score summary
- Story restart option

### Data-Driven Architecture

Stories and quizzes are generated from structured JSON-like data objects.

Each story contains:

- Story pages
- Vocabulary words
- Character information
- Quiz questions
- Theme settings

This allows new stories to be added without changing application logic.

---

## Challenge Story

The challenge story included in this submission is:

### Pip the Robot's Lost Gear

Story Summary:

Pip the Robot loses his shiny blue gear in the Whispering Woods and searches for it with the help of a friendly firefly.

Quiz Questions:

1. What colour was Pip's lost gear?
2. Where did Pip look for the gear?
3. Who helped Pip find the gear?
4. How did Pip celebrate after finding it?

---

## Technical Stack

### Frontend

- React
- TypeScript
- Vite

### Styling

- Tailwind CSS
- Custom animations
- Responsive layouts

### Icons

- Lucide React

### Browser APIs

- Speech Synthesis API
- Navigator Vibration API

---

## Project Structure

```text
src/
│
├── components/
│   ├── CreateStory.tsx
│   ├── StoryTime.tsx
│   ├── StoryQuiz.tsx
│   ├── SuccessState.tsx
│   ├── Header.tsx
│   └── BottomNav.tsx
│
├── data.ts
├── types.ts
├── App.tsx
└── main.tsx
```

---

## Quiz Implementation

The quiz system is fully data-driven.

Example:

```ts
quiz: [
  {
    question: "What colour was Pip the Robot's lost gear?",
    options: ["Blue", "Red", "Green"],
    correctAnswer: "Blue"
  }
]
```

The UI automatically renders:

- Questions
- Answer choices
- Progress
- Feedback
- Score calculation

without hardcoding quiz screens.

---

## User Flow

1. Open application
2. Select a story
3. Read story pages
4. Listen to narration
5. Learn highlighted vocabulary
6. Complete comprehension quiz
7. Receive score and completion feedback
8. Replay or return to library

---

## Accessibility

Implemented accessibility improvements:

- Text-to-Speech narration
- Clear visual feedback
- Large touch-friendly buttons
- High-contrast interactive states
- Responsive layout

---

## Performance Considerations

- Lightweight React architecture
- Component-based rendering
- Reusable story data model
- Minimal external dependencies
- Fast Vite development and build tooling

---

## AI Usage

AI tools were used during development for:

- UI ideation
- Component scaffolding
- Code review assistance
- Debugging assistance
- Story content refinement

All generated code was reviewed, modified, integrated, and tested manually.

---

## Future Improvements

Potential future enhancements include:

- Persistent progress saving
- Voice selection options
- Achievement badges
- Story generation with AI
- User profiles
- Offline support
- Analytics dashboard for parents

---

## Installation

Clone the repository:

```bash
git clone https://github.com/HashRkive0705/mobile_app_developer_challenge_harshita_sinha.git
```

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## Repository

GitHub Repository:

https://github.com/HashRkive0705/mobile_app_developer_challenge_harshita_sinha

---

## Author

Harshita Sinha

Web Developer | India

Built as part of the Peblo Mobile App Developer Challenge.