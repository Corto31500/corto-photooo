const albums = window.albums;
const classifiedPhotos = window.photos;
const availableImages = window.availableImages;
const photoInput = document.querySelector("#photo-files");
const photoEditor = document.querySelector("#photo-editor");
const photoList = document.querySelector("#photo-list");
const existingPhotoList = document.querySelector("#existing-photo-list");
const selectedPhotoCount = document.querySelector("#selected-photo-count");
const existingPhotoCount = document.querySelector("#existing-photo-count");
const publishedPhotoCount = document.querySelector("#published-photo-count");
const bulkAlbum = document.querySelector("#bulk-album");
const existingBulkAlbum = document.querySelector("#existing-bulk-album");
const statusMessage = document.querySelector("#admin-status");
const lightbox = document.querySelector("#admin-lightbox");
const lightboxImage = document.querySelector("#admin-lightbox-image");
const lightboxCaption = document.querySelector("#admin-lightbox-caption");
const photos = [];

if (!Array.isArray(albums) || !Array.isArray(classifiedPhotos) || !Array.isArray(availableImages)) {
  throw new Error("Les données de la galerie ou la liste des images sont invalides.");
}

function showStatus(message, kind) {
  statusMessage.textContent = message;
  statusMessage.dataset.kind = kind;
  statusMessage.hidden = false;
}

function addAlbumOptions(select, placeholder) {
  const firstOption = document.createElement("option");
  firstOption.value = "";
  firstOption.textContent = placeholder;
  select.append(firstOption);

  albums.forEach((album) => {
    const option = document.createElement("option");
    option.value = album;
    option.textContent = album;
    select.append(option);
  });
}

function suggestedTitle(fileName) {
  const nameWithoutExtension = fileName.replace(/\.[^.]+$/, "");
  return nameWithoutExtension.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim() || fileName;
}

function normalizedPhotoName(path) {
  const fileName = String(path).split("/").pop() || "";
  try {
    return decodeURIComponent(fileName).toLowerCase();
  } catch {
    return fileName.toLowerCase();
  }
}

const classifiedNames = new Set(classifiedPhotos.map((photo) => normalizedPhotoName(photo.fichier)));
const knownImageNames = new Set();
const photosToClassify = availableImages
  .filter((fileName) => {
    const normalizedName = normalizedPhotoName(fileName);
    if (knownImageNames.has(normalizedName)) {
      throw new Error(`Le fichier ${fileName} apparaît plusieurs fois dans existing-images.js.`);
    }
    knownImageNames.add(normalizedName);
    return !classifiedNames.has(normalizedName);
  })
  .map((fileName) => ({
    fileName,
    filePath: `images/${encodeURIComponent(fileName)}`,
    title: suggestedTitle(fileName),
    album: "",
    featured: false
  }));

function createPhotoItem(photo, isExisting) {
  const fileName = isExisting ? photo.fileName : photo.file.name;
  const item = document.createElement("li");
  item.className = "admin-photo-item";

  const previewButton = document.createElement("button");
  previewButton.className = "admin-photo-preview";
  previewButton.type = "button";
  previewButton.setAttribute("aria-label", `Agrandir : ${photo.title || fileName}`);
  const preview = document.createElement("img");
  preview.src = photo.previewUrl || photo.filePath;
  preview.alt = "";
  preview.loading = "lazy";
  previewButton.append(preview);
  previewButton.addEventListener("click", () => openPhoto(photo, fileName));

  const details = document.createElement("div");
  details.className = "admin-photo-details";

  const fileNameLabel = document.createElement("p");
  fileNameLabel.className = "admin-photo-filename";
  fileNameLabel.textContent = fileName;

  const titleLabel = document.createElement("label");
  titleLabel.textContent = "Titre et texte alternatif";
  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.maxLength = 120;
  titleInput.value = photo.title;
  titleInput.addEventListener("input", () => {
    photo.title = titleInput.value;
    previewButton.setAttribute("aria-label", `Agrandir : ${photo.title || fileName}`);
  });
  titleLabel.append(titleInput);

  const controls = document.createElement("div");
  controls.className = "admin-photo-controls";

  const albumLabel = document.createElement("label");
  albumLabel.textContent = "Album";
  const albumSelect = document.createElement("select");
  albumSelect.setAttribute("aria-label", `Album pour ${fileName}`);
  addAlbumOptions(albumSelect, "Choisir un album");
  albumSelect.value = photo.album;
  albumSelect.addEventListener("change", () => {
    photo.album = albumSelect.value;
    if (isExisting) updateExistingPhotoCount();
  });
  albumLabel.append(albumSelect);

  const featuredLabel = document.createElement("label");
  featuredLabel.className = "featured-option";
  const featuredInput = document.createElement("input");
  featuredInput.type = "checkbox";
  featuredInput.checked = photo.featured;
  featuredInput.addEventListener("change", () => {
    photo.featured = featuredInput.checked;
    if (isExisting) updateExistingPhotoCount();
    else updatePhotoCount();
  });
  featuredLabel.append(featuredInput, document.createTextNode("Mes meilleures photos"));

  controls.append(albumLabel, featuredLabel);

  if (!isExisting) {
    const removeButton = document.createElement("button");
    removeButton.className = "admin-small-button admin-remove-photo";
    removeButton.type = "button";
    removeButton.textContent = "Retirer cette photo";
    removeButton.addEventListener("click", () => {
      URL.revokeObjectURL(photo.previewUrl);
      photos.splice(photos.indexOf(photo), 1);
      renderPhotos();
    });
    controls.append(removeButton);
  }

  details.append(fileNameLabel, titleLabel, controls);
  item.append(previewButton, details);
  return item;
}

