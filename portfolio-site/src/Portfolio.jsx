import { useState, useEffect, useRef } from "react";
import { Work as WallWork } from "./Wall";
import Resume from "./Resume";

// ============================================================
// JACOB BROWN — UX DESIGN PORTFOLIO
// Clean minimal, editorial typography, warm neutrals
// ============================================================

const IMG = "/images/";

// Home page layout. Add a new project's id to one of these lists to show it.
// featured = big card · pair = two half-width cards under a label · list = compact rows
const HOME_LAYOUT = [
  { type: "featured", ids: ["invictus", "snippet"] },
  { type: "pair", label: "CS + Social Good", ids: ["ocse", "cancerlinc"] },
  { type: "featured", ids: ["firenight", "weeklyweirdo"] },
  { type: "list", label: "More work", ids: ["bua", "tunedin"] },
];

const PROJECTS = [
  {
    id: "invictus",
    headline: 'Replaced a spreadsheet workflow with an admin tool for instructors, trainees, and guardians, each with their own access level.',
    title: "Invictus Bakery",
    subtitle: "NYC Nonprofit · Ongoing",
    role: "Product Manager (started as UI/UX Designer)",
    timeline: "2026 – Present",
    tags: ["Figma", "Admin Tooling", "Access & Permissions", "Contractor Pipeline"],
    color: "#2A6F77",
    accent: "#4A9DA5",
    preview: `${IMG}invictus_trainee_dashboard.png`,
    figmaUrl: "https://www.figma.com/design/XWpDUfkT0FveHSegLtgjmp/Invictus-Bakery-Dashboard?node-id=12-956&t=VhndRB5tCyem6gXm-1",
    summary: "Designing an internal operations dashboard for Invictus Bakery, a NYC-based nonprofit that runs baking programs for adults with disabilities — replacing a manual spreadsheet workflow with a proper admin tool, with separate views for instructors, trainees, and guardians.",
    context: "Invictus Bakery needed a way to manage day-to-day operations that didn't rely on passing spreadsheets back and forth. Instructors, trainees, and guardians all needed different levels of access and different information — instructors needed scheduling and roster tools, trainees needed a simple view of their day, and guardians needed visibility without extra functionality they didn't need.",
    process: [
      { heading: "Stepping Into the PM Role", text: "I started as the designer and took on product management when the Amazon Fellows rolled off. I interviewed staff, admins, and app users, turned their needs into requirements, user stories, and acceptance criteria, and now own the roadmap, backlog, and release planning while coordinating with Amazon Fellows and Qison's dev team.", images: [] },
      { heading: "Mapping Three Portals", text: "Started by scoping what each user type actually needed to see. Instructors needed the most functionality — dashboards, trainee rosters, and scheduling. Trainees needed a simple daily workflow. Guardians needed view-only visibility into their trainee's progress, since parents mainly want to know what's happening without managing anything themselves.", images: [{ src: `${IMG}invictus_portals_overview.png`, caption: "Instructor, Trainee, and Guardian portal overview" }] },
      { heading: "Instructor Dashboard", text: "Built out the instructor dashboard with a calendar, trainee roster, and today's/tomorrow's schedule side by side, then went through several rounds of feedback on information hierarchy and how trainee rows should surface status.", images: [{ src: `${IMG}invictus_instructor_dashboard.png`, caption: "Instructor dashboard iterations with feedback annotations" }] },
      { heading: "Trainee & Guardian Views", text: "Designed a simpler trainee dashboard focused on the day's workflow — what to bake, timers, and their own information — and a guardian dashboard that mirrors it but strips out any editing functionality, since guardian access is meant to be read-only.", images: [{ src: `${IMG}invictus_guardian_dashboard.png`, caption: "Guardian dashboard, view-only by design" }] },
      { heading: "Access, Permissions & Contractor Pipeline", text: "Behind the scenes, helped get the org's web app up and running — setting up secure logins and different permission levels for staff, which gave a close view of how a design actually gets built. Also worked on building out the organization's contractor pipeline, sourcing and coordinating designers, developers, and data talent to support the product.", images: [] },
    ],
    outcome: "The dashboard work is ongoing, with instructor and trainee workflows still being refined. At the end of the day, this is all in service of the trainees and instructors who show up to bake together — the people the tool is actually for.",
    peopleImage: `${IMG}invictus_mixing_group.jpg`,
  },
  {
    id: "ocse",
    headline: 'Redesigned a spreadsheet-based party registration system into an accessible web app with Admin, Student, and Police views.',
    title: "OCSL Party Registration",
    subtitle: "CS + Social Good · UNC Chapel Hill",
    role: "UX Designer",
    timeline: "Fall 2025 – Spring 2026",
    tags: ["User Research", "Figma", "Information Architecture", "Responsive Design"],
    color: "#34495E",
    accent: "#5D7B9D",
    preview: `${IMG}Final_Draft.png`,
    figmaUrl: "https://www.figma.com/design/uPcsInkMUq5aCFSOUKkvNW/CS-SG-OCSL-Party-Reg?node-id=144-297&t=JXw3aNGCREt9WOP6-1",
    summary: "Redesigned the off-campus party registration system for UNC's Office of Campus Student Life, transforming a clunky spreadsheet-based admin view into a professional, accessible web application with Admin, Student, and Police views.",
    context: "Off-campus student life had requested an update to their party registration website from CS+SG. Party registration is a way for people living off campus to file their name, PID, and number/email, so if they become too loud instead of a police officer showing up, they would get a call to be quieter. The project at OCSL wanted a new Admin view and Police view, as well as an updated form for people to register their party.",
    process: [
      { heading: "Research & Personas", text: "I started with the personas, identifying two key user types: Chad Cloud (a student hosting parties who might not understand why registration is important) and Shreya Kakkar (an admin who needs efficient tools). This shaped our understanding of both sides of the system.", images: [{ src: `${IMG}Persona_1.png`, caption: "Persona 1 — Chad Chad (Student)" }, { src: `${IMG}Persona_2.png`, caption: "Persona 2 — Shreya Kakkar (Admin)" }] },
      { heading: "Initial Sketches & User Flow", text: "I created an initial sketch of what the admin table on the phone would look like before starting in Figma. We realized the admin table on the phone is not a priority because the admin never uses their phone when reviewing the data. We mapped out Student, Admin, and Police views to understand the full system before committing to lo-fi mocks.", images: [{ src: `${IMG}Intial_Sketch.png`, caption: "Hand-drawn initial sketch of admin table" }, { src: `${IMG}Screenshot_2026-01-15_at_12_03_40_AM_1.png`, caption: "User flow — Student, Admin, and Police views" }] },
      { heading: "Lo-Fi & Iteration", text: "The initial table designs used multiple colors that made them pop out too much. The revised designs looked better and matched the assets the programmers were using — shadows, white space, and consistent sizing across all tables. I also built in a sidebar that pops up to edit students and add new entries, replacing the old click-and-type spreadsheet approach.", images: [{ src: `${IMG}Hello.png`, caption: "Lo-fi table iterations with sidebar panels" }, { src: `${IMG}H.png`, caption: "Lo-fi admin search and student detail views" }] },
      { heading: "Hi-Fi Design & Style Guide", text: "I applied the style guide that OCSL provided with their specific fonts and colors, made each table the same size, added a custom filter, a new complaints feature, and blackout functionality for the tables. For things like the filter, I realized it makes more sense to put them in a sidebar instead of always having a side bar for each option.", images: [{ src: `${IMG}Final_Draft.png`, caption: "Final high-fidelity designs — all admin views" }, { src: `${IMG}Style_Guide.png`, caption: "Style guide with color palette, typography, and components" }] },
    ],
    outcome: "Delivered a responsive, professional admin interface that replaced the old spreadsheet system. Currently continuing work on Variable Compensation and other requests for OCSL.",
  },
  {
    id: "cancerlinc",
    headline: "Designed mobile and desktop referral pages that connect cancer patients with doctors, following the client's style guide.",
    title: "CancerLinc",
    subtitle: "CS + Social Good · UNC Chapel Hill",
    role: "UX Designer",
    timeline: "Fall 2025",
    tags: ["Referral System Design", "Mobile & Web", "Iteration", "Style Guide"],
    color: "#2D6A4F",
    accent: "#52B788",
    preview: `${IMG}CancerLinc_2.png`,
    figmaUrl: "https://www.figma.com/design/OkuxpPzg8eT2jLNCfPgJcw/CancerLINC?node-id=125-1796&t=zP2Eu57wehkcjEFy-1",
    summary: "Designed the referral pages for CancerLinc — a platform connecting cancer patients with doctors through a referral system, with both a patient-facing app and a volunteer-facing website.",
    context: "CancerLinc has two things needed: an app for patients to go on and a website for workers/volunteers to be on. The referral page on the app gives patients a list of doctors they can contact, and the referral page on the website allows workers to change the referrals as well as message the patients themselves.",
    process: [
      { heading: "Initial Designs & Research", text: "I wasn't sure if the referral page was going to include doctors' pictures because this app was mostly targeted for older people, and I thought it might be harder for them to recognize their doctors without pictures. I looked at several other referral pages for inspiration, but the initial draft looked a little clunky.", images: [{ src: `${IMG}CancerLinc_1.png`, caption: "Initial designs and early iterations" }] },
      { heading: "Iteration & Final Design", text: "I ended up spacing the words in the referrals better so it doesn't look as clunky, fixed the message timestamps, added an icon to indicate external links to the CancerLinc website, and removed redundant labeling. Applied the colors from the style guide, finalized both the mobile referral list view and the desktop referral + chat view. The design prioritizes readability and simplicity given the target audience.", images: [{ src: `${IMG}CancerLinc_2.png`, caption: "Final mobile and desktop designs" }] },
    ],
    outcome: "Delivered both mobile and desktop referral page designs ready for development, following the CancerLinc style guide.",
  },
  {
    id: "snippet",
    headline: 'Took a songwriting app from four user interviews to a branded, hi-fi prototype.',
    title: "Snippet",
    subtitle: "Songwriting Toolkit · App Team",
    role: "UX Designer",
    timeline: "2026",
    tags: ["User Interviews", "Competitive Audit", "Brand Identity", "Hi-Fi Prototyping"],
    color: "#7D6549",
    accent: "#C8A840",
    preview: `${IMG}snippet_splash.png`,
    figmaUrl: "https://www.figma.com/design/aw4aHxfOi1rucW15dyqGf8/Final-Project---Jacob-Brown?node-id=0-1&t=YxyLTAiqe11G6uUW-1",
    summary: "A songwriting app built around one idea from user interviews: Duolingo for songwriting. Snippet pairs habit-building (lessons, streaks) with the tools songwriters usually juggle across separate apps — lyrics, chords, recording, metronome — plus an optional community.",
    context: "The project started with a pitch — “Duolingo for song writing” — and a question: what keeps people writing consistently? I interviewed four people about their habits, the apps they already use, and what frustrates them, then audited competing tools. Snippet is the result: one place to learn, make, and share short song ideas (“snippets”) that grow into full songs.",
    process: [
      { heading: "User Interviews", text: "I interviewed four people about what would make them write every day, what helps their music process, and what they like and dislike about their current apps. Patterns showed up quickly: consistency comes from accountability, deadlines, and set times; feedback from other people should be optional (some wanted it, others only wanted to share with friends); and existing apps frustrated people with clutter, hard-to-find features, paywalls, and ads. Several also just wanted a fast way to capture an idea before they forget it.", images: [{ src: `${IMG}snippet_interviews.png`, caption: "Interview notes across four users", maxHeight: "700px" }] },
      { heading: "Personas", text: "Three personas turned those patterns into design constraints. Nick, 20, has never written a song and needs gentle reminders and some gamification. Victoria, 48, used to sing in a band and is short on time. Frank, a middle school principal, is teaching himself to write a love song for his wife and can’t afford lessons. Together they pointed toward something beginner-friendly, quick to use, motivating without being pushy, and where sharing is a choice.", images: [{ src: `${IMG}snippet_personas.png`, caption: "Personas — Nick, Victoria, and Frank", maxHeight: "700px" }] },
      { heading: "Competitive Audit", text: "I compared ChordChord, BandLab, Lyric Notepad, and Voice Memos on mission, pricing, strengths, weaknesses, and a feature checklist. The gap: the beginner-friendly tools had little or no community or collaboration, while BandLab, the only one with a strong social layer, was the least beginner friendly. Snippet aims at the space in between — approachable creation tools with an optional community.", images: [{ src: `${IMG}snippet_competitive_audit.png`, caption: "Competitive audit — four apps compared side by side", maxHeight: "700px" }] },
      { heading: "Information Architecture", text: "Before drawing screens I mapped the app: onboarding (login plus a short signup) and a main app split into Learn (lessons, streaks), Listen (browse, trending), Make (lyrics with syllable count and rhymes, recording with drafts, chords for guitar and piano, metronome, timer), and Profile. The question marks on the map flag things I hadn’t decided yet.", images: [{ src: `${IMG}snippet_sitemap.png`, caption: "Site map — onboarding and main app" }] },
      { heading: "Lo-Fi Wireframes", text: "I wireframed the core flows: login and onboarding questions, a lesson path on the Learn tab, browse and search on Listen, messages, a tools menu (lyric notepad, chord progression maker, recording, timer, metronome, tuner), and profiles with posted snippets and lyrics. The lyric editor shows syllable counts per line, highlights rhymes, and can autofill with rhymes.", images: [{ src: `${IMG}snippet_wireframes.png`, caption: "Lo-fi wireframes — onboarding, Learn, Listen, messages, profile, and the Make tools", maxHeight: "700px" }] },
      { heading: "Brand Identity", text: "The logo is a waveform of pastel bars, and a headphone-wearing bird serves as the mascot. The same pastel colors carry into the onboarding progress dots, with a warm off-white and charcoal base and one strong purple for primary actions.", images: [{ src: `${IMG}snippet_brand.png`, caption: "Logo in dark and light, plus the mascot", narrow: true }, { src: `${IMG}snippet_splash.png`, caption: "Splash and login", narrow: true }] },
      { heading: "Hi-Fi Onboarding", text: "Onboarding asks a few quick questions — time per day, songs written so far, a username, and a profile picture — then a light or dark preference. Each screen has one clear confirm button, and setup choices are marked “you can change this any time” to keep the stakes low.", images: [{ src: `${IMG}snippet_onboarding_dark.png`, caption: "Hi-fi onboarding flow (dark)" }] },
      { heading: "Light & Dark Mode", text: "Both themes are designed. The last onboarding step lets people choose, and the same screen is shown below in each.", images: [{ src: `${IMG}snippet_onboarding_dark_last.png`, caption: "Dark", narrow: true }, { src: `${IMG}snippet_onboarding_light.png`, caption: "Light", narrow: true }] },
    ],
    outcome: "Took Snippet from interviews to a branded hi-fi prototype: research, personas, a competitive audit, a site map, wireframes for the core tools, and an onboarding flow in light and dark mode.",
  },
  {
    id: "bua",
    headline: 'Researched and designed a mobile app where friends bet on healthy habits; the team moved it into development from my designs.',
    title: "Bua",
    subtitle: "Study Abroad Dublin · Team Project",
    role: "UX Designer & Researcher",
    timeline: "Spring 2026",
    tags: ["User Interviews", "Competitive Audit", "Lo-Fi Prototyping", "Hi-Fi Prototyping"],
    color: "#C0392B",
    accent: "#E74C3C",
    preview: `${IMG}Bua_hifi_app.png`,
    summary: "Designed a mobile app where friends bet each other on healthy life choices — because our brains make better decisions when there are stakes involved. Bua is the Irish word for victory.",
    context: "While in Dublin, my class has been designing an app. The idea sparked from a bet with friends about having less screen time. I was put on the design and research aspect of the app. The concept: you can bet your friends on fun healthy life choices, and if you don't follow through, there are stakes.",
    process: [
      { heading: "User Interviews & Personas", text: "I started with interviews with friends and then moved on to a competitive audit comparing potential competitors. I created two personas — Rosanna Blackbird (a working adult trying to build better habits) and Benjamin Williams (a college student who responds to social motivation). These shaped the feature priorities.", images: [{ src: `${IMG}Persona_3.png`, caption: "Persona — Rosanna Blackbird" }, { src: `${IMG}Persona_4.png`, caption: "Persona — Benjamin Williams" }, { src: `${IMG}Competitve_Audit.png`, caption: "Competitive audit — comparing existing apps", maxHeight: "500px" }] },
      { heading: "User Flow & Lo-Fi Prototypes", text: "Built out the user flow and initial wireframes covering the full experience: login, group configuration, bet creation, league dashboard, challenges, draft, and shop. Established the color palette (reds, purples, blacks, oranges) and typography system using Bricolage Grotesque.", images: [{ src: `${IMG}User_Flow.png`, caption: "User flow mapping the full app journey" }, { src: `${IMG}Bua_app.png`, caption: "Lo-fi wireframes — full app flow" }] },
      { heading: "Hi-Fi Prototypes", text: "Moved into high-fidelity designs with the Global Bets feed, group creation flows, and a home dashboard showing active bets, streaks, and fitness goals. The dark theme with bold red accents creates energy and competitiveness that matches the app's personality.", images: [{ src: `${IMG}Bua_hifi_app.png`, caption: "Hi-fi prototypes — Global Bets, dashboard, and bet creation" }] },
    ],
    outcome: "The app moved into active development with the team in Dublin, built using the designs and research I produced during the program.",
  },
  {
    id: "tunedin",
    headline: 'Designed a news app that filters by emotional impact, from personas to a hi-fi prototype.',
    title: "TunedIn",
    subtitle: "App Team Apprenticeship · UNC Chapel Hill",
    role: "UX Designer",
    timeline: "Fall 2025",
    tags: ["Personas", "Problem Space Analysis", "Product Design", "Figma"],
    color: "#9B2C5E",
    accent: "#D4638C",
    preview: `${IMG}Home_Page.png`,
    summary: "Designed a personalized daily news digest app filtered by emotional impact — helping users stay informed on their terms without doom-scrolling burnout.",
    context: "TunedIn is an app I designed in the App Team apprenticeship. The core value proposition: \"Stay informed on your terms. News that respects your emotional bandwidth.\"",
    process: [
      { heading: "Personas & Problem Space", text: "Identified five key user pain points: doom-scrolling fatigue, all-or-nothing news consumption, unpredictable emotional hits, guilt about staying informed, and context collapse leading to burnout. Created two personas — Frank Schooler (a recent college grad overwhelmed by information) and Lauren Llama (a mom of three exhausted by negativity in traditional news).", images: [{ src: `${IMG}Persona_5.png`, caption: "Persona — Frank Schooler" }, { src: `${IMG}Persona_6.png`, caption: "Persona — Lauren Llama" }] },
      { heading: "Product Design", text: "Designed the full app experience: a capacity slider asking \"How do you feel?\" (Frustrated, Sad, Anxious, Happy), mood-matched content recommendations, reading streaks for gamification, and both list and card view layouts. The warm, muted pink palette deliberately avoids the high-contrast urgency of typical news apps.", images: [{ src: `${IMG}iPhone_13___14_-_1.png`, caption: "Login screen", narrow: true }, { src: `${IMG}Home_Page.png`, caption: "Home — capacity slider & mood selection", narrow: true }, { src: `${IMG}Feed_Page.png`, caption: "Feed page — categorized news", narrow: true }] },
      { heading: "Content Components", text: "Designed expandable content cards that show article previews with source attribution, and a list view for scanning headlines quickly. Each section (Recommended Reading, Local News, Recent News) can be expanded or collapsed to give users control over information density.", images: [{ src: `${IMG}Frame_4.png`, caption: "Card component — collapsed view", narrow: true }, { src: `${IMG}Frame_5.png`, caption: "List view — expanded content sections", narrow: true }] },
    ],
    outcome: "Completed the full design from concept through high-fidelity prototype during the App Team apprenticeship program.",
  },
  {
    id: "firenight",
    headline: "Turned a weekly backyard fire with friends into a little club, with its own flyers, loyalty cards, and puzzle site.",
    title: "Thursday Fire Night",
    subtitle: "Personal Project · Graphic Design",
    role: "Founder & Designer",
    timeline: "2026 – Present",
    tags: ["Graphic Design", "Event Identity", "Print", "Web"],
    color: "#3B2F16",
    accent: "#C9A24B",
    preview: `${IMG}tfn-wants-you.jpg`,
    liveUrl: "https://thursdayfirenight-demo.pages.dev/",
    banner: { src: `${IMG}tfn-wall.jpg`, alt: "Jacob in front of a wall where Thursday Fire Night is spelled out in loyalty cards" },
    summary: "I wanted a way for my friends and me to hang around a fire. It turned into a little club, and into my favorite excuse to practice design.",
    context: "Thursday Fire Night started simple: a fire, my friends, and a night of the week. Then it grew into a little club. Making things for it gave me a reason to design all the time, for an audience I knew, with no brief except making people want to show up. Addresses, contact info, and friends' personal details are blacked out on the flyers.",
    process: [
      { heading: "A Mark for the Club", text: "The early pieces set up the basics: a two-part flame, a script wordmark, and a gold-on-brown palette that made a backyard hangout feel like it had a membership.", images: [{ src: `${IMG}tfn-first-flyer.jpg`, caption: "An early invite: flame mark, wordmark, and limited spots around the fire", narrow: true }] },
      { heading: "Loyalty Cards", text: "I made a loyalty card system. Six punches earns a Thursday Fire Night Black Card, and six punches plus a Black Card gets you a trip to Cava with me. It gave people a reason to come back and a physical piece of the club to keep.", images: [{ src: `${IMG}tfn-card-front.jpg`, caption: "Card front" }, { src: `${IMG}tfn-card-back.jpg`, caption: "Card back" }] },
      { heading: "Running It Like a Product", text: "The club gave me small product problems to solve. Loyalty cards were for getting people to come back, bring-a-friend nights for bringing new people in, and online seat reservations for handling limited spots by the fire.", images: [] },
      { heading: "A New Look Every Week", text: "Each flyer got to be its own experiment, built around that night's theme: a recruitment poster, a vintage food-ad collage, isometric block type, a photo of our actual fire, and a stripped-down black and white turkey. The name stays the same, so the style is free to change.", layout: "wall", images: [{ src: `${IMG}tfn-sandwich.jpg`, caption: "Sandwich topping night" }, { src: `${IMG}tfn-wants-you.jpg`, caption: "Bring your best controversial opinion" }, { src: `${IMG}tfn-cube.jpg`, caption: "Bring a friend" }, { src: `${IMG}tfn-thanksgiving.jpg`, caption: "Thanksgiving" }, { src: `${IMG}tfn-spooky.jpg`, caption: "Bring one spooky campfire tale" }] },
      { heading: "Personalized Missing Posters", text: "For a bring-someone-new night, I made regulars their own \"missing person\" poster on a detective corkboard, each with inside jokes and a made-up abduction story. One layout, a different poster for each friend.", layout: "wall", images: [{ src: `${IMG}tfn-missing-1.jpg`, caption: "Personal details redacted" }, { src: `${IMG}tfn-missing-2.jpg`, caption: "Personal details redacted" }, { src: `${IMG}tfn-missing-3.jpg`, caption: "Personal details redacted" }] },
      { heading: "Taking It Interactive", text: "I also built a scavenger hunt website styled like a late-90s desktop, with a chat window, a notepad, solitaire, and a missing persons board. Guests hunt for the when, where, what, and theme to unlock the flyer, then reserve a seat by the fire.", layout: "wall", images: [{ src: `${IMG}tfn-site-desktop.jpg`, caption: "The desktop" }, { src: `${IMG}tfn-site-board-intro.jpg`, caption: "Missing persons board" }, { src: `${IMG}tfn-site-casino.jpg`, caption: "Lucky Ember Casino, fictional tokens only" }, { src: `${IMG}tfn-site-board.jpg`, caption: "The full board (click to enlarge)" }], link: "https://thursdayfirenight-demo.pages.dev/" },
    ],
    outcome: "I got a bunch of messages about how cool the graphic design was. It made my friends feel appreciated, and made the night feel like something put together with real intent. It also gave me steady practice designing for real people who respond right away.",
  },
  {
    id: "weeklyweirdo",
    headline: "Built the site from scratch in HTML, CSS, and JavaScript and led the visual identity for UNC's satire paper.",
    title: "The Weekly Weirdo",
    subtitle: "UNC Chapel Hill · Club Publication",
    role: "Social Media Head, Editor-in-Chief & Web Developer",
    timeline: "Sep 2024 – Present",
    tags: ["Web Development", "Graphic Design", "HTML/CSS/JS", "Brand Identity"],
    color: "#3D3229",
    accent: "#8B7355",
    preview: `${IMG}ww-homepage.png`,
    liveUrl: "https://weeklyweirdo.pages.dev",
    tools: "HTML/CSS/JS, Figma, Photoshop, Illustrator, InDesign",
    summary: "Built the website from scratch and led the visual identity for UNC's only registered satire publication — a newspaper that reports real news about fake events.",
    context: "The Weekly Weirdo is UNC's only registered satire publication. It first debuted in November 2023 and has been published approximately every two weeks on 11-by-17-inch sheets. Using old-timey newspapers as inspiration, the Weekly Weirdo reports real news about fake events rather than the typical satire approach of fake news about real events.",
    process: [
      { heading: "Building the Website", text: "I built the entire site from scratch using HTML, CSS, and JavaScript — no frameworks, no templates. The design intentionally mirrors the look of a vintage broadsheet newspaper, with multi-column layouts, serif typography, and a cream/sepia palette. The site includes a home page with the latest issue, a crossword page, a comics section, an about page, and an ad request form.", images: [{ src: `${IMG}ww-homepage.png`, caption: "Weekly Weirdo homepage — vintage broadsheet layout" }, { src: `${IMG}ww-about.png`, caption: "About page" }, { src: `${IMG}ww-crossword.png`, caption: "Crossword page", maxHeight: "400px" }] },
      { heading: "Visual Identity & Graphic Design", text: "I created graphic design assets in Photoshop and Illustrator for the Weekly Weirdo's Instagram, growing the account to 500+ followers. The visual style balances the old-timey newspaper aesthetic with modern social media formats — maintaining brand consistency across print issues, the website, and Instagram.", images: [{ src: `${IMG}ww-insta-1.png`, caption: "Instagram post" }, { src: `${IMG}ww-insta-2.png`, caption: "Instagram post" }, { src: `${IMG}ww-insta-3.png`, caption: "Instagram post" }, { src: `${IMG}ww-insta-4.png`, caption: "SoleFest promotional flyer" }] },
      { heading: "Editorial & Content", text: "Beyond design, I've written 20+ articles and helped shape the publication's voice — absurdist humor grounded in the mundane. The site also features audiobooks, soundscapes, and a YouTube channel, expanding the Weirdo universe beyond print.", images: [] },
    ],
    outcome: "The site is live and actively maintained at weeklyweirdo.pages.dev, serving as the digital home for the publication.",
  },
];

