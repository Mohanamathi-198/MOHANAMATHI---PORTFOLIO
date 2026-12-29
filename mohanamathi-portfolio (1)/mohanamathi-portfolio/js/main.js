/* ===== EDITABLE CONTENT ===== */
// Add permanent designs: put the file in assets/designs/ and list it here.
const PERMANENT_DESIGNS = [
  // { src: "assets/designs/poster1.jpg", title: "Festival poster", cat: "Poster" },
];
// Fill in links when you have them (leave "" to show a placeholder).
const PROJECTS = {
  agri: { name: "AgriMind_X", text: "An agriculture-focused project exploring location-based weather, soil information, crop suitability, and interactive crop insights.", tags: [], github: "", demo: "", img: "assets/projects/agrimind-x.png" },
  vision: { name: "Smart Vision", text: "An assistive vision project using camera-based object detection and voice feedback, built with YOLOv8 and Flask.", tags: ["YOLOv8", "Flask", "Object detection", "Voice feedback"], github: "", demo: "", img: "assets/projects/smart-vision.png" }
};
const CONTACT_EMAIL = "mohanamathi8825@gmail.com";
const SKILLS = [
  ["Frontend Development","🌐","HTML","Used to build responsive web pages during my Web Development internship at 8 Queens Technology."],
  ["Frontend Development","🎨","CSS","Used for responsive, user-friendly layouts that work across mobile and browsers."],
  ["Frontend Development","⚡","JavaScript","Used to add interaction to the responsive web pages I developed."],
  ["AI & Creative Tools","🖌️","Canva","Part of my creative toolkit for posters, banners and social media creatives."],
  ["AI & Creative Tools","🖼️","Photoshop","Part of my creative toolkit for visual and branding work."],
  ["AI & Creative Tools","✒️","Illustrator","Part of my creative toolkit for graphics and branding material."],
  ["AI & Creative Tools","💬","Prompt Engineering","Writing clear prompts to guide AI tools toward the content and visuals I need."],
  ["AI & Creative Tools","🎬","AI Video Generation","Creating video content with AI tools."],
  ["AI & Creative Tools","🤖","AI-assisted Content & Design","Using AI tools to generate content and design drafts."],
  ["Core Competencies","🏷️","Branding","Visual content for branding and marketing campaigns."],
  ["Core Competencies","📣","Marketing","Competitor research and digital marketing trend analysis from my Social Media Optimization internship."],
  ["Core Competencies","📐","Web Layout Design","Designing user-friendly layouts for mobile and cross-browser compatibility."],
  ["Core Competencies","🧩","Problem-Solving","Structured problem-solving and process efficiency, from my Foxconn industrial training."],
  ["Core Competencies","🤝","Team Collaboration","Working in a structured team environment and following project deadlines."]
];
/* ===== CORE ===== */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const menu = $(".menu"), nav = $("#nav");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));

$$('a[href$=".html"]').forEach(a => a.addEventListener("click", e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.getAttribute("href") === location.pathname.split("/").pop()) return;
  e.preventDefault(); document.body.classList.add("out");
  setTimeout(() => { location.href = a.href; }, reduce ? 0 : 260);
}));
addEventListener("pageshow", () => document.body.classList.remove("out"));

document.addEventListener("click", e => {
  const b = e.target.closest(".btn,.tabs button,.skill,.proj");
  if (!b || reduce) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement("span");
  s.className = "rip"; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  b.appendChild(s); setTimeout(() => s.remove(), 650);
});

