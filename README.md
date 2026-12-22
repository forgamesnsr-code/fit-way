# Лабораторная работа №7 — FitWay (Вариант 3)

- **ФИО:** Смирнов Никита Русланович
- **Группа:** ИСТ33
- **Вариант:** 3
- **Описание:** Адаптивная веб-страница персонального фитнес-приложения FitWay. Основной Dashboard реализован с использованием CSS Grid Areas, внутренние блоки и карточки — с помощью Flexbox. Поддерживается ручное переключение Desktop / Mobile в Header и автоматическая перестройка при ширине экрана до 768 px. Все иконки и логотипы соцсетей выполнены в формате SVG.
- **URL репозитория:** https://github.com/forgamesnsr-code/fit-way
- **URL опубликованной страницы:** https://forgamesnsr-code.github.io/fit-way/

## Что где применено
- **Grid:** `.dashboard` (grid-template-areas), `.stats__grid`, `.recommendations__grid`.
- **Flexbox:** header, профиль, карточки статистики, тренировка (`flex: 0 1 240px` и `flex: 1 1 0`), расписание, footer.
- **Position:** `sticky` у header; `relative` у `.card` и `absolute` у бейджа `.card__badge`.
- **Media query:** `@media (max-width: 768px)` в конце `style.css`.
- **Переключение:** кнопки в header задают класс `is-desktop` / `is-mobile`; при пересечении 768 px режим выбирается автоматически. Состояние кнопки тренировки сохраняется.


