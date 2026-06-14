const slideData = [
  {
    title: 'Experience\nThe Magic Of\nFlight!',
    description: 'Meilleurs expérience de vols',
    background: 'url("images/télécharger (3).jpg")',
  },
  {
    title: 'Réservez\nVotre Prochain\nVoyage',
    description: 'Offres exclusives et meilleures destinations',
    background: 'url("images/télécharger (4).jpg")',
  },
  {
    title: 'Volez\nEn Confort\nEt Sécurité',
    description: 'Services premium pour chaque voyageur',
    background: 'url("images/télécharger (5).jpg")',
  },
];

const volElement = document.querySelector('.vol');
const numberButtons = document.querySelectorAll('.number-circle');
const textParagraph = document.querySelector('.vol .text-vol p');
const titleHeading = document.querySelector('.vol .text-vol h2');

function updateSlide(index) {
  numberButtons.forEach((button) => button.classList.toggle('active', Number(button.dataset.slide) === index));
  const slide = slideData[index] || slideData[0];
  textParagraph.textContent = slide.description;
  titleHeading.innerHTML = slide.title;
  if (volElement) {
    volElement.style.backgroundImage = slide.background;
  }
}

numberButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const index = Number(button.dataset.slide);
    updateSlide(index);
  });
});

updateSlide(0);






const track = document.getElementById('track');
const prevBtn = document.querySelector('.fleche button:first-child');
const nextBtn = document.querySelector('.fleche button:last-child');
let totalSlides = track ? track.children.length : 0;
let visible = 3;
let current = 0;

function calculateVisible() {
  if (!track) return;
  const containerWidth = track.parentElement.offsetWidth;
  if (containerWidth < 600) visible = 1;
  else if (containerWidth < 900) visible = 2;
  else visible = 3;
}

function update() {
  if (!track) return;
  totalSlides = track.children.length;
  calculateVisible();
  const cardEl = track.querySelector('.destination');
  const cardW = cardEl ? cardEl.getBoundingClientRect().width : (track.parentElement.offsetWidth / visible);
  const gap = parseFloat(getComputedStyle(track).gap) || 16;
  const step = cardW + gap;
  const maxIndex = Math.max(0, totalSlides - visible);
  current = Math.min(Math.max(0, current), maxIndex);
  track.style.transform = `translateX(-${current * step}px)`;
  if (prevBtn) prevBtn.disabled = current === 0;
  if (nextBtn) nextBtn.disabled = current >= maxIndex;
}

if (prevBtn) prevBtn.addEventListener('click', () => { if (current > 0) { current--; update(); } });
if (nextBtn) nextBtn.addEventListener('click', () => { if (current < totalSlides - visible) { current++; update(); } });

window.addEventListener('resize', update);

// Pointer drag support (basic swipe)
if (track) {
  let isDown = false, startX = 0, lastX = 0, pointerId = null;
  track.addEventListener('pointerdown', (e) => {
    isDown = true; startX = e.clientX; lastX = e.clientX; pointerId = e.pointerId; track.setPointerCapture(pointerId);
  });
  track.addEventListener('pointermove', (e) => { if (!isDown) return; lastX = e.clientX; });
  const endDrag = (e) => {
    if (!isDown) return; isDown = false; try { track.releasePointerCapture(pointerId); } catch (_) {}
    const dx = startX - lastX;
    if (Math.abs(dx) > 50) {
      if (dx > 0) current = Math.min(current + 1, Math.max(0, totalSlides - visible));
      else current = Math.max(current - 1, 0);
    }
    update();
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
}

update();

// Animate stats values when the stats section enters the viewport
const statElements = document.querySelectorAll('.stat__value');
let statsAnimated = false;

function animateValue(element, target) {
  const duration = 1400;
  const start = 0;
  const range = target - start;
  const startTime = performance.now();

  function step(currentTime) {
    const elapsed = Math.min((currentTime - startTime) / duration, 1);
    element.textContent = Math.floor(elapsed * range + start);
    if (elapsed < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = target;
    }
  }

  requestAnimationFrame(step);
}

function startStatsAnimation() {
  if (statsAnimated) return;
  const statsSection = document.querySelector('.stats');
  if (!statsSection) return;
  const rect = statsSection.getBoundingClientRect();
  if (rect.top <= window.innerHeight && rect.bottom >= 0) {
    statElements.forEach((el) => {
      const target = Number(el.dataset.target) || 0;
      animateValue(el, target);
    });
    statsAnimated = true;
  }
}

function revealOnScroll() {
  document.querySelectorAll('[data-reveal]').forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      element.classList.add('revealed');
    }
  });
}

window.addEventListener('scroll', () => {
  revealOnScroll();
  startStatsAnimation();
}, { passive: true });
window.addEventListener('resize', revealOnScroll);

// Initial launch for reveal and stats if already visible
revealOnScroll();
startStatsAnimation();

// Infinite carousel duplicator
const infiniteGroup = document.querySelector('.infinite-scroll .group');
if (infiniteGroup) {
  const cards = Array.from(infiniteGroup.children);
  const cardWidth = 220 + 16; // card width + gap
  const containerWidth = infiniteGroup.parentElement.offsetWidth;
  const duplicateCount = Math.ceil((containerWidth / (cardWidth * cards.length)) * 2) + 2;
  
  for (let i = 0; i < duplicateCount; i++) {
    cards.forEach((card) => {
      infiniteGroup.appendChild(card.cloneNode(true));
    });
  }
  
  // Add click listeners to brand cards
  const cardsAll = infiniteGroup.querySelectorAll('.card');
  cardsAll.forEach((card) => {
    card.addEventListener('click', () => {
      const brandName = card.textContent.trim();
      if (brandName) {
        console.log('Brand clicked:', brandName);
      }
    });
  });
}

// Social icons interaction
const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach((icon) => {
  icon.addEventListener('click', (e) => {
    e.preventDefault();
    const platform = icon.classList[1];
    console.log('Social platform clicked:', platform);
  });
});
