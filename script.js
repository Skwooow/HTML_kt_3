
  // Получаем элементы
  const container = document.getElementById('hitsContainer');
  const leftBtn = document.getElementById('scrollLeftBtn');
  const rightBtn = document.getElementById('scrollRightBtn');

  const scrollStep = 320; // ~ширина карточки + gap

  // Прокрутка влево
  leftBtn.addEventListener('click', () => {
    container.scrollBy({ left: -scrollStep, behavior: 'smooth' });
  });

  // Прокрутка вправо
  rightBtn.addEventListener('click', () => {
    container.scrollBy({ left: scrollStep, behavior: 'smooth' });
  });

  // Показ/скрытие стрелок в зависимости от положения
  container.addEventListener('scroll', () => {
    const { scrollLeft, scrollWidth, clientWidth } = container;

    // Левая стрелка: показываем, если не в начале
    leftBtn.style.opacity = scrollLeft > 10 ? '1' : '0';

    // Правая стрелка: показываем, если не в конце
    rightBtn.style.opacity = scrollLeft < scrollWidth - clientWidth - 10 ? '1' : '0';
  });

  // Инициализация видимости стрелок
  setTimeout(() => container.dispatchEvent(new Event('scroll')), 100);
