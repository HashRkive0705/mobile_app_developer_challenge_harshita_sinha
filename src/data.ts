/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Story } from "./types";

export const PRESET_STORIES: (Story & { character: string; id: string; summary: string })[] = [
  {
    id: "pip-robot",
    character: "Pip the Robot",
    title: "Pip the Robot's Lost Gear",
    summary: "Help Pip find his shiny blue gear in the Whispering Woods!",
    themeColor: "#006491",
    pages: [
      {
        pageNum: 1,
        text: "Once upon a time, a clever little robot named Pip lost his shiny blue gear in the Whispering Woods...",
        highlightWord: "clever",
        illustrationPrompt: "A cute round light green and yellow robot holding a warm scarf, looking puzzled",
        sceneType: "woods"
      },
      {
        pageNum: 2,
        text: "He checked behind the glowing mossy stones and peered under the giant mushrooms, hoping for a tiny metallic shimmer.",
        highlightWord: "shimmer",
        illustrationPrompt: "Pip the robot peeking under a giant glowing red mushroom in a dreamy fantasy forest",
        sceneType: "woods"
      },
      {
        pageNum: 3,
        text: "Suddenly, a helpful friendly firefly flew down and lit up a hollow oak tree. Whispers of the wind led Pip closer.",
        highlightWord: "helpful",
        illustrationPrompt: "A golden glowing firefly dancing around a hollow tree trunk in front of Pip",
        sceneType: "woods"
      },
      {
        pageNum: 4,
        text: "Look! Tucked snugly inside the warm bark of the tree trunk was the precious blue gear, safe and sound!",
        highlightWord: "snugly",
        illustrationPrompt: "A shiny metallic blue gear resting safely on a soft bed of moss inside a tree trunk",
        sceneType: "woods"
      },
      {
        pageNum: 5,
        text: "Pip clinked and clanked with pure happiness, sliding the blue gear back into place where it belonged.",
        highlightWord: "happiness",
        illustrationPrompt: "Pip the happy robot dancing and cheering beneath sparkling yellow forest stars",
        sceneType: "woods"
      }
    ],
    quiz: [
      {
        question: "What colour was Pip the Robot's lost gear?",
        options: ["Blue", "Red", "Green", "Yellow"],
        correctAnswer: "Blue"
      },
      {
        question: "Where did Pip look for the missing gear?",
        options: ["Under mushrooms and stones", "At the bottom of the deep ocean", "On top of the purple clouds"],
        correctAnswer: "Under mushrooms and stones"
      },
      {
        question: "Who lit up the tree hollow to help Pip?",
        options: ["A helpful firefly", "An angry alligator", "A small spaceship"],
        correctAnswer: "A helpful firefly"
      },
      {
        question: "How did Pip celebrate finding his gear?",
        options: ["By dancing happily with clinks and clanks", "By crying under a big leaf", "By flying safely back to the moon"],
        correctAnswer: "By dancing happily with clinks and clanks"
      }
    ]
  },
  {
    id: "luna-owl",
    character: "Luna the Owl",
    title: "Luna Owl's Starry Flight",
    summary: "Luna counts bright colorful stars to help the sleepy forest animals fall asleep.",
    themeColor: "#6f5092",
    pages: [
      {
        pageNum: 1,
        text: "Luna the sleepy little owl lived high in a pine branch, waiting for the velvet dark night sky.",
        highlightWord: "velvet",
        illustrationPrompt: "A round purple wooly owl with big friendly yellow eyes roosting on a cozy branch",
        sceneType: "castle"
      },
      {
        pageNum: 2,
        text: "Down below, the young rabbits and baby deer were still wide awake, hopping and giggling in the twilight.",
        highlightWord: "giggling",
        illustrationPrompt: "Cozy baby rabbits playing with glowing dandelions under the evening purple light",
        sceneType: "castle"
      },
      {
        pageNum: 3,
        text: "Luna flapped her soft wings and flew high, pointing to three twinkling magenta stars shining like cosmic gems.",
        highlightWord: "twinkling",
        illustrationPrompt: "A cute purple owl flying towards lavender glittering star constellations in the sky",
        sceneType: "castle"
      },
      {
        pageNum: 4,
        text: "The forest grew quiet. Each creature shut their eyes, lulled by Luna's soothing feather wings.",
        highlightWord: "soothing",
        illustrationPrompt: "Baby forest animals sleeping tucked under colorful quilts beneath a big smiling moon",
        sceneType: "castle"
      }
    ],
    quiz: [
      {
        question: "What color stars did Luna point out in the sky?",
        options: ["Magenta stars", "Deep gray stars", "Black stars"],
        correctAnswer: "Magenta stars"
      },
      {
        question: "Where does Luna the Owl live?",
        options: ["High in a pine branch", "Inside a rusty submarine", "In a hot air balloon"],
        correctAnswer: "High in a pine branch"
      },
      {
        question: "Why did Luna fly high and count stars?",
        options: ["To help forest animals fall asleep", "To spot her lost lunch", "To play tag with some airplanes"],
        correctAnswer: "To help forest animals fall asleep"
      }
    ]
  },
  {
    id: "barnaby-bear",
    character: "Barnaby the Bear",
    title: "Barnaby's Pajama Party",
    summary: "Help cozy Barnaby prepare for his winter nap with the perfect starry socks!",
    themeColor: "#23695e",
    pages: [
      {
        pageNum: 1,
        text: "Barnaby the friendly brown bear was getting very sleepy. It was time for his long winter cozy nap!",
        highlightWord: "friendly",
        illustrationPrompt: "A sleepy, fuzzy brown bear wearing striped red pajamas holding a thick pillow",
        sceneType: "castle"
      },
      {
        pageNum: 2,
        text: "But oh no! His favorite fuzzy yellow socks with sparkling silver stars were missing from his drawer.",
        highlightWord: "sparkling",
        illustrationPrompt: "A bearsized cozy wooden cottage bedroom with clothes tidy and an empty sock drawer",
        sceneType: "castle"
      },
      {
        pageNum: 3,
        text: "Barnaby searched his warm honey jars and found them stuffed inside his favorite blue laundry basket!",
        highlightWord: "stuffed",
        illustrationPrompt: "Sleepy bluebear smiling as he pulls out colorful star-pattern socks from a basket",
        sceneType: "castle"
      },
      {
        pageNum: 4,
        text: "Now with warm paws, Barnaby tucked under his patchwork quilt, snoring sweet marshmallow dreams.",
        highlightWord: "patchwork",
        illustrationPrompt: "Curly sleepy bear snoring happy bubbles under a thick blanket with honey jars nearby",
        sceneType: "castle"
      }
    ],
    quiz: [
      {
        question: "What was Barnaby searching for to start his nap?",
        options: ["His fuzzy yellow star socks", "A golden honey crown", "His favorite roller skates"],
        correctAnswer: "His fuzzy yellow star socks"
      },
      {
        question: "Where did Barnaby find his missing socks?",
        options: ["Inside his blue laundry basket", "Under a deep puddle of honey", "Stuck to the roof"],
        correctAnswer: "Inside his blue laundry basket"
      },
      {
        question: "How long is Barnaby preparing to sleep?",
        options: ["An cozy winter nap", "For only five minutes", "No nap at all!"],
        correctAnswer: "An cozy winter nap"
      }
    ]
  }
];

