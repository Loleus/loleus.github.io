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
const mediaModalHeading = mediaModal ? mediaModal.querySelector(".media-modal-heading") : null;
const videoLayout = mediaModal ? mediaModal.querySelector(".video-layout") : null;
const videoPlayerFrame = mediaModal ? mediaModal.querySelector(".video-player-frame") : null;
const videoList = mediaModal ? mediaModal.querySelector(".video-list") : null;
const playlistId = "PLkXJmTe_aZnZncsAHK4LgkP6kkt-ataG3";
const videos = [
  { id: "AiC7qJufSwU", title: "Contra - Live @ OKiR Grodków 27.09.2013" },
  { id: "WgJ4EPreOQ4", title: "Mixtura - Machina II (Live@Klub DeK Grodków 21.12.2013)" },
  { id: "Oc_4ek29qbk", title: "Mixtura - Tajemnice (Live@Klub DeK Grodków 21.12.2013)" },
  { id: "5O2jNzRwhys", title: "Earl Thomas (Live @ Blues Party Grodków 16.11.2013) HQ" },
  { id: "U1FiemMzG4o", title: "Jamal - Live @ Meskie Granie 2015 Żywiec (audio remaster)" },
];
const mediaSources = {
  music: { title: "Muzyka", url: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/loleus/&color=%23c8d878&auto_play=false" },
  video: { title: "Music Videos", url: "" },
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
  const headingRow = document.createElement("div");
  headingRow.className = "project-heading";
  headingRow.append(heading);
  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description;
  const language = document.createElement("span");
  language.className = "project-language";
  language.textContent = project.language;
  headingRow.append(language);
  content.append(headingRow, description);
  card.append(imageWrap, content);
  return card;
}

projects.forEach((project, index) => projectGrid.append(createProjectCard(project, index)));

function closeMediaModal() {
  if (!mediaModal || !mediaModalFrame) return;
  mediaModal.hidden = true;
  mediaModalFrame.src = "";
  if (videoPlayerFrame) videoPlayerFrame.src = "";
  document.body.classList.remove("media-open");
}

function selectVideo(video, item) {
  if (!videoPlayerFrame) return;
  videoPlayerFrame.src = `https://www.youtube-nocookie.com/embed/${video.id}?rel=0`;
  if (videoList) {
    videoList.querySelectorAll(".video-item").forEach((button) => {
      button.classList.remove("is-active");
      button.removeAttribute("aria-current");
    });
  }
  if (item) {
    item.classList.add("is-active");
    item.setAttribute("aria-current", "true");
  }
}

function renderVideoList(videoItems) {
  if (!videoList) return;
  videoList.replaceChildren();
  videoItems.forEach((video, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "video-item";
    item.setAttribute("role", "listitem");
    item.setAttribute("aria-label", `Odtwórz: ${video.title}`);

    const thumbnail = document.createElement("img");
    thumbnail.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
    thumbnail.alt = "";
    thumbnail.loading = "lazy";

    const title = document.createElement("span");
    title.className = "video-item-title";
    title.textContent = video.title;

    item.append(thumbnail, title);
    item.addEventListener("click", () => selectVideo(video, item));
    videoList.append(item);
    if (index === 0) selectVideo(video, item);
  });
}

async function refreshVideoList() {
  try {
    const response = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${playlistId}`);
    if (!response.ok) throw new Error("Nie udało się pobrać playlisty");
    const documentXml = new DOMParser().parseFromString(await response.text(), "application/xml");
    const entries = [...documentXml.querySelectorAll("entry")];
    if (!entries.length) return;
    const playlistVideos = entries.map((entry) => ({
      id: entry.querySelector("videoId")?.textContent || "",
      title: entry.querySelector("title")?.textContent || "",
    })).filter((video) => video.id);
    if (playlistVideos.length) renderVideoList(playlistVideos);
  } catch {
    // The complete fallback list remains available if YouTube blocks RSS access.
  }
}

document.querySelectorAll("[data-media]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    if (!mediaModal || !mediaModalFrame) return;
    const media = mediaSources[trigger.dataset.media];
    if (!media) return;
    mediaModalFrame.title = media.title;
    if (mediaModalHeading) mediaModalHeading.textContent = media.title;
    const isVideo = trigger.dataset.media === "video";
    if (mediaModalFrame) mediaModalFrame.hidden = isVideo;
    if (videoLayout) videoLayout.hidden = !isVideo;
    if (isVideo) {
      renderVideoList(videos);
      refreshVideoList();
    } else {
      mediaModalFrame.src = media.url;
    }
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

const fullscreenToggle = document.getElementById("fullscreen-toggle");
if (fullscreenToggle) {
  if (!document.fullscreenEnabled) {
    fullscreenToggle.hidden = true;
  } else {
    const updateFullscreenToggle = () => {
      const isFullscreen = Boolean(document.fullscreenElement);
      fullscreenToggle.setAttribute("aria-pressed", String(isFullscreen));
      const label = isFullscreen ? "Wyłącz pełny ekran" : "Włącz pełny ekran";
      fullscreenToggle.setAttribute("aria-label", label);
      fullscreenToggle.title = label;
    };

    fullscreenToggle.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        } else {
          await document.documentElement.requestFullscreen();
        }
      } catch (error) {
        console.error("Failed to toggle fullscreen", error);
      }
    });
    document.addEventListener("fullscreenchange", updateFullscreenToggle);
    updateFullscreenToggle();
  }
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js", {
    scope: "./",
    updateViaCache: "none",
  }).then((registration) => {
    let updateCheckInProgress = false;
    const checkForUpdates = () => {
      if (!navigator.onLine || updateCheckInProgress) return;
      updateCheckInProgress = true;
      registration.update()
        .catch((error) => console.error("Failed to check for app updates", error))
        .finally(() => {
          updateCheckInProgress = false;
        });
    };

    checkForUpdates();
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") checkForUpdates();
    });
  }).catch((error) => console.error("Failed to register service worker", error));
}
