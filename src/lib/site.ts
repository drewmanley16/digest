/**
 * Every editable string, number, and URL on the site lives here.
 * Anything marked TODO is a placeholder — grep "TODO" to find what's left.
 */

// No "Home" entry: the avatar + wordmark on the left already goes home, and a
// fourth item overflows the header at 375px.
export const nav = [
  { href: "/resources", label: "Resources" },
  { href: "/newsletter", label: "Substack" },
  { href: "/partnerships", label: "Work with me" },
] as const;

// `icon` maps to a glyph in components/SocialIcons.tsx.
export const socials = [
  {
    label: "Instagram",
    handle: "@drewisliving",
    href: "https://www.instagram.com/drewisliving/",
    icon: "instagram",
  },
  {
    label: "LinkedIn",
    handle: "drewmanley",
    href: "https://www.linkedin.com/in/drewmanley/",
    icon: "linkedin",
  },
] as const;

export const profile = {
  name: "Drew",
  wordmark: "drew",
  // Square crop of drew_headshot.JPG, optimized. Regenerate if the photo changes.
  avatarSrc: "/avatar.jpg" as string | null,
  monogram: "D",
  navCta: "Join free",
};

export const home = {
  // Drew's personal site. The Substack is one part of it (Drew, Dec 11).
  headline: "Hey, I'm Drew",
  byline: "CS student & content creator",
  subhead:
    "I make short videos about AI tools, side projects and landing tech internships. Everything I share lives here: free guides, project ideas, and my Substack.",
  heroCta: "Browse free resources →",
  heroCtaHref: "/resources",
  heroSecondary: "Read my Substack",
  explore: {
    heading: "What's here",
    cards: [
      { href: "/resources", title: "Free resources", body: "Interview prep, internship lists, OA practice, ML guides. Everything from my reels." },
      { href: "/newsletter", title: "My Substack", body: "A weekly email on what's worth knowing in AI, plus every new guide when it drops." },
      { href: "/projects", title: "Project ideas", body: "Projects worth building for your resume, sorted by major and by vibe." },
      { href: "/partnerships", title: "Work with me", body: "Brand partnerships and sponsored features." },
    ],
  },
  subscribeHeading: "Get my Substack",
  subscribeSupport: "Free, one email a week, unsubscribe anytime.",
  letter: {
    heading: "Why I do this",
    to: "YOU",
    from: "DREW <DREWMANLEY16@GMAIL.COM>",
    re: "WHY I WRITE THIS",
    // TODO: replace with your own words — this is the most personal thing on the site
    paragraphs: [
      "I got tired of reading about AI and never actually building anything with it. Every newsletter was either a wall of links or someone telling me the world was about to end. Neither helped me ship anything.",
      "So I started writing the email I wanted to get. I'm a CS junior at the University of Oregon, I work as a software engineer at PayPal, and I spend most weekends at hackathons putting these tools through their paces. When something is good, I've usually already broken it in three ways by the time I write about it.",
      "That's the whole angle. Not an analyst take or a hype take, just a builder's take. If a tool is overhyped I'll say so, and if I was wrong last week I'll say that too.",
      "It's free, it comes once a week, and it takes about four minutes to read. If that sounds useful, I'd love to have you.",
    ],
    signoff: "Drew",
  },
  // Anyone who read to the end of the letter is the warmest visitor on the
  // site, and the only form was back at the top.
  letterCta: {
    heading: "Sound useful?",
    body: "One email a week, about four minutes to read. Free, and you can leave whenever.",
    button: "Join the newsletter →",
  },
};

// Where the newsletter and the resource walls live now.
export const substack = {
  url: "https://drewisliving.substack.com",
};

export const newsletter = {
  headline: "Drew's Substack",
  subhead: "Free resources for students in tech, plus a weekly email on what's worth knowing in AI.",
  byline: "Drew · CS @ University of Oregon · SWE at PayPal",
  // Count-free on purpose. Add a number here once it flatters you (~500+);
  // below that, a real number reads worse than no number.
  subscriberCount: "Free, one email a week, unsubscribe anytime.",
  // Pulled from the Substack RSS feed; see lib/substack.server.ts.
  latestIssueLabel: "Latest issue",
  latestIssueCta: "Read it →",
  // A button to the Substack subscribe page; see components/SubscribeForm.tsx.
  form: {
    button: "Join free on Substack →",
    note: "Opens Substack in a new tab. Just your email.",
  },
  whyLabel: "// why this exists",
  // TODO: replace with real copy
  whyParagraphs: [
    "Most AI newsletters are either link dumps or hype. I wanted something in between: what happened this week, what's actually worth trying, and what I think about it.",
    "I read a lot of this stuff anyway. I'm a CS junior working as a software engineer at PayPal, and I spend most weekends building things at hackathons. Writing it down forces me to have an actual opinion instead of just bookmarking another launch post.",
    "So every week you get three things: the news that mattered, a couple of tools I've actually opened, and a short take on where it's going. If something is overhyped, I'll say so.",
    "It takes about four minutes to read. That's the whole pitch.",
  ],
  faq: [
    {
      // TODO: confirm answers
      q: "Is this free?",
      a: "Yes, completely. No paid tier, no paywalled archive.",
    },
    {
      q: "How often do you send it?",
      a: "Once a week. One email, same day each week, nothing in between.",
    },
    {
      q: "What if I'm not deep into AI?",
      a: "That's fine. I write for people who want to keep up without reading twenty newsletters, and I explain things rather than assuming you already follow every launch.",
    },
    {
      q: "Can I unsubscribe anytime?",
      a: "Anytime, one click at the bottom of any issue. No hard feelings.",
    },
  ],
};

