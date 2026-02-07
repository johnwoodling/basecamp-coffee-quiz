"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// --- Types ---

type Personality = "bold" | "cozy" | "adventurous" | "classic";

interface Answer {
  text: string;
  icon: React.ReactNode;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

interface PersonalityResult {
  name: string;
  tagline: string;
  description: string;
  drink: string;
  drinkDescription: string;
  color: string;
  icon: React.ReactNode;
}

// --- Hand-drawn SVG Icons ---

function BoldCupIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M5 8c0.5-0.3 1-0.5 2-0.5h14c1 0 1.5 0.2 2 0.5 0.3 2 0.2 5-0.5 8-0.8 3-2.5 5.5-4.5 6.5h-8c-2-1-3.7-3.5-4.5-6.5C4.8 13 4.7 10 5 8z"
        stroke="#3c2415"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M21 10c1.5 0.5 2.5 1.5 2.5 3s-1 2.5-2.5 3"
        stroke="#3c2415"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M10 4c0.3-1.5 0.8-2 1.5-2.5M14 4c0.3-1.5 0.8-2 1.5-2.5M18 4c0.3-1.5 0.8-2 1.5-2.5"
        stroke="#3c2415"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CozyCupIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M6 10c0-1 0.5-1.5 1.5-2h13c1 0.5 1.5 1 1.5 2v1c-0.5 4-2 7-4 9h-8c-2-2-3.5-5-4-9V10z"
        stroke="#8b6914"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M22 11.5c1 0.3 2 1 2 2.5s-1 2.2-2 2.5"
        stroke="#8b6914"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="14" cy="14" rx="5" ry="3" fill="#d4b896" opacity="0.3" />
      <path
        d="M11 5c-0.2-1 0.2-2 0.8-3M14.5 5.5c-0.2-1.2 0.3-2.5 1-3"
        stroke="#8b6914"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

function AdventureCupIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M7 9l2 13c0.3 1.5 1.5 2.5 3 2.5h4c1.5 0 2.7-1 3-2.5l2-13H7z"
        stroke="#2d5016"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M7 9h14" stroke="#2d5016" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M14 13l2-2 2 2-2 2-2-2z"
        stroke="#2d5016"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M12 5l2-3 2 3"
        stroke="#2d5016"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function ClassicCupIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M6 8h16v2c-0.5 5-2.5 9-5 11h-6c-2.5-2-4.5-6-5-11V8z"
        stroke="#5c4a12"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M8 24h12" stroke="#5c4a12" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 21v3M16 21v3" stroke="#5c4a12" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M22 10c1.2 0.5 2 1.5 2 2.5s-0.8 2-2 2.5"
        stroke="#5c4a12"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function SunriseIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M4 20h20" stroke="#8b6914" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M14 16c3 0 6 1.5 6 4H8c0-2.5 3-4 6-4z"
        stroke="#8b6914"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M14 12V8M10 13l-2-2M18 13l2-2M7 17l-2-1M21 17l2-1"
        stroke="#8b6914"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M5 5c2-1 5-1 9 1v18c-4-2-7-2-9-1V5z"
        stroke="#3c2415"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M23 5c-2-1-5-1-9 1v18c4-2 7-2 9-1V5z"
        stroke="#3c2415"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M4 6l7-2 6 2 7-2v18l-7 2-6-2-7 2V6z"
        stroke="#2d5016"
        strokeWidth="1.5"
        fill="none"
      />
      <path d="M11 4v18M17 6v18" stroke="#2d5016" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M14 24s-8-5-10-10c-1-3 0.5-6 3.5-7s5 0.5 6.5 3c1.5-2.5 3.5-3.5 6.5-3s4.5 4 3.5 7c-2 5-10 10-10 10z"
        stroke="#8b6914"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M14 3c2 4 7 7 7 13-0.5 4-3 7-7 8-4-1-6.5-4-7-8 0-6 5-9 7-13z"
        stroke="#3c2415"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M14 15c1 2 3 3 3 5.5-0.3 1.5-1.5 2.5-3 3-1.5-0.5-2.7-1.5-3-3 0-2.5 2-3.5 3-5.5z"
        stroke="#3c2415"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}

function MugIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect
        x="5"
        y="8"
        width="15"
        height="14"
        rx="3"
        stroke="#5c4a12"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M20 11c2 0.3 3 1.5 3 3s-1 2.7-3 3"
        stroke="#5c4a12"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M9 5c0.2-1 0.5-2 1.2-2.5M12.5 5.5c0.2-1.2 0.6-2.2 1.3-2.5" stroke="#5c4a12" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="10" stroke="#2d5016" strokeWidth="1.5" fill="none" />
      <ellipse cx="14" cy="14" rx="4" ry="10" stroke="#2d5016" strokeWidth="1.2" fill="none" />
      <path d="M4 14h20M5.5 9h17M5.5 19h17" stroke="#2d5016" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M8 20c-2.5 0-4.5-2-4.5-4.5 0-2 1.5-3.8 3.5-4.3C7.5 8 10.5 5.5 14 5.5c4 0 7 3 7.5 6.5 1.5 0.5 2.5 2 2.5 3.5 0 2.5-2 4.5-4.5 4.5H8z"
        stroke="#8b6914"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M14 4l3 6.5 7 1-5 5 1.2 7L14 20l-6.2 3.5L9 16.5l-5-5 7-1L14 4z"
        stroke="#8b6914"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

function TreeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M14 3l-7 10h4l-5 8h16l-5-8h4L14 3z" stroke="#2d5016" strokeWidth="1.5" fill="none" />
      <path d="M14 21v5" stroke="#5c4a12" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="10" stroke="#3c2415" strokeWidth="1.5" fill="none" />
      <path d="M14 6v2M14 20v2M6 14h2M20 14h2" stroke="#3c2415" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M11 17l1.5-6.5L18 11l-1.5 6.5L11 17z" stroke="#3c2415" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

function CoffeeBeansIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <ellipse cx="10" cy="14" rx="5" ry="7" transform="rotate(-20 10 14)" stroke="#3c2415" strokeWidth="1.5" fill="none" />
      <path d="M7 10c2 2 2 6 0 8" stroke="#3c2415" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="20" cy="13" rx="4" ry="5.5" transform="rotate(15 20 13)" stroke="#3c2415" strokeWidth="1.5" fill="none" />
      <path d="M18 9.5c1.5 1.5 1.5 5 0 7" stroke="#3c2415" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="10" stroke="#5c4a12" strokeWidth="1.5" fill="none" />
      <path d="M14 7v7l4 4" stroke="#5c4a12" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M14 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2 2-8z" stroke="#8b6914" strokeWidth="1.5" fill="none" />
      <path d="M22 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" stroke="#8b6914" strokeWidth="1" fill="none" />
    </svg>
  );
}

// --- Quiz Data ---

const questions: Question[] = [
  {
    question: "It's Saturday morning. What's your ideal start?",
    answers: [
      {
        text: "A strong espresso, then tackle the day",
        icon: <BoldCupIcon />,
        personality: "bold",
      },
      {
        text: "Slow morning with a latte and a good book",
        icon: <BookIcon />,
        personality: "cozy",
      },
      {
        text: "Try that new cafe everyone's talking about",
        icon: <MapIcon />,
        personality: "adventurous",
      },
      {
        text: "My usual order at my usual spot",
        icon: <ClockIcon />,
        personality: "classic",
      },
    ],
  },
  {
    question: "You're ordering for a friend who says 'surprise me.' What do you pick?",
    answers: [
      {
        text: "The darkest roast on the menu",
        icon: <FlameIcon />,
        personality: "bold",
      },
      {
        text: "A vanilla oat milk latte - can't go wrong",
        icon: <HeartIcon />,
        personality: "cozy",
      },
      {
        text: "Something seasonal or limited-edition",
        icon: <SparkleIcon />,
        personality: "adventurous",
      },
      {
        text: "A classic drip coffee - simple and perfect",
        icon: <ClassicCupIcon />,
        personality: "classic",
      },
    ],
  },
  {
    question: "What matters most in your coffee?",
    answers: [
      {
        text: "Intensity - I want to feel it",
        icon: <BoldCupIcon />,
        personality: "bold",
      },
      {
        text: "Comfort - it should feel like a warm hug",
        icon: <CozyCupIcon />,
        personality: "cozy",
      },
      {
        text: "Uniqueness - surprise my taste buds",
        icon: <GlobeIcon />,
        personality: "adventurous",
      },
      {
        text: "Consistency - the same great taste every time",
        icon: <CoffeeBeansIcon />,
        personality: "classic",
      },
    ],
  },
  {
    question: "Pick a coffee shop vibe:",
    answers: [
      {
        text: "Industrial and edgy, great music playing",
        icon: <FlameIcon />,
        personality: "bold",
      },
      {
        text: "Soft lighting, comfy chairs, fireplace",
        icon: <CloudIcon />,
        personality: "cozy",
      },
      {
        text: "Colorful and eclectic, art on every wall",
        icon: <AdventureCupIcon />,
        personality: "adventurous",
      },
      {
        text: "Clean and timeless, focus on the craft",
        icon: <MugIcon />,
        personality: "classic",
      },
    ],
  },
  {
    question: "Your coffee order gets messed up. What do you do?",
    answers: [
      {
        text: "Send it back - I know what I want",
        icon: <BoldCupIcon />,
        personality: "bold",
      },
      {
        text: "Drink it anyway, no big deal",
        icon: <HeartIcon />,
        personality: "cozy",
      },
      {
        text: "Try it! Could be a happy accident",
        icon: <StarIcon />,
        personality: "adventurous",
      },
      {
        text: "Politely ask them to remake it right",
        icon: <ClassicCupIcon />,
        personality: "classic",
      },
    ],
  },
  {
    question: "What would you name your own coffee blend?",
    answers: [
      {
        text: "Midnight Thunder",
        icon: <FlameIcon />,
        personality: "bold",
      },
      {
        text: "Sunday Morning",
        icon: <SunriseIcon />,
        personality: "cozy",
      },
      {
        text: "Trailblazer Reserve",
        icon: <CompassIcon />,
        personality: "adventurous",
      },
      {
        text: "The Original",
        icon: <TreeIcon />,
        personality: "classic",
      },
    ],
  },
];

