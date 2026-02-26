  // Hero Section Image Carousel
const heroImages = [
  'Pictures/team1.jpg',
  'Pictures/team2.jpg',
  // Add more images here: 'Pictures/team2.jpg', 'Pictures/team3.jpg', etc.
];

let currentImageIndex = 0;
let autoplayInterval;

function updateHeroImage() {
  const heroSection = document.querySelector('.hero');
  heroSection.style.backgroundImage = `url('${heroImages[currentImageIndex]}')`;}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % heroImages.length;
  updateHeroImage();
  resetAutoplay();
}

function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + heroImages.length) % heroImages.length;
  updateHeroImage();
  resetAutoplay();
}

function startAutoplay() {
  autoplayInterval = setInterval(nextImage, 3000); // Change every 1 second
}

function resetAutoplay() {
  clearInterval(autoplayInterval);
  startAutoplay();
}

// Initialize carousel on page load
document.addEventListener('DOMContentLoaded', function() {
  const leftArrow = document.querySelector('.slider-arrow.left');
  const rightArrow = document.querySelector('.slider-arrow.right');
  
  if (leftArrow) leftArrow.addEventListener('click', prevImage);
  if (rightArrow) rightArrow.addEventListener('click', nextImage);
  
  updateHeroImage();
  startAutoplay(); // Auto-advance every 1 second
});

// Member Carousel
let currentMemberIndex = 0;

function showMember(index) {
  const slides = document.querySelectorAll('.member-slide');
  if (slides.length === 0) return;
  
  slides.forEach(slide => slide.style.display = 'none');
  slides[index].style.display = 'flex';
}

function nextMember() {
  const slides = document.querySelectorAll('.member-slide');
  currentMemberIndex = (currentMemberIndex + 1) % slides.length;
  showMember(currentMemberIndex);
}

function prevMember() {
  const slides = document.querySelectorAll('.member-slide');
  currentMemberIndex = (currentMemberIndex - 1 + slides.length) % slides.length;
  showMember(currentMemberIndex);
}

function showMission() {
  document.getElementById("missionText").innerText =
    "Our mission is to push the boundary of robotics engineering through innovation, teamwork, and impact.";
}