export const CHARACTER_OPTIONS = [
  { value: "Pip the Robot", emoji: "🤖", desc: "A happy green robot who loves tools and shiny gears" },
  { value: "Luna the Owl", emoji: "🦉", desc: "A cozy purple bird who loves counting starry constellations" },
  { value: "Barnaby the Bear", emoji: "🐻", desc: "A sleepy fuzzy bear who loves red pajamas and honey pots" },
  { value: "Squeak the Mouse", emoji: "🐭", desc: "A tiny heroic explorer who travels inside pocket-watches" },
  { value: "Sparky the Dragon", emoji: "🐉", desc: "A friendly baby dragon who breathes sparkling marshmallow clouds" }
];

export const SETTING_OPTIONS = [
  { value: "Whispering Woods", emoji: "🌳", style: "bg-emerald-50 text-emerald-800" },
  { value: "Cosmic Space Station", emoji: "🚀", style: "bg-indigo-50 text-indigo-800" },
  { value: "Marshmallow Mountain", emoji: "🌋", style: "bg-pink-50 text-pink-800" },
  { value: "Glimmering Coral Reef", emoji: "🐠", style: "bg-cyan-50 text-cyan-800" },
  { value: "Cloud Castle", emoji: "🏰", style: "bg-sky-50 text-sky-800" }
];

export const ITEM_OPTIONS = [
  { value: "Shiny Blue Gear", emoji: "⚙️" },
  { value: "Cosmic Star Carrot", emoji: "🥕" },
  { value: "Golden Star Wand", emoji: "🪄" },
  { value: "Glow-in-the-dark Cupcake", emoji: "🧁" },
  { value: "Cozy Star-pattern Sox", emoji: "🧦" }
];

export const TONE_OPTIONS = [
  { value: "Funny & Playful", desc: "Giggles, playful mishaps, and silly sounds" },
  { value: "Magical & Dreamy", desc: "Soothing whispers, sparkle-dust, and calm stars" },
  { value: "Heroic & Brave", desc: "Solving puzzles with courage and helping friends" }
];

export const AGE_GROUPS = [
  "Preschool (3-5 years)",
  "Kindergarten (5-6 years)",
  "Early Reader (6-8 years)",
  "Curious Kid (8+ years)"
];

export const STICKERS = ["🌟", "🧙‍♂️", "🦄", "🚀", "🍩", "🦕", "🐾", "🏆", "🎯", "🎮", "🍭", "🍀"];