function openPhoto(photo, fileName) {
  const title = photo.title.trim() || fileName;
  lightboxImage.src = photo.previewUrl || photo.filePath;
  lightboxImage.alt = title;
  lightboxCaption.textContent = title;
  lightbox.showModal();
}

function renderPhotos() {
  photoList.replaceChildren();
  photoEditor.hidden = photos.length === 0;

  photos.forEach((photo) => {
    photoList.append(createPhotoItem(photo, false));
  });

  updatePhotoCount();
}

function renderExistingPhotos() {
  existingPhotoList.replaceChildren();

  photosToClassify.forEach((photo) => {
    existingPhotoList.append(createPhotoItem(photo, true));
  });

  updateExistingPhotoCount();
}

function updatePhotoCount() {
  const featuredCount = photos.filter((photo) => photo.featured).length;
  const count = photos.length;
  selectedPhotoCount.textContent = `${count} nouvelle${count === 1 ? "" : "s"} photo${count === 1 ? "" : "s"} choisie${count === 1 ? "" : "s"} · ${featuredCount} mise${featuredCount === 1 ? "" : "s"} en avant`;
}

function updateExistingPhotoCount() {
  const assignedCount = photosToClassify.filter((photo) => photo.album).length;
  const featuredCount = photosToClassify.filter((photo) => photo.album && photo.featured).length;
  const remainingCount = photosToClassify.length - assignedCount;
  existingPhotoCount.textContent = photosToClassify.length === 0
    ? "Toutes les images connues dans images/ sont déjà classées."
    : `${photosToClassify.length} photos déjà présentes attendent un album · ${assignedCount} classée${assignedCount === 1 ? "" : "s"} · ${featuredCount} mise${featuredCount === 1 ? "" : "s"} en avant${remainingCount > 0 ? ` · ${remainingCount} non classée${remainingCount === 1 ? "" : "s"} resteront cachées` : ""}.`;
}

function findDuplicateNewNames() {
  const seenNames = new Set([
    ...classifiedPhotos.map((photo) => normalizedPhotoName(photo.fichier)),
    ...availableImages.map((fileName) => normalizedPhotoName(fileName))
  ]);
  const duplicates = new Set();

  photos.forEach((photo) => {
    const fileName = photo.file.name.toLowerCase();
    if (seenNames.has(fileName)) duplicates.add(photo.file.name);
    seenNames.add(fileName);
  });

  return [...duplicates];
}

