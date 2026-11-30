// ============================================================
//  APNE NOTES YAHAN ADD KAREIN
//  title = icon ke neeche dikhne wala naam (aap kuch bhi likh sakti hain)
//  file  = aapki file ka path (.html, .pdf, .jpg, .png sab chalega)
//  File ka naam EXACTLY wahi likhein jo folder mein hai (capital/small letters bhi)
// ============================================================
const subjects = [
  {
    id: "english",
    name: "English",
    icon: "bi-chat-quote",
    intro: "Communication skills, grammar, writing and reading ke notes. Interviews aur professional life mein English bahut kaam aati hai.",
    notes: [
      { title: "English Notes", file: "notes/english/index.html" }
    ]
  },
  {
    id: "it",
    name: "I.T",
    icon: "bi-pc-display",
    intro: "Information Technology ki basics: computers kaise kaam karte hain, internet, software aur technology ka daily life mein use.",
    notes: [
      { title: "Computer", file: "notes/it/COMPUTER.html" }
    ]
  },
  {
    id: "maths",
    name: "Maths",
    icon: "bi-calculator",
    intro: "Mathematics ke important topics aur formulas. Ye logic building aur programming ke liye bahut zaroori hai.",
    notes: [
      { title: "Matrix", file: "notes/maths/MATRIX.HTML" }
    ]
  },
  {
    id: "computers",
    name: "Computers",
    icon: "bi-cpu",
    intro: "Computer fundamentals: hardware, software, memory, operating system aur networking ki basic concepts.",
    notes: [
      { title: "Computers Notes", file: "notes/computers/index.html" },
      { title: "First Topic", file: "notes/computers/firsttopic.html" }
    ]
  },
  {
    id: "c-language",
    name: "C Language",
    icon: "bi-braces",
    intro: "Programming ki shuruaat C language se. Variables, loops, functions, arrays aur pointers ke notes examples ke saath.",
    notes: [
      { title: "C Language Notes", file: "notes/c-language/index.html" }
    ]
  }
];

// ============================================================
//  Yahan se neeche ka code mat badlein
// ============================================================
const subjectsEl = document.getElementById("subjects");
const navEl = document.getElementById("subjectNav");

function isImage(file) {
  return /\.(jpg|jpeg|png|webp|gif)$/i.test(file);
}

function fileType(file) {
  if (isImage(file)) return "Image";
  if (/\.html?$/i.test(file)) return "Page";
  return "PDF";
}

// Subjects aur notes ke icons banana
subjects.forEach((sub) => {
  const chip = document.createElement("a");
  chip.href = "#" + sub.id;
  chip.textContent = sub.name;
  navEl.appendChild(chip);

  const section = document.createElement("section");
  section.className = "subject";
  section.id = sub.id;

  section.innerHTML = `
    <div class="subject-head">
      <div class="subject-icon"><i class="bi ${sub.icon}"></i></div>
      <h2>${sub.name}</h2>
    </div>
    <div class="subject-intro">${sub.intro}</div>
  `;

  const grid = document.createElement("div");
  grid.className = "notes-grid";

  if (sub.notes.length === 0) {
    grid.innerHTML = '<p class="empty-msg">Notes jaldi add honge...</p>';
  }

  sub.notes.forEach((note) => {
    const btn = document.createElement("button");
    btn.className = "note-card";
    btn.innerHTML = `
      <i class="bi bi-journal-richtext"></i>
      <span class="note-title">${note.title}</span>
      <span class="note-type">${fileType(note.file)}</span>
    `;
    btn.addEventListener("click", () => openNote(note));
    grid.appendChild(btn);
  });

  section.appendChild(grid);
  subjectsEl.appendChild(section);
});

// Notes viewer (pop-up)
const viewer = document.getElementById("viewer");
const viewerBody = document.getElementById("viewerBody");
const viewerTitle = document.getElementById("viewerTitle");
const viewerNewTab = document.getElementById("viewerNewTab");

function openNote(note) {
  viewerTitle.textContent = note.title;
  viewerNewTab.href = note.file;

  if (isImage(note.file)) {
    viewerBody.innerHTML = `<img src="${note.file}" alt="${note.title}">`;
  } else {
    // HTML aur PDF dono iframe mein khulte hain
    viewerBody.innerHTML = `<iframe src="${note.file}" title="${note.title}"></iframe>`;
  }

  viewer.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeNote() {
  viewer.classList.remove("open");
  viewerBody.innerHTML = "";
  document.body.style.overflow = "";
}

document.getElementById("viewerClose").addEventListener("click", closeNote);
viewer.addEventListener("click", (e) => { if (e.target === viewer) closeNote(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeNote(); });

document.getElementById("year").textContent = new Date().getFullYear();