export const partnerships = {
  eyebrow: "media kit",
  headline: "Partner with Drew",
  // TODO: finalize
  subhead:
    "I make short-form video and write a weekly newsletter about AI tools and news. The audience is mostly engineers, students, and early-career technical people who try new tools first.",
  // Instagram figures from the professional dashboard, LinkedIn from the
  // aggregate analytics export. Refresh both before pitching; the window label
  // lives on each block.
  profile: {
    categories: ["AI & Tech", "Developer Tools", "Education"],
    totalFollowersLabel: "Total followers",
    // Instagram 7,753 + LinkedIn 3,399.
    totalFollowers: "11,152",
    platforms: [
      { icon: "instagram", label: "Instagram", value: "7,753" },
      { icon: "linkedin", label: "LinkedIn", value: "3,399" },
    ],
    ctaLabel: "View media kit →",
    aboutLabel: "About me",
    about:
      "I'm Drew, a CS student at the University of Oregon and a software engineer at PayPal. I make short-form video about AI tools and write Drew's Substack, a weekly newsletter for people who build with this stuff rather than just read about it.",
  },

  // Drop logo files in public/brands/ and point `logo` at them.
  // With logo: null the name renders as a text tile instead.
  brandsLabel: "Brand partners",
  brands: [
    { name: "Higgsfield AI", logo: "/brands/higgsfield.png" as string | null },
    { name: "Devmaxx", logo: "/brands/devmaxx.png" as string | null },
    { name: "Jobright", logo: "/brands/jobright.jpeg" as string | null },
    { name: "Fish Audio", logo: "/brands/fish-audio.jpeg" as string | null },
    { name: "AWS", logo: "/brands/aws.svg" as string | null },
    { name: "MoonPay", logo: "/brands/moonpay.svg" as string | null },
  ],

  platformStats: [
    {
      name: "Instagram",
      icon: "instagram",
      handle: "@drewisliving",
      note: "Last 30 days",
      metrics: [
        { label: "Followers", value: "7,753" },
        { label: "Views", value: "366,670" },
        { label: "Viewers", value: "218,223" },
        { label: "Interactions", value: "34,929" },
        { label: "Accounts engaged", value: "23,185" },
        { label: "Profile activity", value: "1,824" },
        { label: "Profile visits", value: "1,759" },
        { label: "External link taps", value: "65" },
      ],
    },
    {
      name: "LinkedIn",
      icon: "linkedin",
      handle: "drewmanley",
      note: "Last 90 days · to 3 Sep 2026",
      metrics: [
        { label: "Followers", value: "3,399" },
        { label: "Impressions", value: "319,865" },
        { label: "Members reached", value: "152,387" },
        { label: "Out-of-network reach", value: "92%" },
      ],
    },
  ],

  // LinkedIn breakdown from the analytics export, Instagram from the
  // Insights > Audience tab. Both windows: 21 Jul - 17 Aug 2026.
  demographics: {
    label: "Audience demographics",
    note: "LinkedIn + Instagram · 21 Jul – 17 Aug 2026",
    groups: [
      {
        label: "Age (Instagram)",
        items: [
          { name: "18-24", percent: 45.6, display: "45.6%" },
          { name: "25-34", percent: 41.5, display: "41.5%" },
          { name: "35-44", percent: 6.8, display: "6.8%" },
          { name: "45-54", percent: 3.1, display: "3.1%" },
          { name: "65+", percent: 1.3, display: "1.3%" },
          { name: "55-64", percent: 1.0, display: "1.0%" },
        ],
      },
      {
        label: "Country (Instagram)",
        items: [
          { name: "United States", percent: 40.0, display: "40.0%" },
          { name: "India", percent: 23.4, display: "23.4%" },
          { name: "Canada", percent: 4.6, display: "4.6%" },
          { name: "United Kingdom", percent: 2.9, display: "2.9%" },
          { name: "Pakistan", percent: 1.6, display: "1.6%" },
        ],
      },
      {
        label: "Gender (Instagram)",
        items: [
          { name: "Men", percent: 81.1, display: "81.1%" },
          { name: "Women", percent: 18.9, display: "18.9%" },
        ],
      },
      {
        label: "Location (LinkedIn)",
        items: [
          { name: "San Francisco Bay Area", percent: 24, display: "24%" },
          { name: "Greater Eugene-Springfield", percent: 12, display: "12%" },
          { name: "Portland, Oregon Metro", percent: 9, display: "9%" },
          { name: "New York City Metro", percent: 5, display: "5%" },
          { name: "Los Angeles Metro", percent: 4, display: "4%" },
          { name: "Austin, Texas Metro", percent: 4, display: "4%" },
        ],
      },
      {
        label: "Seniority (LinkedIn)",
        items: [
          { name: "Entry", percent: 32, display: "32%" },
          { name: "Senior", percent: 24, display: "24%" },
          { name: "Training", percent: 9, display: "9%" },
          { name: "Director", percent: 4, display: "4%" },
          { name: "Owner", percent: 4, display: "4%" },
          { name: "Manager", percent: 3, display: "3%" },
        ],
      },
      {
        label: "Industry (LinkedIn)",
        items: [
          { name: "Software Development", percent: 19, display: "19%" },
          { name: "Technology & Internet", percent: 10, display: "10%" },
          { name: "Financial Services", percent: 6, display: "6%" },
          { name: "IT Services & Consulting", percent: 6, display: "6%" },
          { name: "Higher Education", percent: 5, display: "5%" },
          { name: "Business Consulting", percent: 5, display: "5%" },
        ],
      },
      {
        label: "Company (LinkedIn)",
        items: [
          { name: "Zendesk", percent: 8, display: "8%" },
          { name: "PayPal", percent: 6, display: "6%" },
          { name: "University of Oregon", percent: 2, display: "2%" },
          { name: "Deloitte", percent: 0.5, display: "<1%" },
          { name: "Apple", percent: 0.5, display: "<1%" },
          { name: "Amazon", percent: 0.5, display: "<1%" },
        ],
      },
    ],
  },

  // TODO: edit to match what you actually sell
  offerings: [
    {
      icon: "video",
      title: "Sponsored video package",
      body: "A dedicated reel on Instagram, scripted and edited by me. Story-driven, built for the feed rather than read like an ad.",
    },
    {
      icon: "link",
      title: "Link in bio placement",
      body: "Your link in my Instagram and LinkedIn bios for one full week.",
    },
    {
      icon: "megaphone",
      title: "Paid ad usage",
      body: "Meta whitelisting. Run my content as paid ads from your brand's own account.",
    },
    {
      icon: "bolt",
      title: "Automated DM integration",
      body: "A ManyChat flow on Instagram that sends commenters straight to your product, landing page, or offer.",
    },
    {
      icon: "mail",
      title: "Newsletter feature",
      body: "A dedicated feature in Drew's Substack, sent weekly to a tech-savvy audience with high open rates.",
    },
    {
      icon: "file",
      title: "Raw video file",
      body: "Full usage rights to the raw footage and final cut, to repurpose across your own channels and ads.",
    },
  ],
  reasonsLabel: "Why brands work with me",
  // TODO: confirm — the numeric claims must match the stats above
  reasons: [
    "366K views and 218K viewers on Instagram in the last 30 days.",
    "Audience concentrated in the SF Bay Area, Portland, and NYC. 19% work in software development.",
    "I only take partnerships for products I'd use myself.",
    "Scripting, filming, and editing handled end to end.",
    "Trusted by teams like Higgsfield AI, Devmaxx, Jobright, and Fish Audio.",
    "Clear reporting on reach, engagement, and clicks after every campaign, straight from platform analytics.",
  ],
  faqLabel: "Questions brands ask",
  // TODO: confirm rates, turnaround, and exclusivity terms before sending to anyone
  faq: [
    {
      q: "What does a partnership cost?",
      a: "It depends on the deliverables and usage rights. Send me what you have in mind and I'll come back with a flat rate. No retainers, no hidden fees.",
    },
    {
      q: "How long does turnaround take?",
      a: "Usually under a week from approved brief to delivered video. Rush timelines are possible if you tell me up front.",
    },
    {
      q: "Do I get approval before it goes live?",
      a: "Yes. You see the script before I film and the cut before it posts. One round of revisions is included.",
    },
    {
      q: "Will you promote anything?",
      a: "No. I only take partnerships for products I'd actually use, because a recommendation my audience doesn't trust isn't worth anything to either of us.",
    },
  ],
  closing: {
    headline: "Let's work together",
    body: "Send me a note with what you're building and what you have in mind. I reply to everything.",
    email: "drewmanley16@gmail.com",
  },
};

