const slider = document.querySelector(".slider");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const slides = document.querySelectorAll(".slides");

//This should be done after the slider functionality works;
const thumbnailImg = document.querySelectorAll(".thumbnails img");

let currentSlide = 0;

const updateSlider = (index) => {
  slides.forEach((e) => e.classList.remove("active"));
  slides[index].classList.add("active");

  //Read the above comments;
  thumbnailImg.forEach((img) => img.classList.remove("active"));
  thumbnailImg[index].classList.add("active");

  slider.style.transform = `translateX(-${index * 100}%)`;
};

prevBtn.addEventListener("click", (e) => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  console.log(currentSlide);
  updateSlider(currentSlide);
});

nextBtn.addEventListener("click", (e) => {
  currentSlide = (currentSlide + 1) % slides.length;
  console.log(currentSlide);
  updateSlider(currentSlide);
});

//Automatically adds the active class to the first image thumbnail
window.addEventListener("DOMContentLoaded", (e) => {
  thumbnailImg[currentSlide].classList.add("active");
});

thumbnailImg.forEach((img) =>
  img.addEventListener("click", (e) => {
    const index = e.currentTarget.getAttribute("tabIndex");
    console.log(index);
    updateSlider(index);
  })
);
