//website interactions will go here

console.log("Welcome to my portfolio.")

// lightbox functionality

const lightbox = document.getElementById("lightbox");

if(lightbox) {
    const lightboxImage = document.getElementById("lightbox-image");
    const photos = document.querySelectorAll(".clickable-photo");
    //check for missing photos
    photos.forEach((photo) => {
        photo.addEventListener("error", () => {
            photo.alt = "Photo unavailable";
            photo.style.backgroundColor = "#D8C8AE";
        });
    });
    const closeButton = document.querySelector(".lightbox-close");
    const prevButton = document.querySelector(".lightbox-prev");
    const nextButton = document.querySelector(".lightbox-next");

    let currentPhotoIndex = 0;

    let touchStartX = 0;
    let touchEndx = 0;



    //display a photyo
    function showPhoto(index) {
        currentPhotoIndex = index;

        lightboxImage.src = photos[currentPhotoIndex].src;
        lightboxImage.alt = photos[currentPhotoIndex].alt;

        const counter = document.getElementById("lightbox-counter");

        counter.textContent = 
            `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    }

    //swipe navigation
    lightbox.addEventListener("touchstart", (event) => {
        touchStartX = event.changedTouches[0].screenX;
    });

    lightbox.addEventListener("touchend", (event) => {
        touchEndx = event.changedTouches[0].screenX;
        
        let swipeDistance = touchEndx - touchStartX;

        if(swipeDistance < -50) {
            nextButton.click();
        }

        if(swipeDistance > 50) {
            prevButton.click();
        }
    });

    //open photo when clicked
    photos.forEach((photo, index) => {
        photo.addEventListener("click", () => {
            lightbox.style.display = "flex";
            document.body.style.overflow = "hidden";
            
            showPhoto(index);
        });
    });

    //go to previous photo
    prevButton.addEventListener("click", () => {
        let newIndex = currentPhotoIndex - 1;

        if(newIndex < 0) {
            newIndex = photos.length - 1;
        }

        showPhoto(newIndex);
    });

    //go to nex tphoto 
    nextButton.addEventListener("click", () => {
        let newIndex = currentPhotoIndex + 1;

        if(newIndex >= photos.length) {
            newIndex = 0;
        }

        console.log("new photo index: ", newIndex);
        showPhoto(newIndex);
    });

    //close ligtbox
    function closeLightbox() {
        lightbox.style.display = "none";
        document.body.style.overflow = "";
    }

    //close using x
    closeButton.addEventListener("click", closeLightbox);

    //chose when clicking the back
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    //keyboard controls
    document.addEventListener("keydown", (event) => {
        if (lightbox.style.display !== "flex") {
            return;
        }

        if(event.key === "Escape") {
            closeLightbox();
        }

        if(event.key === "ArrowLeft") {
            prevButton.click();
        }

        if(event.key === "ArrowRight") {
            nextButton.click();
        }
    });
}

//scroll reveal animations
const revealElements = document.querySelectorAll(
    ".hero, .collections, .about, .journal, .contact, .collection-card"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {
        if(entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element, index) => {
    element.classList.add("reveal");

    if(element.classList.contains("collection-card")) {
        element.style.transitionDelay = `${index * 0.12}s`;
    }

    revealObserver.observe(element);
});