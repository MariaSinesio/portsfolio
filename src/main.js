import './style.css';

const getTextElements = () => ['t1', 't2', 't3']
  .map((id) => document.getElementById(id))
  .filter((element) => element instanceof HTMLElement);

function initializeTyping() {
  const textElements = getTextElements();
  if (!textElements.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const keys = [...document.querySelectorAll('.k')];
  const originalText = textElements.map((element) => element.textContent.trim());

  const press = (key = keys[Math.floor(Math.random() * keys.length)]) => {
    if (!key) return;
    key.classList.add('dn');
    window.setTimeout(() => key.classList.remove('dn'), 90);
  };

  keys.forEach((key) => {
    key.addEventListener('pointerdown', () => press(key));
  });

  if (reducedMotion) return;

  document.addEventListener('keydown', (event) => {
    if (event.key.length === 1) press();
  });

  textElements.forEach((element) => {
    element.textContent = '';
  });

  const caret = document.createElement('i');
  caret.className = 'caret';

  const type = (elementIndex, characterIndex) => {
    if (elementIndex >= textElements.length) return;

    const element = textElements[elementIndex];
    const text = originalText[elementIndex];

    if (characterIndex === 0) element.append(caret);

    if (characterIndex < text.length) {
      const character = text[characterIndex];
      element.insertBefore(document.createTextNode(character), caret);
      if (character !== ' ') press();
      window.setTimeout(() => type(elementIndex, characterIndex + 1), elementIndex ? 40 : 95);
      return;
    }

    window.setTimeout(() => type(elementIndex + 1, 0), 350);
  };

  type(0, 0);
}

function initializeCards() {
  document.querySelectorAll('.card').forEach((card) => {
    const flip = () => {
      const flipped = card.classList.toggle('flip');
      card.setAttribute('aria-pressed', String(flipped));
    };

    card.addEventListener('click', flip);
    card.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      flip();
    });
  });
}

export function initPortfolio() {
  initializeTyping();
  initializeCards();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolio, { once: true });
} else {
  initPortfolio();
}