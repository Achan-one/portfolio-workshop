import '../css/style.css';

const root = document.documentElement;
root.classList.replace('no-js', 'js');

const safeStorage = {
  get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* 저장 불가 환경은 무시 */ } },
};

// 테마 전환: 저장된 값이 없으면 시스템 설정을 따른다.
const themeToggle = document.querySelector('.theme-toggle');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function currentTheme() {
  return root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
}

themeToggle.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  safeStorage.set('theme', next);
});

// 프로젝트 필터
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');
const empty = document.querySelector('.empty');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const tag = button.dataset.filter;
    filters.forEach((b) => {
      const active = b === button;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    let shown = 0;
    cards.forEach((card) => {
      const match = tag === 'all' || card.dataset.tags.split(' ').includes(tag);
      card.hidden = !match;
      if (match) {
        shown += 1;
        card.classList.add('in');
      }
    });
    empty.hidden = shown > 0;
  });
});

// 스크롤 등장 효과
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  cards.forEach((card) => io.observe(card));
} else {
  cards.forEach((card) => card.classList.add('in'));
}

document.getElementById('year').textContent = new Date().getFullYear();
