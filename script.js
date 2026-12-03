// ---------- data ----------
const SKILLS = [
  ["Java", "lang"], ["Golang", "lang"], ["Python", "lang"], ["JavaScript", "lang"],
  ["Gin", "fw"], ["GORM", "fw"], ["Spring Boot", "fw"], ["Spring MVC", "fw"], ["Spring Data JPA", "fw"],
  ["Hibernate", "fw"], ["FastAPI", "fw"], ["ReactJS", "fw"],
  ["AWS ECS", "cloud"], ["ECR", "cloud"], ["Lambda", "cloud"], ["API Gateway", "cloud"], ["S3", "cloud"],
  ["SQS", "cloud"], ["AWS CDK", "cloud"], ["Docker", "cloud"], ["GitHub Actions", "cloud"], ["CI/CD", "cloud"],
  ["PostgreSQL", "data"], ["MySQL", "data"], ["DB2", "data"], ["AWS Valkey", "data"], ["In-Memory Caching", "data"],
  ["OpenTelemetry", "obs"], ["Grafana", "obs"], ["CloudWatch", "obs"],
  ["TDD", "test"], ["Testify", "test"], ["JUnit", "test"], ["Mockito", "test"], ["k6", "test"], ["SonarQube", "test"], ["CycloneDX SBOM", "test"],
  ["Microservices", "concept"], ["Distributed Systems", "concept"], ["System Design", "concept"], ["REST APIs", "concept"],
  ["Event-Driven", "concept"], ["DSA", "concept"],
  ["Claude API", "ai"], ["MCP", "ai"], ["AI Agents", "ai"], ["RAG", "ai"], ["LangChain", "ai"], ["LangGraph", "ai"],
  ["FAISS", "ai"], ["ChromaDB", "ai"], ["Prompt Engineering", "ai"], ["Claude Code", "ai"],
];
const TONE = { lang: "c3", ai: "c1", cloud: "c2", data: "", fw: "", obs: "c2", test: "", concept: "" };

const PROJECTS = [
  {
    title: "saheli ai", color: "#d4687f", tag: "Top 10 · GoDaddy Hackathon 2026",
    line: "A Hindi-first, voice-first AI business partner that takes a first-time woman entrepreneur from \u201cI sell pickles from home\u201d to a live website taking real orders.",
    stack: ["Python", "FastAPI", "Claude API", "MCP", "React", "TypeScript", "Tailwind", "SQLite", "GoDaddy API", "Docker"],
    github: "https://github.com/ananya-gta/saheli-ai", live: "https://saheliai.com",
  },
  {
    title: "ticket booking api", color: "#e2a53b", tag: "Backend · Go",
    line: "The backend for an event-booking app: a fast REST API in Go that manages events and bookings for a React Native mobile app.",
    stack: ["Go", "Fiber", "REST API", "Docker", "Docker Compose"],
    github: "https://github.com/ananya-gta/ticket-booking-app",
  },
  {
    title: "imaginai", color: "#8b7fd1", tag: "Applied AI · Text to image",
    line: "Type a sentence, get a picture: a friendly text-to-image generator inspired by DALL\u00b7E.",
    stack: ["Python", "Flask", "OpenAI API", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/ananya-gta/imgaginai",
  },
  {
    title: "inkly", color: "#2f8f86", tag: "Full stack · Work in progress",
    line: "A collaborative workspace where teams create, favourite and share boards inside their organisation.",
    stack: ["Next.js", "TypeScript", "Convex", "Clerk", "Tailwind", "Zustand"],
    github: "https://github.com/ananya-gta/inkly",
  },
  {
    title: "urbannest", color: "#3f5f9c", tag: "Full stack · MERN",
    line: "A real-estate marketplace to buy, sell and rent homes, with secure sign-in, listings and user profiles.",
    stack: ["MongoDB", "Express", "React", "Node.js", "JWT", "Redux", "Tailwind"],
    github: "https://github.com/ananya-gta/UrbanNest",
  },
  {
    title: "nirvana store", color: "#e07a52", tag: "Full stack · E-commerce",
    line: "An online shopping store with product listings and product pages, powered by a headless CMS backend.",
    stack: ["React", "SASS", "Strapi"],
    github: "https://github.com/ananya-gta/nirvana-shopping-store",
  },
  {
    title: "sociobuzz", color: "#6fa55a", tag: "Frontend · Responsive UI",
    line: "A responsive social media website where you choose your own theme colours and font size.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ananya-gta/sociobuzz", live: "https://sociobuzz.netlify.app",
  },
];

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- header: solid on scroll, hamburger menu on phones, current section highlight ----------
(() => {
  const header = document.getElementById("siteHeader");
  const nav = document.getElementById("siteNav");
  const burger = document.getElementById("burger");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 20);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  // underline the link of the section on screen
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle("current", l.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((l) => { const t = document.querySelector(l.getAttribute("href")); if (t) io.observe(t); });
  }
})();