function generateDataFile() {
  const assignedExistingPhotos = photosToClassify.filter((photo) => photo.album);

  if (photos.length === 0 && assignedExistingPhotos.length === 0) {
    showStatus("Choisissez un album pour les photos déjà sur le site, ou ajoutez de nouvelles photos.", "error");
    return;
  }

  if (photos.some((photo) => !photo.album)) {
    showStatus("Choisissez un album pour chaque nouvelle photo, ou utilisez le classement groupé.", "error");
    return;
  }

  const duplicateNames = findDuplicateNewNames();
  if (duplicateNames.length > 0) {
    showStatus(`Ces noms existent déjà dans images/ : ${duplicateNames.join(", ")}. Classez la photo déjà présente ou renommez le nouveau fichier.`, "error");
    return;
  }

  const classifiedExistingEntries = assignedExistingPhotos.map((photo) => {
    const title = photo.title.trim() || suggestedTitle(photo.fileName);
    return {
      titre: title,
      fichier: photo.filePath,
      alt: title,
      albums: [photo.album],
      aLaUne: photo.featured
    };
  });
  const newEntries = photos.map((photo) => {
    const title = photo.title.trim() || suggestedTitle(photo.file.name);
    return {
      titre: title,
      fichier: `images/${encodeURIComponent(photo.file.name)}`,
      alt: title,
      albums: [photo.album],
      aLaUne: photo.featured
    };
  });
  const allPhotos = [...classifiedPhotos, ...classifiedExistingEntries, ...newEntries];
  const fileContent = [
    "// Les albums et photos de la galerie sont enregistrés ici.",
    `window.albums = ${JSON.stringify(albums)};`,
    `window.photos = ${JSON.stringify(allPhotos, null, 2)};`,
    ""
  ].join("\n");
  const downloadUrl = URL.createObjectURL(new Blob([fileContent], { type: "text/javascript;charset=utf-8" }));
  const downloadLink = document.createElement("a");
  downloadLink.href = downloadUrl;
  downloadLink.download = "albums.js";
  downloadLink.click();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);

  const existingText = `${assignedExistingPhotos.length} photo${assignedExistingPhotos.length === 1 ? "" : "s"} déjà présente${assignedExistingPhotos.length === 1 ? "" : "s"} classée${assignedExistingPhotos.length === 1 ? "" : "s"}`;
  const newText = `${newEntries.length} nouvelle${newEntries.length === 1 ? "" : "s"} photo${newEntries.length === 1 ? "" : "s"}`;
  showStatus(`Fichier albums.js téléchargé : ${existingText} et ${newText}. Téléversez uniquement les nouvelles images dans images/.`, "success");
}

addAlbumOptions(bulkAlbum, "Choisir un album");
addAlbumOptions(existingBulkAlbum, "Choisir un album");
publishedPhotoCount.textContent = `${classifiedPhotos.length} photo${classifiedPhotos.length === 1 ? "" : "s"} déjà classée${classifiedPhotos.length === 1 ? "" : "s"} seront conservée${classifiedPhotos.length === 1 ? "" : "s"}.`;

photoInput.addEventListener("change", () => {
  const selectedFiles = Array.from(photoInput.files);
  photoInput.value = "";
  const validFiles = selectedFiles.filter((file) => file.type.startsWith("image/") || /\.(avif|gif|jpe?g|png|webp)$/i.test(file.name));

  validFiles.forEach((file) => {
    photos.push({
      file,
      previewUrl: URL.createObjectURL(file),
      title: suggestedTitle(file.name),
      album: "",
      featured: false
    });
  });

  renderPhotos();

  if (validFiles.length !== selectedFiles.length) {
    showStatus("Certains fichiers ignorés ne sont pas des images prises en charge.", "error");
  } else if (validFiles.length > 0) {
    showStatus(`${validFiles.length} nouvelle${validFiles.length === 1 ? "" : "s"} photo${validFiles.length === 1 ? "" : "s"} ajoutée${validFiles.length === 1 ? "" : "s"} à la sélection.`, "success");
  }
});

document.querySelector("#apply-bulk-album").addEventListener("click", () => {
  if (!bulkAlbum.value) {
    showStatus("Choisissez d’abord l’album à appliquer.", "error");
    return;
  }

  photos.forEach((photo) => {
    photo.album = bulkAlbum.value;
  });
  renderPhotos();
  showStatus(`Album « ${bulkAlbum.value} » appliqué aux ${photos.length} nouvelles photos.`, "success");
});

document.querySelector("#apply-existing-bulk-album").addEventListener("click", () => {
  if (!existingBulkAlbum.value) {
    showStatus("Choisissez d’abord l’album à appliquer.", "error");
    return;
  }

  photosToClassify.forEach((photo) => {
    photo.album = existingBulkAlbum.value;
  });
  renderExistingPhotos();
  showStatus(`Album « ${existingBulkAlbum.value} » appliqué aux ${photosToClassify.length} photos déjà présentes.`, "success");
});

document.querySelector("#clear-photos").addEventListener("click", () => {
  photos.forEach((photo) => URL.revokeObjectURL(photo.previewUrl));
  photos.length = 0;
  renderPhotos();
  statusMessage.hidden = true;
  photoInput.focus();
});

document.querySelector("#generate-data").addEventListener("click", generateDataFile);
document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => lightboxImage.removeAttribute("src"));

renderExistingPhotos();