const personalityResults: Record<Personality, PersonalityResult> = {
  bold: {
    name: "The Bold Explorer",
    tagline: "Life's too short for weak coffee",
    description:
      "You like your coffee the way you like your mornings - strong, intense, and unapologetic. You're the one who orders a triple shot while everyone else is still deciding. Your energy is contagious, and your coffee matches it.",
    drink: "Double-Shot Espresso over Ice",
    drinkDescription:
      "Two shots of our darkest roast poured over a single ice cube. Bold, direct, just like you.",
    color: "#3c2415",
    icon: <BoldCupIcon />,
  },
  cozy: {
    name: "The Cozy Regular",
    tagline: "Coffee is a hug in a mug",
    description:
      "For you, coffee isn't just a drink - it's an experience. You savor every sip, usually wrapped in your favorite sweater with something good to read. You bring warmth wherever you go, and your coffee should do the same.",
    drink: "Honey Oat Milk Latte",
    drinkDescription:
      "Smooth espresso with steamed oat milk and a drizzle of local honey. Comfort in every sip.",
    color: "#8b6914",
    icon: <CozyCupIcon />,
  },
  adventurous: {
    name: "The Flavor Adventurer",
    tagline: "Why have the same thing twice?",
    description:
      "You see the menu as a starting point, not a rulebook. Lavender cold brew? Sure. Cardamom espresso? Absolutely. You're always the first to try the seasonal special, and you've never met a flavor combo you wouldn't at least consider.",
    drink: "Maple Cardamom Cold Brew",
    drinkDescription:
      "Cold-brewed for 18 hours with a hint of cardamom and real maple syrup. Unexpected and unforgettable.",
    color: "#2d5016",
    icon: <AdventureCupIcon />,
  },
  classic: {
    name: "The Timeless Purist",
    tagline: "Great coffee doesn't need a costume",
    description:
      "You appreciate the art of a well-made cup. No syrups, no frills - just quality beans, proper brewing, and the ritual of a good cup of coffee. You know that the best things in life are simple, and your coffee proves it.",
    drink: "Single-Origin Pour Over",
    drinkDescription:
      "Hand-poured Ethiopian Yirgacheffe with notes of blueberry and cocoa. Pure craft, nothing to hide behind.",
    color: "#5c4a12",
    icon: <ClassicCupIcon />,
  },
};

// --- Main Component ---