// ============================================================
// COMPONENTS
// ============================================================

function ImageGallery({ images, layout }) {
  const [lightbox, setLightbox] = useState(null);
  if (!images || images.length === 0) return null;
  const isWall = layout === "wall";
  const hasNarrow = images.some((img) => img.narrow);

  return (
    <>
      <div style={isWall ? { columns: "2 240px", columnGap: "12px", padding: "20px 0 8px" } : { display: "flex", gap: "12px", flexWrap: hasNarrow ? "nowrap" : "wrap", overflowX: hasNarrow ? "auto" : "visible", padding: "20px 0 8px", WebkitOverflowScrolling: "touch" }}>
        {images.map((img, i) => (
          <div
            key={i}
            onClick={() => setLightbox(img)}
            style={{ flex: hasNarrow ? "0 0 auto" : images.length === 1 ? "1 1 100%" : "1 1 calc(50% - 6px)", minWidth: hasNarrow ? "180px" : "auto", maxWidth: hasNarrow ? "220px" : "none", cursor: "pointer", transition: "transform 0.2s", breakInside: "avoid", marginBottom: isWall ? "12px" : 0 }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.01)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img src={img.src} alt={img.caption} style={{ width: "100%", maxHeight: img.maxHeight || "none", objectFit: img.maxHeight ? "contain" : "initial", display: "block", border: "1px solid rgba(0,0,0,0.08)", background: "#f0efec" }} />
            {img.caption && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#999", marginTop: "6px", lineHeight: 1.4 }}>{img.caption}</p>}
          </div>
        ))}
      </div>
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "32px", cursor: "zoom-out" }}>
          <div style={{ maxWidth: "90vw", maxHeight: "90vh" }}>
            <img src={lightbox.src} alt={lightbox.caption} style={{ maxWidth: "100%", maxHeight: "85vh", display: "block", boxShadow: "0 20px 80px rgba(0,0,0,0.4)" }} />
            {lightbox.caption && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.7)", textAlign: "center", marginTop: "12px" }}>{lightbox.caption}</p>}
          </div>
        </div>
      )}
    </>
  );
}

