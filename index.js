const projects = [
  { name: "70show", description: "HTML & CSS intro", language: "JavaScript", image: "70show.jpg", fallback: "show.jpg", featured: true },
  { name: "bang", description: "CSS interactive demo", language: "CSS", image: "bang.jpg", fallback: "bang.jpg" },
  { name: "cardscube", description: "CSS interactive demo", language: "SCSS", image: "cardscube.jpg", fallback: "cards.jpg" },
  { name: "cosmo", description: "Space page layout", language: "CSS", image: "cosmo.jpg", fallback: "space.jpg", featured: true },
  { name: "fullspeed", description: "2D car race", language: "HTML", image: "fullspeed.png", fallback: "bgc.jpg" },
  { name: "fullspeed2skid", description: "2.5D car rally", language: "JavaScript", image: "fullspeed2skid.jpg", fallback: "bgc.jpg", featured: true },
  { name: "glutzelek", description: "3D platform game", language: "HTML", image: "glutzelek.png", fallback: "bgc.jpg" },
  { name: "inwazja", description: "2D game", language: "JavaScript", image: "inwazja.jpg", fallback: "bgc.jpg" },
  { name: "lottomat", description: "Random number generator", language: "JavaScript", image: "https://raw.githubusercontent.com/Loleus/lottomat/main/bogp.jpg", fallback: "lotto.jpg" },
  { name: "mutacjedna", description: "Genetic algorithm", language: "JavaScript", image: "mutacjedna.png", fallback: "bgc.jpg" },
  { name: "neuroevolution", description: "Genetic algorithm + neural network", language: "JavaScript", image: "neuroevolution.jpg", fallback: "bgc.jpg" },
  { name: "punchball", description: "HTML shooter game", language: "JavaScript", image: "punchball.jpg", fallback: "punchball.jpg", featured: true },
  { name: "qlearning", description: "Q-learning reinforcement learning", language: "JavaScript", image: "qlearning.png", fallback: "bgc.jpg" },
  { name: "revolvepwa", description: "Log!cal-inspired game", language: "JavaScript", image: "revolvepwa.jpg", fallback: "bgc.jpg", },
  { name: "spantro", description: "CSS intro", language: "JavaScript", image: "spantro.jpg", fallback: "spantro.jpg" },
  { name: "spheroplace", description: "CSS intro", language: "SCSS", image: "spheroplace.jpg", fallback: "sphero.jpg" },
  { name: "woozle", description: "C64 port game", language: "JavaScript", image: "woozle.jpg", fallback: "bgc.jpg" },
];

const projectGrid = document.getElementById("project-grid");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mediaModal = document.getElementById("media-modal");
const mediaModalFrame = mediaModal ? mediaModal.querySelector(".media-modal-frame") : null;
const mediaSources = {
  music: { title: "Muzyka", url: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/loleus/&color=%23c8d878&auto_play=false" },
  video: { title: "Wideo", url: "https://www.youtube.com/embed?listType=playlist&list=PLkXJmTe_aZnZncsAHK4LgkP6kkt-ataG3" },
  photo: { title: "Fotografia", url: "https://drive.google.com/embeddedfolderview?id=1AohX54V-sFQq_1fWE1C6FJYI7rj0inqH#grid" },
};

function createProjectCard(project, index) {
  const card = document.createElement("article");
  card.className = `project-card reveal${project.featured ? " project-card-featured" : ""}`;
  card.style.setProperty("--card-index", index % 6);
  const projectUrl = `https://loleus.github.io/${project.name}/`;
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    window.open(projectUrl, "_blank", "noopener,noreferrer");
  });
  const image = document.createElement("img");
  image.className = "project-image";
  image.src = project.image.startsWith("http") ? project.image : `./assets/project-covers/${project.image}`;
  image.alt = `Podgląd projektu ${project.name}`;
  image.loading = "lazy";
  image.decoding = "async";
  image.dataset.fallback = `./assets/${project.fallback}`;
  image.addEventListener("error", () => {
    if (image.src !== new URL(image.dataset.fallback, window.location.href).href) image.src = image.dataset.fallback;
  }, { once: true });
  const imageWrap = document.createElement("div");
  imageWrap.className = "project-image-wrap";
  imageWrap.append(image);
  const content = document.createElement("div");
  content.className = "project-content";
  const heading = document.createElement("h3");
  heading.textContent = project.name;
  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description;
  const footer = document.createElement("div");
  footer.className = "project-footer";
  const language = document.createElement("span");
  language.className = "project-language";
  language.textContent = project.language;
  const links = document.createElement("div");
  links.className = "project-links";
  const visitLink = document.createElement("a");
  visitLink.href = projectUrl;
  visitLink.target = "_blank";
  visitLink.rel = "noreferrer";
  visitLink.setAttribute("aria-label", `Otwórz projekt ${project.name}`);
  visitLink.textContent = "Projekt ↗";
  const sourceLink = document.createElement("a");
  sourceLink.href = `https://github.com/Loleus/${project.name}`;
  sourceLink.target = "_blank";
  sourceLink.rel = "noreferrer";
  sourceLink.setAttribute("aria-label", `Kod źródłowy projektu ${project.name}`);
  sourceLink.textContent = "Kod ↗";
  links.append(visitLink, sourceLink);
  footer.append(language, links);
  content.append(heading, description, footer);
  card.append(imageWrap, content);
  return card;
}

projects.forEach((project, index) => projectGrid.append(createProjectCard(project, index)));

function closeMediaModal() {
  if (!mediaModal || !mediaModalFrame) return;
  mediaModal.hidden = true;
  mediaModalFrame.src = "";
  document.body.classList.remove("media-open");
}

document.querySelectorAll("[data-media]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    if (!mediaModal || !mediaModalFrame) return;
    const media = mediaSources[trigger.dataset.media];
    if (!media) return;
    mediaModalFrame.title = media.title;
    mediaModalFrame.src = media.url;
    mediaModal.hidden = false;
    document.body.classList.add("media-open");
  });
});
if (mediaModal) {
  mediaModal.querySelectorAll("[data-close-media]").forEach((control) => control.addEventListener("click", closeMediaModal));
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (mediaModal && !mediaModal.hidden) closeMediaModal();
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

if (reducedMotion) document.documentElement.classList.add("reduce-motion");

const polygons = [...document.querySelectorAll(".polygon")];
let polygonFrameRequested = false;

function updatePolygons() {
  const progress = window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1);
  const depth = progress * 2 - 1;

  polygons.forEach((polygon, index) => {
    const direction = index % 2 === 0 ? 1 : -1;
    polygon.style.setProperty("--scroll-x", `${depth * (18 + index * 2.5) * direction}vw`);
    polygon.style.setProperty("--scroll-y", `${depth * (8 + index) * direction}vh`);
    polygon.style.setProperty("--scroll-rotation", `${depth * (16 + index * 3) * direction}deg`);
  });

  polygonFrameRequested = false;
}

function requestPolygonUpdate() {
  if (polygonFrameRequested) return;
  polygonFrameRequested = true;
  window.requestAnimationFrame(updatePolygons);
}

window.addEventListener("scroll", requestPolygonUpdate, { passive: true });
window.addEventListener("resize", requestPolygonUpdate);
updatePolygons();
