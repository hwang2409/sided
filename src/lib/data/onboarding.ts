export interface Subculture {
  id: string;
  label: string;
  emoji: string;
  color: string; // tailwind bg class
}

export const SUBCULTURES: Subculture[] = [
  { id: "booktok", label: "BookTok", emoji: "📚", color: "bg-amber-100" },
  { id: "gymtok", label: "GymTok", emoji: "💪", color: "bg-red-100" },
  { id: "foodtok", label: "FoodTok", emoji: "🍳", color: "bg-orange-100" },
  { id: "cleantok", label: "CleanTok", emoji: "✨", color: "bg-cyan-100" },
  { id: "fashiontok", label: "FashionTok", emoji: "👗", color: "bg-pink-100" },
  { id: "cottagecore", label: "Cottagecore", emoji: "🌿", color: "bg-green-100" },
  { id: "dark humor", label: "Dark Humor", emoji: "💀", color: "bg-gray-100" },
  { id: "beautytok", label: "BeautyTok", emoji: "💄", color: "bg-rose-100" },
  { id: "techtok", label: "TechTok", emoji: "💻", color: "bg-blue-100" },
  { id: "planttok", label: "PlantTok", emoji: "🪴", color: "bg-emerald-100" },
  { id: "pettok", label: "PetTok", emoji: "🐕", color: "bg-yellow-100" },
  { id: "traveltok", label: "TravelTok", emoji: "✈️", color: "bg-sky-100" },
  { id: "arttok", label: "ArtTok", emoji: "🎨", color: "bg-purple-100" },
  { id: "musictok", label: "MusicTok", emoji: "🎵", color: "bg-violet-100" },
  { id: "gametok", label: "GameTok", emoji: "🎮", color: "bg-indigo-100" },
  { id: "studytok", label: "StudyTok", emoji: "📖", color: "bg-teal-100" },
  { id: "cartok", label: "CarTok", emoji: "🏎️", color: "bg-slate-100" },
  { id: "DIYtok", label: "DIYTok", emoji: "🔧", color: "bg-amber-100" },
  { id: "financetok", label: "FinanceTok", emoji: "💰", color: "bg-lime-100" },
  { id: "spiritualtok", label: "SpiritualTok", emoji: "🔮", color: "bg-fuchsia-100" },
];

export interface Creator {
  handle: string;
  name: string;
  categories: string[];
  avatarEmoji: string;
}