export const mediaKit = {
  eyebrow: "media kit",
  headline:
    "AI, CS, and tech-career content for students and early-career engineers.",
  subhead:
    "I run @drewisliving, where I make short-form videos about AI, CS, software engineering, tech careers, recruiting, and student opportunities. The account is at 7.7K+ followers and did over 366K views in the last 30 days.",
  updatedLabel: "Updated December 2026",
  primaryCta: "Email Drew",
  secondaryCta: "Partnership options",
  snapshotLabel: "Snapshot",
  snapshot: [
    { label: "Instagram followers", value: "7.7K+" },
    { label: "LinkedIn impressions", value: "319,865" },
    { label: "30-day views", value: "366,670" },
    { label: "30-day interactions", value: "34,929" },
    { label: "Accounts engaged", value: "23,185" },
    { label: "External link taps", value: "65" },
  ],
  audienceLabel: "Audience",
  audienceIntro:
    "The audience is made up of students, early-career engineers, AI builders, and technical job seekers who are actively trying tools, applying to roles, and building projects.",
  audienceHighlights: [
    "87.1% of Instagram followers are 18-34.",
    "40.0% United States and 23.4% India on Instagram.",
    "LinkedIn audience clusters in the SF Bay Area, Eugene/Portland, NYC, LA, and Austin.",
    "Top LinkedIn industry is software development, followed by technology and internet.",
  ],
  sponsorFitLabel: "Best-fit sponsors",
  sponsorFit: [
    "AI developer tools",
    "Coding platforms",
    "Interview prep and career platforms",
    "Developer infrastructure and APIs",
    "Student productivity and education tools",
    "AI hardware and wearables",
  ],
  contentProofLabel: "Recent content proof",
  contentProof: [
    {
      title: "SWE prep resource Reel",
      metric: "168K views",
      videoSrc: null as string | null,
      posterSrc: null as string | null,
      href: null as string | null,
      detail:
        "A direct student pain-point hook tied to a practical resource people could comment for.",
    },
    {
      title: "Student career advice Reel",
      metric: "114K views",
      videoSrc: null as string | null,
      posterSrc: null as string | null,
      href: null as string | null,
      detail:
        "Advice-first format that translated a recruiting problem into a simple next step.",
    },
    {
      title: "Technical interview Reel",
      metric: "67.4K views",
      videoSrc: null as string | null,
      posterSrc: null as string | null,
      href: null as string | null,
      detail:
        "Interview prep framed around what candidates should do differently right now.",
    },
    {
      title: "Internship recruiting Reel",
      metric: "40.7K views",
      videoSrc: null as string | null,
      posterSrc: null as string | null,
      href: null as string | null,
      detail:
        "Timely internship-season content built for saves, shares, and comments.",
    },
  ],
  formatsLabel: "Partnership formats",
  processLabel: "Working process",
  process: [
    "Brief alignment and campaign goal",
    "Script approval before filming",
    "Filming and editing by Drew",
    "One revision round before posting",
    "Post-campaign analytics report",
  ],
  ratesNote:
    "Campaigns are quoted based on deliverables, timeline, usage rights, exclusivity, revision expectations, and reporting needs.",
  contactLabel: "Contact",
  contactHeadline: "Want to put your product in front of technical students?",
  contactBody:
    "Send over what you're building, the campaign window, target deliverables, usage needs, and whether there is creator budget available. I'll reply with a scoped partnership option.",
};

/**
 * Wording for the email gate. Its own export so the client components that
 * render the gate import only this, not `resources` with all its gated
 * content (a client import ships the whole object to the browser).
 */
export const resourceGate = {
  label: "// free on substack",
  heading: "Get it free on my Substack",
  // {noun} is filled from each item's `noun` field.
  support:
    "The full {noun} lives on my Substack. Subscribe free with just your email and it opens right there. You'll also get my weekly email on what's worth knowing in AI. Unsubscribe anytime.",
  button: "Get the {noun} →",
  newTabNote: "Opens Substack in a new tab.",
};

/**
 * The resources. Each /resources/<slug> page is an open preview built from
 * this data; the full version is the Substack post at /p/<slug> (same slug).
 * `urlEnv` on links is legacy from the old email gate and no longer read.
 */
