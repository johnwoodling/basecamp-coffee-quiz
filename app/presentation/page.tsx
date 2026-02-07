"use client";

import { useState, useEffect, useCallback } from "react";

// --- SVG Icons (subset from quiz) ---

function LargeCupIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 64 64" fill="none">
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
  );
}

function BoldCupIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 28 28" fill="none">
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
    <svg width="36" height="36" viewBox="0 0 28 28" fill="none">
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
    </svg>
  );
}

function AdventureCupIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 28 28" fill="none">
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
    </svg>
  );
}

function ClassicCupIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 28 28" fill="none">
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

function DownArrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M9 3v10M5 9l4 4 4-4" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function UpArrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M9 15V5M5 9l4-4 4 4" stroke="#2d5016" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M16 10H4M8 6l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// --- Slide Components ---

function TitleSlide() {
  return (
    <div className="text-center">
      <div className="mb-8 flex justify-center">
        <LargeCupIcon />
      </div>
      <p className="text-sm font-sans font-medium tracking-widest uppercase text-[var(--text-muted)] mb-4">
        Basecamp Coffee
      </p>
      <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-espresso mb-4 leading-tight">
        Turning &ldquo;Fine&rdquo; Into &ldquo;Mine&rdquo;
      </h1>
      <p className="font-sans text-xl md:text-2xl text-[var(--text-secondary)] mb-8">
        A Plan to Save Our Loyalty Program
      </p>
      <p className="font-sans text-sm text-[var(--text-muted)]">
        Basecamp Coffee &middot; Loyalty Program Proposal &middot; February 2026
      </p>
    </div>
  );
}

function StakesSlide() {
  return (
    <div className="text-center">
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-10">
        We Have 3 Months
      </h2>
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center mb-10">
        <div className="card-hand-drawn px-8 py-6">
          <p className="font-serif text-4xl md:text-5xl font-bold text-forest">$40K</p>
          <p className="font-sans text-sm text-[var(--text-muted)] mt-1">invested</p>
        </div>
        <div className="card-hand-drawn px-8 py-6">
          <p className="font-serif text-4xl md:text-5xl font-bold text-forest">90 days</p>
          <p className="font-sans text-sm text-[var(--text-muted)] mt-1">to prove it</p>
        </div>
      </div>
      <p className="font-sans text-lg text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
        We invested $40K in our loyalty program. It&apos;s underperforming.
        Leadership is considering pulling the plug.
        This is our plan to turn it around.
      </p>
    </div>
  );
}

