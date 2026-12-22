const viewButtons = document.querySelectorAll('.view-btn');
const startWorkoutBtn = document.getElementById('startWorkoutBtn');

const narrowScreen = window.matchMedia('(max-width: 768px)');

function setView(mode) {
  document.body.classList.toggle('is-mobile', mode === 'mobile');
  document.body.classList.toggle('is-desktop', mode === 'desktop');
  viewButtons.forEach((btn) => {
    const active = btn.dataset.view === mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function setAutoView() {
  setView(narrowScreen.matches ? 'mobile' : 'desktop');
}

viewButtons.forEach((btn) => {
  btn.addEventListener('click', () => setView(btn.dataset.view));
});

// Ручной выбор действует, пока ширина окна не пересечёт границу 768 px
narrowScreen.addEventListener('change', setAutoView);
setAutoView();

// Демонстрация входа и выхода из профиля
const authBtn = document.getElementById('authBtn');
authBtn.addEventListener('click', () => {
  const hidden = document.querySelector('.user').toggleAttribute('hidden');
  authBtn.textContent = hidden ? 'Войти' : 'Выйти';
});

// Интерактивность кнопки тренировки с сохранением состояния при переключении вида
if (startWorkoutBtn) {
  startWorkoutBtn.addEventListener('click', () => {
    const isActive = startWorkoutBtn.dataset.started === 'true';
    startWorkoutBtn.dataset.started = String(!isActive);
    startWorkoutBtn.textContent = isActive ? 'Начать тренировку' : 'Продолжить тренировку';
  });
}