export const CREATORS: Creator[] = [
  { handle: "@khaby.lame", name: "Khaby Lame", categories: ["dark humor"], avatarEmoji: "😐" },
  { handle: "@charlidamelio", name: "Charli D'Amelio", categories: ["fashiontok", "beautytok"], avatarEmoji: "💃" },
  { handle: "@gordonramsay", name: "Gordon Ramsay", categories: ["foodtok"], avatarEmoji: "👨‍🍳" },
  { handle: "@zachking", name: "Zach King", categories: ["arttok", "DIYtok"], avatarEmoji: "🎩" },
  { handle: "@bellapoarch", name: "Bella Poarch", categories: ["musictok", "beautytok"], avatarEmoji: "🎤" },
  { handle: "@willsmith", name: "Will Smith", categories: ["dark humor", "traveltok"], avatarEmoji: "🌟" },
  { handle: "@addisonre", name: "Addison Rae", categories: ["fashiontok", "beautytok"], avatarEmoji: "✨" },
  { handle: "@jasonderulo", name: "Jason Derulo", categories: ["musictok", "foodtok"], avatarEmoji: "🎶" },
  { handle: "@nikkietutorials", name: "NikkieTutorials", categories: ["beautytok"], avatarEmoji: "💅" },
  { handle: "@dualipa", name: "Dua Lipa", categories: ["musictok", "fashiontok"], avatarEmoji: "🎵" },
  { handle: "@logpaul", name: "Logan Paul", categories: ["gymtok", "gametok"], avatarEmoji: "🥊" },
  { handle: "@mrbeast", name: "MrBeast", categories: ["dark humor"], avatarEmoji: "🤑" },
  { handle: "@emmachamberlain", name: "Emma Chamberlain", categories: ["fashiontok", "foodtok"], avatarEmoji: "☕" },
  { handle: "@doctor.mike", name: "Doctor Mike", categories: ["studytok", "gymtok"], avatarEmoji: "🩺" },
  { handle: "@catcouch", name: "CatCouch", categories: ["pettok"], avatarEmoji: "🐱" },
  { handle: "@planterina", name: "Planterina", categories: ["planttok", "cottagecore"], avatarEmoji: "🌱" },
  { handle: "@drawingwiffwaffles", name: "DrawingWiffWaffles", categories: ["arttok"], avatarEmoji: "🎨" },
  { handle: "@techbroseph", name: "TechBroSeph", categories: ["techtok", "financetok"], avatarEmoji: "📱" },
  { handle: "@marcusbutler", name: "Marcus Butler", categories: ["traveltok", "gymtok"], avatarEmoji: "🌍" },
  { handle: "@thebookishtype", name: "The Bookish Type", categories: ["booktok"], avatarEmoji: "📕" },
  { handle: "@fitwithwill", name: "Fit With Will", categories: ["gymtok", "foodtok"], avatarEmoji: "🏋️" },
  { handle: "@studywithinspo", name: "StudyWithInspo", categories: ["studytok"], avatarEmoji: "📝" },
  { handle: "@vintagecars", name: "VintageCars", categories: ["cartok"], avatarEmoji: "🚗" },
  { handle: "@tarotbyjess", name: "TarotByJess", categories: ["spiritualtok"], avatarEmoji: "🃏" },
];

export interface SwipeItem {
  id: string;
  type: "hashtag" | "sound";
  label: string;
  description: string;
  categories: string[];
}

export const SWIPE_ITEMS: SwipeItem[] = [
  { id: "fyp", type: "hashtag", label: "#FYP", description: "For You Page classics", categories: [] },
  { id: "grwm", type: "hashtag", label: "#GRWM", description: "Get Ready With Me", categories: ["beautytok", "fashiontok"] },
  { id: "asmr", type: "hashtag", label: "#ASMR", description: "Satisfying sounds", categories: ["cleantok"] },
  { id: "storytime", type: "hashtag", label: "#StoryTime", description: "Wild personal stories", categories: ["dark humor"] },
  { id: "dayinmylife", type: "hashtag", label: "#DayInMyLife", description: "Aesthetic daily vlogs", categories: ["cottagecore", "studytok"] },
  { id: "whatieatinaday", type: "hashtag", label: "#WhatIEatInADay", description: "Food diary content", categories: ["foodtok", "gymtok"] },
  { id: "ootd", type: "hashtag", label: "#OOTD", description: "Outfit of the day", categories: ["fashiontok"] },
  { id: "bookrecs", type: "hashtag", label: "#BookRecs", description: "Book recommendations", categories: ["booktok"] },
  { id: "lifehack", type: "hashtag", label: "#LifeHack", description: "Genius tips and tricks", categories: ["cleantok", "DIYtok"] },
  { id: "mealprep", type: "hashtag", label: "#MealPrep", description: "Cooking and prepping", categories: ["foodtok", "gymtok"] },
  { id: "greenscreen", type: "hashtag", label: "#GreenScreen", description: "Commentary and reaction", categories: ["dark humor"] },
  { id: "aesthetic", type: "hashtag", label: "#Aesthetic", description: "Vibes only", categories: ["cottagecore", "arttok"] },
  { id: "workout", type: "hashtag", label: "#Workout", description: "Exercise routines", categories: ["gymtok"] },
  { id: "codingtok", type: "hashtag", label: "#CodingTok", description: "Programming content", categories: ["techtok"] },
  { id: "travelvlog", type: "hashtag", label: "#TravelVlog", description: "Destination content", categories: ["traveltok"] },
];
