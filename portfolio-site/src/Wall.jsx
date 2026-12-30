import "@fontsource/chango";
import "@fontsource/dm-sans/300.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/dm-serif-display";
import "./wall.css";

// [file, left %, top %, width %, tilt]
const PILE = [
  ["tfn-thanksgiving", 1, 8, 20, -9],
  ["tfn-spooky", 14, 48, 30, 6],
  ["tfn-sandwich", 26, 3, 19, 4],
  ["tfn-cube", 40, 40, 30, -5],
  ["tfn-card-back", 45, 5, 27, 8],
  ["tfn-wants-you", 64, 12, 21, -6],
  ["tfn-first-flyer", 82, 4, 16, 7],
  ["tfn-missing-1", 68, 57, 31, 4],
];

// Phone apps show three screens side by side so they fill the box.
const SCREENS = {
  snippet: ["snippet_splash.png", "snippet_onboarding_light.png", "snippet_onboarding_dark_last.png"],
  tunedin: ["iPhone_13___14_-_1.png", "Home_Page.png", "Feed_Page.png"],
};

function Poster({ project, size, onOpen }) {
  return (
    <button className={`poster ${size} poster-${project.id}`} style={{ "--ink": project.color }} onClick={onOpen}>
      <span className="art">
        {project.id === "firenight" ? (
          <span className="pile">
            {PILE.map(([file, x, y, w, r]) => (
              <img key={file} src={`/images/${file}.jpg`} alt="" loading="lazy" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, transform: `rotate(${r}deg)` }} />
            ))}
          </span>
        ) : SCREENS[project.id] ? (
          <span className="phones">
            {SCREENS[project.id].map((file) => <img key={file} src={`/images/${file}`} alt="" loading="lazy" />)}
          </span>
        ) : (
          <img src={project.preview} alt="" loading="lazy" />
        )}
      </span>
      <span className="copy">
        <span className="title">{project.title}</span>
        <span className="line">{project.headline}</span>
        <span className="meta">{project.role}, {project.timeline}</span>
      </span>
    </button>
  );
}

export function Work({ projects, layout, onOpen }) {
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  return (
    <section id="work" className="work">
      <div className="posters">
        {layout.flatMap((group) => group.ids.map((id) => byId[id] && (
          <Poster key={id} project={byId[id]} size={id === "firenight" ? "wide" : group.type === "list" ? "small" : "half"} onOpen={() => onOpen(byId[id])} />
        )))}
      </div>
    </section>
  );
}
