let notes = JSON.parse(localStorage.getItem("notes")) || [];
let darkMode = JSON.parse(localStorage.getItem("theme")) || false;

const noteInput = document.getElementById("noteInput");
const charCount = document.getElementById("charCount");
const notesContainer = document.getElementById("notesContainer");
const emptyMsg = document.getElementById("emptyMsg");

noteInput.addEventListener("input", () => {
  charCount.textContent = `${noteInput.value.length} / 300`;
});

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function addNote() {
  if (!noteInput.value.trim()) {
    alert("Note cannot be empty!");
    return;
  }

  notes.unshift({
    id: Date.now(),
    text: noteInput.value,
    category: category.value,
    color: noteColor.value,
    date: new Date().toLocaleString(),
    pinned: false
  });

  noteInput.value = "";
  charCount.textContent = "0 / 300";
  saveNotes();
  renderNotes();
}

function deleteNote(id) {
  if (!confirm("Delete this note?")) return;
  notes = notes.filter(n => n.id !== id);
  saveNotes();
  renderNotes();
}

function togglePin(id) {
  notes = notes.map(n =>
    n.id === id ? { ...n, pinned: !n.pinned } : n
  );
  saveNotes();
  renderNotes();
}

function editNote(id) {
  const p = document.querySelector(`#note-${id} p`);
  p.contentEditable = true;
  p.focus();

  p.onblur = () => {
    const note = notes.find(n => n.id === id);
    note.text = p.innerText;
    saveNotes();
  };
}

function renderNotes(list = notes) {
  notesContainer.innerHTML = "";
  const sorted = [...list].sort((a, b) => b.pinned - a.pinned);

  emptyMsg.style.display = sorted.length ? "none" : "block";

  sorted.forEach(note => {
    const div = document.createElement("div");
    div.className = `note ${note.pinned ? "pinned" : ""}`;
    div.id = `note-${note.id}`;
    div.style.background = note.color;

    div.innerHTML = `
      <span class="tag">${note.category}</span>
      <p>${note.text}</p>
      <small>${note.date}</small>
      <div class="controls">
        <button onclick="togglePin(${note.id})">⭐</button>
        <button onclick="editNote(${note.id})">✏️</button>
        <button onclick="deleteNote(${note.id})">🗑</button>
      </div>
    `;

    notesContainer.appendChild(div);
  });
}

function searchNotes() {
  const q = search.value.toLowerCase();
  renderNotes(notes.filter(n => n.text.toLowerCase().includes(q)));
}

function sortNotes() {
  const v = sort.value;
  if (v === "old") notes.reverse();
  if (v === "pinned") notes.sort((a,b)=>b.pinned-a.pinned);
  renderNotes();
}

function exportNotes() {
  const data = notes.map(n => `${n.text} (${n.category})`).join("\n\n");
  const blob = new Blob([data], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "notes.txt";
  a.click();
}

function toggleTheme() {
  darkMode = !darkMode;
  document.body.style.filter = darkMode ? "invert(1)" : "invert(0)";
  localStorage.setItem("theme", darkMode);
}

renderNotes();