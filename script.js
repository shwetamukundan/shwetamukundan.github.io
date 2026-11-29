const header = document.getElementById('site-header');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-nav');
const backToTop = document.querySelector('.back-to-top');
const searchInput = document.getElementById('publication-search');
const publications = [...document.querySelectorAll('.publication')];
const publicationCount = document.getElementById('publication-count');
const publicationEmpty = document.getElementById('publication-empty');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('open');
  header.classList.remove('menu-active');
  document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  if (isOpen) {
    closeMenu();
    return;
  }
  menuButton.setAttribute('aria-expanded', 'true');
  menuButton.setAttribute('aria-label', 'Close navigation');
  navigation.classList.add('open');
  header.classList.add('menu-active');
  document.body.classList.add('menu-open');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
    menuButton.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) closeMenu();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeMenu();
});

function updateScrollState() {
  const hasScrolled = window.scrollY > 40;
  header.classList.toggle('scrolled', hasScrolled);
  backToTop.classList.toggle('visible', window.scrollY > 600);
}

window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const observedSections = [...navigation.querySelectorAll('a')]
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

  if (!visible) return;
  navigation.querySelectorAll('a').forEach((link) => {
    const isCurrent = link.getAttribute('href') === `#${visible.target.id}`;
    link.classList.toggle('active', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}, { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.15, 0.5] });

observedSections.forEach((section) => sectionObserver.observe(section));

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let matches = 0;

  publications.forEach((publication) => {
    const isMatch = publication.textContent.toLocaleLowerCase().includes(query);
    publication.hidden = !isMatch;
    if (isMatch) matches += 1;
  });

  publicationCount.textContent = `${matches} publication${matches === 1 ? '' : 's'}`;
  publicationEmpty.hidden = matches !== 0;
});

document.getElementById('current-year').textContent = new Date().getFullYear();
