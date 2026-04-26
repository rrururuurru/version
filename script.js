// Основные данные приглашения: меняйте дату, ресторан и WhatsApp здесь.
const WEDDING_DATE = new Date('2026-06-15T17:00:00+05:00');
const WHATSAPP_NUMBER = '77001234567';
const VENUE_NAME = 'Вилла Бьянка Холл';

const timeParts = {
  days: document.querySelector('[data-days]'),
  hours: document.querySelector('[data-hours]'),
  minutes: document.querySelector('[data-minutes]'),
  seconds: document.querySelector('[data-seconds]'),
};

function twoDigits(value) {
  return String(value).padStart(2, '0');
}

function updateCountdown() {
  const diff = Math.max(WEDDING_DATE.getTime() - Date.now(), 0);
  const day = 1000 * 60 * 60 * 24;
  const hour = 1000 * 60 * 60;
  const minute = 1000 * 60;

  timeParts.days.textContent = twoDigits(Math.floor(diff / day));
  timeParts.hours.textContent = twoDigits(Math.floor((diff % day) / hour));
  timeParts.minutes.textContent = twoDigits(Math.floor((diff % hour) / minute));
  timeParts.seconds.textContent = twoDigits(Math.floor((diff % minute) / 1000));
}

updateCountdown();
setInterval(updateCountdown, 1000);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.16 });

document.querySelectorAll('.editorial-grid, .details-list, .countdown, .rsvp-form').forEach((group) => {
  group.querySelectorAll('.editorial-photo, .detail-row, .countdown div, label, button').forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${Math.min(index * 90, 360)}ms`);
  });
});

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const parallaxElements = document.querySelectorAll('[data-parallax]');

function updateParallax() {
  parallaxElements.forEach((element) => {
    const speed = Number(element.dataset.parallax) || 0;
    element.style.setProperty('--parallax-y', `${window.scrollY * speed}px`);
  });
}

updateParallax();
window.addEventListener('scroll', updateParallax, { passive: true });

const form = document.querySelector('[data-rsvp-form]');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get('guestName').trim();
  const answer = data.get('answer');
  const count = data.get('guestCount');
  const comment = data.get('comment').trim() || 'Без комментария';
  const message = `Здравствуйте! Меня зовут ${name}. Я подтверждаю участие: ${answer}. Количество гостей: ${count}. Комментарий: ${comment}.`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

const musicButton = document.querySelector('[data-music-button]');
const audio = document.querySelector('[data-audio]');

musicButton.addEventListener('click', async () => {
  try {
    if (audio.paused) {
      if (audio.readyState === 0) audio.load();
      await audio.play();
      musicButton.classList.add('is-playing');
      musicButton.textContent = 'Музыка вкл';
      musicButton.setAttribute('aria-label', 'Выключить музыку');
      return;
    }

    audio.pause();
    musicButton.classList.remove('is-playing');
    musicButton.textContent = 'Музыка выкл';
    musicButton.setAttribute('aria-label', 'Включить музыку');
  } catch (error) {
    musicButton.textContent = 'Музыка выкл';
  }
});

// VENUE_NAME оставлен как явная настройка для будущей интеграции или автоподстановки.
void VENUE_NAME;
