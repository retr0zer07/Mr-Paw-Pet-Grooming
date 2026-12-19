const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
const form = document.querySelector('#booking-form');
const languageButtons = document.querySelectorAll('[data-language]');
const languageIndexes = { es: 0, ru: 1, pt: 2 };
let language = 'en';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const textNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  const original = node.nodeValue.trim();
  if ((translations[original] || isDynamicTranslation(original)) && !node.parentElement.closest('script, noscript, [aria-hidden="true"], .language-switch')) {
    textNodes.push({ node, original, before: node.nodeValue.match(/^\s*/)[0], after: node.nodeValue.match(/\s*$/)[0] });
  }
}

const translatedAttributes = [];
document.querySelectorAll('[aria-label], [title], img[alt], meta[name="description"], meta[property="og:title"], meta[property="og:description"]').forEach((element) => {
  const attribute = element.hasAttribute('aria-label') ? 'aria-label'
    : element.hasAttribute('alt') ? 'alt'
      : element.hasAttribute('title') ? 'title' : 'content';
  const original = element.getAttribute(attribute);
  if ((translations[original] || isDynamicTranslation(original)) && !element.matches('.language-switch button') && element !== menuButton) {
    translatedAttributes.push({ element, attribute, original });
  }
});

function translate(text) {
  const transformation = text.match(/^Transformation (\d+)$/);
  if (transformation) {
    const labels = { es: `Transformación ${transformation[1]}`, ru: `Преображение ${transformation[1]}`, pt: `Transformação ${transformation[1]}` };
    return language === 'en' ? text : labels[language];
  }
  const galleryResult = text.match(/^Grooming result (\d+)$/);
  if (galleryResult) {
    const labels = { es: `Resultado de grooming ${galleryResult[1]}`, ru: `Результат груминга ${galleryResult[1]}`, pt: `Resultado de grooming ${galleryResult[1]}` };
    return language === 'en' ? text : labels[language];
  }
  const beforeTransformation = text.match(/^Before grooming transformation (\d+)$/);
  if (beforeTransformation) {
    const labels = { es: `Antes de la transformación ${beforeTransformation[1]}`, ru: `До преображения ${beforeTransformation[1]}`, pt: `Antes da transformação ${beforeTransformation[1]}` };
    return language === 'en' ? text : labels[language];
  }
  const afterTransformation = text.match(/^After grooming transformation (\d+)$/);
  if (afterTransformation) {
    const labels = { es: `Después de la transformación ${afterTransformation[1]}`, ru: `После преображения ${afterTransformation[1]}`, pt: `Depois da transformação ${afterTransformation[1]}` };
    return language === 'en' ? text : labels[language];
  }
  return language === 'en' || !translations[text] ? text : translations[text][languageIndexes[language]];
}

function isDynamicTranslation(text) {
  return /^(?:Grooming result|Before grooming transformation|After grooming transformation|Transformation) \d+$/.test(text);
}

function updateMenuLabel() {
  menuButton.setAttribute('aria-label', translate(menuButton.getAttribute('aria-expanded') === 'true' ? 'Close menu' : 'Open menu'));
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.title = translate(document.body.dataset.pageTitle || 'Mr Paw Pet Grooming | Care that comes to you');
  textNodes.forEach(({ node, original, before, after }) => {
    node.nodeValue = before + translate(original) + after;
  });
  translatedAttributes.forEach(({ element, attribute, original }) => {
    element.setAttribute(attribute, translate(original));
  });
  languageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  updateMenuLabel();
}

document.documentElement.classList.add('js');
const currentPage = location.pathname.split('/').pop() || 'index.html';
navigation.querySelectorAll('a').forEach((link) => {
  const href = link.getAttribute('href');
  if (href === currentPage) link.setAttribute('aria-current', 'page');
});
const heroVideo = document.querySelector('.hero-video');
if (heroVideo && reducedMotion.matches) {
  heroVideo.pause();
  heroVideo.removeAttribute('autoplay');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  updateMenuLabel();
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    updateMenuLabel();
    navigation.classList.remove('is-open');
  }
});

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.language);
    if (window.showComparison) window.showComparison(comparisonIndex);
    try {
      localStorage.setItem('mrpaw-language', language);
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== 'SecurityError') throw error;
      console.warn('Language preference could not be saved:', error);
    }
  });
});

try {
  const savedLanguage = localStorage.getItem('mrpaw-language');
  if (savedLanguage === 'en' || Object.hasOwn(languageIndexes, savedLanguage)) setLanguage(savedLanguage);
} catch (error) {
  if (!(error instanceof DOMException) || error.name !== 'SecurityError') throw error;
  console.warn('Language preference could not be loaded:', error);
}

document.querySelector('#year').textContent = new Date().getFullYear();