// ---------- scroll-drawn thread ----------
document.querySelectorAll(".draw path").forEach((p) => {
  const len = p.getTotalLength();
  p.style.setProperty("--len", len);
  p.style.setProperty("--off", len);
  const section = p.closest("section");
  const update = () => {
    const r = section.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.2)));
    p.style.setProperty("--off", len * (1 - progress * 1.15));
  };
  if (reduceMotion) p.style.setProperty("--off", 0);
  else { addEventListener("scroll", update, { passive: true }); update(); }
});

// ---------- yarn thread: from the ball she sits on, down to the portrait she holds ----------
(() => {
  const svg = document.getElementById("yarnThread");
  const NS = "http://www.w3.org/2000/svg";
  if (!svg) return;
  const edge = document.createElementNS(NS, "path"); edge.setAttribute("class", "edge");
  const body = document.createElementNS(NS, "path"); body.setAttribute("class", "body");
  const capE = document.createElementNS(NS, "circle"); capE.setAttribute("class", "edge");
  const capB = document.createElementNS(NS, "circle"); capB.setAttribute("class", "body");
  const probe = document.createElementNS(NS, "path"); probe.setAttribute("fill", "none");
  // colours: the yarn ball's darker pink at the top, fading into the portrait ribbon's softer pink
  const defs = document.createElementNS(NS, "defs");
  defs.innerHTML = `
    <linearGradient id="yarnEdge" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6a423f"/><stop offset=".5" stop-color="#6a423f"/><stop offset="1" stop-color="#6a5e53"/></linearGradient>
    <linearGradient id="yarnBody" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#cb6e7d"/><stop offset=".5" stop-color="#cb6e7d"/><stop offset="1" stop-color="#d28b8f"/></linearGradient>`;
  svg.append(defs, probe, edge, capE, body, capB);

  // where the yarn tail leaves the hero illustration (in the image's own pixels) and its direction
  const TAIL = { x: 696, y: 1121, w: 16, dir: [-0.447, 0.894] };
  // the last stretch before the portrait (in the portrait's 602 x 562 units): a little loop, then into her hands
  const LOOP = {
    wide:   { T: [890, -260], segs: [[885,-200, 860,-170, 835,-185], [810,-200, 825,-240, 855,-235], [890,-228, 890,-170, 860,-120], [800,-50, 640,-40, 500,6]] },
    narrow: { T: [720, -260], segs: [[715,-200, 700,-175, 680,-188], [660,-200, 672,-238, 698,-234], [725,-228, 728,-175, 705,-130], [680,-75, 600,-40, 500,6]] },
  };
  const PORTRAIT_W = 24;   // ribbon width in portrait units

  let pts = [], widths = [];

  const mapper = (el) => {
    const m = el.getScreenCTM(), p = el.ownerSVGElement ? el.ownerSVGElement.createSVGPoint() : el.createSVGPoint();
    return (x, y) => { p.x = x; p.y = y; const r = p.matrixTransform(m); return [r.x + scrollX, r.y + scrollY]; };
  };

  const build = () => {
    const hero = [...document.querySelectorAll(".hero-svg")].find((e) => getComputedStyle(e).display !== "none");
    const portrait = document.querySelector(".portrait-tails");
    if (!hero || !portrait) return;
    const img = hero.querySelector(".hero-illustration");
    const ix = +img.getAttribute("x"), iy = +img.getAttribute("y"), is = +img.getAttribute("width") / 930;
    const H = mapper(hero), P = mapper(portrait);
    const S = H(ix + TAIL.x * is, iy + TAIL.y * is);
    const kHero = hero.getScreenCTM().a * is;     // image pixels -> screen pixels
    const kPor = portrait.getScreenCTM().a;
    const loop = innerWidth <= 900 ? LOOP.narrow : LOOP.wide;
    const T = P(...loop.T);
    const t = TAIL.dir;
    const f = (a) => a.map((v) => v.toFixed(1)).join(",");
    let d = `M${f(S)}`;
    const portraitMode = hero.classList.contains("hero-svg--portrait");
    if (portraitMode) {
      // phones: run down the right-hand side, clear of "portfolio.", then on into the about section
      const title = hero.querySelector(".title").getBBox();
      const V = H(Math.min(985, title.x + title.width + 30), 1330);
      const a = Math.hypot(V[0] - S[0], V[1] - S[1]) * 0.35;
      d += ` C${f([S[0] + t[0] * a, S[1] + t[1] * a])} ${f([V[0], V[1] - a])} ${f(V)}`;
      const b = (T[1] - V[1]) * 0.45;
      d += ` C${f([V[0], V[1] + b])} ${f([T[0], T[1] - b])} ${f(T)}`;
    } else {
      const dist = Math.hypot(T[0] - S[0], T[1] - S[1]);
      const a = Math.min(110, dist * 0.3);
      d += ` C${f([S[0] + t[0] * a, S[1] + t[1] * a])} ${f([T[0] + 40, T[1] - Math.min(120, dist * 0.3)])} ${f(T)}`;
    }
    loop.segs.forEach((sg) => { d += ` C${f(P(sg[0], sg[1]))} ${f(P(sg[2], sg[3]))} ${f(P(sg[4], sg[5]))}`; });
    probe.setAttribute("d", d);
    const E = P(500, 6);
    defs.querySelectorAll("linearGradient").forEach((g) => {
      g.setAttribute("x1", S[0]); g.setAttribute("y1", S[1]); g.setAttribute("x2", E[0]); g.setAttribute("y2", E[1]);
    });

    // sample the centre line; width grows smoothly from the thin yarn tail to the thicker ribbon at the portrait
    const L = probe.getTotalLength(), n = Math.max(80, Math.min(500, Math.round(L / 5)));
    const w0 = TAIL.w * kHero, w1 = PORTRAIT_W * kPor;
    pts = []; widths = [];
    for (let i = 0; i <= n; i++) {
      const q = probe.getPointAtLength((L * i) / n);
      const u = i / n, e = u * u * (3 - 2 * u);
      pts.push([q.x, q.y]); widths.push(w0 + (w1 - w0) * e);
    }
    const about = document.getElementById("about");
    const W = document.documentElement.clientWidth, Hh = about.offsetTop + about.offsetHeight;
    svg.setAttribute("width", W); svg.setAttribute("height", Hh);
    svg.setAttribute("viewBox", `0 0 ${W} ${Hh}`);
    svg.style.width = W + "px"; svg.style.height = Hh + "px";
    draw();
  };

  const ribbon = (m, scale) => {
    const left = [], right = [];
    for (let i = 0; i < m; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
      const h = (widths[i] * scale) / 2;
      left.push(`${(pts[i][0] + nx * h).toFixed(1)},${(pts[i][1] + ny * h).toFixed(1)}`);
      right.push(`${(pts[i][0] - nx * h).toFixed(1)},${(pts[i][1] - ny * h).toFixed(1)}`);
    }
    return m > 1 ? `M${left.join("L")}L${right.reverse().join("L")}Z` : "";
  };

  let shown = -1;
  const draw = () => {
    if (!pts.length) return;
    let m = pts.length;
    if (!reduceMotion) {
      // "pull" the thread as you scroll: it is drawn down to just below the middle of the screen
      const limit = scrollY + innerHeight * 0.8;
      m = pts.findIndex((p) => p[1] > limit);
      if (m === -1) m = pts.length;
    }
    if (m === shown) return;
    shown = m;
    edge.setAttribute("d", ribbon(m, 1));
    body.setAttribute("d", ribbon(m, 0.58));
    const head = pts[Math.max(0, m - 1)], w = widths[Math.max(0, m - 1)];
    const show = m > 1 && m < pts.length;            // round tip while it is still being pulled
    [[capE, 1], [capB, 0.58]].forEach(([c, s]) => {
      c.setAttribute("cx", head[0]); c.setAttribute("cy", head[1]);
      c.setAttribute("r", show ? (w * s) / 2 : 0);
    });
  };

  const rebuild = () => { shown = -1; build(); };
  addEventListener("scroll", draw, { passive: true });
  let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(rebuild, 150); });
  addEventListener("load", rebuild);
  document.fonts && document.fonts.ready.then(rebuild);
  setTimeout(rebuild, 1300);     // after the hero's intro animation has settled
  rebuild();
})();

