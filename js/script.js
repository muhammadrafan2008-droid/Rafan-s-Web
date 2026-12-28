
console.log("Welcome to Rafan's website!");

/* =================================
   GALLERY LIGHTBOX
================================= */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxCaption = document.getElementById("lightboxCaption");

const galleryPhotos = Array.from(
    document.querySelectorAll(".photo-item img")
);

let currentPhotoIndex = 0;

function showPhoto(index) {
    if (!lightbox || galleryPhotos.length === 0) return;

    currentPhotoIndex =
        (index + galleryPhotos.length) % galleryPhotos.length;

    const photo = galleryPhotos[currentPhotoIndex];
    const photoItem = photo.closest(".photo-item");
    const caption = photoItem?.querySelector(".photo-caption p");

    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;

    if (lightboxCounter) {
        lightboxCounter.textContent =
            `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${String(galleryPhotos.length).padStart(2, "0")}`;
    }

    if (lightboxCaption) {
        lightboxCaption.textContent = caption
            ? caption.textContent
            : "";
    }
}

function closeGallery() {
    if (!lightbox) return;

    lightbox.classList.remove("show");
    document.body.style.overflow = "";
}

if (lightbox) {

    galleryPhotos.forEach((photo, index) => {
        photo.addEventListener("click", () => {
            showPhoto(index);
            lightbox.classList.add("show");
            document.body.style.overflow = "hidden";
        });
    });

    closeLightbox?.addEventListener("click", closeGallery);

    prevPhoto?.addEventListener("click", () => {
        showPhoto(currentPhotoIndex - 1);
    });

    nextPhoto?.addEventListener("click", () => {
        showPhoto(currentPhotoIndex + 1);
    });

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeGallery();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (!lightbox.classList.contains("show")) return;

        if (event.key === "Escape") closeGallery();
        if (event.key === "ArrowLeft") {
            showPhoto(currentPhotoIndex - 1);
        }
        if (event.key === "ArrowRight") {
            showPhoto(currentPhotoIndex + 1);
        }
    });
}


/* =================================
   SPOTIFY MUSIC PLAYER
================================= */

const spotifyPlayer = document.getElementById("spotifyPlayer");
const currentSong = document.getElementById("currentSong");
const currentArtist = document.getElementById("currentArtist");

document.querySelectorAll(".song-select").forEach(button => {

    button.addEventListener("click", () => {

        if (!spotifyPlayer) return;

        const trackId = button.dataset.track;
        const title = button.dataset.title;
        const artist = button.dataset.artist;

        spotifyPlayer.src =
            `https://open.spotify.com/embed/track/${trackId}?utm_source=generator`;

        if (currentSong) currentSong.textContent = title;
        if (currentArtist) currentArtist.textContent = artist;

        document.querySelectorAll(".song-select").forEach(song => {
            song.classList.remove("selected");
        });

        button.classList.add("selected");

    });

});


/* =================================
   RAFAN THEME SWITCHER
================================= */

const savedTheme = localStorage.getItem("rafan-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

const themeButton = document.createElement("button");

themeButton.className = "theme-toggle";
themeButton.type = "button";
themeButton.setAttribute("aria-label", "Toggle color theme");

function updateThemeButton() {
    const isLight = document.body.classList.contains("light-theme");

    themeButton.textContent = isLight ? "☾" : "☀";
    themeButton.title = isLight
        ? "Switch to dark mode"
        : "Switch to light mode";
}

updateThemeButton();
document.body.appendChild(themeButton);

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    localStorage.setItem(
        "rafan-theme",
        isLight ? "light" : "dark"
    );

    updateThemeButton();

});


/* =================================
   PAGE ENTRANCE ANIMATION
================================= */

requestAnimationFrame(() => {
    document.body.classList.add("page-ready");
});


/* =================================
   SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(`
    .gallery-heading,
    .gallery-intro,
    .photo-item,
    .music-heading,
    .artists-section,
    .artist-card,
    .songs-section,
    .song,
    .player-section,
    .connect-hero,
    .connect-item,
    .connect-ending,
    .about-heading,
    .about-content,
    .about-section
`);

revealElements.forEach((element, index) => {
    element.classList.add("reveal");

    if (element.classList.contains("photo-item") ||
        element.classList.contains("artist-card") ||
        element.classList.contains("song")) {
        element.style.setProperty(
            "--reveal-delay",
            `${(index % 5) * 80}ms`
        );
    }
});

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}