function Masthead({ page }) {
  const Name = "div";
  return (
    <header className="masthead">
      <Name className="name"><a href="#/">Jacob Brown</a></Name>
      <p>Product management and UX design</p>
      <nav aria-label="Pages">
        {[["Work", "#/", "home"], ["About", "#/about", "about"], ["Resume", "#/resume", "resume"]].map(([label, href, id]) => (
          <a key={id} href={href} aria-current={page === id ? "page" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}

function CaseStudy({ project, onBack, backLabel = "Projects" }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div style={{ minHeight: "100vh", background: "#FCFBF9" }}>
      <div style={{ background: project.color, padding: "64px 32px 80px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <button onClick={onBack} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.6)", background: "none", border: "none", cursor: "pointer", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "32px", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8L10 4" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" /></svg>Back to {backLabel}
          </button>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>{project.subtitle} · {project.timeline}</p>
          <h1 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: "clamp(32px, 6vw, 52px)", color: "#fff", fontWeight: 400, marginBottom: "20px", letterSpacing: "-0.02em" }}>{project.title}</h1>
          {project.headline && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "20px", fontWeight: 500, color: "#fff", lineHeight: 1.5, maxWidth: "620px", marginBottom: "16px" }}>{project.headline}</p>}
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "rgba(255,255,255,0.7)", lineHeight: 1.7, maxWidth: "600px" }}>{project.summary}</p>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "24px" }}>
            {project.tags.map((tag) => (<span key={tag} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.55)", letterSpacing: "0.04em", padding: "5px 12px", border: "1px solid rgba(255,255,255,0.2)", textTransform: "uppercase" }}>{tag}</span>))}
          </div>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "20px", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", padding: "12px 24px", background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", textDecoration: "none", transition: "all 0.2s" }} onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.25)"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; }}>
              Visit Live Site<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H3M11 1V9" stroke="white" strokeWidth="1.5" /></svg>
            </a>
          )}
          {project.figmaUrl && (
            <a href={project.figmaUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "20px", marginLeft: project.liveUrl ? "12px" : "0", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", padding: "12px 24px", background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", textDecoration: "none", transition: "all 0.2s" }} onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.25)"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; }}>
              View Figma<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 11L11 1M11 1H3M11 1V9" stroke="white" strokeWidth="1.5" /></svg>
            </a>
          )}
        </div>
      </div>
      {project.banner && <img src={project.banner.src} alt={project.banner.alt} style={{ display: "block", width: "100%", maxWidth: "900px", margin: "-40px auto 0", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }} />}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 32px", display: "flex", gap: "48px", flexWrap: "wrap", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        {[{ label: "Role", value: project.role }, { label: "Timeline", value: project.timeline }, { label: "Tools", value: project.tools || "Figma" }].map((m) => (
          <div key={m.label}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "4px" }}>{m.label}</p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#1a1a1a", fontWeight: 500 }}>{m.value}</p>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 32px 0" }}>
        <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: "28px", color: "#1a1a1a", marginBottom: "16px", fontWeight: 400 }}>Context</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#555", lineHeight: 1.8 }}>{project.context}</p>
      </div>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 32px" }}>
        <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: "28px", color: "#1a1a1a", marginBottom: "32px", fontWeight: 400 }}>Process</h2>
        {project.process.map((step, i) => (
          <div key={i} style={{ marginBottom: "48px", paddingLeft: "24px", borderLeft: `2px solid ${project.accent}` }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "6px" }}>Step {i + 1}</p>
            <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "18px", color: "#1a1a1a", fontWeight: 600, marginBottom: "10px" }}>{step.heading}</h3>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#666", lineHeight: 1.75 }}>{step.text}</p>
            {step.link && <p style={{ marginTop: "8px" }}><a href={step.link} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 600, color: "#1a1a1a" }}>Play it: thursdayfirenight-demo.pages.dev</a></p>}
            <ImageGallery images={step.images} layout={step.layout} />
          </div>
        ))}
      </div>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 32px 64px" }}>
        <div style={{ background: "#f5f4f0", padding: "32px" }}>
          <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: "22px", color: "#1a1a1a", marginBottom: "12px", fontWeight: 400 }}>Outcome</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#555", lineHeight: 1.75 }}>{project.outcome}</p>
        </div>
        {project.peopleImage && (
          <div style={{ marginTop: "24px" }}>
            <img src={project.peopleImage} alt={`${project.title} — the people behind the work`} style={{ width: "100%", borderRadius: "4px", display: "block" }} />
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#999", marginTop: "10px", textAlign: "center" }}>The trainees and instructors at Invictus Bakery — who this project is ultimately for.</p>
          </div>
        )}
      </div>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 32px 80px", display: "flex", justifyContent: "center" }}>
        <button onClick={onBack} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", padding: "14px 32px", background: "#1a1a1a", color: "#FCFBF9", border: "none", cursor: "pointer" }} onMouseEnter={(e) => (e.target.style.background = "#333")} onMouseLeave={(e) => (e.target.style.background = "#1a1a1a")}>← Back to {backLabel === "Projects" ? "All Projects" : backLabel}</button>
      </div>
    </div>
  );
}