// ---------- journey map: Kanpur -> Indore -> Gurugram ----------
(() => {
  const STOPS = [
    { city: "kanpur, u.p.", years: "2016 – 2018", tag: "where it all began",
      items: [{ t: "Mercy Memorial School", s: "Senior Secondary Education" }] },
    { city: "indore, m.p.", years: "2019 – 2023", tag: "college, code and my first job",
      items: [{ t: "Medi-Caps University", s: "B.Tech in Computer Science · CGPA 8.76 · Aug 2019 – May 2023" },
              { t: "HiCounselor", s: "Software Developer (remote) · Apr – Oct 2023" }] },
    { city: "gurugram, haryana", years: "2023 – now", tag: "you are here",
      items: [{ t: "Volkswagen Group Digital Solutions", s: "Software Engineer · Nov 2023 – present" }] },
  ];
  const map = document.querySelector(".journey-map");
  if (!map) return;
  const wrap = document.getElementById("mapWrap");
  const card = document.getElementById("stopCard");
  const list = document.getElementById("stopList");
  const pins = [...map.querySelectorAll(".pin")];
  const wide = () => innerWidth > 900;

  STOPS.forEach((st, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<button type="button"><span class="n">${i + 1}</span><span class="c">${st.city}<small>${st.items.map((x) => x.t).join(" · ")}</small></span><span class="y">${st.years}</span></button>`;
    li.querySelector("button").addEventListener("click", () => select(i));
    li.querySelector("button").addEventListener("mouseenter", () => wide() && select(i));
    list.appendChild(li);
    pins[i].setAttribute("aria-label", `${st.city}, ${st.years}: ${st.items.map((x) => x.t).join(", ")}`);
  });

  let current = -1;
  function select(i) {
    current = i;
    const st = STOPS[i];
    card.innerHTML = `<p class="sc-city">${st.city}</p><p class="sc-years">${st.years}</p><p class="sc-tag">${st.tag}</p>` +
      st.items.map((x) => `<div class="sc-item"><b>${x.t}</b><span>${x.s}</span></div>`).join("");
    pins.forEach((p, k) => p.classList.toggle("active", k === i));
    list.querySelectorAll("button").forEach((b, k) => b.classList.toggle("active", k === i));
    place();
  }
  // on wide screens the note sits beside its pin, on phones it sits under the map
  function place() {
    if (!wide() || current < 0) { card.style.left = card.style.top = ""; return; }
    // the open, empty part of the map (centre-right) is where the note is pinned
    const W = wrap.clientWidth, H = wrap.clientHeight;
    card.style.left = `${W * 0.54}px`;
    card.style.top = `${H * 0.5}px`;
  }
  pins.forEach((p, i) => {
    p.addEventListener("mouseenter", () => select(i));
    p.addEventListener("focus", () => select(i));
    p.addEventListener("click", () => select(i));
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i); } });
  });
  addEventListener("resize", place);
  select(2);

  // draw the dotted route and drop the pins when the map scrolls into view
  if (reduceMotion || !("IntersectionObserver" in window)) map.classList.add("drawn");
  else new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { map.classList.add("drawn"); o.disconnect(); } }), { threshold: 0.35 }).observe(map);
})();

// ---------- blog: newspaper front page (titles from Medium) ----------
// Add a new post at the TOP of this list whenever you publish on Medium.
const BLOG = [
  { title: "Building a Python Boilerplate Function with Unit Testing", kicker: "python in plain english",
    date: "Oct 3, 2023", read: "6 min read",
    dek: "Writing the same code again and again? This mini project builds a reusable Python function step by step, then backs it with unit tests so you can trust it.",
    url: "https://python.plainenglish.io/building-a-python-boilerplate-function-with-unit-testing-9965434105ab" },
  { title: "Amazon Web Services (AWS): Explained in a nutshell", kicker: "aws in plain english", date: "Sep 9, 2023",
    dek: "Meet Robin, whose online store is suddenly getting busy. Through his story, a friendly tour of what AWS is and which services he would reach for.",
    url: "https://aws.plainenglish.io/amazon-web-services-aws-explained-in-a-nutshell-88b8116075d2" },
  { title: "A Beginner's Guide to SQLAlchemy ORM: Simplifying Database Interactions with Python", kicker: "python in plain english", date: "Sep 6, 2023",
    dek: "A gentle walk through SQLAlchemy ORM basics: engines, models, tables and sessions, so talking to a database from Python feels easy.",
    url: "https://python.plainenglish.io/a-beginners-guide-to-sqlalchemy-orm-simplifying-database-interactions-with-python-6874e88b6b3" },
  { title: "Binary Shift Operators Made Easy: Understanding the Basics", kicker: "bits & bytes", date: "Jun 25, 2023",
    dek: "Left shift, right shift and why they matter, explained without the head-scratching.",
    url: "https://medium.com/@ananya.gta" },
  { title: "11 Essential Steps for a Regret-Free Future: A Software Developer's Perspective in her 20s", kicker: "life & career", date: "Jun 17, 2023",
    dek: "Eleven things worth doing in your twenties, from one software developer to another.",
    url: "https://medium.com/@ananya.gta" },
];
(() => {
  const grid = document.getElementById("blogGrid");
  const date = document.getElementById("paperDate");
  if (date) date.textContent = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  if (!grid) return;
  grid.innerHTML = BLOG.map((p, i) => `
    <article class="story${i === 0 ? " lead" : ""}">
      <div>
        <p class="kicker">${p.kicker || (i === 0 ? "latest story" : "from the archive")}</p>
        <h4><a href="${p.url}" target="_blank" rel="noopener">${p.title}</a></h4>
        <p class="byline">${[p.date, p.read].filter(Boolean).join(" · ")}</p>
      </div>
      <div>
        ${p.dek ? `<p class="dek">${p.dek}</p>` : ""}
        <a class="read-on" href="${p.url}" target="_blank" rel="noopener">continue reading on Medium →</a>
      </div>
    </article>`).join("");
})();

// ---------- projects ----------
const grid = document.getElementById("projectGrid");
const dialog = document.getElementById("projectDialog");
const dialogBody = document.getElementById("dialogBody");
const pretty = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
PROJECTS.forEach((p, i) => {
  const folder = document.createElement("button");
  folder.className = "folder";
  folder.style.setProperty("--c", p.color);
  folder.setAttribute("aria-label", `Open ${p.title}`);
  folder.innerHTML = `
    <span class="folder-back"></span>
    <span class="sheet s3"></span>
    <span class="sheet s1"><i></i><i></i><i></i><i></i></span>
    <span class="sheet s2"><b>${p.title}</b><i></i><i></i><i></i></span>
    <span class="folder-front">
      <span class="folder-num">${String(i + 1).padStart(2, "0")}</span>
      <span class="folder-title">${p.title}</span>
      <span class="folder-tag">${p.tag}</span>
    </span>`;
  folder.addEventListener("click", () => {
    dialog.style.setProperty("--c", p.color);
    dialogBody.innerHTML = `
      <p class="nb-date">project ${String(i + 1).padStart(2, "0")} · ${p.tag}</p>
      <h3>${p.title}</h3>
      <p class="nb-line">${p.line}</p>
      <p class="nb-label">tech stack</p>
      <ul class="nb-stack">${p.stack.map((s) => `<li>${s}</li>`).join("")}</ul>
      <p class="nb-label">find it here</p>
      <p class="nb-links">
        <a href="${p.github}" target="_blank" rel="noopener">github → ${pretty(p.github)}</a>
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">live → ${pretty(p.live)}</a>` : ""}
      </p>`;
    dialog.showModal();
  });
  grid.appendChild(folder);
});
document.getElementById("dialogClose").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

// ---------- skills box ----------
// A small, dependency-free physics engine: chips are boxes that fall, stack,
// bounce off the walls and the cardboard box, and can be dragged / thrown.
// Touch: only the chips themselves capture touches, so the page still scrolls.
(() => {
  const arena = document.getElementById("arena");
  const layer = document.getElementById("chipLayer");
  const box = document.getElementById("box");
  const repack = document.getElementById("repack");
  const hint = document.querySelector(".skills .hint");
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (hint && !canHover) hint.textContent = "tap the box to unpack it. Drag the skills around.";

  const chips = SKILLS.map(([name, cat]) => {
    const el = document.createElement("span");
    el.className = `skill-chip ${TONE[cat]}`;
    el.textContent = name;
    return el;
  });

  // reduced motion: just show the skills laid out, no physics
  if (reduceMotion) {
    arena.classList.add("static");
    chips.forEach((c) => layer.appendChild(c));
    box.classList.add("open");
    return;
  }

  const G = 2600, DT = 1 / 60, ITER = 16;
  let bodies = [], W = 0, H = 0, raf = 0, opened = false, tidy = false, calm = 0, spawnTimer = 0, lastW = 0;

  // make the arena tall enough for every chip to land without piling past the top
  const sizeArena = () => {
    arena.style.minHeight = "";
    W = arena.clientWidth;
    let area = 0;
    chips.forEach((c) => { if (!c.isConnected) { c.style.visibility = "hidden"; layer.appendChild(c); } area += c.offsetWidth * c.offsetHeight; });
    const need = (area / W) * (W < 600 ? 1.35 : 1.1) + box.offsetHeight + 80;
    H = Math.max(arena.clientHeight, Math.ceil(need));
    arena.style.minHeight = H + "px";
    H = arena.clientHeight;
    lastW = W;
  };

  const boxRect = () => {
    const bw = box.offsetWidth, bh = box.offsetHeight;
    const narrow = W < 600;                       // on phones the box sits in the bottom-right corner
    return { x: narrow ? W - bw / 2 - 34 : W / 2, y: H - bh / 2, hw: bw / 2, hh: bh / 2, narrow };
  };

  // push body b out of a fixed rectangle s
  const collideStatic = (b, s) => {
    const dx = b.x - s.x, dy = b.y - s.y;
    const ox = b.hw + s.hw - Math.abs(dx), oy = b.hh + s.hh - Math.abs(dy);
    if (ox <= 0 || oy <= 0) return;
    if (ox < oy || dy > 0) { b.x += Math.sign(dx || 1) * ox; if (b.vx * dx < 0) b.vx *= -0.3; }   // never push a chip down through the floor
    else {
      b.y += Math.sign(dy || 1) * oy;
      if (b.vy * dy < 0) { b.vy *= -0.15; b.vx *= 0.85; }
      // the box top is a little "roof": anything resting on it slides off to the nearer side
      // (only when there is room beside the box; on phones chips may pile on top of it)
      if (dy < 0) {
        const left = s.x - s.hw, right = W - s.x - s.hw;
        let dir = Math.sign(dx || (Math.random() - 0.5));
        if ((dir < 0 ? left : right) < 150) dir = -dir;
        if ((dir < 0 ? left : right) >= 150) b.vx += dir * 60;
      }
    }
  };

  const collidePair = (a, b) => {
    if (a.ghost > 0 || b.ghost > 0) return;   // freshly launched chips fly through the pile
    const dx = b.x - a.x, dy = b.y - a.y;
    const ox = a.hw + b.hw - Math.abs(dx), oy = a.hh + b.hh - Math.abs(dy);
    if (ox <= 0 || oy <= 0) return;
    // dragged chips are immovable while held
    const ia = a.drag ? 0 : 1, ib = b.drag ? 0 : 1, sum = ia + ib;
    if (!sum) return;
    // small side overlaps are pushed apart sideways; deeper ones pop the upper chip on top
    // (otherwise a row wider than the space available could never be separated)
    if (ox < oy * 0.5) {
      const n = Math.sign(dx || 1), c = ox / sum;
      a.x -= n * c * ia; b.x += n * c * ib;
      const rv = (b.vx - a.vx) * n;
      if (rv < 0) { const j = -1.2 * rv / sum; a.vx -= n * j * ia; b.vx += n * j * ib; }
    } else {
      // vertical contact: the upper chip rests on the lower one ("shock propagation").
      // Only the upper chip moves, so piles stay solid instead of sinking into each other.
      let up = dy < 0 ? b : a, low = up === a ? b : a;
      if (up.drag) { const t = up; up = low; low = t; }       // a held chip pushes the other one away
      if (up.drag) return;
      up.y += (up.y < low.y ? -oy : oy);
      if ((up.y < low.y && up.vy > low.vy) || (up.y > low.y && up.vy < low.vy)) {
        up.vy = low.vy;
        up.vx += (low.vx - up.vx) * 0.2;                     // friction between stacked chips
      }
    }
  };

  const bounds = (s) => {
    for (const b of bodies) {
      if (b.drag) continue;
      if (!(b.ghost > 0)) collideStatic(b, s);
      if (b.x - b.hw < 0) { b.x = b.hw; if (b.vx < 0) b.vx *= -0.4; }
      if (b.x + b.hw > W) { b.x = W - b.hw; if (b.vx > 0) b.vx *= -0.4; }
      if (b.y - b.hh < 0) { b.y = b.hh; if (b.vy < 0) b.vy *= -0.3; }
      if (b.y + b.hh > H) { b.y = H - b.hh; if (b.vy > 0) b.vy *= -0.15; b.vx *= 0.82; }
    }
  };

  const step = () => {
    const s = boxRect();
    for (const b of bodies) {
      if (b.ghost > 0) {
        b.ghost -= DT;
        const inBox = Math.abs(b.x - s.x) < s.hw + b.hw && b.y + b.hh > s.y - s.hh;
        if (b.vy > 0 && inBox) { b.vy = -700 - Math.random() * 300; b.vx = (b.x < s.x ? -1 : 1) * (200 + Math.random() * 300); b.ghost = 0.3; }
        else if (b.vy > 0) b.ghost = 0;                // solid again once it starts falling
      }
      if (b.drag) continue;
      b.vy += G * DT;
      b.vx *= 0.996;
      b.x += b.vx * DT; b.y += b.vy * DT;
    }
    bodies.sort((p, q) => q.y - p.y);
    for (let k = 0; k < ITER; k++) {
      bounds(s);
      for (let i = 0; i < bodies.length; i++)
        for (let j = i + 1; j < bodies.length; j++) collidePair(bodies[i], bodies[j]);
    }
    bounds(s);
  };

  // if the settled pile reaches the top, make the arena taller instead of squashing chips
  const growIfNeeded = () => {
    let stuck = false;
    for (const b of bodies) {
      // a chip that has been pinned near the top for a while means the pile is too tall
      b.ceil = !(b.ghost > 0) && !b.drag && b.y - b.hh < 30 ? (b.ceil || 0) + 1 : 0;
      if (b.ceil > 40) stuck = true;
    }
    if (!stuck) return;
    const grow = 90;
    H += grow;
    arena.style.minHeight = H + "px";
    for (const b of bodies) { b.y += grow; b.ceil = 0; }
  };

  const render = () => {
    for (const b of bodies) {
      const tilt = b.drag ? b.vx * 0.00012 : Math.max(-0.35, Math.min(0.35, b.vx * 0.0005));
      b.el.style.transform = `translate(${b.x - b.hw}px, ${b.y - b.hh}px) rotate(${b.rest + tilt}rad)`;
    }
  };

  const loop = () => {
    step(); growIfNeeded(); render();
    const moving = bodies.some((b) => b.drag || Math.abs(b.vx) > 8 || Math.abs(b.vy) > 8);
    calm = moving || spawnTimer ? 0 : calm + 1;
    raf = calm > 45 ? 0 : requestAnimationFrame(loop);   // sleep when everything has settled
  };
  const wake = () => { calm = 0; if (!raf) raf = requestAnimationFrame(loop); };

  // ---- dragging (mouse + touch) ----
  const grab = (b) => (e) => {
    e.preventDefault();
    try { b.el.setPointerCapture(e.pointerId); } catch {}
    b.el.classList.add("grabbing");
    const r = arena.getBoundingClientRect();
    b.drag = { ox: e.clientX - r.left - b.x, oy: e.clientY - r.top - b.y, t: performance.now() };
    b.vx = b.vy = 0;
    wake();
  };
  const move = (b) => (e) => {
    if (!b.drag) return;
    const r = arena.getBoundingClientRect(), now = performance.now();
    const nx = Math.max(b.hw, Math.min(W - b.hw, e.clientX - r.left - b.drag.ox));
    const ny = Math.max(b.hh, Math.min(H - b.hh, e.clientY - r.top - b.drag.oy));
    const dt = Math.max(8, now - b.drag.t) / 1000;
    b.vx = 0.6 * b.vx + 0.4 * (nx - b.x) / dt;   // smoothed, used for the throw
    b.vy = 0.6 * b.vy + 0.4 * (ny - b.y) / dt;
    b.x = nx; b.y = ny; b.drag.t = now;
  };
  const drop = (b) => () => {
    if (!b.drag) return;
    b.drag = null;
    b.el.classList.remove("grabbing");
    const cap = 2600;
    b.vx = Math.max(-cap, Math.min(cap, b.vx));
    b.vy = Math.max(-cap, Math.min(cap, b.vy));
    wake();
  };

  // ---- phones: chips arc out of the box and land in tidy rows (still draggable) ----
  const openTidy = () => {
    W = lastW = arena.clientWidth;
    const gap = 8, top = 56, bw = box.offsetWidth, bh = box.offsetHeight;
    let x = 0, y = top, rowH = 0;
    const slots = chips.map((el) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      if (x + w > W) { x = 0; y += rowH + gap; rowH = 0; }
      const slot = { el, x, y, w, h };
      x += w + gap; rowH = Math.max(rowH, h);
      return slot;
    });
    H = y + rowH + 28 + bh;
    arena.style.minHeight = H + "px";
    H = arena.clientHeight;
    const sx = arena.clientWidth - bw / 2 - 34, sy = H - bh;     // box mouth (box sits bottom-right on phones)
    slots.forEach((p, i) => {
      const { el } = p;
      el.style.visibility = "visible";
      el.classList.add("out");
      const from = `translate(${sx - p.w / 2}px, ${sy}px) rotate(0rad)`;
      const peak = Math.min(p.y, sy) - 60 - Math.random() * 80;
      const mid = `translate(${(sx - p.w / 2 + p.x) / 2}px, ${peak}px) rotate(${(Math.random() - 0.5) * 0.6}rad)`;
      const to = `translate(${p.x}px, ${p.y}px) rotate(${(Math.random() - 0.5) * 0.05}rad)`;
      el.style.transform = to;
      el.animate([{ transform: from, opacity: 0 }, { transform: mid, opacity: 1, offset: 0.45 }, { transform: to }],
        { duration: 650, delay: i * 28, easing: "cubic-bezier(.3,.7,.4,1)", fill: "backwards" });
      // free dragging; the chip stays where it is dropped
      const b = { x: p.x, y: p.y, w: p.w, h: p.h };
      el.onpointerdown = (e) => {
        e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch {} el.classList.add("grabbing");
        b.ox = e.clientX - b.x; b.oy = e.clientY - b.y; b.dragging = true;
      };
      el.onpointermove = (e) => {
        if (!b.dragging) return;
        b.x = Math.max(0, Math.min(W - b.w, e.clientX - b.ox));
        b.y = Math.max(0, Math.min(H - b.h, e.clientY - b.oy));
        el.style.transform = `translate(${b.x}px, ${b.y}px) rotate(-0.04rad)`;
      };
      el.onpointerup = el.onpointercancel = () => {
        b.dragging = false; el.classList.remove("grabbing");
        el.style.transform = `translate(${b.x}px, ${b.y}px) rotate(${(Math.random() - 0.5) * 0.05}rad)`;
      };
    });
  };

  const open = () => {
    if (opened) return;
    opened = true;
    box.classList.add("open");
    box.setAttribute("aria-expanded", "true");
    repack.hidden = false;
    if (arena.clientWidth < 600) { tidy = true; openTidy(); return; }
    tidy = false;
    sizeArena();
    const s = boxRect();
    const order = [...chips].sort(() => Math.random() - 0.5);
    let i = 0;
    spawnTimer = setInterval(() => {
      if (i >= order.length) { clearInterval(spawnTimer); spawnTimer = 0; return; }
      const el = order[i++];
      el.style.visibility = "visible";
      const hw = el.offsetWidth / 2, hh = el.offsetHeight / 2;
      const side = s.narrow ? -1 : i % 2 ? 1 : -1;     // alternate left / right (phones: all to the left)
      const room = s.narrow ? s.x - s.hw : W / 2;
      const reach = room * (s.narrow ? 0.2 + Math.random() * 1.0 : 0.25 + Math.random() * 0.85);
      const b = {
        el, hw, hh, ghost: 0.28,
        x: s.x + (Math.random() - 0.5) * s.hw,
        y: s.y - s.hh + hh + 4,                        // starts inside the box mouth
        vx: side * reach * (s.narrow ? 1.6 : 1.25),
        vy: -(W < 600 ? 650 + Math.random() * 450 : 1000 + Math.random() * 600),
        rest: (Math.random() - 0.5) * 0.08,
        drag: null,
      };
      el.onpointerdown = grab(b); el.onpointermove = move(b);
      el.onpointerup = el.onpointercancel = drop(b);
      bodies.push(b);
      el.classList.add("out");
      wake();
    }, 40);
  };

  const close = () => {
    clearInterval(spawnTimer); spawnTimer = 0;
    cancelAnimationFrame(raf); raf = 0;
    bodies = [];
    chips.forEach((c) => { c.getAnimations().forEach((a) => a.cancel()); c.style.visibility = "hidden"; c.style.transform = ""; c.classList.remove("out"); });
    opened = false;
    box.classList.remove("open");
    box.setAttribute("aria-expanded", "false");
    repack.hidden = true;
    arena.style.minHeight = "";
  };

  if (canHover) box.addEventListener("mouseenter", open);
  box.addEventListener("click", open);
  repack.addEventListener("click", close);

  // only react to WIDTH changes: on phones the height changes every time the
  // address bar hides while scrolling, which used to reset the whole box
  let resizeT;
  addEventListener("resize", () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (!opened || arena.clientWidth === lastW) return;
      if (tidy || arena.clientWidth < 600) { close(); open(); return; }
      const sx = arena.clientWidth / lastW;
      bodies.forEach((b) => { b.x *= sx; });
      sizeArena();
      wake();
    }, 200);
  });

  sizeArena(); arena.style.minHeight = ""; // pre-measure chips (hidden) so opening is instant
})();
