const EXPERIENCE = [
  { title: "Product Manager", org: "Invictus Bakery (nonprofit), New York, NY", dates: "Summer 2026 – Present", path: "UI/UX Designer → Product Manager",
    text: "I own the product end to end for a nonprofit baking program. I started as the designer and stepped into the PM role when the Amazon Fellows rolled off. I interviewed staff, admins, and app users and pulled their needs into requirements, user stories, and acceptance criteria covering every user group, moving the organization from paper records to one digital system. I coordinate Amazon Fellows and Qison's dev team, own the roadmap, backlog, and release planning, and am building the technical contributor pipeline." },
  { title: "Head Teacher & UX Developer", org: "App Team, UNC Chapel Hill", dates: "Fall 2025 – Present", path: "UX Bootcamp → Apprentice → UX Developer → Head Teacher",
    text: "I run the apprenticeship course that trains freshmen and sophomores in product design and product management. I own features from concept to ship for real clients, track the work in Jira, use Amplitude data to spot problems worth solving, run user research and usability tests, and present recommendations to developers and stakeholders." },
  { title: "UI/UX Designer", org: "CS + Social Good, UNC Chapel Hill", dates: "Aug 2025 – Present",
    text: "I work with developers, designers, and product managers on projects for UNC and nonprofit partners. I turn user needs into specs in Figma, manage the work in Jira, and use Amplitude to see whether what we built actually helps people." },
  { title: "Editor-in-Chief, Social Media Head & Web Developer", org: "The Weekly Weirdo, UNC Chapel Hill", dates: "Sep 2024 – Present",
    text: "I built the satire paper's brand and website from scratch, grew Instagram from 0 to 500+ followers, and wrote 20+ articles." },
  { title: "DJ, Designer & Music Reporter", org: "WXYC 89.3 FM",
    text: "I DJ at UNC's student radio station, cover Hopscotch Music Festival every year, interview artists and fans, design station graphics, and help the tech team that keeps the broadcast running." },
  { title: "Server & Trainer", org: "The Basics",
    text: "I moved up through 4 roles in 4 years at a fast-paced restaurant, trained 2 entry-level hires who went on to full-time positions, and coordinated the team through 150–200 orders a day." },
  { title: "Lighting & Set Designer", org: "Thalian Hall",
    text: "I designed lighting for kids' theatre shows and ran lights for mainstage productions, taking each design from concept to live show." },
];

const SKILLS = [
  ["Product", "Product discovery, user research, usability testing, requirements, user stories and acceptance criteria, roadmapping, backlog management, release planning, go-to-market"],
  ["Design", "Figma, wireframing, prototyping, design systems, accessibility (WCAG)"],
  ["Technical", "React/Next.js, JavaScript, SwiftUI, C++, AI-assisted prototyping, machine learning (coursework)"],
  ["Tools", "Jira, Amplitude, Tableau, Salesforce, Slack, Google Workspace"],
];

export default function Resume() {
  return (
    <main className="page resume">
      <h1>Resume</h1>
      <button className="print" onClick={() => window.print()}>Print or save as PDF</button>

      <h2>Experience</h2>
      {EXPERIENCE.map((job) => (
        <article key={job.org}>
          <h3>{job.title}</h3>
          <p className="where">{job.org}{job.dates ? `, ${job.dates}` : ""}</p>
          {job.path && <p className="path">{job.path}</p>}
          <p>{job.text}</p>
        </article>
      ))}

      <h2>Projects</h2>
      <article>
        <h3>Snippet</h3>
        <p>Took a songwriting app from user interviews and a design system through hi-fi Figma prototypes to a working SwiftUI build.</p>
      </article>
      <article>
        <h3>Hackathons</h3>
        <p>Shipped 3 apps in 24-hour sprints, winning "Most Creative Design" at BiT and placing 3rd at SolHacks 2025.</p>
      </article>

      <h2>Education</h2>
      <article>
        <h3>University of North Carolina at Chapel Hill</h3>
        <p className="where">Computer Science and English (Creative Writing), Aug 2024 – Dec 2027</p>
        <p>GPA 3.85, James L. White Scholarship, Dean's List</p>
      </article>
      <article>
        <h3>Trinity College Dublin</h3>
        <p className="where">Study abroad in entrepreneurship and product design, Spring 2026</p>
        <p>Scoped product features with an international team and pitched a go-to-market plan.</p>
      </article>

      <h2>Skills</h2>
      {SKILLS.map(([label, text]) => <p key={label}><strong>{label}:</strong> {text}</p>)}
    </main>
  );
}