const comparisons = [...document.querySelectorAll('[data-compare]')];
const comparisonCases = [
  ...Array.from({ length: 8 }, (_, index) => ({
    before: `img/gallery-full/antes${index + 1}.jpg`,
    after: `img/gallery-full/despues${index + 1}.jpg`,
    beforeAlt: `Before grooming transformation ${index + 1}`,
    afterAlt: `After grooming transformation ${index + 1}`,
    title: `Transformation ${String(index + 1).padStart(2, '0')}`
  })),
  {
    before: 'img/gallery-full/antes9.jpg',
    after: 'img/gallery-full/despues9.jpg',
    beforeAlt: 'Before grooming transformation 9',
    afterAlt: 'After grooming transformation 9',
    title: 'Puppy Cut'
  }
];
let comparisonIndex = 8;

comparisons.forEach((comparison) => {
  const comparisonRange = comparison.querySelector('input');
  const comparisonBefore = comparison.querySelector('.compare-before');
  const comparisonHandle = comparison.querySelector('.compare-handle');
  const comparisonAfter = comparison.querySelector('.compare-after');
  const comparisonBeforeImage = comparisonBefore.querySelector('img');
  comparisonRange.addEventListener('input', () => {
    const position = `${comparisonRange.value}%`;
    comparisonBefore.style.width = position;
    comparisonBeforeImage.style.width = `${10000 / Number(comparisonRange.value || 1)}%`;
    comparisonHandle.style.left = position;
  });
  comparisonRange.dispatchEvent(new Event('input'));

  if (!comparison.classList.contains('compare-gallery')) {
    window.showComparison = (index) => {
      comparisonIndex = (index + comparisonCases.length) % comparisonCases.length;
      const current = comparisonCases[comparisonIndex];
      comparisonBeforeImage.src = current.before;
      comparisonBeforeImage.alt = translate(current.beforeAlt);
      comparisonAfter.src = current.after;
      comparisonAfter.alt = translate(current.afterAlt);
      comparison.querySelector('[data-compare-index]').textContent = String(comparisonIndex + 1).padStart(2, '0');
      comparison.querySelector('[data-compare-title]').textContent = translate(current.title);
      comparisonRange.value = 50;
      comparisonRange.dispatchEvent(new Event('input'));
    };
    comparison.querySelector('[data-compare-previous]').addEventListener('click', () => window.showComparison(comparisonIndex - 1));
    comparison.querySelector('[data-compare-next]').addEventListener('click', () => window.showComparison(comparisonIndex + 1));
    window.showComparison(comparisonIndex);
  }
});

const gallery = document.querySelector('.gallery-grid');
if (gallery && document.querySelector('.gallery-arrow')) {
  document.querySelector('.gallery-previous').addEventListener('click', () => {
    gallery.scrollBy({ left: -gallery.clientWidth * 0.82, behavior: 'smooth' });
  });
  document.querySelector('.gallery-next').addEventListener('click', () => {
    gallery.scrollBy({ left: gallery.clientWidth * 0.82, behavior: 'smooth' });
  });
}

document.querySelectorAll('.service-card, .confidence-grid > *, .gallery-grid figure, .process-list li, .price-card').forEach((element) => {
  element.dataset.reveal = '';
});

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-visible'));
}

if (form) {
  form.querySelectorAll('input[required]').forEach((input) => {
    input.addEventListener('input', () => input.setCustomValidity(''));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const requiredInputs = [...form.querySelectorAll('input[required]')];
    requiredInputs.forEach((input) => {
      input.setCustomValidity(input.value.trim() ? '' : translate('Please fill out this field.'));
    });
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const value = (name) => String(data.get(name) || '').trim();
    const message = [
      translate('Hello! I would like to ask about a grooming appointment.'),
      `${translate('Your name')}: ${value('owner')}`,
      `${translate('Phone number')}: ${value('phone')}`,
      `${translate("Pet's name")}: ${value('pet')}`,
      `${translate('Pet')}: ${form.elements.species.selectedOptions[0].textContent}`,
      value('breed') && `${translate('Breed (optional)')}: ${value('breed')}`,
      value('age') && `${translate('Age (optional)')}: ${value('age')}`,
      value('weight') && `${translate('Weight in lbs (optional)')}: ${value('weight')}`,
      `${translate('Service')}: ${form.elements.service.selectedOptions[0].textContent}`,
      `${translate('Service address')}: ${value('address')}`,
      `${translate('City or neighborhood')}: ${value('area')}`,
      value('notes') && `${translate('Health or behavior notes (optional)')}: ${value('notes')}`,
      form.elements.terms && `${translate('Release form accepted')}: ${translate('Yes')}`
    ].filter(Boolean).join('\n');

    window.location.href = `https://wa.me/13053605021?text=${encodeURIComponent(message)}`;
  });
}
