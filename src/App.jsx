import "./styles.css";

const PROJECTS = [
{
title: "Diet App",
subtitle: "Meal selection flow",
description:
"Clean UI for meal selection + profile view, responsive layout and good UX.",
demo: "https://diet-decision-assistant.onrender.com/",
repo: "https://github.com/ddiambb/diet-decision-assistant",
image:
"https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=60",
},
{
title: "Movie App",
subtitle: "Search + movie details",
description:
"Movie browsing experience with a details view and real app-style UI.",
demo: "https://movie-reels.vercel.app/",
repo: "https://github.com/ddiambb/movie-reels.git",
image:
"https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=60",
},
{
title: "Netflix Clone",
subtitle: "Streaming-style UI + navigation",
description:
"A Netflix-inspired layout with browsing, details, and clean UI components.",
demo: "https://netflix-clone-phi-nine-75.vercel.app/",
repo: "https://github.com/ddiambb/netflix-clone",
image:
"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=60",
posterClass: "netflix",
},
{
title: "Solar / Planet Math Project",
subtitle: "Math + visuals",
description:
"A project that shows logic + math working together to create visual patterns.",
demo: "https://ddiambb.github.io/interactive-port.-project/",
repo: "https://github.com/ddiambb/interactive-port.-project",
image:
"https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=1200&q=60",
},
{
title: "YouTube Clone",
subtitle: "Video-style layout + UI",
description:
"A YouTube-inspired layout with responsive styling and clean navigation.",
demo: "https://youtube-clone-eight-pearl-58.vercel.app/",
repo: "https://github.com/ddiambb/youtube-clone.git",
image:
"https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=60",
},
];

export default function App() {
return (
<div className="page">
{/* HERO */}
<header className="hero">
<div className="heroOverlay" />

<nav className="nav">
<div className="brand">
<div className="logo">Y</div>
<div>
<div className="brandName">Yarie Cale Leake</div>
<div className="brandRole">Entry-Level Front-End Developer</div>
</div>
</div>

<div className="navLinks">
<a className="navLink" href="#projects">Projects</a>
<a className="navLink" href="#skills">Skills</a>
<a className="navLink" href="#contact">Contact</a>
</div>
</nav>

<div className="heroContent">
<h1 className="headline">Front-end projects that feel like real apps.</h1>
<p className="subhead">
React • JavaScript • CSS • APIs • Responsive UI • Clean layouts
</p>

<div className="heroButtons">
<a
className="btn primary"
href="https://github.com/ddiambb"
target="_blank"
rel="noreferrer"
>
GitHub
</a>

<a className="btn" href="#projects">View Projects</a>

<a className="btn" href="mailto:ddiambb@gmail.com">Email Me</a>
</div>
</div>
</header>


{/* MAIN */}
<main className="main">
<section id="projects" className="section">
<div className="sectionHeader">
<h2 className="sectionTitle">Featured Projects</h2>
<p className="sectionNote">Click Live Demo to see the apps.</p>
</div>

<div className="grid">
{PROJECTS.map((p) => (
<article className="card" key={p.title}>
<div
className={`poster ${p.posterClass ?? ""}`}
style={{ backgroundImage: `url(${p.image})` }}
aria-hidden="true"
>
<div className="posterFade" />
<div className="posterText">
<div className="posterTitle">{p.title}</div>
<div className="posterSub">{p.subtitle}</div>
</div>
</div>

<div className="cardBody">
<p className="desc">{p.description}</p>

<div className="actions">
<a className="btn primary" href={p.demo} target="_blank" rel="noreferrer">
Live Demo
</a>

{p.repo ? (
<a className="btn" href={p.repo} target="_blank" rel="noreferrer">
Repo
</a>
) : (
<span className="hint">Repo optional</span>
)}
</div>
</div>
</article>
))}
</div>
</section>

<section id="skills" className="section">
<div className="sectionHeader">
<h2 className="sectionTitle">Skills</h2>
<p className="sectionNote">What I’m using most right now.</p>
</div>

<div className="pillRow">
{[
"HTML",
"CSS",
"JavaScript",
"React",
"Vite",
"REST APIs",
"Git/GitHub",
"Responsive Design",
"Testing (Jest basics)",
].map((s) => (
<span className="pill" key={s}>{s}</span>
))}
</div>
</section>

<section id="contact" className="section">
<div className="contact">
<div>
<h2 className="sectionTitle">Contact</h2>
<p className="sectionNote">
Best way to reach me: email. GitHub has my code + projects.
</p>
</div>

<div className="contactActions">
<a className="btn primary" href="mailto:ddiambb@gmail.com">Email</a>
<a
className="btn"
href="https://github.com/ddiambb"
target="_blank"
rel="noreferrer"
>
GitHub
</a>

</div>
</div>
</section>

<footer className="footer">
© {new Date().getFullYear()} Yarie Cale Leake
</footer>
</main>
</div>
);
}