let raf = 0;
addEventListener("pointermove", e => {
  if (reduce || raf) return;
  raf = requestAnimationFrame(() => { raf = 0;
    document.body.style.setProperty("--mx", (e.clientX / innerWidth - .5).toFixed(3));
    document.body.style.setProperty("--my", (e.clientY / innerHeight - .5).toFixed(3)); });
});
function tilt(el) {
  el.classList.add("tilt");
  el.addEventListener("pointermove", e => {
    if (reduce || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
  });
  el.addEventListener("pointerleave", () => { el.style.transform = ""; });
}
$$(".tilt").forEach(tilt);

/* Skills */
const sg = $("#skillGrid");
if (sg) {
  let cat = "all";
  const draw = () => {
    sg.innerHTML = "";
    SKILLS.filter(s => cat === "all" || s[0] === cat).forEach(s => {
      const c = document.createElement("button");
      c.className = "card skill"; c.setAttribute("aria-expanded", "false");
      c.innerHTML = `<span class="ico" aria-hidden="true">${s[1]}</span><small>${esc(s[0])}</small><b>${esc(s[2])}</b><span class="d"><p>${esc(s[3])}</p></span>`;
      c.addEventListener("click", () => {
        const open = c.getAttribute("aria-expanded") === "true";
        $$(".skill", sg).forEach(x => x.setAttribute("aria-expanded", "false"));
        c.setAttribute("aria-expanded", String(!open));
      });
      tilt(c); sg.appendChild(c);
    });
  };
  $$(".tabs button").forEach(b => b.addEventListener("click", () => {
    $$(".tabs button").forEach(x => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true"); cat = b.dataset.cat; draw();
  }));
  draw();
}

/* Projects */
const pd = $("#pd");
if (pd) {
  const link = (u, t) => u ? `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>` : `<span class="off">${t} — add later</span>`;
  $$(".proj").forEach(b => b.addEventListener("click", () => {
    const p = PROJECTS[b.dataset.p];
    $("#pt").textContent = p.name;
    $("#pb").innerHTML = `<p class="lead">${esc(p.text)}</p><div style="margin-top:.8rem">${p.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      <div class="ph"><img src="${esc(p.img)}" alt="${esc(p.name)} screenshot" onerror="this.remove()"><span>Screenshot / sample output placeholder<br>${esc(p.img)}</span></div>
      <div>${link(p.github, "GitHub")}${link(p.demo, "Live demo")}</div>`;
    pd.showModal();
  }));
  $("#pc").addEventListener("click", () => pd.close());
  pd.addEventListener("click", e => { if (e.target === pd) pd.close(); });
}

/* Designs */
const gal = $("#gal");
if (gal) {
  const CATS = ["All", "Poster", "Banner", "Social Media", "Branding", "Other"];
  let items = PERMANENT_DESIGNS.map((d, i) => ({ id: "p" + i, url: d.src, title: d.title, cat: d.cat, perm: true })), f = "All", n = 0;
  const gf = $("#gf"), lb = $("#lb");
  CATS.forEach(c => { const b = document.createElement("button"); b.textContent = c; b.setAttribute("aria-pressed", String(c === "All"));
    b.addEventListener("click", () => { f = c; $$("button", gf).forEach(x => x.setAttribute("aria-pressed", String(x === b))); draw(); }); gf.appendChild(b); });
  function draw() {
    gal.innerHTML = "";
    const list = items.filter(i => f === "All" || i.cat === f);
    if (!list.length) { gal.innerHTML = `<p class="empty">${items.length ? "No designs in this category." : "No designs yet. Add images above to start your gallery."}</p>`; return; }
    list.forEach(i => {
      const fg = document.createElement("figure"); fg.className = "card";
      fg.innerHTML = `<button class="th btn" style="padding:0;border-radius:12px" aria-label="Open ${esc(i.title)}"><img src="${esc(i.url)}" alt="${esc(i.title)}"></button>
        <figcaption><span>${esc(i.title)}<small>${esc(i.cat)}</small></span>${i.perm ? "" : '<button class="rm" aria-label="Remove ' + esc(i.title) + '">Remove</button>'}</figcaption>`;
      $(".th", fg).addEventListener("click", () => { $("#lbt").textContent = i.title; const im = $("#lbi"); im.src = i.url; im.alt = i.title; lb.showModal(); });
      const rm = $(".rm", fg);
      if (rm) rm.addEventListener("click", () => { URL.revokeObjectURL(i.url); items = items.filter(x => x !== i); draw(); });
      gal.appendChild(fg);
    });
  }
  $("#upForm").addEventListener("submit", e => {
    e.preventDefault();
    const err = $("#upErr"), fl = [...$("#files").files];
    if (!fl.length) { err.textContent = "Please choose at least one image."; return; }
    const imgs = fl.filter(x => x.type.startsWith("image/"));
    if (imgs.length !== fl.length) { err.textContent = "Only image files are allowed."; return; }
    err.textContent = "";
    const cap = $("#cap").value.trim(), cat = $("#cat").value;
    imgs.forEach((x, k) => items.push({ id: "u" + n++, url: URL.createObjectURL(x), title: cap ? (imgs.length > 1 ? `${cap} ${k + 1}` : cap) : x.name.replace(/\.[^.]+$/, ""), cat }));
    e.target.reset(); draw();
  });
  $("#lbc").addEventListener("click", () => lb.close());
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
  draw();
}

/* Contact */
const cf = $("#cf");
if (cf) cf.addEventListener("submit", e => {
  e.preventDefault();
  const v = id => $(id).value.trim(), set = (id, t) => { $(id).textContent = t; };
  const ok = [
    [v("#n").length >= 2, "#en", "Please enter your name."],
    [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("#e")), "#ee", "Please enter a valid email."],
    [v("#m").length >= 10, "#em", "Message should be at least 10 characters."]
  ].map(([g, id, t]) => { set(id, g ? "" : t); return g; }).every(Boolean);
  if (!ok) { set("#cs", ""); return; }
  const body = `${v("#m")}\n\nFrom: ${v("#n")} (${v("#e")})`;
  set("#cs", "Opening your email app… if nothing opens, email me directly at " + CONTACT_EMAIL);
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Portfolio enquiry from " + v("#n"))}&body=${encodeURIComponent(body)}`;
});
})();
