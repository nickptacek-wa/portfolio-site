// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');

navToggle.addEventListener('click', () => {
  const isOpen = navList.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navList.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') {
    navList.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Sticky header: fade in a shadow once the page has scrolled past the top
const siteHeader = document.querySelector('.site-header');
const HEADER_SHADOW_THRESHOLD = 8;

function updateHeaderShadow() {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > HEADER_SHADOW_THRESHOLD);
}

window.addEventListener('scroll', updateHeaderShadow, { passive: true });
updateHeaderShadow();

// Smooth-scroll "View my work" and the nav "Work" link to the Featured
// work section, offset by the sticky header's height so the section
// heading doesn't land underneath it
const viewWorkLink = document.getElementById('viewWorkLink');
const navWorkLink = document.getElementById('navWorkLink');
const workSection = document.getElementById('work');

// scroll-margin-top only affects scroll-into-view positioning, not layout,
// so this extra 120px is a scroll offset — the section's own padding/margin
// is untouched.
const WORK_SCROLL_EXTRA_SPACE = 64;

function scrollToWorkSection(event) {
  event.preventDefault();
  workSection.style.scrollMarginTop = `${siteHeader.offsetHeight + WORK_SCROLL_EXTRA_SPACE}px`;
  workSection.scrollIntoView({ behavior: 'smooth' });
}

if (workSection) {
  [viewWorkLink, navWorkLink].forEach((link) => {
    if (link) {
      link.addEventListener('click', scrollToWorkSection);
    }
  });
}

// Case study hero glow: eases toward the cursor while it's inside the
// hero, and eases back to its resting spot once the cursor leaves —
// only present on pages with a .cs-hero, so this is a no-op elsewhere.
const csHero = document.querySelector('.cs-hero');
const csHeroGlow = document.querySelector('.cs-hero-glow');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (csHero && csHeroGlow && !prefersReducedMotion) {
  const REST = { x: 0.5, y: 100 / 520 }; // fraction of hero width/height, matches the CSS rest position
  const EASE = 0.06;
  const target = { ...REST };
  const current = { ...REST };
  let rafId = null;

  function applyGlowPosition() {
    const rect = csHero.getBoundingClientRect();
    csHeroGlow.style.setProperty('--glow-x', `${current.x * rect.width}px`);
    csHeroGlow.style.setProperty('--glow-y', `${current.y * rect.height}px`);
  }

  function tick() {
    current.x += (target.x - current.x) * EASE;
    current.y += (target.y - current.y) * EASE;
    applyGlowPosition();

    const settled = Math.abs(target.x - current.x) < 0.0005 && Math.abs(target.y - current.y) < 0.0005;
    rafId = settled ? null : requestAnimationFrame(tick);
  }

  function startLoop() {
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  csHero.addEventListener('mousemove', (event) => {
    const rect = csHero.getBoundingClientRect();
    target.x = (event.clientX - rect.left) / rect.width;
    target.y = (event.clientY - rect.top) / rect.height;
    startLoop();
  });

  csHero.addEventListener('mouseleave', () => {
    target.x = REST.x;
    target.y = REST.y;
    startLoop();
  });
}
