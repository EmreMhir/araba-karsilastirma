const searchInput = document.getElementById("searchInput");
const themeToggle = document.getElementById("themeToggle");
const rows = Array.from(document.querySelectorAll("#compareTable tbody tr"));

function applySearch(query) {
  const q = query.trim().toLowerCase();
  let currentSection = null;
  let visibleInSection = false;

  rows.forEach((row) => {
    const isSection = row.classList.contains("section-row");

    if (isSection) {
      currentSection = row;
      visibleInSection = false;
      row.style.display = q ? "none" : "";
      return;
    }

    const searchText =
      (row.dataset.search || "") + " " + row.innerText.toLowerCase();

    const match = !q || searchText.includes(q);
    row.style.display = match ? "" : "none";

    if (match && currentSection) {
      visibleInSection = true;
      currentSection.style.display = "";
    }
  });
}

function setTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("light");
    localStorage.setItem("theme", "light");
  } else {
    document.body.classList.remove("light");
    localStorage.setItem("theme", "dark");
  }
}

searchInput.addEventListener("input", (e) => {
  applySearch(e.target.value);
});

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light");
  setTheme(isLight ? "dark" : "light");
});

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);
applySearch("");