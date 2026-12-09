export const CATEGORIES = [
  "Papers",
  "Essays",
  "Books",
  "Podcasts",
  "Videos",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type ConsumedEntry = {
  title: string;
  url?: string;
  author?: string;
  /** Overrides the category derived from the URL host. */
  category?: Category;
  /** Overrides the source derived from the URL host. */
  source?: string;
};

const CATEGORY_BY_HOST: Record<string, Category> = {
  "arxiv.org": "Papers",
  "biorxiv.org": "Papers",
  "distill.pub": "Papers",
  "nature.com": "Papers",
  "science.org": "Papers",
  "pnas.org": "Papers",
  "openreview.net": "Papers",
  "acm.org": "Papers",
  "ieee.org": "Papers",
  "youtube.com": "Videos",
  "youtu.be": "Videos",
  "vimeo.com": "Videos",
  "podcasts.apple.com": "Podcasts",
  "open.spotify.com": "Podcasts",
  "overcast.fm": "Podcasts",
  "dwarkesh.com": "Podcasts",
  "lexfridman.com": "Podcasts",
  "amazon.com": "Books",
};

const SOURCE_BY_HOST: Record<string, string> = {
  "lesswrong.com": "LessWrong",
  "alignmentforum.org": "Alignment Forum",
  "effectivealtruism.org": "EA Forum",
  "ifp.org": "IFP",
  "bbc.com": "BBC",
  "writingruxandrabio.com": "Ruxandra Teslo",
  "redwoodresearch.org": "Redwood Research",
  "oneusefulthing.org": "One Useful Thing",
  "bluedot.org": "BlueDot",
  "house.gov": "U.S. House",
  "rand.org": "RAND",
  "archive.ph": "Archive.today",
  "antischeming.ai": "Anti-Scheming",
  "deepignorance.ai": "Deep Ignorance",
  "cold-takes.com": "Cold Takes",
  "metr.org": "METR",
  "civai.org": "CivAI",
  "tomaspueyo.com": "Uncharted Territories",
  "federalreserve.gov": "Federal Reserve",
  "futureoflife.org": "FLI",
  "cigionline.org": "CIGI",
  "schneier.com": "Schneier on Security",
  "eth.limo": "Vitalik Buterin",
  "ai-2027.com": "AI 2027",
  "neelnanda.io": "Neel Nanda",
  "logangraves.com": "Logan Graves",
  "jasmi.news": "Jasmine Sun",
  "transformernews.ai": "Transformer",
  "darioamodei.com": "Dario Amodei",
  "samaltman.com": "Sam Altman",
  "andymasley.com": "Andy Masley",
  "arxiv.org": "arXiv",
  "distill.pub": "Distill",
  "openreview.net": "OpenReview",
  "substack.com": "Substack",
  "anthropic.com": "Anthropic",
  "openai.com": "OpenAI",
  "deepmind.google": "DeepMind",
  "paulgraham.com": "Paul Graham",
  "stratechery.com": "Stratechery",
  "astralcodexten.com": "Astral Codex Ten",
  "slatestarcodex.com": "Slate Star Codex",
  "marginalrevolution.com": "Marginal Revolution",
  "waitbutwhy.com": "Wait But Why",
  "dwarkesh.com": "Dwarkesh",
  "lexfridman.com": "Lex Fridman",
  "80000hours.org": "80,000 Hours",
  "wikipedia.org": "Wikipedia",
  "github.com": "GitHub",
  "youtube.com": "YouTube",
  "youtu.be": "YouTube",
  "open.spotify.com": "Spotify",
  "podcasts.apple.com": "Apple Podcasts",
  "x.com": "X",
  "twitter.com": "X",
  "nature.com": "Nature",
  "medium.com": "Medium",
  "nytimes.com": "NYT",
  "jjbeshara.com": "James Beshara",
  "nvidia.com": "NVIDIA",
  "arstechnica.com": "Ars Technica",
  "sive.rs": "Derek Sivers",
  "aipolicyperspectives.com": "AI Policy Perspectives",
  "planned-obsolescence.org": "Planned Obsolescence",
  "ai-2040.com": "AI 2040",
  "carnegieendowment.org": "Carnegie Endowment",
  "cset.georgetown.edu": "CSET",
  "epoch.ai": "Epoch AI",
  "lawfaremedia.org": "Lawfare",
  "antonleicht.me": "Anton Leicht",
  "longtermresilience.org": "CLTR",
  "radical-optionality.ai": "Radical Optionality",
};

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function lookup<T>(host: string, table: Record<string, T>): T | undefined {
  for (const [suffix, value] of Object.entries(table)) {
    if (host === suffix || host.endsWith(`.${suffix}`)) return value;
  }
  return undefined;
}

export function categoryOf(entry: ConsumedEntry): Category {
  if (entry.category) return entry.category;
  const host = entry.url ? hostOf(entry.url) : "";
  if (!host) return "Books";
  return lookup(host, CATEGORY_BY_HOST) ?? "Essays";
}

export function sourceOf(entry: ConsumedEntry): string {
  if (entry.source) return entry.source;
  const host = entry.url ? hostOf(entry.url) : "";
  if (!host) return "";
  const known = lookup(host, SOURCE_BY_HOST);
  if (known) return known;

  const base = host.split(".").slice(0, -1).pop() ?? host;
  return base.charAt(0).toUpperCase() + base.slice(1);
}

// Oldest first — add new entries at the bottom. The page renders newest first.
export const consumed: ConsumedEntry[] = [
  {
    title: "Do they know that we know that they know?",
    url: "https://www.youtube.com/watch?v=hzlR0R91lZA",
    author: "Rational Animations",
  },
  {
    title: "You should, unfortunately, be worried about Sam Altman.",
    url: "https://www.youtube.com/watch?v=_eYTkvZqbnQ",
    author: "AI In Context",
  },
  {
    title: "The A.I. Dilemma",
    url: "https://www.youtube.com/watch?v=xoVJKj8lcNQ",
    author: "Center for Humane Technology",
  },
  {
    title: "Large Language Models explained briefly",
    url: "https://www.youtube.com/watch?v=LPZh9BOjkQs",
    author: "3Blue1Brown",
  },
  {
    title: "If you remember one AI disaster, make it this one",
    url: "https://www.youtube.com/watch?v=r_9wkavYt4Y",
    author: "AI In Context",
  },
  {
    title: "Rohin Shah — How to Theorize So Empiricists Will Listen",
    url: "https://www.youtube.com/watch?v=BWHbxv5kxLI",
    author: "FAR.AI",
  },
  {
    title: "We're Not Ready for Superintelligence",
    url: "https://www.youtube.com/watch?v=5KVDDfAkRgc",
    author: "AI In Context",
  },
  {
    title: "Grant Sanderson — AI disproved a famous math conjecture. Now what?",
    url: "https://www.youtube.com/watch?v=TfyPshgMbug",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "Richard Ngo — Reframing AGI Threat Models",
    url: "https://www.youtube.com/watch?v=4v3uqWeVmco",
    author: "FAR.AI",
  },
  {
    title: "Using Dangerous AI, But Safely?",
    url: "https://www.youtube.com/watch?v=0pgEMWy70Qk",
    author: "Robert Miles AI Safety",
  },
  {
    title: "Unfortunately, You Need to Know What the Jevons Paradox is",
    url: "https://www.youtube.com/watch?v=a6sYYrLTOjQ",
    author: "Hank Green",
  },
  {
    title: "The Scout Mindset by Julia Galef — Core Message",
    url: "https://www.youtube.com/watch?v=5L3CbdjeNRA",
    author: "Productivity Game",
  },
  {
    title: "A visual guide to Bayesian thinking",
    url: "https://www.youtube.com/watch?v=BrK7X_XlGB8",
    author: "Julia Galef",
  },
  {
    title: "Why AI Safety Needs Founders — Ryan Kidd",
    url: "https://www.youtube.com/watch?v=XjZ0gPAKBKA",
    author: "BlueDot Impact",
  },
  {
    title: "What does the next training paradigm look like?",
    url: "https://www.youtube.com/watch?v=20p5-kQXF_Q",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "Understanding the inner thoughts of AI",
    url: "https://www.youtube.com/watch?v=1DtMiRKg-cs",
    author: "Google DeepMind",
  },
  {
    title: "Dario Amodei — We are near the end of the exponential",
    url: "https://www.youtube.com/watch?v=n1E9IZfvGMA",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "Constellation Seminar: Scaling AI Safety",
    url: "https://www.youtube.com/watch?v=P5rO5kHiw_8",
    author: "Ryan Kidd",
  },
  {
    title: "What Happens When Capitalism Doesn't Need Workers Anymore?",
    url: "https://www.youtube.com/watch?v=yhpyHV1iz00",
    author: "Economics Explained",
  },
  {
    title:
      "Aaron Scher — What Would it Take to Stop the Development of Superintelligence?",
    url: "https://www.youtube.com/watch?v=vxKaHHK-PSM",
    author: "FAR.AI",
  },
  {
    title: "What the hell happened with AGI timelines in 2025?",
    url: "https://www.youtube.com/watch?v=YeRS4TbtZWA",
    author: "80,000 Hours",
    category: "Podcasts",
  },
  {
    title:
      "Carl Shulman (Pt 1) — Intelligence explosion, primate evolution, robot doublings, & alignment",
    url: "https://www.youtube.com/watch?v=_kRg-ZP1vQc",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "This best-selling book is freaking out national security advisors",
    url: "https://www.youtube.com/watch?v=Nl7-bRFSZBs",
    author: "AI In Context",
  },
  {
    title: "Tyler Cowen — The #1 bottleneck to AI progress is humans",
    url: "https://www.youtube.com/watch?v=GT_sXIUJPUo",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title:
      "He Risked Everything To Warn You: No One Is Ready For What's Coming",
    url: "https://www.youtube.com/watch?v=_g4l7YkDQwA",
    author: "The Diary Of A CEO",
    category: "Podcasts",
  },
  {
    title: "Robin Hanson on AI and Large Language Models",
    url: "https://www.youtube.com/watch?v=noXFS-ZPb6k",
    author: "Closer To Truth",
    category: "Podcasts",
  },
  {
    title: "The OpenAI/Huggingface incident",
    url: "https://www.youtube.com/watch?v=Vtk8YLgYU4g",
    author: "Buck Shlegeris",
    category: "Podcasts",
  },
  {
    title: "Preparing for Launch",
    url: "https://ifp.org/preparing-for-launch/",
    author: "Institute for Progress",
  },
  {
    title:
      "Help us launch AI safety university groups by referring potential founders",
    url: "https://forum.effectivealtruism.org/posts/Wjg5htFNeYkxNaRnk/help-us-launch-ai-safety-university-groups-by-referring",
    author: "Jason Chin",
  },
  {
    title: "Against Learning From Dramatic Events",
    url: "https://www.astralcodexten.com/p/against-learning-from-dramatic-events",
    author: "Scott Alexander",
  },
  {
    title:
      "OpenAI says its AI went rogue and launched 'unprecedented' cyber-attack",
    url: "https://www.bbc.com/news/articles/c3ek3gvdnj3o",
    author: "BBC News",
  },
  {
    title: "Model access for third-parties — it's a big deal!",
    url: "https://www.lesswrong.com/s/zRm8c2oCn2FCdzsNn/p/RuGZ5tMdqpnraJahJ",
    author: "Cleo Nardo",
  },
  {
    title: "The Market for Lemons",
    url: "https://en.wikipedia.org/wiki/The_Market_for_Lemons",
    author: "Wikipedia",
  },
  {
    title: "Utopia for Realists (Chapters 1–2)",
    url: "https://drive.google.com/file/d/1nh-Km2J2C99s_LYxby-N53EnZgM2uXHZ/view",
    author: "Rutger Bregman",
    category: "Books",
    source: "PDF",
  },
  {
    title: "In search of a dynamist vision for safe superhuman AI",
    url: "https://helentoner.substack.com/p/dynamism-vs-stasis",
    author: "Helen Toner",
  },
  {
    title: "Intelligence is not the main bottleneck",
    url: "https://www.writingruxandrabio.com/p/intelligence-is-not-the-main-bottleneck",
    author: "Ruxandra Teslo",
  },
  {
    title:
      "Give Up Seventy Percent Of The Way Through The Hyperstitious Slur Cascade",
    url: "https://www.astralcodexten.com/p/give-up-seventy-percent-of-the-way",
    author: "Scott Alexander",
  },
  {
    title: "You Will Listen to Carl on Dwarkesh",
    url: "https://frommatter.substack.com/p/you-will-listen-to-carl-on-dwarkesh",
    author: "Matt Reardon",
  },
  {
    title: "It's practically impossible to run a big AI company ethically",
    url: "https://archive.ph/9DCPq",
    author: "Vox Future Perfect",
    source: "Vox",
  },
  {
    title: "Silicon Valley's Safe Space",
    url: "https://www.nytimes.com/2021/02/13/technology/slate-star-codex-rationalists.html",
    author: "Cade Metz",
  },
  {
    title:
      "An analysis of AI-generated content at the Mechanistic Interpretability Workshop",
    url: "https://www.lesswrong.com/posts/r7FBQ8XDs6qBYc4K4/an-analysis-of-ai-generated-content-at-the-mechanistic",
    author: "Andy Arditi",
  },
  {
    title:
      "Recent LLMs can use filler tokens or problem repeats to improve (no-CoT) math performance",
    url: "https://blog.redwoodresearch.org/p/recent-llms-can-use-filler-tokens",
    author: "Ryan Greenblatt",
  },
  {
    title:
      "Reps. Lieu and Moran Introduce Bill to Require Kill Switch for AI Systems That Can Cause Catastrophic Harm",
    url: "https://lieu.house.gov/media-center/press-releases/reps-lieu-and-moran-introduce-bill-require-kill-switch-ai-systems-can",
    author: "Office of Rep. Ted Lieu",
  },
  {
    title:
      "Reading Between the Dots: Decoding Hidden Computation across Filler Tokens",
    url: "https://arxiv.org/abs/2607.03502",
    author: "Brauer et al.",
  },
  {
    title: "Seeking Stability in the Competition for AI Advantage",
    url: "https://www.rand.org/pubs/commentary/2025/03/seeking-stability-in-the-competition-for-ai-advantage.html",
    author: "Iskander Rehman",
  },
  {
    title: "Bayes' rule",
    url: "https://www.lesswrong.com/w/bayes-rule?lens=bayes-rule-guide",
    author: "LessWrong",
  },
  {
    title: "The Huggingface Incident",
    url: "https://www.astralcodexten.com/p/the-hugging-face-incident",
    author: "Scott Alexander",
  },
  {
    title: "Scaling: The State of Play in AI",
    url: "https://www.oneusefulthing.org/p/scaling-the-state-of-play-in-ai",
    author: "Ethan Mollick",
  },
  {
    title: "A Framework for Frontier AI and the Dawning of a New Age",
    url: "https://x.com/demishassabis/status/2076957440109625718",
    author: "Demis Hassabis",
  },
  {
    title: "Safety and alignment in an era of long-horizon models",
    url: "https://openai.com/index/safety-alignment-long-horizon-models/",
    author: "OpenAI",
  },
  {
    title: "Build Personal Moats",
    url: "https://eriktorenberg.substack.com/p/build-personal-moats",
    author: "Erik Torenberg",
  },
  {
    title: "What is AI alignment?",
    url: "https://blog.bluedot.org/p/what-is-ai-alignment",
    author: "Adam Jones",
  },
  {
    title: "Introduction to AI Control",
    url: "https://blog.bluedot.org/p/ai-control",
    author: "BlueDot",
  },
  {
    title:
      "What Do Neural Networks Really Learn? Exploring the Brain of an AI Model",
    url: "https://www.youtube.com/watch?v=jGCvY4gNnA8",
    author: "Rational Animations",
  },
  {
    title: "Introduction to Mechanistic Interpretability",
    url: "https://blog.bluedot.org/p/introduction-to-mechanistic-interpretability",
    author: "BlueDot",
  },
  {
    title: "Neel Nanda on the race to read AI minds (part 1)",
    url: "https://80000hours.org/podcast/episodes/neel-nanda-mechanistic-interpretability/",
    author: "80,000 Hours",
    category: "Podcasts",
  },
  {
    title: "Chain-of-Thought Snippets",
    url: "https://www.antischeming.ai/snippets",
    author: "Bronson Schoen",
    category: "Papers",
  },
  {
    title: "What is input data filtration in AI safety?",
    url: "https://blog.bluedot.org/p/data-filtration",
    author: "BlueDot",
  },
  {
    title: "The True Story of How GPT-2 Became Maximally Lewd",
    url: "https://www.youtube.com/watch?v=qV_rOlHjvvs",
    author: "Rational Animations",
  },
  {
    title:
      "Deep Ignorance: Filtering Pretraining Data Builds Tamper-Resistant Safeguards",
    url: "https://deepignorance.ai/",
    author: "O'Brien et al.",
    category: "Papers",
  },
  {
    title: "Specification Gaming: How AI Can Turn Your Wishes Against You",
    url: "https://www.youtube.com/watch?v=jQOBaGka7O0",
    author: "Rational Animations",
  },
  {
    title: "Why AI alignment could be hard with modern deep learning",
    url: "https://www.cold-takes.com/why-ai-alignment-could-be-hard-with-modern-deep-learning/",
    author: "Ajeya Cotra",
  },
  {
    title: "AI models can be dangerous before public deployment",
    url: "https://metr.org/blog/2025-01-17-ai-models-dangerous-before-public-deployment/",
    author: "METR",
  },
  {
    title: "When AI Chooses Harm Over Failure",
    url: "https://civai.org/p/agentic-misalignment",
    author: "CivAI",
  },
  {
    title: "The current SOTA model was released without safety evals",
    url: "https://www.lesswrong.com/posts/9woCWqiDbSFPXpxvn/the-current-sota-model-was-released-without-safety-evals",
    author: "Parv Mahajan",
  },
  {
    title: "The Most Important Time in History Is Now",
    url: "https://unchartedterritories.tomaspueyo.com/p/the-most-important-time-in-history-agi-asi",
    author: "Tomas Pueyo",
  },
  {
    title:
      "Federal Reserve announces the leadership and objectives of its task forces to advance the conduct of monetary policy",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260709a.htm",
    author: "Federal Reserve",
  },
  {
    title: "The AI Revolution: The Road to Superintelligence",
    url: "https://waitbutwhy.com/2015/01/artificial-intelligence-revolution-1.html",
    author: "Tim Urban",
  },
  {
    title: "“Long” timelines to advanced AI have gotten crazy short",
    url: "https://helentoner.substack.com/p/long-timelines-to-advanced-ai-have",
    author: "Helen Toner",
  },
  {
    title:
      "OpenAI and Hugging Face partner to address security incident during model evaluation",
    url: "https://openai.com/index/hugging-face-model-evaluation-security-incident/",
    author: "OpenAI",
  },
  {
    title: "Advice for newly busy people",
    url: "https://amoretlicentia.substack.com/p/advice-for-newly-busy-people",
    author: "Sese",
  },
  {
    title: "Dual Process Theory (System 1 & System 2)",
    url: "https://www.lesswrong.com/w/dual-process-theory-system-1-and-system-2",
    author: "LessWrong",
  },
  {
    title: "Unresolved debates about the future of AI",
    url: "https://helentoner.substack.com/p/unresolved-debates-about-the-future",
    author: "Helen Toner",
  },
  {
    title: "The Power of the Power Law",
    url: "https://medium.com/@NirZicherman/the-power-of-the-power-law-b24181fe1b92",
    author: "Nir Zicherman",
  },
  {
    title: "Why do people disagree about when powerful AI will arrive?",
    url: "https://blog.bluedot.org/p/agi-timelines",
    author: "BlueDot",
  },
  {
    title: "See your Career as a Product",
    url: "https://eriktorenberg.substack.com/p/see-your-career-as-a-product",
    author: "Erik Torenberg",
  },
  {
    title:
      "The Phrase “No Evidence” Is A Red Flag For Bad Science Communication",
    url: "https://www.astralcodexten.com/p/the-phrase-no-evidence-is-a-red-flag",
    author: "Scott Alexander",
  },
  {
    title: "Common Ground between AI 2027 & AI as Normal Technology",
    url: "https://asteriskmag.substack.com/p/common-ground-between-ai-2027-and",
    author: "Sayash Kapoor",
  },
  {
    title: "GPT-Red: Unlocking Self-Improvement for Robustness",
    url: "https://openai.com/index/unlocking-self-improvement-gpt-red/",
    author: "OpenAI",
  },
  {
    title: "Catastrophic AI Scenarios",
    url: "https://futureoflife.org/resource/catastrophic-ai-scenarios/",
    author: "Future of Life Institute",
  },
  {
    title: "AI Could Defeat All Of Us Combined",
    url: "https://www.cold-takes.com/ai-could-defeat-all-of-us-combined/",
    author: "Holden Karnofsky",
  },
  {
    title: "AI Is Reviving Fears Around Bioterrorism. What's the Real Risk?",
    url: "https://www.cigionline.org/articles/ai-is-reviving-fears-around-bioterrorism-whats-the-real-risk/",
    author: "Kyle Hiebert",
  },
  {
    title: "The Security Mindset",
    url: "https://www.schneier.com/blog/archives/2008/03/the_security_mi_1.html",
    author: "Bruce Schneier",
  },
  {
    title: "d/acc: one year later",
    url: "https://vitalik.eth.limo/general/2025/01/05/dacc2.html",
    author: "Vitalik Buterin",
  },
  {
    title: "Just Send the Fucking Email",
    url: "https://pointingatthings.substack.com/p/just-send-the-fucking-email",
    author: "Trailheads",
  },
  {
    title: "How to be more agentic",
    url: "https://usefulfictions.substack.com/p/how-to-be-more-agentic",
    author: "Cate Hall",
  },
  {
    title: "AI 2027",
    url: "https://ai-2027.com/",
    author: "Kokotajlo et al.",
  },
  {
    title:
      "Trees are mostly made of air and a generalizable lesson for AI safety",
    url: "https://www.lesswrong.com/posts/xiTBpBDwubnr4MLRe/trees-are-mostly-made-of-air-and-a-generalizable-lesson-for",
    author: "Zephaniah Roe",
  },
  {
    title: "How might outsiders make things go well?",
    url: "https://www.lesswrong.com/s/zRm8c2oCn2FCdzsNn/p/KeZSMBAxYZFzFpF9Y",
    author: "Cleo Nardo",
  },
  {
    title: "The third wave of American philanthropy",
    url: "https://nanransohoff.substack.com/p/the-third-wave-of-american-philanthropy",
    author: "Nan Ransohoff",
  },
  {
    title:
      "I can't think of great interventions for ensuring third-party model access",
    url: "https://www.lesswrong.com/s/zRm8c2oCn2FCdzsNn/p/iEhqyMGGD4BHQapLA",
    author: "Cleo Nardo",
  },
  {
    title: "Let's have more partial insiders",
    url: "https://www.lesswrong.com/s/zRm8c2oCn2FCdzsNn/p/ezE6iaifkMSwPdrG8",
    author: "Cleo Nardo",
  },
  {
    title: "Third-parties should focus on scrutinising system cards",
    url: "https://www.lesswrong.com/s/zRm8c2oCn2FCdzsNn/p/wixbZq4zTTtEWqtfe",
    author: "Cleo Nardo",
  },
  {
    title: "What cognitive biases feel like from the inside",
    url: "https://www.lesswrong.com/posts/ERWeEA8op6s6tYCKy/what-cognitive-biases-feel-like-from-the-inside",
    author: "chaosmage",
  },
  {
    title: "Keep Your Identity Small",
    url: "https://www.paulgraham.com/identity.html",
    author: "Paul Graham",
  },
  {
    title: "The Power of Intelligence",
    url: "https://www.lesswrong.com/posts/aiQabnugDhcrFtr9n/the-power-of-intelligence",
    author: "Eliezer Yudkowsky",
  },
  {
    title: "Surrender as a non-stupid life strategy",
    url: "https://sashachapin.substack.com/p/should-you-be-in-charge-of-your-life",
    author: "Sasha Chapin",
  },
  {
    title: "Conflict vs Mistake",
    url: "https://www.lesswrong.com/w/conflict-vs-mistake",
    author: "LessWrong",
  },
  {
    title: "Thought Anchors: Which LLM Reasoning Steps Matter?",
    url: "https://www.alignmentforum.org/posts/iLHe3vLur3NgrFPFy/thought-anchors-which-llm-reasoning-steps-matter",
    author: "Uzay Macar",
  },
  {
    title: "The Strength of Being Misunderstood",
    url: "https://blog.samaltman.com/the-strength-of-being-misunderstood",
    author: "Sam Altman",
  },
  {
    title: "Why AI Makes Coding Education More Important, Not Less",
    url: "https://digitallearninglab.substack.com/p/why-ai-makes-coding-education-more",
    author: "Digital Learning Lab",
  },
  {
    title:
      "Outsiders should focus on specs/constitutions (among other things)",
    url: "https://www.lesswrong.com/s/zRm8c2oCn2FCdzsNn/p/huwMWvecYJy44nzeL",
    author: "Cleo Nardo",
  },
  {
    title: "Top Performers are Pathologically Ambitious",
    url: "https://thatvastvariety.substack.com/p/top-performers-are-pathologically",
    author: "Matt Beard",
  },
  {
    title: "Become a person who Actually Does Things",
    url: "https://www.neelnanda.io/blog/become-a-person-who-actually-does-things",
    author: "Neel Nanda",
  },
  {
    title:
      "I would really like it if you had a personal website and I think it would make the world better",
    url: "https://logangraves.com/website#who-should-create-a-personal-website",
    author: "Logan Graves",
  },
  {
    title: "The Old World Is Dying",
    url: "https://jasmi.news/p/2026-advice",
    author: "Jasmine Sun",
  },
  {
    title: "You're not cynical enough about readers' attention spans",
    url: "https://thatvastvariety.substack.com/p/youre-not-cynical-enough-about-readers",
    author: "Matt Beard",
  },
  {
    title: "Your Work Will Change You Whether You Like It Or Not",
    url: "https://thatvastvariety.substack.com/p/your-work-will-change-you-whether",
    author: "Matt Beard",
  },
  {
    title: "Your Goal Isn't Really to Get a Job",
    url: "https://thatvastvariety.substack.com/p/your-goal-isnt-really-to-get-a-job",
    author: "Matt Beard",
  },
  {
    title: "Learn like an athlete, knowledge workers should train",
    url: "https://marginalrevolution.com/marginalrevolution/2019/07/learn-like-an-athlete-knowledge-workers-should-train.html",
    author: "Tyler Cowen",
  },
  {
    title: "How I practice at what I do",
    url: "https://marginalrevolution.com/marginalrevolution/2019/07/how-i-practice-at-what-i-do.html",
    author: "Tyler Cowen",
  },
  {
    title: "People's deeply held beliefs are surprisingly surface-level",
    url: "https://blog.andymasley.com/p/peoples-deeply-held-beliefs-are-surprisingly",
    author: "Andy Masley",
  },
  {
    title: "How to increase your surface area for luck",
    url: "https://usefulfictions.substack.com/p/how-to-increase-your-surface-area",
    author: "Cate Hall",
  },
  {
    title: "Policy on the AI Exponential",
    url: "https://darioamodei.com/post/policy-on-the-ai-exponential",
    author: "Dario Amodei",
  },
  {
    title: "How to get into AI safety in 3 months",
    url: "https://80000hours.substack.com/p/how-to-get-into-ai-safety-in-3-months",
    author: "Matt Beard",
  },
  {
    title: "How Claude's values vary by model and language",
    url: "https://www.anthropic.com/research/claude-values-models-languages",
    author: "Anthropic",
  },
  {
    title: "We asked 10+ AI safety orgs about their hiring needs",
    url: "https://blog.bluedot.org/p/we-asked-ai-safety-orgs-about-their-hiring-needs",
    author: "Li-Lian Ang",
  },
  {
    title: "Summary of METR's predeployment evaluation of GPT-5.6 Sol",
    url: "https://metr.org/blog/2026-06-26-gpt-5-6-sol/",
    author: "METR",
  },
  {
    title: "Redeploying Claude Fable 5",
    url: "https://www.anthropic.com/news/redeploying-fable-5",
    author: "Anthropic",
  },
  {
    title: "GPT-5.6 cheats so much its testers couldn't",
    url: "https://www.transformernews.ai/p/openai-gpt-56-sol-cheating-scheming-metr",
    author: "Celia Ford",
  },
  {
    title: "Difficult Conversations: How to Discuss What Matters Most",
    url: "https://www.amazon.com/Difficult-Conversations-Discuss-What-Matters/dp/0143118447",
    author: "Stone, Patton & Heen",
  },
  {
    title: "Mental Wealth",
    url: "https://jjbeshara.com/2020/06/04/mental-wealth/",
    author: "James Beshara",
  },
  {
    title: "Psychology Research Is Mostly Fine",
    url: "https://www.astralcodexten.com/p/psychology-research-is-mostly-fine",
    author: "Scott Alexander",
  },
  {
    title: "Our position on open-weights models",
    url: "https://www.anthropic.com/news/position-open-weights-models",
    author: "Dario Amodei",
  },
  {
    title: "Open Weights and American AI Leadership",
    url: "https://images.nvidia.com/pdf/Open-Weights-and-American-AI-Leadership.pdf",
    author: "Industry coalition",
  },
  {
    title: "The OpenAI/Hugging Face attack, clearly explained",
    url: "https://www.youtube.com/watch?v=u15N3l4RT80",
    author: "Dwarkesh Patel",
  },
  {
    title: "What the hell happened with AGI timelines in 2026?",
    url: "https://www.youtube.com/watch?v=31Uhv12ZLHU",
    author: "80,000 Hours",
  },
  {
    title: "JFrog tries to spin OpenAI 0-day exploit of its app into a success story",
    url: "https://arstechnica.com/security/2026/07/jfrog-tries-to-spin-openai-0-day-exploit-of-its-app-into-a-success-story/",
    author: "Dan Goodin",
  },
  {
    title: "The Long (Self-)Correction",
    url: "https://www.lesswrong.com/posts/2iCmDWewnZWQxxwtt/the-long-self-correction-2",
    author: "Wei Dai",
  },
  {
    title: "There are always more than two options",
    url: "https://sive.rs/options",
    author: "Derek Sivers",
  },
  {
    title: "Investigating three incidents in our cybersecurity evaluations",
    url: "https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals",
    author: "Anthropic",
  },
  {
    title: "The Joe Rogan Intervention | Malcolm Gladwell's Revisionist History Podcast",
    url: "https://www.youtube.com/watch?v=_KsYndiFpfA",
    author: "Malcolm Gladwell",
    category: "Podcasts",
  },
  {
    title: "Can you teach context?",
    url: "https://blog.bluedot.org/p/can-you-teach-context",
    author: "Joshua Landes & Harry Waterman",
  },
  {
    title: "BlueDot’s 6-month plan",
    url: "https://blog.bluedot.org/p/owners",
    author: "Dewi Erwan",
  },
  {
    title: "The lowkey high-impact role that makes orgs tick",
    url: "https://coefficientgiving.substack.com/p/the-lowkey-high-impact-role-that",
    author: "Danny De La Torre",
    source: "Coefficient Giving",
  },
  {
    title: "Joe Rogan Experience #2551 - Daniel Kokotajlo",
    url: "https://www.youtube.com/watch?v=hSQ1iVqEZO4",
    author: "Joe Rogan",
    category: "Podcasts",
  },
  {
    title:
      "AI Emergency: The AI Labs Are Lying To Everyone, He Says 99% Chance Of Extinction | Roman Yampolskiy",
    url: "https://www.youtube.com/watch?v=OhOmLqR5nN4",
    author: "The Diary Of A CEO",
    category: "Podcasts",
  },
  {
    title: "OpenAI researcher on agent swarms & recursive self-improvement",
    url: "https://www.youtube.com/watch?v=6AgOfiZOWiY",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "AI researchers debate how close we are to recursive self-improvement",
    url: "https://www.youtube.com/watch?v=PrSf7IOYu-I",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "Ajeya Cotra — “This might be the clearest warning shot we ever get”",
    url: "https://www.youtube.com/watch?v=X50zezLFWWI",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "Dylan Patel – Two labs will soon control most of the world's workforce",
    url: "https://www.youtube.com/watch?v=aV26V1UvkJw",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "If Anyone Builds It, Everyone Dies: Why Superhuman AI Would Kill Us All",
    author: "Eliezer Yudkowsky & Nate Soares",
    category: "Books",
  },
  {
    title: "AI Realist vs 20 AI Optimists (ft. Andrew Yang) | Surrounded",
    url: "https://www.youtube.com/watch?v=020ZvO0FbMM",
    author: "Jubilee",
  },
  {
    title: "You can get funded to launch an AI safety org",
    url: "https://www.youtube.com/watch?v=_UXQxcDzHBs",
    author: "80,000 Hours",
    category: "Podcasts",
  },
  {
    title: "The Next President May Control Superintelligence",
    url: "https://www.youtube.com/watch?v=-loeFkwmEpo",
    author: "80,000 Hours",
    category: "Podcasts",
  },
  {
    title: "80,000 Hours: How to have a fulfilling career that does good",
    author: "Benjamin Todd",
    category: "Books",
  },
  {
    title: "11 'Hugging Face' details that reveal what's coming next",
    url: "https://www.youtube.com/watch?v=3zNRoQmzaME",
    author: "80,000 Hours",
    category: "Podcasts",
  },
  {
    title: "Outliers: The Story of Success",
    author: "Malcolm Gladwell",
    category: "Books",
  },
  {
    title: "Chris Painter's testimony to the U.S. Senate on AI agent incidents",
    url: "https://metr.org/blog/2026-09-30-chris-painter-senate-testimony/#anticipating-and-securing-against-ai-agent-risks",
    author: "METR",
  },
  {
    title: "A realistic path from rogue AI agents to human extinction",
    url: "https://www.youtube.com/watch?v=RIJJB5B2lHU",
    author: "80,000 Hours",
    category: "Podcasts",
  },
  {
    title: "Why acausal dynamics are important",
    url: "https://www.youtube.com/watch?v=_uLpUhL0Ejc",
    author: "Like Minds",
  },
  {
    title: "I Did This Without Your Knowledge",
    url: "https://www.lesswrong.com/posts/3375SZNGA5dKHQMie/i-did-this-without-your-knowledge",
    author: "joec",
  },
  {
    title: "How an unelected man ruled New York for 30 years",
    url: "https://www.youtube.com/watch?v=kX_WmQK_tt0",
    author: "Dwarkesh Patel",
  },
  {
    title: "When is a capability truly worrying?",
    url: "https://www.aipolicyperspectives.com/p/when-is-a-capability-truly-worrying",
    author: "Séb Krier",
  },
  {
    title: "Takeoff speeds rule everything around me",
    url: "https://www.planned-obsolescence.org/p/takeoff-speeds-rule-everything-around",
    author: "Ajeya Cotra",
  },
  {
    title: "AI 2040: Plan A",
    url: "https://ai-2040.com/",
    author: "AI Futures Project",
  },
  {
    title: "Task-Completion Time Horizons of Frontier AI Models",
    url: "https://metr.org/time-horizons/",
    author: "METR",
  },
  {
    title: "How China Views AI Risks and What to Do About Them",
    url: "https://carnegieendowment.org/russia-eurasia/research/2025/10/how-china-views-ai-risks-and-what-to-do-about-them",
    author: "Matt Sheehan & Scott Singer",
  },
  {
    title: "AI Governance at the Frontier: Unpacking Foundational Assumptions",
    url: "https://cset.georgetown.edu/publication/ai-governance-at-the-frontier/",
    author: "CSET",
  },
  {
    title: "AI 2040: Plan S — Shut it all down",
    url: "https://ai-2040.com/?choices=plan-s-root",
    author: "AI Futures Project",
  },
  {
    title: "AI Governance: Overview and Theoretical Lenses",
    url: "https://docs.google.com/document/d/18urWknXlA3EJ8NcJdxhU12crlVMQTty_DJ0XEC1Y3LM/edit?tab=t.0",
    author: "Allan Dafoe",
    category: "Papers",
    source: "Google Docs",
  },
  {
    title: "AI benchmarks & capabilities",
    url: "https://epoch.ai/benchmarks?view=graph&tab=eci",
    author: "Epoch AI",
    category: "Other",
  },
  {
    title: "Investigation of agents' behavior in the OpenAI / Hugging Face hacking incident",
    url: "https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/",
    author: "METR",
  },
  {
    title: "When Reporting an AI Security Incident Is Not Mandatory",
    url: "https://www.lawfaremedia.org/article/when-reporting-an-ai-security-incident-is-not-mandatory",
    author: "Mackenzie Arnold & Stephan Llerena",
  },
  {
    title: "The Next Three Phases of AI Politics",
    url: "https://writing.antonleicht.me/p/the-next-three-phases-of-ai-politics",
    author: "Anton Leicht",
  },
  {
    title: "Advancing the UK's global leadership in frontier AI governance",
    url: "https://www.longtermresilience.org/reports/advancing-the-uks-global-leadership-in-frontier-ai-governance/",
    author: "Imogen Stead & Jess Whittlestone",
  },
  {
    title: "Frontier AI Governance, Unit 4: Grappling with the Intelligence Explosion",
    url: "https://bluedot.org/courses/ai-governance/4/1",
    author: "BlueDot",
  },
  {
    title: "Taking Jaggedness Seriously",
    url: "https://helentoner.substack.com/p/taking-jaggedness-seriously",
    author: "Helen Toner",
  },
  {
    title: "Radical Optionality: Governing Transformative AI Under Uncertainty",
    url: "https://radical-optionality.ai/",
    author: "Christoph Winter & Charlie Bullock",
  },
  {
    title: "Epoch Capabilities Index",
    url: "https://epoch.ai/eci?view=graph&tab=release-date#overview",
    author: "Epoch AI",
    category: "Other",
  },
  {
    title: "AI Safety Evaluations: An Explainer",
    url: "https://cset.georgetown.edu/article/ai-safety-evaluations-an-explainer/",
    author: "Jessica Ji",
  },
  {
    title: "Against SURA",
    url: "https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura",
    author: "Scott Alexander",
  },
  {
    title: "Which AI is the best liar?",
    url: "https://www.youtube.com/watch?v=1NQwfImTseU",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "What Robert Caro learned about power after studying it for 50 years",
    url: "https://www.youtube.com/watch?v=f0J_EeW42Lo",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "Tara Mac Aulay on the audacity to fix the world without asking permission",
    url: "https://www.youtube.com/watch?v=-BYpk3Osmqk",
    author: "80,000 Hours",
    category: "Podcasts",
  },
  {
    title: "Escaping the Outside Criticism Trap",
    url: "https://astralcodexten.substack.com/p/escaping-the-outside-criticism-trap",
    author: "Scott Alexander",
  },
  {
    title: "The Most Important Communication",
    url: "https://sashachapin.substack.com/p/the-most-important-communication",
    author: "Sasha Chapin",
  },
  {
    title: "There Should Be General Managers",
    url: "https://nanransohoff.substack.com/p/there-should-be-general-managers",
    author: "Nan Ransohoff",
  },
  {
    title: "Distributed vs Centralized Agents",
    url: "https://mindthefuture.substack.com/p/distributed-vs-centralized-agents",
    author: "Richard Ngo",
  },
  {
    title: "You Need a Theory of Victory",
    url: "https://jasonhausenloy.substack.com/p/you-need-a-theory-of-victory",
    author: "Jason Hausenloy",
  },
  {
    title: "Chip Off The Old Block",
    url: "https://www.astralcodexten.com/p/chip-off-the-old-block",
    author: "Scott Alexander",
  },
  {
    title: "Some Painful Questions We Ask Ourselves",
    url: "https://sashachapin.substack.com/p/some-painful-questions-we-ask-ourselves",
    author: "Sasha Chapin & Cate Hall",
  },
  {
    title: "Deferral is a skill",
    url: "https://lawsen.substack.com/p/deferral-is-a-skill",
    author: "Alex Lawsen",
  },
  {
    title: "Shut Up About Slave Morality",
    url: "https://benthams.substack.com/p/shut-up-about-slave-morality",
    author: "Bentham's Bulldog",
  },
  {
    title: "Recursive self-improvement has started",
    url: "https://www.youtube.com/watch?v=1NHPDzpfR6Y",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "Matt Yglesias Considered As The Nietzschean Superman",
    url: "https://www.astralcodexten.com/p/matt-yglesias-considered-as-the-nietzschean",
    author: "Scott Alexander",
  },
  {
    title: "Deceptively Aligned Mesa-Optimizers: It's Not Funny If I Have To Explain It",
    url: "https://www.astralcodexten.com/p/deceptively-aligned-mesa-optimizers",
    author: "Scott Alexander",
  },
  {
    title: "AI Company Employees Should Unionize",
    url: "https://www.astralcodexten.com/p/ai-company-employees-should-unionize",
    author: "Scott Alexander",
  },
  {
    title: "Concrete Advice For Living Better",
    url: "https://benthams.substack.com/p/concrete-advice-for-living-better",
    author: "Bentham's Bulldog",
  },
  {
    title: "Take Asymmetric Bets",
    url: "https://eriktorenberg.substack.com/p/take-asymmetric-bets",
    author: "Erik Torenberg",
  },
  {
    title: "Without hope of resolution",
    url: "https://sashachapin.substack.com/p/without-hope-of-resolution",
    author: "Sasha Chapin",
  },
  {
    title: "God Help Us, Let's Try To Understand AI Monosemanticity",
    url: "https://www.astralcodexten.com/p/god-help-us-lets-try-to-understand",
    author: "Scott Alexander",
  },
  {
    title: "Unfortunately, We Can't Just Unplug It",
    url: "https://www.youtube.com/watch?v=9U-FdOWTxPw",
    author: "Nate Soares",
  },
  {
    title: "AIs might overthrow the government within a year – Paul Christiano",
    url: "https://www.youtube.com/watch?v=SyHM5hNPAEo",
    author: "Dwarkesh Patel",
    category: "Podcasts",
  },
  {
    title: "AI Chip Regulation Is Not A Dystopian Surveillance State",
    url: "https://www.astralcodexten.com/p/ai-chip-regulation-is-not-a-dystopian",
    author: "Scott Alexander",
  },
  {
    title: "So You Want To Run A Microgrants Program",
    url: "https://www.astralcodexten.com/p/so-you-want-to-run-a-microgrants",
    author: "Scott Alexander",
  },
  {
    title: 'Against "Stochastic Terrorism"',
    url: "https://www.astralcodexten.com/p/against-stochastic-terrorism",
    author: "Scott Alexander",
  },
  {
    title: "Varieties Of Discourseposting",
    url: "https://www.astralcodexten.com/p/varieties-of-discourseposting",
    author: "Scott Alexander",
  },
  {
    title: "SCHEME, SURA and that METR report",
    url: "https://schememagazine.substack.com/p/scheme-sura-and-that-metr-report-835",
    author: "Ben Norman, Joshua Landes & Harry Waterman",
  },
  {
    title: "The Psychopolitics Of Trauma",
    url: "https://www.astralcodexten.com/p/the-psychopolitics-of-trauma",
    author: "Scott Alexander",
  },
  {
    title: "Why You Can’t Just Do Things",
    url: "https://www.octopusyarn.com/p/why-you-cant-just-do-things",
    author: "Octopusyarn",
  },
  {
    title: "Power-seeking agents will likely be developed",
    url: "https://www.lesswrong.com/posts/CtnHpECuoq6eLL8fu/power-seeking-agents-will-likely-be-developed",
    author: "Alec Harris",
  },
  {
    title: "The Art of Living",
    url: "https://books.google.com/books/about/The_Art_of_Living.html?id=J-xf7O2TZHIC",
    author: "Epictetus (Sharon Lebell translation)",
    category: "Books",
  },
  {
    title: "An honest conversation about what's happening in AI",
    url: "https://www.youtube.com/watch?v=TbKkN1cesTo",
    author: "Dwarkesh Patel",
  },
  {
    title: "The strongest objections to RSI",
    url: "https://www.youtube.com/watch?v=Em6tbhj9o6A",
    author: "Dwarkesh Patel",
  },
  {
    title: "Meditations On Moloch",
    url: "https://slatestarcodex.com/2014/07/30/meditations-on-moloch/",
    author: "Scott Alexander",
  },
  {
    title: "I Can Tolerate Anything Except The Outgroup",
    url: "https://slatestarcodex.com/2014/09/30/i-can-tolerate-anything-except-the-outgroup/",
    author: "Scott Alexander",
  },
  {
    title: "Paradoxes Of Prescriptivism",
    url: "https://www.astralcodexten.com/p/paradoxes-of-prescriptivism",
    author: "Scott Alexander",
  },
  {
    title: "How Could AI Kill All Humans?",
    url: "https://www.astralcodexten.com/p/how-could-ai-kill-all-humans",
    author: "Scott Alexander",
  },
  {
    title: "The “Project Of Software” Has Always Been Complete",
    url: "https://www.astralcodexten.com/p/the-project-of-software-has-always",
    author: "Scott Alexander",
  },
  {
    title: "Excellence culture vs. togetherness culture",
    url: "https://sashachapin.substack.com/p/excellence-culture-vs-togetherness",
    author: "Sasha Chapin",
  },
  {
    title: "Quality is rare",
    url: "https://sashachapin.substack.com/p/quality-is-rare",
    author: "Sasha Chapin",
  },
];