export const resources = {
  headline: "Resources",
  subhead:
    "Everything I've put together, free. Preview any of them here, then read the full version on my Substack.",
  indexLabel: "Available now",
  // The preview card on each /resources/<slug> page.
  preview: {
    label: "// preview",
    heading: "What's inside",
    button: "Read the full {noun} on Substack →",
    note: "Free. Opens Substack in a new tab.",
  },
  backLabel: "← All resources",
  // Every item carries a `links` array. One link renders as a single button;
  // several render as a list, which is how one card can hold a whole guide.
  items: [
    {
      slug: "behavioral-interview-prep",
      icon: "story",
      title: "Behavioral interview prep doc",
      eyebrow: "Every question type, how to answer, and how to build a story bank",
      noun: "prep doc",
      blurb:
        "The 8 kinds of behavioral questions with real examples of each, how to structure an answer the way interviewers score it, and a story bank template so you're ready for anything.",
      format: "Full guide",
      links: [],
      guide: {
        intro:
          "Behavioral rounds decide more offers than people think. The technical round gets you to the table; this one decides whether a team wants to work with you. The good news: there are only about eight kinds of questions, and with six to eight solid stories ready you can answer almost any of them. Here's the whole system.",
        method: {
          title: "How to answer: STAR, weighted the way it's scored",
          steps: [
            {
              label: "Situation · 10%",
              body: "One or two sentences of context: the team, the project, the stakes. Skip the backstory.",
            },
            {
              label: "Task · 10%",
              body: "What you specifically owned. Not the team's goal, yours.",
            },
            {
              label: "Action · 60%",
              body: "Most of the answer. What you did, step by step, and why. Say \"I\", not \"we\", and include one moment where you weighed options and chose.",
            },
            {
              label: "Result · 20%",
              body: "What happened, with a number if you have one. Then one line on what you learned or would do differently.",
            },
          ],
          tip: "Aim for about two minutes per answer. If they want more they'll ask, and the follow-ups are where good answers become great ones.",
        },
        categories: [
          {
            title: "Teamwork and collaboration",
            testing: "Can people work with you when things are smooth and when they aren't?",
            questions: [
              "Tell me about a time you worked on a team to deliver something hard.",
              "Describe a time a teammate wasn't pulling their weight. What did you do?",
              "Tell me about a time you helped someone else succeed.",
              "How do you work with people whose style is very different from yours?",
            ],
            tip: "Give the team credit, but make your own part unmistakable.",
          },
          {
            title: "Conflict and disagreement",
            testing: "Can you disagree without damaging the relationship, and commit once a call is made?",
            questions: [
              "Tell me about a time you disagreed with a teammate or manager.",
              "Describe a conflict on a team and how it got resolved.",
              "Tell me about a time you pushed back on a decision.",
              "Tell me about a time you worked with someone difficult.",
            ],
            tip: "Never make the other person the villain. Show you understood their side, used evidence, and kept a working relationship.",
          },
          {
            title: "Failure and mistakes",
            testing: "Are you self-aware, and do you actually learn?",
            questions: [
              "Tell me about a time you failed.",
              "Describe a mistake you made and how you handled it.",
              "Tell me about a project that didn't go as planned.",
              "What's a piece of feedback that was hard to hear?",
            ],
            tip: "Pick a real failure with real consequences, own it completely, and spend most of the answer on what you changed afterward. A fake failure is worse than no answer.",
          },
          {
            title: "Leadership and initiative",
            testing: "Do you step up without being asked?",
            questions: [
              "Tell me about a time you took the lead on something.",
              "Describe a time you went beyond what was asked of you.",
              "Tell me about something you started from scratch.",
              "Tell me about a time you influenced people without having authority.",
            ],
            tip: "Leadership doesn't need a title. Running a hackathon team, fixing a broken process, or mentoring a classmate all count.",
          },
          {
            title: "Problem solving and ambiguity",
            testing: "How do you think when there's no clear answer?",
            questions: [
              "Tell me about a time you solved a hard problem.",
              "Describe a time the requirements were unclear. What did you do?",
              "Tell me about a decision you made without all the information.",
              "Walk me through the hardest bug you've fixed.",
            ],
            tip: "Narrate your reasoning: what you tried first, why it didn't work, and what made you change course.",
          },
          {
            title: "Pressure, deadlines and priorities",
            testing: "Can you deliver when time is short and everything feels urgent?",
            questions: [
              "Tell me about a time you had a tight deadline.",
              "Describe a time you had too much on your plate. How did you prioritize?",
              "Tell me about a time you had to cut scope.",
              "How do you handle stress?",
            ],
            tip: "Say the tradeoff out loud: what you dropped, why, and who you told.",
          },
          {
            title: "Learning and growth",
            testing: "How fast do you get up to speed on things you don't know?",
            questions: [
              "Tell me about a time you had to learn something quickly.",
              "What's something you taught yourself recently?",
              "Tell me about a time you were outside your comfort zone.",
              "How do you keep up with new technology?",
            ],
            tip: "Name the actual steps. \"I read the docs, built a tiny version, then asked a senior engineer to review it\" beats \"I'm a fast learner\".",
          },
          {
            title: "Motivation and fit",
            testing: "Why this company and this role, and will you stay engaged?",
            questions: [
              "Tell me about yourself.",
              "Why do you want to work here?",
              "Why this role?",
              "What are you most proud of?",
              "Where do you see yourself in a few years?",
            ],
            tip: "Research the company properly, then connect one thing they actually build to one thing you've actually done.",
          },
        ],
        storyBank: {
          title: "Build your story bank",
          intro:
            "A story bank is a short list of your best experiences, written down once and reused everywhere. One good story can answer five different questions depending on which part you emphasize. Build it before recruiting season and add to it after every project.",
          fields: [
            { label: "Name", body: "A short title you'll remember under pressure, like \"the broken deploy\"." },
            { label: "Situation and task", body: "Two sentences of context and what you owned." },
            { label: "Actions", body: "Three to five bullets: what you did and the key decision." },
            { label: "Result", body: "The outcome, with a number if you can: users, time saved, accuracy, placement." },
            { label: "Lesson", body: "One line on what it taught you or what you'd do differently." },
            { label: "Fits", body: "Which question types it can answer: conflict, failure, leadership, and so on." },
          ],
          storiesLabel: "Stories to have ready (aim for 6 to 8)",
          stories: [
            "A project you're proud of and can go deep on technically",
            "A time you disagreed with someone and worked it out",
            "A real failure or mistake, and what you changed after",
            "A time you led or started something without being asked",
            "A time you learned something new fast",
            "A tight deadline where you had to prioritize or cut scope",
            "A time you helped a teammate or someone else succeed",
            "A time you dealt with ambiguity or unclear requirements",
          ],
          coverage:
            "Then make a quick grid: stories down the side, the eight question types across the top. Every column needs at least two stories, so you never tell the same one twice in an interview loop. Interviewing at Amazon? Build the same grid against their Leadership Principles, since every question maps to one.",
          template: {
            title: "Story bank template",
            body: [
              "STORY: [short name]",
              "FITS: [conflict / failure / leadership / ambiguity / ...]",
              "",
              "Situation: [team, project, stakes in 1-2 sentences]",
              "Task: [what you specifically owned]",
              "Actions:",
              "  - [what you did first]",
              "  - [the decision you made, and the option you didn't pick]",
              "  - [what you did next]",
              "Result: [outcome, with a number]",
              "Lesson: [one line]",
            ],
          },
          example: {
            title: "Example, filled in",
            body: [
              "STORY: The hackathon pivot",
              "FITS: ambiguity, pressure, leadership, teamwork",
              "",
              "Situation: 24-hour hackathon, team of four. Twelve hours in, the API our whole idea depended on started rate-limiting us.",
              "Task: I owned the backend, so finding a way forward was on me.",
              "Actions:",
              "  - Called a 10-minute huddle instead of everyone debugging alone",
              "  - Laid out two options: cache aggressively, or switch to an open dataset",
              "  - Prototyped the cache in 45 minutes to test it before committing",
              "  - Moved frontend work around so nobody sat idle while I rebuilt",
              "Result: Shipped a working demo on time and placed top 5 of 40 teams.",
              "Lesson: I check rate limits before picking an API now, not after.",
            ],
          },
        },
        mistakes: {
          title: "Mistakes that sink good stories",
          items: [
            "Saying \"we\" the whole time. They're hiring you, so say what you did.",
            "Rambling through context. If the setup takes more than 30 seconds, cut it.",
            "No result. Every story needs an ending, even if it's \"it failed, and here's what I learned\".",
            "Fake weaknesses and fake failures. Interviewers hear \"I'm a perfectionist\" every day.",
            "Badmouthing a teammate, manager or school.",
            "Memorizing a script. Know your bullets, not your sentences, so it sounds like you.",
          ],
        },
        askThem: {
          title: "Questions to ask them at the end",
          items: [
            "What does a great first 90 days look like for someone in this role?",
            "What's the team working on right now that you're most excited about?",
            "How does the team give feedback, and how often?",
            "What separates interns who get return offers from those who don't?",
            "What's the hardest part of working here?",
          ],
        },
      },
    },
    {
      slug: "top-ai-research-papers",
      icon: "paper",
      title: "12 AI research papers worth reading",
      eyebrow: "The papers behind the tools everyone uses now",
      noun: "reading list",
      blurb:
        "From ResNet and the transformer to RAG, LoRA and diffusion: the papers that explain how today's AI actually works, each with a one-line summary of why it matters.",
      format: "12 papers",
      links: [
        {
          label: "Attention Is All You Need (2017)",
          note: "Introduced the transformer, the architecture behind GPT, Claude and Gemini. If you read one paper, read this one.",
          urlEnv: "PAPER_ATTENTION",
        },
        {
          label: "Deep Residual Learning, aka ResNet (2015)",
          note: "Skip connections let networks go hundreds of layers deep. The trick lives inside almost every modern model, transformers included.",
          urlEnv: "PAPER_RESNET",
        },
        {
          label: "Language Models are Few-Shot Learners, aka GPT-3 (2020)",
          note: "Showed that a big enough model can pick up new tasks from a few examples in the prompt, no retraining needed.",
          urlEnv: "PAPER_GPT3",
        },
        {
          label: "Scaling Laws for Neural Language Models (2020)",
          note: "Why labs kept making models bigger: performance improves predictably with more compute, data and parameters.",
          urlEnv: "PAPER_SCALING_LAWS",
        },
        {
          label: "Training Compute-Optimal LLMs, aka Chinchilla (2022)",
          note: "The correction: most models were undertrained, and for the same budget more data beats more parameters.",
          urlEnv: "PAPER_CHINCHILLA",
        },
        {
          label: "Training language models to follow instructions, aka InstructGPT (2022)",
          note: "How RLHF turned a raw text predictor into an assistant that follows instructions. The recipe behind ChatGPT.",
          urlEnv: "PAPER_INSTRUCTGPT",
        },
        {
          label: "Constitutional AI (2022)",
          note: "Anthropic's method for training a helpful, harmless model using a written set of principles and AI feedback.",
          urlEnv: "PAPER_CONSTITUTIONAL_AI",
        },
        {
          label: "Chain-of-Thought Prompting (2022)",
          note: "Asking a model to reason step by step makes it far better at math and logic. The seed of today's reasoning models.",
          urlEnv: "PAPER_CHAIN_OF_THOUGHT",
        },
        {
          label: "ReAct: Reasoning and Acting (2022)",
          note: "Models that alternate between thinking and using tools. The basic loop behind most AI agents.",
          urlEnv: "PAPER_REACT",
        },
        {
          label: "Retrieval-Augmented Generation, aka RAG (2020)",
          note: "Give a model a search step over your own documents so it answers from facts instead of memory.",
          urlEnv: "PAPER_RAG",
        },
        {
          label: "LoRA: Low-Rank Adaptation (2021)",
          note: "Fine-tune a huge model by training a tiny set of extra weights. The reason you can customize models on one GPU.",
          urlEnv: "PAPER_LORA",
        },
        {
          label: "Denoising Diffusion Probabilistic Models (2020)",
          note: "The paper that made diffusion work, the approach behind most image generators.",
          urlEnv: "PAPER_DDPM",
        },
      ],
    },
    {
      slug: "top-ml-projects",
      icon: "code",
      title: "Top open-source ML projects",
      eyebrow: "The repos I'd study to see how AI is really built",
      noun: "list",
      blurb:
        "Ten open-source projects to read, run and learn from, from Karpathy's tiny teaching repos to the engines that serve real models in production.",
      format: "10 repos",
      links: [
        {
          label: "micrograd (Karpathy)",
          note: "A tiny autograd engine in about 100 lines. The clearest way to understand backpropagation.",
          urlEnv: "REPO_MICROGRAD",
        },
        {
          label: "nanoGPT (Karpathy)",
          note: "The simplest codebase for training a GPT. Read it, then train a small one yourself.",
          urlEnv: "REPO_NANOGPT",
        },
        {
          label: "nanochat (Karpathy)",
          note: "\"The best ChatGPT that $100 can buy\": the full pipeline from tokenizer to training to a chat UI, in one small repo.",
          urlEnv: "REPO_NANOCHAT",
        },
        {
          label: "Annotated deep learning paper implementations (labml.ai)",
          note: "60+ famous papers implemented in PyTorch with side-by-side notes. Pairs perfectly with the research papers list.",
          urlEnv: "REPO_ANNOTATED_PAPERS",
        },
        {
          label: "Hugging Face Transformers",
          note: "The standard library for using and fine-tuning pretrained models. You'll touch it in almost every ML project.",
          urlEnv: "REPO_TRANSFORMERS",
        },
        {
          label: "llama.cpp",
          note: "LLM inference in plain C/C++ that runs on a laptop. Great for learning how inference and quantization work.",
          urlEnv: "REPO_LLAMA_CPP",
        },
        {
          label: "vLLM",
          note: "A high-throughput engine for serving LLMs. Study it to see how production systems handle many users at once.",
          urlEnv: "REPO_VLLM",
        },
        {
          label: "Whisper (OpenAI)",
          note: "Open speech recognition that's easy to build on. Perfect for transcription and voice projects.",
          urlEnv: "REPO_WHISPER",
        },
        {
          label: "Ultralytics YOLO",
          note: "Real-time object detection you can train on your own images in an afternoon.",
          urlEnv: "REPO_ULTRALYTICS",
        },
        {
          label: "Segment Anything (Meta)",
          note: "Cut out any object in an image from a click or a box. A great base for computer vision projects.",
          urlEnv: "REPO_SEGMENT_ANYTHING",
        },
      ],
    },
    {
      slug: "free-ai-courses",
      icon: "cap",
      title: "Free AI courses from top universities",
      eyebrow: "Stanford, MIT and the best free lectures online",
      noun: "course list",
      blurb:
        "Seven free courses that go deeper than tutorials: Stanford's ML, vision and NLP classes, MIT's deep learning bootcamp, and Karpathy's Zero to Hero.",
      format: "7 courses",
      links: [
        {
          label: "Neural Networks: Zero to Hero (Karpathy)",
          note: "Build neural nets from scratch in code, ending with your own GPT. The best hands-on series out there.",
          urlEnv: "COURSE_ZERO_TO_HERO",
        },
        {
          label: "3Blue1Brown, Neural Networks",
          note: "Visual intuition for how networks learn, backprop and transformers. Watch this before anything math-heavy.",
          urlEnv: "COURSE_3B1B_NEURAL_NETWORKS",
        },
        {
          label: "Stanford CS229, Machine Learning",
          note: "The classic ML course. Heavier on math, and worth it if you want to really understand the models.",
          urlEnv: "COURSE_CS229",
        },
        {
          label: "Stanford CS231n, Deep Learning for Computer Vision",
          note: "CNNs, training tricks and vision models, with some of the best assignments in any course.",
          urlEnv: "COURSE_CS231N",
        },
        {
          label: "Stanford CS224N, NLP with Deep Learning",
          note: "From word vectors to transformers and LLMs. The go-to course for language models.",
          urlEnv: "COURSE_CS224N",
        },
        {
          label: "MIT 6.S191, Introduction to Deep Learning",
          note: "A fast, modern bootcamp with lectures and labs, refreshed every year.",
          urlEnv: "COURSE_MIT_6S191",
        },
        {
          label: "Hugging Face LLM Course",
          note: "Practical and free: use, fine-tune and share models with the Hugging Face ecosystem.",
          urlEnv: "COURSE_HF_LLM",
        },
      ],
    },
    {
      slug: "datasets-for-projects",
      icon: "database",
      title: "Where to find datasets for projects",
      eyebrow: "The first places I look when a project needs data",
      noun: "list",
      blurb:
        "Seven places to find real data for your next project, from Kaggle and Hugging Face to government and economic data with free APIs.",
      format: "7 sources",
      links: [
        {
          label: "Kaggle Datasets",
          note: "A huge library of datasets, each with notebooks showing how others used it. The best place to start.",
          urlEnv: "DATA_KAGGLE",
        },
        {
          label: "Hugging Face Datasets",
          note: "Text, image and audio datasets you can load in one line. The go-to for ML and LLM projects.",
          urlEnv: "DATA_HUGGING_FACE",
        },
        {
          label: "UCI Machine Learning Repository",
          note: "Classic, clean datasets that are perfect for your first models.",
          urlEnv: "DATA_UCI",
        },
        {
          label: "Google Dataset Search",
          note: "A search engine just for datasets, across the whole web.",
          urlEnv: "DATA_GOOGLE_SEARCH",
        },
        {
          label: "Data.gov",
          note: "US government open data: transportation, health, climate, education and more.",
          urlEnv: "DATA_GOV",
        },
        {
          label: "FRED (St. Louis Fed)",
          note: "Economic data like inflation, interest rates and unemployment, with a free API. Great for econ projects.",
          urlEnv: "DATA_FRED",
        },
        {
          label: "Awesome Public Datasets",
          note: "A big curated list of public datasets, organized by topic.",
          urlEnv: "DATA_AWESOME_PUBLIC",
        },
      ],
    },
    {
      slug: "favorite-job-boards",
      icon: "checklist",
      title: "My favorite job boards",
      eyebrow: "Where I actually look for internships and jobs",
      noun: "list",
      blurb:
        "The three job boards I check first: campus recruiting, AI-matched roles, and a running list of new internship postings.",
      format: "3 links",
      links: [
        {
          label: "Handshake",
          note: "Campus recruiting. Employers here are hiring students from your school specifically.",
          urlEnv: "RESOURCE_URL_HANDSHAKE",
        },
        {
          label: "Jobright.ai",
          note: "AI job matching that ranks openings against your resume.",
          urlEnv: "RESOURCE_URL_JOBRIGHT",
        },
        {
          label: "Intern List",
          note: "A constantly updated list of new internship postings across tech.",
          urlEnv: "RESOURCE_URL_INTERN_LIST",
        },
      ],
    },
    {
      slug: "learn-ml-in-a-week",
      icon: "lecture",
      title: "Learn ML in a week",
      eyebrow: "How I would learn machine learning in a week",
      noun: "guide",
      blurb:
        "Foundations, then practical exercises, then building a real model, in that order. Plus Microsoft's beginner curriculum for hands-on projects.",
      format: "4 links",
      links: [
        {
          label: "Andrew Ng, Machine Learning Specialization",
          note: "Start here. The foundations: regression, classification, and how models actually learn.",
          urlEnv: "RESOURCE_URL_ANDREW_NG_ML",
        },
        {
          label: "Google Machine Learning Crash Course",
          note: "Practical exercises to turn the theory into something you can run.",
          urlEnv: "RESOURCE_URL_GOOGLE_ML_CRASH_COURSE",
        },
        {
          label: "fast.ai, Practical Deep Learning for Coders",
          note: "Build a real model, top down, with working code from the first lesson.",
          urlEnv: "RESOURCE_URL_FAST_AI",
        },
        {
          label: "ML-For-Beginners",
          note: "Microsoft's beginner ML curriculum with hands-on lessons and projects in Python and scikit-learn, starting with regression and classification.",
          urlEnv: "RESOURCE_URL_ML_FOR_BEGINNERS",
        },
      ],
    },
    {
      slug: "projects-by-major",
      icon: "tracks",
      title: "Projects by major",
      eyebrow: "What to build based on what you're studying",
      noun: "project list",
      blurb:
        "Three projects each for econ, AI, CS, data science, and security, with a one-line pitch and the tech stack to build it with.",
      format: "15 projects",
      links: [],
      tracks: {
        intro:
          "The best project is one that sounds like your major. A recruiter reading an econ resume wants to see data and markets; a security team wants to see you've broken something on purpose. Pick the one that excites you most and ship it end to end.",
        items: [
          {
            major: "Economics",
            projects: [
              {
                title: "Recession probability dashboard",
                pitch:
                  "Pull the yield curve, unemployment, and jobless claims from FRED, fit a probit model, and chart the odds of a recession over the next 12 months, updated weekly.",
                stack: "Python, pandas, statsmodels, FRED API, Streamlit",
              },
              {
                title: "Fed speech sentiment tracker",
                pitch:
                  "Score every FOMC statement and Fed speech as hawkish or dovish with an LLM, then test whether the score moves 2-year Treasury yields on release day.",
                stack: "Python, BeautifulSoup, Claude or OpenAI API, pandas, Plotly",
              },
              {
                title: "Rent vs buy calculator for real cities",
                pitch:
                  "Use Zillow and Census data to show, city by city, how many years it takes for buying to beat renting, with sliders for mortgage rates and appreciation.",
                stack: "Next.js, TypeScript, Postgres, Zillow Research data, Recharts",
              },
            ],
          },
          {
            major: "AI",
            projects: [
              {
                title: "Chat with your syllabus",
                pitch:
                  "Upload course PDFs and lecture notes, then ask questions and get answers that cite the exact page they came from. Grade it with an eval set of real exam questions.",
                stack: "Next.js, Vercel AI SDK, Claude or OpenAI, Postgres with pgvector",
              },
              {
                title: "Agent that applies to internships",
                pitch:
                  "An agent that reads a job posting, tailors your resume bullets to it, drafts the cover note, and fills the form, pausing for your approval before submitting.",
                stack: "Python or TypeScript, Claude tool calling, Playwright, SQLite",
              },
              {
                title: "Fine-tuned small model vs a frontier model",
                pitch:
                  "Fine-tune a small open model on one narrow task (like classifying support tickets), then publish a cost, speed, and accuracy comparison against a frontier API.",
                stack: "Python, Hugging Face Transformers, LoRA, Modal or Colab, Weights & Biases",
              },
            ],
          },
          {
            major: "Computer Science",
            projects: [
              {
                title: "Build your own key-value database",
                pitch:
                  "A persistent key-value store with a write-ahead log, crash recovery, and a TCP server that speaks the Redis protocol, so real Redis clients can talk to it.",
                stack: "Go or Rust, TCP sockets, benchmarks with redis-benchmark",
              },
              {
                title: "Real-time collaborative editor",
                pitch:
                  "Google Docs-style editing where several people type in the same doc at once without overwriting each other, using CRDTs to merge changes.",
                stack: "TypeScript, Yjs, WebSockets, Next.js, Redis",
              },
              {
                title: "Mini container runtime",
                pitch:
                  "Run a process in its own isolated filesystem, process tree, and network using Linux namespaces and cgroups. A small Docker you actually understand.",
                stack: "Go or C, Linux namespaces, cgroups, chroot",
              },
            ],
          },
          {
            major: "Data Science",
            projects: [
              {
                title: "Spotify listening habits analysis",
                pitch:
                  "Request your full Spotify data export, cluster your listening into moods by time of day and season, and build a model that predicts what you'll skip.",
                stack: "Python, pandas, scikit-learn, Spotify Web API, Plotly",
              },
              {
                title: "NYC rideshare demand forecaster",
                pitch:
                  "Forecast hourly pickups by neighborhood from the public NYC taxi and rideshare trip data, factoring in weather and holidays, and map the predictions.",
                stack: "Python, DuckDB, LightGBM, Prophet, Kepler.gl or Streamlit",
              },
              {
                title: "A/B test analyzer",
                pitch:
                  "Upload experiment results and get the lift, confidence interval, required sample size, and a plain-English verdict, with both frequentist and Bayesian views.",
                stack: "Python, SciPy, PyMC, FastAPI, Next.js",
              },
            ],
          },
          {
            major: "Security",
            projects: [
              {
                title: "Home network intrusion detector",
                pitch:
                  "Capture traffic on your own network, learn what normal looks like, and flag anomalies like port scans or a device phoning home somewhere new.",
                stack: "Python, Scapy, Zeek, scikit-learn (Isolation Forest), Grafana",
              },
              {
                title: "Phishing URL classifier extension",
                pitch:
                  "A browser extension that scores links before you click, using URL features, domain age, and certificate data, and explains why it flagged each one.",
                stack: "JavaScript, Chrome Extensions API, Python, XGBoost, FastAPI",
              },
              {
                title: "Vulnerable app plus the writeup",
                pitch:
                  "Build a small web app with deliberate SQL injection, XSS, and broken auth, exploit each one, then patch it and publish the before and after as a writeup.",
                stack: "Node.js, Express, SQLite, Burp Suite, OWASP ZAP",
              },
            ],
          },
        ],
      },
    },
    {
      slug: "premier-league-projects",
      icon: "pitch",
      title: "Premier League coding projects",
      eyebrow: "5 resume-worthy projects for football fans",
      noun: "project list",
      blurb:
        "The three from the video plus two more, each written out with what to build, the tech stack, and the extra step that makes it stand out in an interview.",
      format: "5 projects",
      links: [],
      projects: {
        intro:
          "Pick one and actually ship it. A deployed project with real users (even ten mates in your FPL league) beats five half-finished repos. Each one below lists where to get the data, what to build, a stack that fits, and the bonus that turns it into a good interview story.",
        items: [
          {
            title: "Premier League match predictor",
            pitch:
              "Predict win, draw, or loss for every upcoming fixture, then put it online so people can make their own picks against your model.",
            build: [
              "Pull historical results and betting odds from football-data.co.uk, and team xG from Understat or FBref.",
              "Engineer features per fixture: rolling form over the last 5 and 10 games, home and away splits, xG for and against, rest days, and injured or suspended starters.",
              "Train a baseline (logistic regression) first, then a gradient-boosted model, and judge both on log loss and accuracy against the bookmakers' implied probabilities.",
              "Serve predictions through an API and build a site where users log in, lock in picks before kickoff, and see a leaderboard of humans vs the model.",
            ],
            stack: [
              { label: "Data", value: "Python, pandas, football-data.co.uk, Understat" },
              { label: "Model", value: "scikit-learn, XGBoost" },
              { label: "Backend", value: "FastAPI, Postgres" },
              { label: "Frontend", value: "Next.js, deployed on Vercel" },
              { label: "Jobs", value: "Weekly cron to pull new results and retrain" },
            ],
            bonus:
              "Track how well the model is calibrated over the season and show it publicly. \"My model beat 70% of users\" is a much better interview line than \"I got 55% accuracy\".",
          },
          {
            title: "Fantasy Premier League AI assistant",
            pitch:
              "Plug in your FPL team ID and get transfer, captain, and lineup recommendations that fit your budget, with an AI agent explaining every call.",
            build: [
              "Use the public FPL API (bootstrap-static for players and prices, fixtures for difficulty, entry/{id} for a user's squad).",
              "Build an expected points model per player per gameweek from form, minutes, fixture difficulty, and xG and xA.",
              "Pick the best XI and transfers with an optimizer that respects the real rules: budget, 3 players per club, formation limits, and the -4 hit for extra transfers.",
              "Add an LLM agent with tools (get squad, get projections, run optimizer) that explains its reasoning and answers follow-ups like \"should I wildcard?\".",
            ],
            stack: [
              { label: "Data", value: "FPL API, Python, pandas" },
              { label: "Optimizer", value: "PuLP (linear programming)" },
              { label: "AI", value: "Claude or OpenAI with tool calling, Vercel AI SDK" },
              { label: "App", value: "Next.js, Postgres for caching gameweek data" },
            ],
            bonus:
              "Backtest it: replay last season week by week and report the total points your assistant would have scored. That one number carries the whole project.",
          },
          {
            title: "Live Premier League analytics dashboard",
            pitch:
              "Watch possession, shots, xG, player stats, momentum, and the live league table update while games are actually being played.",
            build: [
              "Poll a live football API (API-Football or football-data.org both have free tiers) on a schedule during match windows.",
              "Normalize events into your own schema and store them, so you only hit the API once no matter how many people are watching.",
              "Push updates to the browser over WebSockets or Server-Sent Events, and recompute the \"as it stands\" table on every goal.",
              "Chart xG timelines and a momentum graph per match, plus a player view with live ratings.",
            ],
            stack: [
              { label: "Ingestion", value: "Node or Python worker, Redis for pub/sub" },
              { label: "Storage", value: "Postgres (or TimescaleDB for match events)" },
              { label: "Realtime", value: "WebSockets or Server-Sent Events" },
              { label: "Frontend", value: "Next.js, Recharts or D3" },
            ],
            bonus:
              "Send push notifications for goals, and generate a post-match summary with an LLM straight from the stored event data.",
          },
          {
            title: "Transfer scout: find the cheaper version of any player",
            pitch:
              "Type in a player, like \"Declan Rice\", and get back statistically similar players who cost a fraction of the price, with a breakdown of exactly why they match.",
            build: [
              "Scrape per-90 stats for players across Europe's top leagues from FBref, and market values from Transfermarkt.",
              "Build a feature vector per player by position: progressive passes, tackles, xG, xA, pressures, and so on. Normalize everything within each position group.",
              "Find similar players with cosine similarity or k-nearest neighbors, then filter by age, league, and max transfer value.",
              "Show results as radar charts that compare the target against each suggestion, plus a short AI-written scouting report for each player.",
            ],
            stack: [
              { label: "Data", value: "Python, BeautifulSoup or soccerdata, pandas" },
              { label: "Similarity", value: "scikit-learn (PCA plus nearest neighbors) or Postgres with pgvector" },
              { label: "Backend", value: "FastAPI" },
              { label: "Frontend", value: "Next.js, Recharts radar charts" },
            ],
            bonus:
              "Validate it against reality. Look up players who actually got big moves last summer and check whether your model had them in the top 10 a year earlier.",
          },
          {
            title: "Ask the Prem: a natural-language stats agent",
            pitch:
              "A chat interface where you can ask things like \"which team has scored the most goals after the 80th minute this season?\" and get a correct answer with a chart.",
            build: [
              "Load a few seasons of match and event data into Postgres (StatsBomb open data, FBref, or your data from project 3).",
              "Give an LLM your schema and a tool that runs SQL through a read-only database user, so it can query but never modify or drop anything.",
              "Have it pick a chart type and return the data, then render the chart next to the written answer and show the SQL it ran.",
              "Write an eval set of around 50 questions with known answers, and track accuracy every time you change the prompt or model.",
            ],
            stack: [
              { label: "Data", value: "Postgres, StatsBomb open data or FBref" },
              { label: "AI", value: "Claude or OpenAI with tool calling, Vercel AI SDK" },
              { label: "App", value: "Next.js with streaming responses" },
              { label: "Charts", value: "Recharts" },
              { label: "Evals", value: "A simple test script, or Braintrust or promptfoo" },
            ],
            bonus:
              "The eval set is the real resume line. \"I built an eval suite and took text-to-SQL accuracy from 62% to 91%\" is exactly what AI teams hire for right now.",
          },
        ],
      },
    },
    {
      slug: "system-design",
      icon: "layers",
      title: "30 Days of Learning System Design",
      // Sits above the title on the resource page, in place of the format tag.
      eyebrow: "All the resources I used during my 30 day series",
      noun: "doc",
      // TODO: swap for your own words if you want a different pitch
      blurb:
        "Every link, video, and course I worked through, in the order I hit them, plus the notes I took along the way.",
      format: "Google Doc",
      links: [
        {
          label: "30 Days of Learning System Design",
          note: "",
          urlEnv: "RESOURCE_URL_SYSTEM_DESIGN",
        },
      ],
    },
    {
      slug: "leetcode-guide",
      icon: "route",
      title: "LeetCode interview guide",
      eyebrow: "How I'd actually prep for the algorithms round",
      noun: "guide",
      blurb:
        "Three things, in order: learn the patterns, watch the data structures move, then go get the theory. Everything I would hand someone starting from zero.",
      format: "3 links",
      links: [
        {
          label: "NeetCode",
          note: "Start here. A LeetCode roadmap grouped by pattern, with a video walkthrough for every problem.",
          urlEnv: "RESOURCE_URL_NEETCODE",
        },
        {
          label: "VisuAlgo",
          note: "Animated data structures and algorithms, for the intuition that will not click from reading code.",
          urlEnv: "RESOURCE_URL_VISUALGO",
        },
        {
          label: "MIT 6.046J",
          note: "Full lectures, notes, and problem sets, free. The theory under the patterns.",
          urlEnv: "RESOURCE_URL_MIT_ALGORITHMS",
        },
      ],
    },
    {
      slug: "tech-interview-prep",
      icon: "interview",
      title: "Tech interview prep",
      eyebrow: "What I read before a loop",
      noun: "guide",
      blurb:
        "How the loop actually works, what to drill, and what specific companies ask. The three I keep open in tabs during prep season.",
      format: "3 links",
      links: [
        {
          label: "Hello Interview",
          note: "Writeups on how interviews are really scored, from people who ran the loops at big tech.",
          urlEnv: "RESOURCE_URL_HELLO_INTERVIEW",
        },
        {
          label: "NeetCode",
          note: "The pattern roadmap for the coding round, with a video walkthrough for every problem.",
          urlEnv: "RESOURCE_URL_NEETCODE",
        },
        {
          label: "Tech OA & Interview Questions",
          note: "Real online assessment questions sorted by company, for when you know where you are applying.",
          urlEnv: "RESOURCE_URL_TECH_OA",
        },
      ],
    },
    {
      slug: "swe-interview-stack",
      icon: "interview",
      title: "SWE interview stack",
      eyebrow: "The three resources I would use first",
      noun: "guide",
      blurb:
        "Most SWE loops come down to coding, system design, and behavioral. These are the three resources I would start with before overcomplicating prep.",
      format: "3 links",
      links: [
        {
          label: "Hello Interview",
          note: "System design explained by ex-Meta engineers, with the concepts and expectations interviewers actually care about.",
          urlEnv: "RESOURCE_URL_HELLO_INTERVIEW",
        },
        {
          label: "NeetCode",
          note: "The clearest roadmap for LeetCode patterns, with walkthroughs for hundreds of coding interview problems.",
          urlEnv: "RESOURCE_URL_NEETCODE",
        },
        {
          label: "Austin McDonald behavioral prep",
          note: "Behavioral interview advice from a former Meta hiring committee chair on what interviewers are looking for.",
          urlEnv: "RESOURCE_URL_BEHAVIORAL_INTERVIEW",
        },
      ],
    },
    {
      slug: "tech-oa-questions",
      icon: "terminal",
      title: "Tech OA & Interview Questions",
      eyebrow: "The question bank I point people to",
      noun: "repo",
      // TODO: swap for your own words if you want a different pitch
      blurb:
        "Online assessment and interview questions from real company loops, sorted by company, so you can practice against what actually gets asked.",
      format: "GitHub repo",
      links: [
        {
          label: "Tech OA & Interview Questions",
          note: "",
          urlEnv: "RESOURCE_URL_TECH_OA",
        },
      ],
    },
    {
      slug: "internship-email-list",
      icon: "inbox",
      title: "Internship email list",
      eyebrow: "New internship postings, straight to your inbox",
      noun: "list",
      // TODO: swap for your own words if you want a different pitch
      blurb:
        "Sign up once and new software internship postings land in your email as they go up, instead of you refreshing job boards.",
      format: "Website",
      links: [
        {
          label: "Internship email list",
          note: "",
          urlEnv: "RESOURCE_URL_INTERNSHIP_EMAIL_LIST",
        },
      ],
    },
    {
      slug: "internship-outreach-template",
      icon: "inbox",
      title: "Internship outreach template",
      eyebrow: "A cleaner cold message for finding roles before they post",
      noun: "template",
      blurb:
        "A copy-ready DM/email framework for reaching recruiters, founders, and employees without sounding stiff or desperate.",
      format: "Template",
      links: [],
      document: {
        intro:
          "Use this when someone posts that their team is hiring, when you find a recruiter, or when you want a warm pointer into a company.",
        template: {
          title: "Template",
          body: [
            "Hi [Name],",
            "",
            "I saw [specific signal: your post / the team’s work / an open role] and wanted to reach out. I’m a [year/major/background] interested in [specific area], and I’ve been building [short proof point].",
            "",
            "I was wondering if there are any upcoming internship opportunities on [team/company], or if there’s someone you’d recommend I connect with to learn more.",
            "",
            "Either way, I’d really appreciate any direction. Thanks!",
            "",
            "[Your name]",
          ],
        },
        examples: [
          {
            title: "Zendesk internships",
            body: [
              "Hi [Name],",
              "",
              "I saw your message about Zendesk hiring and wanted to reach out. I’m currently a college student passionate about AI and building products that make technical work easier.",
              "",
              "I was wondering if there might be any upcoming internship opportunities, or if you could point me toward someone on the team I could connect with to learn more.",
              "",
              "Either way, I’d appreciate any direction. Thanks!",
              "",
              "Drew",
            ],
          },
          {
            title: "Recruiter follow-up",
            body: [
              "Hi [Name],",
              "",
              "I came across your profile while looking into internship opportunities at [Company]. I’m a CS student focused on AI and full-stack engineering, and I’ve been building projects around [specific project/area].",
              "",
              "Are there any upcoming software engineering internship roles I should keep an eye on, or is there a better person on the recruiting team to reach out to?",
              "",
              "Thanks for any help.",
              "",
              "[Your name]",
            ],
          },
          {
            title: "Engineer referral ask",
            body: [
              "Hi [Name],",
              "",
              "I saw your work on [team/product/project] at [Company] and thought it looked really interesting. I’m a [year] studying CS and I’ve been building [short relevant project], so your team stood out to me.",
              "",
              "If internship roles are opening soon, would you be open to pointing me toward the right application or someone I could talk to about the team?",
              "",
              "Really appreciate it.",
              "",
              "[Your name]",
            ],
          },
        ],
      },
    },
    {
      slug: "internship-list",
      icon: "checklist",
      title: "Internship list",
      eyebrow: "The internship board I actually check",
      noun: "list",
      // TODO: swap for your own words if you want a different pitch
      blurb:
        "A running list of software internships with application links, updated as roles open and close through the season.",
      format: "GitHub repo",
      links: [
        {
          label: "Internship list",
          note: "",
          urlEnv: "RESOURCE_URL_INTERNSHIP_LIST",
        },
      ],
    },
  ],
} as const;

