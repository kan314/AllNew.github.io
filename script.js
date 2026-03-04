  // Index.html change pictures every 1 second
const heroImages = [
  'Pictures/team1.jpg',
  'Pictures/team2.jpg',
  'Pictures/team3.jpg',
  'Pictures/team4.jpg',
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

// Universal navbar loader
function loadNavbar() {
  fetch('navbar.html')
    .then(response => response.text())
    .then(html => {
      document.getElementById('navbar-container').innerHTML = html;
      const links = document.querySelectorAll('#navbar-container .nav-links a');
      links.forEach(link => {
        if (link.getAttribute('href') === window.location.pathname.split('/').pop()) {
          link.classList.add('active');
        }
      });
    })
    .catch(err => console.error('Navbar load failed:', err));
}

// Universal footer loader
function loadFooter() {
  fetch('footer.html')
    .then(response => response.text())
    .then(html => {
      document.getElementById('footer-container').innerHTML = html;
    })
    .catch(err => console.error('Footer load failed:', err));
}

document.addEventListener('DOMContentLoaded', function() {
  loadNavbar();
  loadFooter();
  
  // Hero carousel init
  const leftArrow = document.querySelector('.slider-arrow.left');
  const rightArrow = document.querySelector('.slider-arrow.right');
  if (leftArrow) leftArrow.addEventListener('click', prevImage);
  if (rightArrow) rightArrow.addEventListener('click', nextImage);
  updateHeroImage();
  startAutoplay();
  // Render members list (if present on the page)
  renderMembers();
});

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

// --- Members: data + render helpers ---
const memberData = [
  { name: 'Isis', role: 'Co-captain & CAD', img: 'Members/isis.jpg', hoverImg: 'Members/isis.jpg' },
  { name: 'Pukao', role: 'Mechanic & Reverse driver', img: 'Members/pukao.jpeg', hoverImg: 'Members/pukao.jpeg' },
  { name: 'Pai', role: 'Mechanic & Human player', img: 'Members/Pai.jpeg', hoverImg: 'Members/Pai.jpeg' },
  { name: 'Angkor', role: 'Programmer & Manager', img: 'Members/gay.jpeg', hoverImg: 'Members/gay.jpeg' },
  { name: 'Kangay', role: 'GAYER & Blowjop CEO ', img: 'Members/kan.jpeg', hoverImg: 'Members/kan.jpeg' },
  { name: 'Tonmok', role: 'Mechanic & driver & co-captain', img: 'Members/mok.jpeg', hoverImg: 'Members/mok.jpeg' },
  { name: 'Ilin', role: 'Support mechanic & driver', img: 'Members/Ilin.jpeg', hoverImg: 'Members/Ilin.jpeg' },
  { name: 'Natcha', role: 'Support programmer', img: 'Members/natcha.jpeg', hoverImg: 'Members/natcha.jpeg' },
  { name: 'Pokpong', role: 'Mechanic', img: 'Members/pong.jpeg', hoverImg: 'Members/pong.jpeg' }
  

  
  

];

function renderMembers(data = memberData) {
  const container = document.getElementById('membersList');
  if (!container) return;
  container.innerHTML = '';
  data.forEach(m => {
    const li = document.createElement('li');
    li.className = 'member-item';
    li.innerHTML = `
      <img src="${m.img}" alt="${m.name}">
      <div class="member-meta">
        <div class="member-name-small">${m.name}</div>
        <div class="member-role-small">${m.role}</div>
      </div>
    `;
    container.appendChild(li);
  });
}

// Example: convert rendered DOM items back to array of objects
function domMembersToArray() {
  const items = Array.from(document.querySelectorAll('.member-item'));
  return items.map(li => ({
    name: li.querySelector('.member-name-small')?.textContent.trim() || null,
    role: li.querySelector('.member-role-small')?.textContent.trim() || null,
    img: li.querySelector('img')?.src || null,
    el: li
  }));
}

function showMission() {
  document.getElementById("missionText").innerText =
    "Our mission is to push the boundary of robotics engineering through innovation, teamwork, and impact.";
}

// --- Single-member viewer logic ---
let viewerIndex = 0;

// Member autoplay
let memberAutoplayInterval = null;

function startMemberAutoplay() {
  clearInterval(memberAutoplayInterval);
  memberAutoplayInterval = setInterval(nextMemberViewer, 3000); // change every 3000ms
}

function resetMemberAutoplay() {
  clearInterval(memberAutoplayInterval);
  startMemberAutoplay();
}

function renderMemberViewer(index = 0) {
  viewerIndex = (index + memberData.length) % memberData.length;
  const m = memberData[viewerIndex];
  const container = document.getElementById('memberCardView');
  const img = document.getElementById('viewerImg');
  const nameEl = document.getElementById('viewerName');
  const roleEl = document.getElementById('viewerRole');
  if (!container || !img || !nameEl || !roleEl) return;

  // Smooth fade-out, swap content, then fade-in
  container.classList.add('fade');
  setTimeout(() => {
    img.src = m.img;
    img.alt = m.name;
    nameEl.textContent = m.name;
    roleEl.textContent = m.role;
    container.classList.remove('fade');
  }, 320); // matches CSS 300ms transition
}

function nextMemberViewer() {
  renderMemberViewer(viewerIndex + 1);
}

function prevMemberViewer() {
  renderMemberViewer(viewerIndex - 1);
}

// attach viewer controls after DOM loads
document.addEventListener('DOMContentLoaded', function() {
  const prevBtn = document.getElementById('memberPrev');
  const nextBtn = document.getElementById('memberNext');
  const viewerImg = document.getElementById('viewerImg');
  if (prevBtn) prevBtn.addEventListener('click', function() { prevMemberViewer(); resetMemberAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', function() { nextMemberViewer(); resetMemberAutoplay(); });
  
  // Add hover image swap for viewer
  if (viewerImg) {
    viewerImg.addEventListener('mouseenter', function() {
      const m = memberData[viewerIndex];
      if (m && m.hoverImg) {
        viewerImg.src = m.hoverImg;
      }
    });
    viewerImg.addEventListener('mouseleave', function() {
      const m = memberData[viewerIndex];
      if (m && m.img) {
        viewerImg.src = m.img;
      }
    });
  }
  
  // initial render
  renderMemberViewer(0);
  startMemberAutoplay();
});