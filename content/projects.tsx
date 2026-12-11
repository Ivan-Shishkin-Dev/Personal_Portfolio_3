import Link from "next/link";
import type { ReactNode } from "react";

export type Shot = { src: string; alt: string; width: number; height: number };

export type Project = {
  title: string;
  bullets: ReactNode[];
  href?: string;
  year: string;
  group: string;
  video?: { src: string; poster: string };
  shots?: Shot[];
};

const shot = (name: string, alt: string, width: number, height: number): Shot => ({
  src: `/images/projects/${name}.webp`,
  alt,
  width,
  height,
});

const repo = (name: string) => `https://github.com/Ivan-Shishkin-Dev/${name}`;

export function projectId(p: Project): string {
  return p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const projects: Project[] = [
  {
    title: "AI Safety Website",
    href: "https://aisafetyuci.org/",
    year: "2026",
    group: "AI Safety",
    bullets: [
      <>I built and maintain the <Link href="/experience#ai-safety-collective">AI Safety Collective at UC Irvine</Link> website using Next.js, TypeScript, and Tailwind CSS.</>,
    ],
    shots: [
      shot("ai-safety-website", "AI Safety Collective at UC Irvine home page", 1600, 1000),
    ],
  },
  {
    title: "AI Safety Chapter FAQ",
    href: repo("safe-ai-chapter-faq"),
    year: "2026",
    group: "AI Safety",
    bullets: [
      "I made an unofficial guide for student organizers who run both a Pathfinder group and a For Safe AI chapter.",
      "The FAQ covers 73 questions and flags the ones the guidance doesn’t answer.",
    ],
  },
  {
    title: "Cal Wire",
    href: repo("cal-wire"),
    year: "2026",
    group: "Work and Research",
    bullets: [
      "I rebuilt Cal Wire’s website with Astro and Tailwind CSS so customers can browse wire mesh, gates, and storage cages and request a quote.",
      "The same product data drives the mesh drawings and the wire options on the quote form.",
    ],
  },
  {
    title: "Construction Verification",
    year: "2026",
    group: "Work and Research",
    bullets: [
      <>I built and shipped this app with <a href="https://alieldaoushyuci.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Ali Eldaoushy</a> for <Link href="/experience#pacific-coast-installers">Pacific Coast Industrial Installers</Link>.</>,
      "Contractors can verify their insurance, licenses, and safety certifications in one place.",
      "We used React Native, Supabase (PostgreSQL), Stripe Identity, and Canopy Connect.",
    ],
  },
  {
    title: "Science Inquiry Studio",
    href: "https://sinq.studio/",
    year: "2026",
    group: "Work and Research",
    bullets: [
      <>I co-led the design of Science Inquiry Studio at the <Link href="/experience#digital-learning-lab">UCI Digital Learning Lab</Link>.</>,
      "Students in grades 6–8 learn science and AI literacy through games and simulations. I built the tools teachers use to adapt those lessons.",
    ],
    video: {
      src: "/videos/science-inquiry-studio.mp4",
      poster: "/videos/science-inquiry-studio-poster.jpg",
    },
  },
  {
    title: "GymTrak",
    href: repo("GymTrak"),
    year: "2026",
    group: "Personal Projects",
    bullets: [
      "I wanted a workout tracker that remembered what I lifted last time and worked offline at the gym, so I built one.",
      <>I rewrote it in <a href={repo("gymtrak-swift-rewrite")} target="_blank" rel="noopener noreferrer">SwiftUI for iPhone</a>. It uses my training history to suggest weights and reads runs from Apple Health.</>,
    ],
    shots: [
      shot("gymtrak-pwa", "GymTrak web app showing a run plan and four lifting days", 410, 989),
      shot("gymtrak-swift", "GymTrak iPhone app showing a calendar of completed workouts", 660, 1434),
    ],
  },
  {
    title: "Notes",
    href: "https://ivan-shishkin-dev.github.io/notes/",
    year: "2026",
    group: "Personal Projects",
    bullets: [
      <>I publish my <a href={repo("notes")} target="_blank" rel="noopener noreferrer">UC Irvine lecture notes</a> by quarter, including notes on algorithms and machine learning.</>,
      "I write in Obsidian and use Claude Code to clean up the formatting and expand my shorthand before I review the edits.",
    ],
    shots: [shot("notes", "Ivan’s CS Notes home page, organized by quarter", 1600, 1000)],
  },
  {
    title: "SideDock",
    href: repo("SideDock"),
    year: "2026",
    group: "Personal Projects",
    bullets: [
      "I built a second Dock for macOS that sits on either edge of the screen alongside the system Dock.",
      "I can browse folders, drag files out, and switch to the AeroSpace workspace where an app is running.",
    ],
  },
  {
    title: "ClaudeStatusBar",
    href: repo("ClaudeStatusBar"),
    year: "2026",
    group: "Personal Projects",
    bullets: [
      "I wrote a shell script that puts my working directory, Git branch, model, and effort level on one line in Claude Code.",
      "It also shows context usage and how much of my five-hour and weekly limits I have left.",
    ],
    shots: [shot("claudestatusbar", "Model, context usage, and rate limits in Claude Code", 1670, 94)],
  },
  {
    title: "Ivan Neovim",
    href: repo("Ivan-NeoVim"),
    year: "2026",
    group: "Personal Projects",
    bullets: [
      "I adapted ThePrimeagen’s Neovim setup to fit how I edit code and take notes.",
      "My configuration uses native language servers, Treesitter highlighting, Git change markers, and inline Markdown rendering.",
    ],
    shots: [shot("neovim", "Neovim with a file tree open beside this site’s Projects page code", 1600, 1183)],
  },
  {
    title: "Bingo (Informatics 43 Project)",
    href: "https://inf43-project-bingo.vercel.app",
    year: "2026",
    group: "Hackathons and Coursework",
    bullets: [
      "My team designed a mobile app for UCI’s introductory software engineering course to help people meet nearby through shared interests.",
      "Interest Bingo encourages people to try new communities while controlling what they share.",
    ],
    shots: [shot("bingo", "Bingo landing page with a nearby match", 1600, 1000)],
  },
  {
    title: "HomePilot",
    href: "https://v0-homepilot.vercel.app/",
    year: "2026",
    group: "Hackathons and Coursework",
    bullets: [
      <>I worked on <a href={repo("HomePilot")} target="_blank" rel="noopener noreferrer">HomePilot</a> at a hackathon to help first-time renters compare listings and spot potential scams.</>,
      "Renters can collect their application documents once and reuse them for multiple listings.",
    ],
    shots: [shot("homepilot", "HomePilot landing page with a renter dashboard preview", 1600, 1000)],
  },
  {
    title: "Personal Portfolio 3",
    href: repo("Personal_Portfolio_3"),
    year: "2026",
    group: "Personal Portfolios",
    bullets: [
      "You’re looking at it. I built this version in Next.js and borrowed the page layout from Notion.",
      <>Press <kbd>⌘K</kbd> or <kbd>Ctrl+K</kbd> to browse projects and search my reading list from the terminal.</>,
    ],
    shots: [shot("portfolio-3", "An earlier version of this site’s home page", 1600, 1000)],
  },
  {
    title: "Personal Portfolio 2",
    href: "https://ivan-shishkin-dev.github.io/Personal_Portfolio_2/",
    year: "2025",
    group: "Personal Portfolios",
    bullets: [
      <>For my <a href={repo("Personal_Portfolio_2")} target="_blank" rel="noopener noreferrer">second portfolio</a>, I used React to experiment with animated menus, a carousel, and a falling-code background.</>,
    ],
    shots: [shot("portfolio-2", "Second portfolio with a falling-code background", 1600, 1000)],
  },
  {
    title: "Personal Portfolio 1",
    href: "https://ivan-shishkin-dev.github.io/Personal_Portfolio_1/",
    year: "2025",
    group: "Personal Portfolios",
    bullets: [
      <>I built my <a href={repo("Personal_Portfolio_1")} target="_blank" rel="noopener noreferrer">first portfolio</a> with HTML, CSS, and JavaScript, with a nighttime city video playing behind the page.</>,
    ],
    shots: [shot("portfolio-1", "First portfolio over a city skyline at night", 1600, 1000)],
  },
];
