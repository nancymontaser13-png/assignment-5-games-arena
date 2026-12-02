const $ = (id) => document.getElementById(id);

const games = [
  ["VALORANT", "Tactical Shooter", "🎯", "#3b1d4f,#ff4655"], ["League of Legends", "MOBA", "⚔️", "#0a2a4a,#2f8cff"],
  ["CS:GO", "FPS", "🔫", "#3a2a10,#f59e0b"], ["Apex Legends", "Battle Royale", "🛡️", "#3a0f12,#ef4444"]
];
const services = [
  ["🖥", "PC Game<br>Development"], ["📱", "Mobile Game<br>Development"], ["PIC", "🎮"], ["🥽", "AR/VR<br>Solutions"],
  ["🌐", "Multiplayer<br>Platforms"], ["PIC", "🕹️"], ["🎨", "UI / UX<br>Design"], ["🏆", "Esports<br>Tournaments"]
];
const logos = [
  ["HOODIE", "#111,#444"], ["BIRDGAME", "#0b1c3a,#1c4a8a"], ["LOREMO", "#0b2447,#1d3f7a"], ["EMPIRE", "#6d1a9c,#2a0a45"],
  ["IPSUME", "#0b2447,#17356b"], ["ANIME", "#0f6aa8,#0a3d6b"], ["POISONOUS", "#12002a,#3b0a63"], ["VOLTEM", "#0a2a4a,#123a63"],
  ["DOLORE", "#0b2447,#1a3a6e"], ["GAMING", "#111,#a1122a"]
];
const team = [
  ['Alex "Phantom" Chen', "Pro Player - VALORANT", "World Champion 2023", "PHANTOM"],
  ['Ali "Nova" Ahmed', "Pro Player - League of Legends", "MVP 2023 Season", "NOVA"],
  ['Marcus "Viper" Rodriguez', "Head Coach - CS:GO", "5x Major Winner", "VIPER"],
  ['Seif "Saga" Usama', "Strategic Analyst", "Data Science Expert", "SAGA"],
  ['Jake "Storm" Wilson', "Pro Player - Apex Legends", "Season 5 Champion", "STORM"],
  ['David "Titan" Park', "Team Manager", "10 Years Experience", "TITAN"],
  ['Khaled "Phoenix" Ali', "Pro Player - Dota 2", "Regional Winner", "PHOENIX"],
  ['Ryan "Ghost" Miller', "Content Creator", "2M Followers", "GHOST"]
];
const footer = [
  ["Games", ["VALORANT", "League of Legends", "CS:GO", "Dota 2", "Apex Legends"]],
  ["Tournaments", ["Upcoming Events", "Live Matches", "Results", "Rankings", "Schedule"]],
  ["Support", ["Help Center", "Contact Us", "Bug Reports", "Feature Requests", "Community Guidelines"]]
];

$("games-grid").innerHTML = games.map(([n, g, e, c]) => `
  <div class="game" style="background:linear-gradient(160deg,${c})"><em>NEW</em><div class="big">${e}</div><h3>${n}</h3><p>${g}</p></div>`).join("");

$("services").innerHTML = services.map(([i, t]) => i === "PIC"
  ? `<div class="svc pic">${t}</div>` : `<div class="svc"><i>${i}</i><h3>${t}</h3></div>`).join("");

const lg = logos.map(([n, c]) => `<div class="lg" style="background:linear-gradient(135deg,${c})">${n}</div>`).join("");
$("row1").innerHTML = lg + lg;                                  // التكرار علشان الحركة تبقى متصلة
$("row2").innerHTML = [...logos].reverse().map(([n, c]) => `<div class="lg" style="background:linear-gradient(135deg,${c})">${n}</div>`).join("").repeat(2);

$("team-grid").innerHTML = team.map(([n, r, a, t]) => `
  <div class="tm"><span class="ini">${n[0]}</span><b>${n.replace(" ", "<br>")}</b><small>${r}<br>${a}</small><span class="tag">${t}</span></div>`).join("");

$("f-grid").innerHTML = `
  <div><div class="logo" style="font-size:1rem">🎮 GameArena</div><p>The ultimate destination for competitive gaming, esports tournaments, and gaming community.</p></div>` +
  footer.map(([h, l]) => `<div><h4>${h}</h4><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("");

/* ---------- تمييز الرابط النشط أثناء التمرير ---------- */
const links = document.querySelectorAll("#links a");
const sections = [...links].map((a) => document.querySelector(a.getAttribute("href")));
function setActive() {
  let current = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= 120) current = i; });
  links.forEach((a, i) => a.classList.toggle("active", i === current));
}
window.addEventListener("scroll", setActive);
setActive();

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const note = $("msg");
  fields.forEach((f) => f.classList.toggle("bad", !f.value.trim()));
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("em").value);
  if (!emailOk) $("em").classList.add("bad");
  if (fields.some((f) => !f.value.trim()) || !emailOk) {
    note.className = "note err";
    note.textContent = "Please fill in all fields with a valid email.";
    return;
  }
  note.className = "note";
  note.textContent = `Thanks ${$("fn").value.trim()}! Your message was sent.`;
  e.target.reset();
});