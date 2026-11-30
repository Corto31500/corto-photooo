let albumNames = window.albums;
let photos = window.photos;

if (!Array.isArray(albumNames) || !Array.isArray(photos)) {
  throw new Error("Les données de secours de la galerie sont introuvables. Vérifiez albums.js.");
}

const openingAlbumLinks = document.querySelector("#opening-album-links");
const albumList = document.querySelector("#album-list");
const activeAlbum = document.querySelector("#active-album");
const galleryLabel = document.querySelector("#gallery-label");
const photoCount = document.querySelector("#photo-count");
const photoTotal = document.querySelector("#photo-total");
const photoGrid = document.querySelector("#photo-grid");
const emptyState = document.querySelector("#empty-state");
const emptyIndex = document.querySelector("#empty-index");
const emptyTitle = document.querySelector(".empty-title");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const openingSection = document.querySelector(".opening");
const directorySection = document.querySelector(".directory");
const aboutSection = document.querySelector(".about");
const albumBackLink = document.querySelector(".album-back-link");
const defaultPageTitle = document.title;

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function photosFor(albumName) {
  if (albumName === "selection") {
    return photos.filter((photo) => photo.aLaUne === true);
  }
  return albumName === "tout"
    ? photos
    : photos.filter((photo) => photo.albums.includes(albumName));
}

function setAlbum(albumName) {
  const visiblePhotos = photosFor(albumName);

  activeAlbum.textContent = albumName === "selection"
    ? "Mes meilleures photos"
    : albumName === "tout"
      ? "Galerie complète"
      : albumName;
  galleryLabel.textContent = albumName === "selection"
    ? "02 — La sélection"
    : albumName === "tout"
      ? "Galerie complète"
      : "Album";
  photoCount.textContent = `${visiblePhotos.length} photo${visiblePhotos.length === 1 ? "" : "s"}`;
  photoGrid.replaceChildren();
  emptyState.hidden = visiblePhotos.length > 0;

  if (visiblePhotos.length === 0) {
    emptyIndex.textContent = albumName === "selection"
      ? "Aperçu de la sélection"
      : albumName === "tout"
        ? "Galerie complète"
        : `Album · ${albumName}`;
    emptyTitle.textContent = albumName === "selection"
      ? "Aucune photo mise en avant pour le moment."
      : albumName === "tout"
        ? "La place est à vous."
        : `L’album « ${albumName} » attend vos images.`;
  }

  visiblePhotos.forEach((photo) => {
    const card = makeElement("article", "photo-card");
    const button = makeElement("button", "photo-button");
    const image = makeElement("img");
    const title = makeElement("span", "photo-title", photo.titre);
    const tags = makeElement("span", "photo-tags", photo.albums.join(" · "));

    button.type = "button";
    button.setAttribute("aria-label", `Agrandir : ${photo.titre}`);
    image.src = photo.fichier;
    image.alt = photo.alt;
    image.loading = "lazy";
    button.append(image, title, tags);
    button.addEventListener("click", () => openPhoto(photo));
    card.append(button);
    photoGrid.append(card);
  });

  document.querySelectorAll("[data-album]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.album === albumName));
  });
}

function chooseAlbum(albumName) {
  const albumRoute = `#album/${encodeURIComponent(albumName)}`;
  if (window.location.hash === albumRoute) {
    syncPageRoute();
  } else {
    window.location.hash = albumRoute;
  }
}

function syncPageRoute() {
  const albumRoute = /^#album\/(.+)$/i.exec(window.location.hash);
  if (albumRoute) {
    let albumName;
    try {
      albumName = decodeURIComponent(albumRoute[1]);
    } catch (error) {
      console.error("Le lien de cet album est invalide.", error);
      return;
    }

    if (albumName !== "tout" && !albumNames.includes(albumName)) return;

    document.body.classList.add("album-route");
    openingSection.hidden = true;
    directorySection.hidden = true;
    aboutSection.hidden = true;
    albumBackLink.hidden = false;
    setAlbum(albumName);
    document.title = `${albumName === "tout" ? "Galerie complète" : albumName} — cortophotooo`;
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      activeAlbum.focus({ preventScroll: true });
    });
    return;
  }

  const wasAlbumRoute = document.body.classList.contains("album-route");
  document.body.classList.remove("album-route");
  openingSection.hidden = false;
  directorySection.hidden = false;
  aboutSection.hidden = false;
  albumBackLink.hidden = true;
  document.title = defaultPageTitle;
  setAlbum("selection");

  if (wasAlbumRoute && window.location.hash.length > 1) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      window.requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
    }
  }
}

function renderAlbumNavigation() {
  openingAlbumLinks.replaceChildren();
  albumList.replaceChildren();
  addMenuButton("tout", "Galerie complète");
  albumNames.forEach((albumName, index) => {
    addMenuButton(albumName, albumName);
    addAlbumRow(albumName, index);
  });
}

function addMenuButton(albumName, label) {
  const button = makeElement("button", "opening-album-button", label);
  button.type = "button";
  button.dataset.album = albumName;
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => chooseAlbum(albumName));
  openingAlbumLinks.append(button);
}

function addAlbumRow(albumName, index) {
  const item = makeElement("li", "album-row");
  const button = makeElement("button", "album-row-button");
  const number = makeElement("span", "album-number", String(index + 1).padStart(2, "0"));
  const title = makeElement("span", "album-name", albumName);
  const count = photosFor(albumName).length;
  const detail = makeElement("span", "album-row-count", `${count} photo${count === 1 ? "" : "s"}`);
  const arrow = makeElement("span", "album-arrow", "↘");

  button.type = "button";
  button.dataset.album = albumName;
  button.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-label", `Afficher l’album ${albumName}, ${detail.textContent}`);
  button.append(number, title, detail, arrow);
  button.addEventListener("click", () => chooseAlbum(albumName));
  item.append(button);
  albumList.append(item);
}

function openPhoto(photo) {
  lightboxImage.src = photo.fichier;
  lightboxImage.alt = photo.alt;
  lightboxCaption.textContent = photo.titre;
  lightbox.showModal();
}

document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
window.addEventListener("hashchange", syncPageRoute);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => lightboxImage.removeAttribute("src"));

renderAlbumNavigation();
photoTotal.textContent = String(photos.length).padStart(2, "0");
syncPageRoute();
