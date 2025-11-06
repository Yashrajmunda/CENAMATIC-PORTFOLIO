// GSAP animations
gsap.from(".hero h1", { opacity: 0, y: 40, duration: 1.5, ease: "power3.out" });
gsap.from(".hero p", { opacity: 0, y: 30, delay: 0.5, duration: 1.2 });
gsap.from(".btn", { opacity: 0, y: 20, delay: 1, duration: 1 });




// Scroll to top on refresh
window.addEventListener("beforeunload", () => window.scrollTo(0, 0));

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

hamburger.onclick = () => {
  mobileMenu.style.display = "flex";
  document.body.style.overflow = "hidden";
};
closeMenu.onclick = () => {
  mobileMenu.style.display = "none";
  document.body.style.overflow = "auto";
};
document.querySelectorAll(".mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.style.display = "none";
    document.body.style.overflow = "auto";
  });
});

// Hover-play videos
document.querySelectorAll("video").forEach(video => {
  video.addEventListener("mouseenter", () => video.play().catch(()=>{}));
  video.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
  });
});

// 🎬 Lightbox video modal
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const closeVideo = document.getElementById("closeVideo");

// When clicking on a card → open cinematic lightbox
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    const videoSrc = card.getAttribute("data-video");
    if (videoSrc) {
      modalVideo.src = videoSrc;
      modal.classList.add("active");
      modalVideo.play();
      document.body.style.overflow = "hidden";
    }
  });
});

// Close modal ONLY when clicked on the × or outside the video
closeVideo.addEventListener("click", () => {
  closeModal();
});

modal.addEventListener("click", e => {
  if (e.target === modal) {
    closeModal();
  }
});

// Helper to close and reset modal
function closeModal() {
  modal.classList.remove("active");
  setTimeout(() => {
    modalVideo.pause();
    modalVideo.src = "";
    document.body.style.overflow = "auto";
  }, 400); // Wait for fade-out animation
}



