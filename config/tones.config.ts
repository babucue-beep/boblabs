export type ToneId = 'everyday' | 'vc' | 'builder';

export interface ToneCopy {
  id: ToneId;
  label: string;
  description: string;
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  search: {
    promptLabel: string;
    placeholder: string;
    submitLabel: string;
    noMatchTitle: string;
    noMatchBody: string;
    noMatchCta: string;
  };
  sections: {
    buildsTitle: string;
    buildsSubtitle: string;
    atticTitle: string;
    atticSubtitle: string;
    updatesTitle: string;
    pitchTitle: string;
  };
  founderBrief: {
    heading: string;
    body: string[];
    callout: string;
  };
  ctaFooter: {
    heading: string;
    body: string;
    buttonLabel: string;
  };
}

export const defaultToneId: ToneId = 'everyday';

export const tones: Record<ToneId, ToneCopy> = {
  everyday: {
    id: 'everyday',
    label: 'Everyday Problem Solver',
    description: 'Plain-English, friction-to-solution clarity for business owners.',
    hero: {
      headline: 'Everyday business bottlenecks, turned into working tools.',
      subheadline:
        'I’m Ram Bob, an Applied AI Systems Architect in Chennai. I dig into messy, repetitive problems—property paperwork, fleet receipts, exam prep, land records—until they become clean software you can actually use.',
      primaryCta: 'Explore the Builds',
      secondaryCta: 'Work With Me',
    },
    search: {
      promptLabel: 'Start with a problem',
      placeholder: "What's the bottleneck in your business today?",
      submitLabel: 'Find a Fix',
      noMatchTitle: 'I haven’t built a public tool for that yet.',
      noMatchBody:
        'Good news—that is exactly how every project in BobLabs starts. Send me this bottleneck and I’ll tell you straight up whether AI or simple automation can solve it.',
      noMatchCta: 'Send This Bottleneck',
    },
    sections: {
      buildsTitle: 'Proven Solutions',
      buildsSubtitle:
        'Real-world problems turned into live apps and working pipelines.',
      atticTitle: 'The Attic',
      atticSubtitle:
        'Scratch notes, half-finished thoughts, and lessons from building in public.',
      updatesTitle: 'What I’m Working On',
      pitchTitle: 'About Ram Bob & Collaboration',
    },
    founderBrief: {
      heading: 'Why BobLabs exists',
      body: [
        'I’m Ramesh Babu R (Ram Bob). Before focusing on Applied AI systems, I spent years in financial consultancy and algorithmic trading—where clarity, discipline, and catching small leaks early make all the difference.',
        'Every project here started with a stubborn everyday headache: a dense property deed, a crumpled diesel slip, or a student drowning in notes. I follow the problem, learn whatever tech it takes, and ship a working fix.',
      ],
      callout:
        'Have a recurring bottleneck in your operations? Let’s turn it into a reliable tool.',
    },
    ctaFooter: {
      heading: 'Got a messy workflow slowing you down?',
      body: 'Drop me a short note on email or WhatsApp—no pitch deck required.',
      buttonLabel: 'Start a Conversation',
    },
  },

  vc: {
    id: 'vc',
    label: 'VC / Founder Pitch',
    description: 'Tight, scalable market and execution framing for investors and partners.',
    hero: {
      headline:
        'Applied AI systems built for high-friction document and operations markets.',
      subheadline:
        'BobLabs is the product studio of Ram Bob (Ramesh Babu R)—shipping deterministic, citation-anchored AI workflows across property title verification, commercial fleet logistics, EdTech, and geospatial data.',
      primaryCta: 'View Live Portfolio',
      secondaryCta: 'Investor & Collab Brief',
    },
    search: {
      promptLabel: 'Diagnostic Router',
      placeholder: 'Search a vertical, bottleneck, or workflow (e.g., title deed, OCR)...',
      submitLabel: 'Route',
      noMatchTitle: 'Unexplored Problem Space Logged',
      noMatchBody:
        'BobLabs validates new verticals directly against operator pain points. Share the workflow details to explore a pilot build or technical collaboration.',
      noMatchCta: 'Discuss a Pilot',
    },
    sections: {
      buildsTitle: 'Shipped Products & Pipelines',
      buildsSubtitle:
        'Production-validated software targeting fragmented, document-heavy industries.',
      atticTitle: 'The Attic (R&D Notes)',
      atticSubtitle:
        'Architecture trade-offs, OCR benchmarks, and early thesis notes.',
      updatesTitle: 'Execution Log',
      pitchTitle: 'Founder Thesis & Partnership',
    },
    founderBrief: {
      heading: 'Execution-first Applied AI',
      body: [
        'I’m Ramesh Babu R (Ram Bob), an independent Applied AI Systems Architect with a background in financial consultancy and strict risk-managed MT5 arbitrage trading.',
        'BobLabs focuses on unglamorous, high-leverage bottlenecks—like Tamil/English property title checks (ClearDeed & ClearDeed V2 for US/UK conveyancing) and commercial fleet margin tracking (Haulix)—built lean across FastAPI, Next.js, Gemini, PostGIS, and Neo4j.',
      ],
      callout:
        'Open to seed/pre-seed conversations around ClearDeed V2 and Haulix, plus strategic operator partnerships.',
    },
    ctaFooter: {
      heading: 'Exploring a partnership or pre-seed thesis?',
      body: 'Reach out directly for architecture walkthroughs, live demos, or the pitch deck.',
      buttonLabel: 'Request Walkthrough',
    },
  },

  builder: {
    id: 'builder',
    label: 'Raw Builder / Lab Log',
    description: 'Candid, curiosity-driven engineering voice for peers and makers.',
    hero: {
      headline: 'Digging into messy problems until they ship as code.',
      subheadline:
        'Welcome to BobLabs—my personal lab, scratchpad, and build archive. Mostly FastAPI, Next.js, Gemini OCR, PostGIS, Neo4j, and whatever else the problem forces me to learn.',
      primaryCta: 'See What Shipped',
      secondaryCta: 'Read the Attic',
    },
    search: {
      promptLabel: 'Query the lab',
      placeholder: 'Type a problem, stack, or headache...',
      submitLabel: 'Query',
      noMatchTitle: 'Not in the repo yet.',
      noMatchBody:
        'Haven’t hacked together a solution for that one yet—send it over anyway. If it’s interesting, it’ll probably end up as a note in The Attic.',
      noMatchCta: 'Drop It in My Inbox',
    },
    sections: {
      buildsTitle: 'Things I’ve Built',
      buildsSubtitle: 'Shipped experiments, OCR pipelines, and full-stack tools.',
      atticTitle: 'The Attic',
      atticSubtitle:
        'Unpolished scratch notes, debug logs, and late-night rabbit holes.',
      updatesTitle: 'Changelog / Now',
      pitchTitle: 'The Builder Behind the Keyboard',
    },
    founderBrief: {
      heading: 'Curiosity → Rabbit Hole → Working Repo',
      body: [
        'I’m Ram Bob. I learn fastest when a real problem is staring me in the face—whether that’s parsing crumpled diesel slips with Gemini OCR, untangling parent-deed chains, or wiring Playwright tests on CI.',
        'I don’t care much for polished hype. I care about whether the pipeline runs cleanly, the schema stays grounded, and the tool actually saves someone time.',
      ],
      callout:
        'Building something weird or practical? Always down to swap notes and collaborate.',
    },
    ctaFooter: {
      heading: 'Want to compare notes or jam on a build?',
      body: 'Ping me on GitHub, email, or WhatsApp.',
      buttonLabel: 'Say Hi',
    },
  },
};

export const toneList: ToneCopy[] = Object.values(tones);

export const tonesConfig = {
  active: defaultToneId,
  storageKey: 'boblabs-tone-id',
  presets: tones,
} as const;