function About() {
  const [showLightbox, setShowLightbox] = useState(false);
  return (
    <section id="about" style={{ padding: "80px 32px", maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: "clamp(28px, 5vw, 40px)", color: "#1a1a1a", marginBottom: "24px", fontWeight: 400 }}>A bit about me</h2>
      <img src="/images/headshot.jpg" alt="Jacob Brown at the summit of Mt. Fuji" onClick={() => setShowLightbox(true)} style={{ width: "340px", height: "auto", objectFit: "cover", borderRadius: "4px", marginBottom: "32px", border: "1px solid rgba(0,0,0,0.08)", cursor: "pointer", transition: "transform 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.01)")} onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")} />
      {showLightbox && (
        <div onClick={() => setShowLightbox(false)} style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "32px", cursor: "zoom-out" }}>
          <div style={{ maxWidth: "90vw", maxHeight: "90vh" }}>
            <img src="/images/headshot.jpg" alt="Jacob Brown at the summit of Mt. Fuji" style={{ maxWidth: "100%", maxHeight: "85vh", display: "block", boxShadow: "0 20px 80px rgba(0,0,0,0.4)" }} />
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.7)", textAlign: "center", marginTop: "12px" }}>At the top of Mount Fuji, Japan</p>
          </div>
        </div>
      )}
      <div style={{ display: "flex", gap: "60px", flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 400px" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#555", lineHeight: 1.8, marginBottom: "16px" }}>I'm Jacob Brown, a junior at UNC Chapel Hill pursuing a double major in Computer Science and English with a concentration in Creative Writing, graduating in 2027. I recently completed a semester abroad in Dublin, Ireland, where I built apps on cross-functional teams and studied entrepreneurship.</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#555", lineHeight: 1.8, marginBottom: "16px" }}>At UNC, I'm a UX Developer on App Team and a UI/UX Designer with CS + Social Good, where I design websites and apps for local nonprofits. I'm also the Product Manager for Invictus Bakery, a NYC-based nonprofit, where I started as the designer and now own the roadmap for their internal operations dashboard. I've also won "Most Creative Design" at hackathons and placed <a href="https://www.solhacks.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#1a1a1a", textDecoration: "underline" }}>third at SolHacks 2025</a> building React/Next.js apps.</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#555", lineHeight: 1.8 }}>I care about making things that are creative, perspicuous, and awesome. When I'm not designing, I'm writing, reading, or traveling. The picture of me is at the top of Mount Fuji while visiting Japan.</p>
        </div>
        <div style={{ flex: "0 0 auto" }}>
          {[{ label: "Product", items: "User Research, User Stories, Roadmapping, Backlog Management, Release Planning" }, { label: "Design", items: "Figma, Wireframing, Prototyping, Product Design, User Research, Information Architecture" }, { label: "Development", items: "React, Next.js, HTML/CSS, JavaScript, Java, Python, Git" }, { label: "Methods", items: "Agile, Design Critiques, Usability Testing, Cross-Functional Collaboration" }].map((s) => (
            <div key={s.label} style={{ marginBottom: "24px" }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#999", marginBottom: "6px" }}>{s.label}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#555", lineHeight: 1.6, maxWidth: "240px" }}>{s.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <a href="mailto:fillerjwbrown@gmail.com">fillerjwbrown@gmail.com</a>
      <a href="https://www.linkedin.com/in/jake-brown-74a133278/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="tel:+19106855066">(910) 685-5066</a>
    </section>
  );
}

// Pages live in the URL (#/about, #/resume, #/project/id), so links and the back button work.
const readRoute = () => window.location.hash.replace(/^#\/?/, "").split("/");

export default function Portfolio() {
  const [[page, id], setRoute] = useState(readRoute);
  useEffect(() => {
    const onChange = () => { setRoute(readRoute()); window.scrollTo({ top: 0, behavior: "instant" }); };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const project = page === "project" && PROJECTS.find((p) => p.id === id);
  const current = page === "about" || page === "resume" ? page : "home";
  const open = (p) => { window.location.hash = `/project/${p.id}`; };

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #FCFBF9; -webkit-font-smoothing: antialiased; font-family: 'DM Sans', sans-serif; }
      `}</style>
      {project ? (
        <>
          <CaseStudy key={project.id} project={project} onBack={() => { window.location.hash = "/"; }} />
        </>
      ) : (
        <>
          <Masthead page={current} />
          {current === "home" && <main><WallWork projects={PROJECTS} layout={HOME_LAYOUT} onOpen={open} /></main>}
          {current === "about" && <main className="page"><About /></main>}
          {current === "resume" && <Resume />}
          <Contact />
          <footer style={{ padding: "24px 32px", textAlign: "center" }}><p style={{ fontSize: "12px", color: "#999" }}>© 2026 Jacob Brown</p></footer>
        </>
      )}
    </>
  );
}