// The project inspo board at /projects. Its cards are built from the project
// lists in `resources` above, so there is nothing to keep in sync here.
export const inspo = {
  eyebrow: "Project inspo board",
  headline: "Find your next project",
  subhead:
    "Every project idea I've written up, on one board. Filter by what you study, search by the tech you want to learn, and save the ones you like.",
  searchPlaceholder: "Search by name or tech, like Python or Next.js",
  allLabel: "All",
  savedLabel: "Saved",
  saveLabel: "Save",
  savedState: "Saved",
  countLabel: "{count} ideas",
  emptySearch: "No projects match that. Try another tech or clear the filter.",
  emptySaved: "Nothing saved yet. Tap Save on any card to pin it here.",
  lockedHint: "Unlock to see the pitch",
  openHint: "See the plan",
  stackLabel: "Tech stack",
  buildLabel: "What to build",
  bonusLabel: "Bonus",
  sourceLabel: "From",
  closeLabel: "Close",
  resourcesBanner: {
    heading: "Project inspo board",
    body: "Every project idea in one place. Filter by major, search by tech, save your favorites.",
    cta: "Browse the board →",
  },
};

export const footer = {
  wordmark: "Drew Manley",
  // Resources is deliberately not in the top nav — a fourth item overflows the
  // header on a narrow phone. Beacons links straight to /resources anyway.
  links: [
    { href: "/resources", label: "Resources" },
    { href: "/projects", label: "Project ideas" },
  ],
  copyright: "© 2026 Drew Manley. All rights reserved.",
};