function CurrentNumbersSlide() {
  const metrics = [
    { label: "30-Day Retention", value: "27%", prev: "down from 45%", bad: true },
    { label: "Program NPS", value: "12", prev: "brand NPS is 67", bad: true },
    { label: "Members at Lowest Tier", value: "89%", prev: "stuck, not progressing", bad: true },
    { label: "Member Lifetime Value", value: "$29", prev: "down from $47", bad: true },
  ];

  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-3 text-center">
        Where We Are Today
      </h2>
      <p className="font-sans text-[var(--text-muted)] text-center mb-8">
        Current loyalty program performance
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl mx-auto">
        {metrics.map((m) => (
          <div key={m.label} className="card-hand-drawn p-6 text-center">
            <p className="font-sans text-sm font-medium text-[var(--text-muted)] mb-2 uppercase tracking-wide">
              {m.label}
            </p>
            <div className="flex items-center justify-center gap-2">
              <p className="font-serif text-4xl md:text-5xl font-bold text-espresso">
                {m.value}
              </p>
              {m.bad && <DownArrow />}
            </div>
            <p className="font-sans text-sm text-[var(--text-muted)] mt-2">{m.prev}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DiagnosisSlide() {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <p className="font-sans text-sm font-medium tracking-widest uppercase text-[var(--text-muted)] mb-6">
        The Diagnosis
      </p>
      <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-espresso mb-8 italic leading-tight">
        &ldquo;Fine but forgettable&rdquo;
      </h2>
      <p className="font-sans text-xl text-[var(--text-secondary)] leading-relaxed mb-6">
        Customers aren&apos;t leaving angry. They&apos;re leaving indifferent.
      </p>
      <p className="font-sans text-base text-[var(--text-muted)] leading-relaxed">
        They sign up, visit 2&ndash;3 times, then disappear.
        We analyzed 4 months of customer feedback. This phrase came up again and again.
      </p>
    </div>
  );
}

function RootCauseSlide() {
  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-8 text-center">
        The Program Has No Personality
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-8">
        <div className="card-hand-drawn p-6" style={{ opacity: 0.75 }}>
          <p className="font-sans text-sm font-medium tracking-widest uppercase text-[var(--text-muted)] mb-4">
            What We Do
          </p>
          <p className="font-sans text-[var(--text-secondary)] leading-relaxed">
            Points, tiers, discounts. Purely transactional.
            All 10 previous campaigns focused on earn&#8202;/&#8202;redeem.
          </p>
        </div>
        <div className="card-hand-drawn p-6 border-[var(--forest-green)]" style={{ borderColor: "var(--forest-green)" }}>
          <p className="font-sans text-sm font-medium tracking-widest uppercase text-forest mb-4">
            What Members Want
          </p>
          <div className="flex flex-col gap-3">
            <p className="font-sans text-[var(--text-secondary)] leading-relaxed italic">
              &ldquo;Help me find new drinks to try&rdquo;
            </p>
            <p className="font-sans text-[var(--text-secondary)] leading-relaxed italic">
              &ldquo;Customers ask us &lsquo;what should I try?&rsquo; every day&rdquo;
            </p>
            <p className="font-sans text-xs text-[var(--text-muted)]">
              &mdash; from customer surveys &amp; barista interviews
            </p>
          </div>
        </div>
      </div>
      <p className="font-sans text-base text-[var(--text-secondary)] text-center max-w-xl mx-auto">
        People love Basecamp <span className="font-bold text-forest">(NPS 67)</span>.
        They don&apos;t love the program <span className="font-bold text-espresso">(NPS 12)</span>.
        The brand has personality. The program doesn&apos;t.
      </p>
    </div>
  );
}

function CompetitiveGapSlide() {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-10">
        Nobody&apos;s Doing This
      </h2>
      <p className="font-serif text-7xl md:text-8xl lg:text-9xl font-bold text-forest mb-6">
        3x
      </p>
      <p className="font-sans text-xl text-[var(--text-secondary)] mb-8 leading-relaxed">
        Competitors with personality-based features see
        <span className="font-bold"> 3x better retention</span>.
      </p>
      <div className="card-hand-drawn inline-block px-8 py-4">
        <p className="font-sans text-base text-[var(--text-secondary)]">
          Every loyalty program in our market is transactional.
          <br />
          <span className="font-bold text-forest">This is a first-mover advantage.</span>
        </p>
      </div>
    </div>
  );
}

function SolutionSlide() {
  const personalities = [
    { name: "The Bold Explorer", tagline: "Life's too short for weak coffee", icon: <BoldCupIcon />, color: "#3c2415" },
    { name: "The Cozy Regular", tagline: "Coffee is a hug in a mug", icon: <CozyCupIcon />, color: "#8b6914" },
    { name: "The Flavor Adventurer", tagline: "Why have the same thing twice?", icon: <AdventureCupIcon />, color: "#2d5016" },
    { name: "The Timeless Purist", tagline: "Great coffee doesn't need a costume", icon: <ClassicCupIcon />, color: "#5c4a12" },
  ];

  return (
    <div className="text-center">
      <p className="font-sans text-sm font-medium tracking-widest uppercase text-[var(--text-muted)] mb-3">
        The Solution
      </p>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-3 leading-tight">
        The Coffee Personality Quiz
      </h2>
      <p className="font-sans text-lg text-[var(--text-secondary)] mb-8 max-w-xl mx-auto">
        Give the program personality by giving <em>members</em> personality.
        Instead of &ldquo;you have 47 points,&rdquo; it&apos;s &ldquo;You&apos;re a Bold Explorer &mdash; try this new dark roast.&rdquo;
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
        {personalities.map((p) => (
          <div key={p.name} className="card-hand-drawn p-4 text-center">
            <div className="flex justify-center mb-2">{p.icon}</div>
            <p className="font-serif text-sm font-bold mb-1" style={{ color: p.color }}>
              {p.name}
            </p>
            <p className="font-sans text-xs text-[var(--text-muted)] italic">
              &ldquo;{p.tagline}&rdquo;
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function EvidenceSlide() {
  const evidence = [
    {
      title: "Customer Feedback",
      detail: "\"Help me find new drinks to try\" — 4 months of survey analysis",
    },
    {
      title: "Barista Insights",
      detail: "\"Customers ask 'what should I try?' every single day\"",
    },
    {
      title: "Previous Manager's Notes",
      detail: "\"What if we helped people find their coffee personality?\"",
    },
    {
      title: "Advisory Team",
      detail: "Exec, Designer, and Barista Lead all independently converged on this solution",
    },
  ];

  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-3 text-center">
        Built on Evidence, Not Guesswork
      </h2>
      <p className="font-sans text-[var(--text-muted)] text-center mb-8">
        Five different sources. One clear direction.
      </p>
      <div className="flex flex-col gap-4 max-w-2xl mx-auto">
        {evidence.map((e, i) => (
          <div key={i} className="card-hand-drawn p-5 flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--forest-green)] text-white flex items-center justify-center font-sans font-bold text-sm">
              {i + 1}
            </div>
            <div>
              <p className="font-sans font-bold text-[var(--text-primary)] mb-1">{e.title}</p>
              <p className="font-sans text-sm text-[var(--text-secondary)] italic">{e.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DemoSlide() {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-espresso mb-4">
        We Built It
      </h2>
      <p className="font-sans text-2xl text-[var(--text-secondary)] mb-10">
        Let me show you.
      </p>
      {/* Browser frame mockup */}
      <div className="card-hand-drawn p-2 max-w-md mx-auto">
        <div className="flex items-center gap-2 px-3 py-2 border-b border-[rgba(139,105,20,0.1)]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--latte)]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--latte)]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[var(--latte)]" />
          </div>
          <div className="flex-1 text-center">
            <span className="font-sans text-xs text-[var(--text-muted)]">
              basecamp-coffee.com/quiz
            </span>
          </div>
        </div>
        <div className="p-8 text-center">
          <div className="flex justify-center mb-3">
            <LargeCupIcon />
          </div>
          <p className="font-sans text-xs font-medium tracking-widest uppercase text-[var(--text-muted)] mb-2">
            Basecamp Coffee
          </p>
          <p className="font-serif text-lg font-bold text-espresso mb-2">
            What&apos;s Your Coffee Personality?
          </p>
          <p className="font-sans text-xs text-[var(--text-muted)] mb-4">
            6 questions. Your perfect cup awaits.
          </p>
          <div className="btn-primary inline-block px-4 py-2 text-xs">
            Discover My Coffee Self
          </div>
        </div>
      </div>
      <p className="font-sans text-sm text-[var(--text-muted)] mt-6">
        Working prototype &mdash; ready for pilot
      </p>
    </div>
  );
}

function TargetMetricsSlide() {
  const metrics = [
    { label: "30-Day Retention", current: "27%", target: "60%" },
    { label: "Program NPS", current: "12", target: "50+" },
    { label: "Monthly Active Users", current: "2,100", target: "8,000" },
    { label: "Member Lifetime Value", current: "$29", target: "$50+" },
  ];

  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-3 text-center">
        What Success Looks Like
      </h2>
      <p className="font-sans text-[var(--text-muted)] text-center mb-8">
        90-day targets based on competitor benchmarks
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl mx-auto">
        {metrics.map((m) => (
          <div key={m.label} className="card-hand-drawn p-6 text-center">
            <p className="font-sans text-sm font-medium text-[var(--text-muted)] mb-3 uppercase tracking-wide">
              {m.label}
            </p>
            <div className="flex items-center justify-center gap-3">
              <span className="font-sans text-xl text-[var(--text-muted)]">{m.current}</span>
              <UpArrow />
              <span className="font-serif text-4xl md:text-5xl font-bold text-forest">{m.target}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="font-sans text-sm text-[var(--text-muted)] text-center mt-6">
        Based on competitor benchmarks where personality features drove 3x retention improvements
      </p>
    </div>
  );
}

function BiggerPictureSlide() {
  const pillars = [
    { title: "Identity Markers", desc: "Stickers, merch — \"I'm a Basecamp person\"" },
    { title: "Insider Knowledge", desc: "Secret menu, first access to new drinks" },
    { title: "Personalized Discovery", desc: "Ongoing personality-based recommendations" },
    { title: "Values-Aligned Rewards", desc: "Community, sustainability, local rewards" },
    { title: "Coffee Education", desc: "Tastings, origin stories, brewing tips" },
    { title: "Recognition", desc: "\"Welcome back, Sarah — your usual?\"" },
  ];

  return (
    <div>
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-3 text-center">
        The Quiz Is Just the Beginning
      </h2>
      <p className="font-sans text-[var(--text-secondary)] text-center mb-8">
        A roadmap from transaction tracker to identity platform
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
        {pillars.map((p) => (
          <div key={p.title} className="card-hand-drawn p-4">
            <p className="font-sans font-bold text-sm text-forest mb-1">{p.title}</p>
            <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
      <p className="font-sans text-base text-[var(--text-secondary)] text-center max-w-xl mx-auto italic">
        Transform the program from a transaction tracker into an identity members are proud of.
      </p>
    </div>
  );
}

function AskSlide() {
  const steps = [
    { num: "1", text: "Approve a 4-week pilot at 5 locations" },
    { num: "2", text: "Measure retention, NPS, and active users at weeks 2 and 4" },
    { num: "3", text: "If metrics hit targets, roll out to all 45 locations" },
  ];

  return (
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso mb-10">
        The Ask
      </h2>
      <div className="flex flex-col gap-4 max-w-lg mx-auto mb-10">
        {steps.map((s) => (
          <div key={s.num} className="card-hand-drawn p-5 flex items-center gap-4 text-left">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--forest-green)] text-white flex items-center justify-center font-serif font-bold text-lg">
              {s.num}
            </div>
            <p className="font-sans text-base text-[var(--text-primary)] font-medium">{s.text}</p>
          </div>
        ))}
      </div>
      <p className="font-sans text-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
        We have the prototype. We have the data.
        <br />
        <span className="font-bold text-forest">We need the green light.</span>
      </p>
      <div className="flex justify-center mb-2">
        <LargeCupIcon />
      </div>
      <p className="font-sans text-base text-[var(--text-muted)]">
        See you at Basecamp.
      </p>
    </div>
  );
}

// --- Slides Array ---

const slides = [
  TitleSlide,
  StakesSlide,
  CurrentNumbersSlide,
  DiagnosisSlide,
  RootCauseSlide,
  CompetitiveGapSlide,
  SolutionSlide,
  EvidenceSlide,
  DemoSlide,
  TargetMetricsSlide,
  BiggerPictureSlide,
  AskSlide,
];

// --- Main Presentation Component ---

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = slides.length;

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "Home") {
        e.preventDefault();
        setCurrentSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrentSlide(totalSlides - 1);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, totalSlides]);

  const SlideContent = slides[currentSlide];

  return (
    <div className="relative min-h-screen w-full font-sans select-none">
      {/* Click zones for navigation */}
      <div
        className="absolute inset-y-0 left-0 w-[30%] z-10 cursor-w-resize"
        onClick={goPrev}
      />
      <div
        className="absolute inset-y-0 right-0 w-[70%] z-10 cursor-e-resize"
        onClick={goNext}
      />

      {/* Slide content */}
      <div className="relative z-0 flex min-h-screen items-center justify-center px-6 py-16 pb-24">
        <div key={currentSlide} className="slide-enter max-w-4xl w-full">
          <SlideContent />
        </div>
      </div>

      {/* Bottom navigation bar */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-[var(--cream)] border-t border-[rgba(139,105,20,0.08)]">
        <div className="flex items-center justify-between px-6 py-3 max-w-4xl mx-auto">
          {/* Previous button */}
          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            disabled={currentSlide === 0}
            className="p-2 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-30 disabled:cursor-default transition-colors"
          >
            <ArrowLeft />
          </button>

          {/* Progress beans */}
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setCurrentSlide(i); }}
                className={`progress-bean ${
                  i <= currentSlide ? "progress-bean-filled" : "progress-bean-empty"
                } hover:opacity-80 transition-opacity`}
              />
            ))}
          </div>

          {/* Next button + slide counter */}
          <div className="flex items-center gap-3">
            <span className="font-sans text-xs text-[var(--text-muted)]">
              {currentSlide + 1} / {totalSlides}
            </span>
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              disabled={currentSlide === totalSlides - 1}
              className="p-2 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] disabled:opacity-30 disabled:cursor-default transition-colors"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
