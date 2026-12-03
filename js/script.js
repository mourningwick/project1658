"use strict";
const prevBtn = document.querySelector(".left");
const nextBtn = document.querySelector(".right");
const imgEls = document.querySelectorAll(".banner>img");
let currentIndex = 0;
nextBtn.addEventListener("click", () => {
  imgEls[currentIndex].classList.remove("active");
  currentIndex++;
  if (currentIndex == imgEls.length - 1) {
    currentIndex = 0;
  }
  imgEls[currentIndex].classList.add("active");
});
prevBtn.addEventListener("click", () => {
  imgEls[currentIndex].classList.remove("active");
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = imgEls.length - 1;
  }
  imgEls[currentIndex].classList.add("active");
});
