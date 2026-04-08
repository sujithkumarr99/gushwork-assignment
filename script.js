//HEADER AND NAVBAR

const header = document.getElementById("topHeader");
const navbar = document.querySelector(".navbar");

let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  const heroHeight = window.innerHeight;

  if (currentScroll > heroHeight) {
    
    if (currentScroll > lastScroll) {
      // SCROLL DOWN → SHOW HEADER
      header.classList.add("show");
      navbar.classList.add("shift");
    } else {
      // SCROLL UP → HIDE HEADER
      header.classList.remove("show");
      navbar.classList.remove("shift");
    }

  } else {
    header.classList.remove("show");
    navbar.classList.remove("shift");
  }

  lastScroll = currentScroll;
});

//HERO SECTION CAROUSEL

const mainImg = document.getElementById("mainImg");
const container = document.querySelector(".main-image");
const thumbs = document.querySelectorAll(".thumb");
const lens = document.querySelector(".zoom-lens");

let currentIndex = 0;
const images = Array.from(thumbs).map(img => img.src);


thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    mainImg.src = thumb.src;
    thumbs.forEach(t => t.classList.remove("active"));
    thumb.classList.add("active");
  });
});


document.querySelector(".left").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateCarousel(currentIndex);
});

document.querySelector(".right").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateCarousel(currentIndex);
});


thumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    updateCarousel(index);
  });
});


function updateCarousel(index) {
  mainImg.src = images[index];
  currentIndex = index;

  thumbs.forEach(t => t.classList.remove("active"));
  thumbs[index].classList.add("active");
}


container.addEventListener("mousemove", moveZoom);
container.addEventListener("mouseenter", () => {
  lens.style.display = "block";
  mainImg.style.transition = "transform 0.1s ease";
});
container.addEventListener("mouseleave", () => {
  lens.style.display = "none";
  mainImg.style.transform = "scale(1)";
});

function moveZoom(e) {
  const rect = container.getBoundingClientRect();

  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;

  const lensWidth = lens.offsetWidth;
  const lensHeight = lens.offsetHeight;


  x = Math.max(lensWidth / 2, Math.min(x, rect.width - lensWidth / 2));
  y = Math.max(lensHeight / 2, Math.min(y, rect.height - lensHeight / 2));


  lens.style.left = (x - lensWidth / 2) + "px";
  lens.style.top = (y - lensHeight / 2) + "px";

  const zoom = 2;

  const moveX = (x / rect.width) * 100;
  const moveY = (y / rect.height) * 100;

  mainImg.style.transformOrigin = `${moveX}% ${moveY}%`;
  mainImg.style.transform = `scale(${zoom})`;
}

const items = document.querySelectorAll(".faq-item");

items.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {

    // close all
    items.forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    // toggle current
    item.classList.toggle("active");
  });
});


const track = document.querySelector(".app-track");
const next = document.querySelector(".app-next");
const prev = document.querySelector(".app-prev");

let position = 0;
const cardWidth = 300; // includes gap

next.addEventListener("click", () => {
  position -= cardWidth;
  track.style.transform = `translateX(${position}px)`;
});

prev.addEventListener("click", () => {
  position += cardWidth;
  if (position > 0) position = 0;
  track.style.transform = `translateX(${position}px)`;
});


const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".content-box");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {

    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    contents.forEach(c => c.classList.remove("active"));

    const target = document.getElementById(tab.dataset.tab);
    target.classList.add("active");
  });
});


//MODAL
const openBtn = document.getElementById("openModal");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeModal");
const overlay = document.querySelector(".modal-overlay");


openBtn.addEventListener("click", () => {
  modal.classList.add("show");
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("show");
});

overlay.addEventListener("click", () => {
  modal.classList.remove("show");
});


const openBtnn = document.getElementById("openCallback");
const modall = document.getElementById("callbackModal");
const closeBtnn = document.getElementById("closeCallback");
const overlayy = document.querySelector(".overlay");

openBtnn.addEventListener("click", () => {
  modall.classList.add("show");
  document.body.style.overflow = "hidden";
});

closeBtnn.addEventListener("click", () => {
  modall.classList.remove("show");
  document.body.style.overflow = "auto";
});

overlayy.addEventListener("click", () => {
  modall.classList.remove("show");
  document.body.style.overflow = "auto";
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modall.classList.remove("show");
    document.body.style.overflow = "auto";
  }
});