export default function CoffeeQuiz() {
  const [screen, setScreen] = useState<"welcome" | "quiz" | "result">("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [result, setResult] = useState<Personality | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const animRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger enter animation on screen/question changes
    const el = animRef.current;
    if (!el) return;
    el.classList.remove("quiz-transition-active");
    el.classList.add("quiz-transition-enter");
    const timer = setTimeout(() => {
      el.classList.remove("quiz-transition-enter");
      el.classList.add("quiz-transition-active");
    }, 50);
    return () => clearTimeout(timer);
  }, [animKey]);

  function handleStart() {
    setAnswers([]);
    setCurrentQuestion(0);
    setResult(null);
    setScreen("quiz");
    setAnimKey((k) => k + 1);
  }

  function handleAnswer(personality: Personality) {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnimKey((k) => k + 1);
    } else {
      // Tally results
      const counts: Record<Personality, number> = {
        bold: 0,
        cozy: 0,
        adventurous: 0,
        classic: 0,
      };
      for (const a of newAnswers) {
        counts[a]++;
      }
      // Find the personality with the highest count (first match on tie)
      let maxPersonality: Personality = "bold";
      let maxCount = 0;
      for (const p of ["bold", "cozy", "adventurous", "classic"] as Personality[]) {
        if (counts[p] > maxCount) {
          maxCount = counts[p];
          maxPersonality = p;
        }
      }
      setResult(maxPersonality);
      setScreen("result");
      setAnimKey((k) => k + 1);
    }
  }

  function handleRetake() {
    setAnswers([]);
    setCurrentQuestion(0);
    setResult(null);
    setScreen("welcome");
    setAnimKey((k) => k + 1);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 font-sans">
      <div ref={animRef} key={animKey} className="quiz-transition-enter max-w-lg w-full">
      {screen === "welcome" && (
        <div className="card-hand-drawn w-full p-10 text-center">
          <div className="mb-6 flex justify-center">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <path
                d="M12 18c1-1 2.5-1.5 5-1.5h30c2.5 0 4 0.5 5 1.5 0.5 4.5 0.3 11-1 18-1.5 7-5.5 12.5-10 14.5H22c-4.5-2-8.5-7.5-10-14.5-1.3-7-1.5-13.5-1-18z"
                stroke="#2d5016"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M52 22c3 1 5 3.5 5 6.5s-2 5.5-5 6.5"
                stroke="#2d5016"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M22 8c0.5-3 1.5-5 3-6M32 8c0.5-3 1.5-5 3-6M42 8c0.5-3 1.5-5 3-6"
                stroke="#2d5016"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="text-sm font-sans font-medium tracking-widest uppercase text-[var(--text-muted)] mb-3">
            Basecamp Coffee
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-4 leading-tight">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-[var(--text-secondary)] text-lg mb-8 font-sans leading-relaxed">
            Answer 6 quick questions and discover the coffee that matches who you are.
            Your perfect cup is waiting.
          </p>
          <button
            onClick={handleStart}
            className="btn-primary text-lg px-10 py-4"
          >
            Discover My Coffee Self
          </button>
        </div>
      )}

      {screen === "quiz" && (
        <div className="w-full">
          {/* Progress beans */}
          <div className="flex justify-center gap-3 mb-8">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`progress-bean ${
                  i <= currentQuestion ? "progress-bean-filled" : "progress-bean-empty"
                }`}
              />
            ))}
          </div>

          {/* Question number */}
          <p className="text-center text-sm font-sans font-medium text-[var(--text-muted)] mb-2">
            Question {currentQuestion + 1} of {questions.length}
          </p>

          {/* Question card */}
          <div className="card-hand-drawn p-8 mb-6">
            <h2 className="font-serif text-xl md:text-2xl font-bold text-espresso text-center leading-snug">
              {questions[currentQuestion].question}
            </h2>
          </div>

          {/* Answer options */}
          <div className="flex flex-col gap-3">
            {questions[currentQuestion].answers.map((answer, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(answer.personality)}
                className="answer-card flex items-center gap-4 p-4 text-left w-full"
              >
                <div className="flex-shrink-0">{answer.icon}</div>
                <span className="font-sans text-base text-[var(--text-primary)] font-medium">
                  {answer.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {screen === "result" && result && (
        <div className="w-full">
          <div className="card-hand-drawn p-10 text-center">
            {/* Result icon */}
            <div className="mb-4 flex justify-center">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ backgroundColor: personalityResults[result].color + "15" }}
              >
                <div className="scale-[1.8]">
                  {personalityResults[result].icon}
                </div>
              </div>
            </div>

            <p className="text-sm font-sans font-medium tracking-widest uppercase text-[var(--text-muted)] mb-2">
              You are...
            </p>

            <h2
              className="font-serif text-3xl md:text-4xl font-bold mb-2 leading-tight"
              style={{ color: personalityResults[result].color }}
            >
              {personalityResults[result].name}
            </h2>

            <p className="font-sans text-lg italic text-[var(--text-secondary)] mb-6">
              &ldquo;{personalityResults[result].tagline}&rdquo;
            </p>

            <p className="font-sans text-[var(--text-secondary)] leading-relaxed mb-8">
              {personalityResults[result].description}
            </p>

            {/* Drink recommendation */}
            <div
              className="rounded-2xl p-6 mb-8"
              style={{ backgroundColor: personalityResults[result].color + "0a" }}
            >
              <p className="text-sm font-sans font-medium tracking-widest uppercase text-[var(--text-muted)] mb-2">
                Your Perfect Drink
              </p>
              <h3
                className="font-serif text-xl font-bold mb-2"
                style={{ color: personalityResults[result].color }}
              >
                {personalityResults[result].drink}
              </h3>
              <p className="font-sans text-[var(--text-secondary)] text-sm leading-relaxed">
                {personalityResults[result].drinkDescription}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleRetake}
                className="btn-primary px-8 py-3 text-base"
              >
                Retake Quiz
              </button>
            </div>

            <p className="mt-6 text-sm text-[var(--text-muted)] font-sans">
              Show this to your barista at your local Basecamp!
            </p>

            <Link
              href="/feedback"
              className="mt-4 inline-block text-sm text-[var(--forest-green)] font-sans font-medium hover:underline"
            >
              Share your feedback &rarr;
            </Link>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
