const categoryNames = {
  studio: "Studio Portrait",
  maternity: "Maternity Shoot",
  family: "Family Session",
  debut: "Debut Celebration",
  outdoor: "Outdoor Portrait",
  christening: "Christening",
  community: "Community Event",
  toga: "Toga Portraits",
};

const photos = [
  { file: "studio portrait.jpg", category: "studio", main: true },
  { file: "studio portrait 1.jpg", category: "studio" },
  { file: "studio portrait 2.jpg", category: "studio" },

  { file: "maternity shoot 5.jpg", category: "maternity", main: true },
  { file: "maternity shoot 4.jpg", category: "maternity" },
  { file: "maternity shot.jpg", category: "maternity" },
  { file: "maternity shot 1.jpg", category: "maternity" },
  { file: "maternity shot 2.jpg", category: "maternity" },

  { file: "family portrait 1.jpg", category: "family", main: true },
  { file: "family portrait 2.jpg", category: "family" },
  { file: "family portrait 3.jpg", category: "family" },
  { file: "family portrait 4.jpg", category: "family" },
  { file: "family portrait 5.jpg", category: "family" },
  { file: "family portrait 6.jpg", category: "family" },
  { file: "family portrait 7.jpg", category: "family" },

  { file: "debut celebration 1.jpg", category: "debut", main: true },
  { file: "debut fav.jpg", category: "debut" },
  { file: "debut celebration.jpg", category: "debut" },
  { file: "debut celebration 2.jpg", category: "debut" },
  { file: "debut celebration 3.jpg", category: "debut" },

  { file: "outdoor debut 1.jpg", category: "outdoor", main: true },
  { file: "portrait fav.jpg", category: "outdoor" },
  { file: "outdoor debut.jpg", category: "outdoor" },
  { file: "outdoor debut 2.jpg", category: "outdoor" },
  { file: "outdoor debut 3.jpg", category: "outdoor" },
  { file: "outdoor debut 4.jpg", category: "outdoor" },
  { file: "outdoor debut 5.jpg", category: "outdoor" },
  { file: "outdoor 4.jpg", category: "outdoor" },
  { file: "portrait 1.jpg", category: "outdoor" },
  { file: "portrait 2.jpg", category: "outdoor" },

  { file: "christening.jpg", category: "christening", main: true },
  { file: "community event 1.jpg", category: "community", main: true },

  { file: "graduation.jpg", category: "toga", main: true },
  { file: "graduate.jpg", category: "toga" },
];

// Page elements we need to talk to
const gallery = document.getElementById("gallery");
const filterBar = document.getElementById("filter-bar");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCaption = document.getElementById("lb-caption");

let shownPhotos = []; // the photos on screen right now
let current = 0; // which photo is open in the big viewer

// Show the photos of one category ("all" = the main photo of each category)
function showGallery(category) {
  if (category === "all") {
    shownPhotos = photos.filter((p) => p.main);
  } else {
    shownPhotos = photos.filter((p) => p.category === category);
  }

  gallery.innerHTML = shownPhotos
    .map((p, i) => {
      const name = categoryNames[p.category];
      return `<button class="gallery-item" data-index="${i}">
                <img src="images/${p.file}" alt="${name} by Glamur Photography" loading="lazy" />
                <span>${name}</span>
              </button>`;
    })
    .join("");
}

// Clicking a filter button
filterBar.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  filterBar.querySelector(".active").classList.remove("active");
  button.classList.add("active");
  showGallery(button.dataset.filter);
});

// Clicking a photo opens the big viewer
gallery.addEventListener("click", (e) => {
  const item = e.target.closest(".gallery-item");
  if (!item) return;
  openPhoto(Number(item.dataset.index));
});

function openPhoto(index) {
  const count = shownPhotos.length;
  current = (index + count) % count; // loops around at the start and end
  const photo = shownPhotos[current];
  lbImg.src = "images/" + photo.file;
  lbImg.alt = categoryNames[photo.category];
  lbCaption.textContent = categoryNames[photo.category];
  lightbox.classList.add("open");

  // Hide the arrows if there is only one photo
  const arrows = count > 1 ? "" : "none";
  document.getElementById("lb-prev").style.display = arrows;
  document.getElementById("lb-next").style.display = arrows;
}

function closePhoto() {
  lightbox.classList.remove("open");
}

document
  .getElementById("lb-prev")
  .addEventListener("click", () => openPhoto(current - 1));
document
  .getElementById("lb-next")
  .addEventListener("click", () => openPhoto(current + 1));
document.getElementById("lb-close").addEventListener("click", closePhoto);

// Click the dark background to close
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closePhoto();
});

// Keyboard: Esc closes, arrow keys change photo
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closePhoto();
  if (e.key === "ArrowLeft") openPhoto(current - 1);
  if (e.key === "ArrowRight") openPhoto(current + 1);
});

showGallery("all"); // start with "All"
