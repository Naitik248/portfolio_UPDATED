const $ = s => document.querySelector(s);
const tags = a => a.map(t => `<span class="tag">${t}</span>`).join("");

$("#skillGrid").innerHTML = DATA.skills.map(([n,g,l]) =>
  `<details class="card" data-g="${g}"><summary>${n}</summary><p>${tags(l.split(", "))}</p></details>`).join("");
$("#filters").innerHTML = ["All","Software","Hardware","Data/AI"].map((f,i) =>
  `<button aria-pressed="${!i}" data-f="${f.split("/")[0].toLowerCase()}">${f}</button>`).join(" ");
$("#filters").onclick = e => {
  const f = e.target.dataset.f; if (!f) return;
  document.querySelectorAll("#filters button").forEach(b => b.setAttribute("aria-pressed", b === e.target));
  document.querySelectorAll("[data-g]").forEach(c => c.classList.toggle("dim", f !== "all" && c.dataset.g !== f));
};

$("#projectGrid").innerHTML = DATA.projects.map((p,i) =>
  `<article class="card"><div class="shot">${p.img ? `<img src="images/${p.img}" alt="${p.name} screenshot" loading="lazy">` : "[TODO screenshot]"}</div><h3>${p.name}</h3><p>${p.kind}</p><p>${tags(p.stack)}</p><button data-p="${i}">View details</button></article>`).join("");
$("#projectGrid").onclick = e => {
  const p = DATA.projects[e.target.dataset.p]; if (!p) return;
  $("#modal").innerHTML = `<h3>${p.name}</h3>${p.about.map(t => `<p>${t}</p>`).join("")}<p>${tags(p.stack)}</p><p>${p.links.map(([l,u]) => u ? `<a href="${u}">${l}</a>` : `${l}: [TODO]`).join(" · ")}</p><form method="dialog"><button>Close</button></form>`;
  $("#modal").showModal(); unlock("Builder");
};

$("#eduList").innerHTML = DATA.education.map(([d,t,x]) =>
  `<li><time>${d}</time><br><strong>${t}</strong><br>${x}</li>`).join("");
$("#certList").innerHTML = DATA.certifications.map(c =>
  `<li><time>${c.date}</time><br><strong>${c.title}</strong> ${c.badge ? `<span class="badge">${c.badge}</span>` : ""}<br>${c.detail}${c.file ? `<br><a href="certificates/${encodeURIComponent(c.file)}" target="_blank" rel="noopener">View certificate</a>` : ""}</li>`).join("");

const won = new Set(); let timer;
function unlock(name) {
  if (won.has(name)) return; won.add(name);
  $("#toast").textContent = "Badge unlocked: " + name;
  clearTimeout(timer); timer = setTimeout(() => $("#toast").textContent = "", 3000);
}
document.querySelectorAll("[data-badge]").forEach(a => a.addEventListener("click", () => unlock(a.dataset.badge)));

function onScroll() {
  const r = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
  $("#xp").style.transform = `scaleX(${r})`;
  $("#pct").textContent = Math.round(r * 100) + "%";
  document.documentElement.style.setProperty("--y", Math.min(scrollY, 600));
  let id = "home";
  document.querySelectorAll("header,section").forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) id = s.id; });
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + id));
  if (id !== "home") unlock("Explorer");
  if (id === "contact") unlock("Recruiter Mode");
}
addEventListener("scroll", onScroll, {passive:true}); onScroll();

$("#theme").onclick = () => {
  const light = document.documentElement.classList.toggle("light");
  try { localStorage.theme = light ? "light" : "dark"; } catch {}
};
try { if (localStorage.theme === "light") document.documentElement.classList.add("light"); } catch {}

$("form[name=contact]").onsubmit = async e => {
  e.preventDefault();
  const f = e.target, s = $("#status");
  s.style.color = ""; s.textContent = "Sending…";
  try {
    const res = await fetch("/", {method:"POST", headers:{"Content-Type":"application/x-www-form-urlencoded"}, body:new URLSearchParams(new FormData(f))});
    if (!res.ok) throw 0;
    f.reset(); s.style.color = "var(--ok)"; s.textContent = "Message sent.";
  } catch {
    s.style.color = "var(--err)"; s.textContent = "Message not sent. Please email me directly.";
  }
};
