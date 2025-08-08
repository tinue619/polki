/**
 * Оптимизированный Touch Handler
 * Версия 2.0 - Улучшенная обработка touch событий
 */

class TouchHandler {
  constructor(app) {
    this.app = app;
    this.canvas = document.getElementById('canvas');
    this.isInitialized = false;
    
    // Состояние touch
    this.touches = new Map();
    this.lastTouch = null;
    this.gestureStartTime = 0;
    this.gestureTimeout = null;
    
    // Параметры жестов - адаптировано под пальцы
    this.tapThreshold = 300; // мс - увеличено для мобильных
    this.moveThreshold = 20; // пикселей - увеличено для пальцев
    this.swipeThreshold = 50; // пикселей для свайпа
    this.swipeVelocityThreshold = 0.5; // пикселей/мс
    this.touchAreaSize = 44; // минимальный размер области касания (стандарт Apple)
    
    // Состояние редактирования
    this.editMode = false;
    this.selectedElement = null;
    this.dragOffset = { x: 0, y: 0 };
    
    // Проверяем поддержку touch
    if ('ontouchstart' in window) {
      this.init();
    }
  }

  init() {
    if (this.isInitialized || !this.canvas) return;
    
    console.log('🤏 Инициализация Touch Handler...');
    
    this.setupTouchEvents();
    this.setupSwipeGestures();
    this.createTouchIndicators();
    
    this.isInitialized = true;
    console.log('✅ Touch Handler инициализирован');
  }

  // =========================== 
  // НАСТРОЙКА СОБЫТИЙ
  // ===========================

  setupTouchEvents() {
    // Основные touch события
    this.canvas.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: false });
    this.canvas.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
    this.canvas.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: false });
    this.canvas.addEventListener('touchcancel', (e) => this.handleTouchCancel(e), { passive: false });

    // Предотвращаем стандартные жесты браузера
    this.canvas.addEventListener('gesturestart', (e) => e.preventDefault());
    this.canvas.addEventListener('gesturechange', (e) => e.preventDefault());
    this.canvas.addEventListener('gestureend', (e) => e.preventDefault());
  }

  setupSwipeGestures() {
    // Обработка свайпов для открытия панели настроек
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    
    document.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        const touch = e.touches[0];
        startX = touch.clientX;
        startY = touch.clientY;
        startTime = Date.now();
      }
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      if (e.changedTouches.length === 1) {
        const touch = e.changedTouches[0];
        const endX = touch.clientX;
        const endY = touch.clientY;
        const endTime = Date.now();
        
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const deltaTime = endTime - startTime;
        const velocity = Math.abs(deltaX) / deltaTime;
        
        // Свайп влево с правого края экрана
        if (startX > window.innerWidth - 50 && 
            deltaX < -this.swipeThreshold && 
            Math.abs(deltaY) < 100 && 
            velocity > this.swipeVelocityThreshold) {
          
          if (window.mobileUI && !window.mobileUI.settingsOpen) {
            window.mobileUI.openSettings();
          }
        }
        
        // Свайп вправо для закрытия панели
        if (window.mobileUI && window.mobileUI.settingsOpen && 
            deltaX > this.swipeThreshold && 
            Math.abs(deltaY) < 100) {
          window.mobileUI.closeSettings();
        }
      }
    }, { passive: true });
  }

  createTouchIndicators() {
    // Создаем индикаторы touch для визуальной обратной связи
    this.touchIndicator = document.createElement('div');
    this.touchIndicator.className = 'touch-indicator';
    document.body.appendChild(this.touchIndicator);
  }

  // =========================== 
  // ОБРАБОТКА TOUCH СОБЫТИЙ
  // ===========================

  handleTouchStart(e) {
    e.preventDefault();
    
    const touches = Array.from(e.touches);
    this.gestureStartTime = Date.now();
    
    // Сохраняем информацию о touch
    touches.forEach(touch => {
      this.touches.set(touch.identifier, {
        startX: touch.clientX,
        startY: touch.clientY,
        currentX: touch.clientX,
        currentY: touch.clientY,
        startTime: this.gestureStartTime
      });
    });

    this.showTouchIndicator(touches[0].clientX, touches[0].clientY);

    if (touches.length === 1) {
      this.handleSingleTouchStart(touches[0]);
    } else if (touches.length === 2) {
      this.handleMultiTouchStart(touches);
    }
  }

  handleTouchMove(e) {
    e.preventDefault();
    
    const touches = Array.from(e.touches);
    
    // Обновляем информацию о touch
    touches.forEach(touch => {
      if (this.touches.has(touch.identifier)) {
        const touchData = this.touches.get(touch.identifier);
        touchData.currentX = touch.clientX;
        touchData.currentY = touch.clientY;
      }
    });

    if (touches.length === 1) {
      this.handleSingleTouchMove(touches[0]);
    } else if (touches.length === 2) {
      this.handleMultiTouchMove(touches);
    }

    this.updateTouchIndicator(touches[0].clientX, touches[0].clientY);
  }

  handleTouchEnd(e) {
    e.preventDefault();
    
    const touches = Array.from(e.changedTouches);
    const remainingTouches = Array.from(e.touches);
    
    touches.forEach(touch => {
      if (this.touches.has(touch.identifier)) {
        const touchData = this.touches.get(touch.identifier);
        const duration = Date.now() - touchData.startTime;
        const distance = this.calculateDistance(
          touchData.startX, touchData.startY,
          touch.clientX, touch.clientY
        );
        
        // Определяем тип жеста
        if (duration < this.tapThreshold && distance < this.moveThreshold) {
          this.handleTap(touch);
        } else if (this.editMode && this.selectedElement) {
          // Завершаем редактирование
          this.finishEditing();
        }
        
        this.touches.delete(touch.identifier);
      }
    });

    this.hideTouchIndicator();

    // Если остались touch, переключаемся на обработку оставшихся
    if (remainingTouches.length === 1 && touches.length > 1) {
      this.handleSingleTouchStart(remainingTouches[0]);
    }

    // Сбрасываем состояние если больше нет touch
    if (remainingTouches.length === 0) {
      this.resetTouchState();
    }
  }

  handleTouchCancel(e) {
    e.preventDefault();
    this.resetTouchState();
    this.hideTouchIndicator();
  }

  // =========================== 
  // ОБРАБОТКА ЖЕСТОВ
  // ===========================

  handleSingleTouchStart(touch) {
    const rect = this.canvas.getBoundingClientRect();
    const canvasX = touch.clientX - rect.left;
    const canvasY = touch.clientY - rect.top;
    
    // Проверяем, попали ли в редактируемый элемент
    if (this.app && this.app.cabinet) {
      this.selectedElement = this.findElementAt(canvasX, canvasY);
      
      if (this.selectedElement) {
        this.editMode = true;
        
        // Вычисляем офсет для перетаскивания
        const bounds = this.getElementBounds(this.selectedElement);
        this.dragOffset = {
          x: canvasX - bounds.left,
          y: canvasY - bounds.top
        };
        
        // Подсветка выбранного элемента
        this.highlightElement(this.selectedElement);
        
        if (window.mobileUI) {
          const elementType = this.selectedElement.displayName || 'элемент';
          window.mobileUI.showNotification(`${elementType} выбран - перетащите для перемещения`);
        }
        
        // Вибрация для подтверждения выбора
        if (navigator.vibrate) {
          navigator.vibrate(50);
        }
      }
    }
  }

  handleSingleTouchMove(touch) {
    if (!this.editMode || !this.selectedElement) return;
    
    const rect = this.canvas.getBoundingClientRect();
    const canvasX = touch.clientX - rect.left;
    const canvasY = touch.clientY - rect.top;
    
    // Перемещаем элемент с плавностью
    this.moveElement(this.selectedElement, canvasX - this.dragOffset.x, canvasY - this.dragOffset.y);
    
    // Показываем визуальную обратную связь
    this.updateTouchIndicator(canvasX, canvasY);
    
    // Обновляем отображение в реальном времени
    if (this.app && this.app.render) {
      this.app.render();
    }
  }

  handleMultiTouchStart(touches) {
    // Двухпальцевые жесты для 3D вида
    if (touches.length === 2) {
      const distance = this.calculateDistance(
        touches[0].clientX, touches[0].clientY,
        touches[1].clientX, touches[1].clientY
      );
      
      this.initialPinchDistance = distance;
      this.lastPinchDistance = distance;
    }
  }

  handleMultiTouchMove(touches) {
    if (touches.length === 2 && this.initialPinchDistance) {
      const currentDistance = this.calculateDistance(
        touches[0].clientX, touches[0].clientY,
        touches[1].clientX, touches[1].clientY
      );
      
      const scale = currentDistance / this.initialPinchDistance;
      const deltaScale = currentDistance / this.lastPinchDistance;
      
      // Применяем масштабирование для 3D вида
      if (this.app && this.app.renderer3d && this.app.currentView === '3d') {
        this.app.renderer3d.handlePinch(deltaScale);
      }
      
      this.lastPinchDistance = currentDistance;
    }
  }

  handleTap(touch) {
    const rect = this.canvas.getBoundingClientRect();
    const canvasX = touch.clientX - rect.left;
    const canvasY = touch.clientY - rect.top;
    
    // Преобразуем координаты в координаты приложения
    const appCoords = this.convertCanvasToAppCoords(canvasX, canvasY);
    
    // Проверяем, какой режим активен
    const activeTool = document.querySelector('.mobile-tool-btn.active');
    
    if (activeTool) {
      const tool = activeTool.dataset.tool;
      
      // Обрабатываем мобильные тапы
      const success = this.handleMobileTap(tool, canvasX, canvasY);
      
      if (success) {
        // Снимаем активность с инструмента после использования
        activeTool.classList.remove('active');
        if (this.app && this.app.cancelAddMode) {
          this.app.cancelAddMode();
        }
      }
    } else {
      // Обычный клик без активного инструмента
      if (this.app && this.app.handleCanvasClick) {
        // Создаем синтетическое событие
        const syntheticEvent = {
          clientX: touch.clientX,
          clientY: touch.clientY,
          preventDefault: () => {},
          stopPropagation: () => {}
        };
        this.app.handleCanvasClick(syntheticEvent);
      }
    }
  }

  handleMobileTap(tool, canvasX, canvasY) {
    // Находим секцию по координатам
    const section = this.app.findSectionAtCoords ? this.app.findSectionAtCoords(canvasX, canvasY) : null;
    
    if (!section) {
      if (window.mobileUI) {
        window.mobileUI.showNotification('Выберите секцию шкафа для добавления элемента');
      }
      return false;
    }
    
    let success = false;
    
    switch (tool) {
      case 'shelf':
        success = this.app.addShelfMobile ? this.app.addShelfMobile(section) : false;
        if (success && window.mobileUI) {
          window.mobileUI.showNotification('Полка добавлена в середину секции');
        }
        break;
        
      case 'stand':
        success = this.app.addStandMobile ? this.app.addStandMobile(section) : false;
        if (success && window.mobileUI) {
          window.mobileUI.showNotification('Стойка добавлена в середину секции');
        }
        break;
        
      case 'rod':
        success = this.app.addRodMobile ? this.app.addRodMobile(section) : false;
        if (success && window.mobileUI) {
          window.mobileUI.showNotification('Штанга добавлена в верхнюю часть секции');
        }
        break;
    }
    
    if (!success && window.mobileUI) {
      window.mobileUI.showNotification('Не удалось добавить элемент - секция слишком мала или уже занята');
    }
    
    return success;
  }

  

  finishEditing() {
    if (this.editMode && this.selectedElement) {
      // Сохраняем историю изменений
      if (this.app && this.app.saveHistory) {
        this.app.saveHistory();
      }
      
      // Обновляем список деталей
      if (this.app && this.app.updatePartsList) {
        this.app.updatePartsList();
      }
      
      if (window.mobileUI) {
        const elementType = this.selectedElement.displayName || 'элемент';
        window.mobileUI.showNotification(`${elementType} перемещен`);
      }
      
      // Вибрация для подтверждения
      if (navigator.vibrate) {
        navigator.vibrate([50, 50, 50]);
      }
    }
  }

  findElementAt(x, y) {
    // Находим элемент по координатам с учетом области касания
    if (!this.app || !this.app.cabinet) return null;
    
    // Проверяем разделители (полки и стойки) с расширенной областью
    for (const line of this.app.cabinet.lines) {
      if (this.isPointInElementExpanded(x, y, line)) {
        return line;
      }
    }
    
    return null;
  }

  findSectionAt(coords) {
    // Находим секцию по координатам
    if (!this.app || !this.app.cabinet) return null;
    
    for (const section of this.app.cabinet.sections) {
      if (this.isPointInSection(coords, section)) {
        return section;
      }
    }
    
    return null;
  }

  isPointInElementExpanded(x, y, element) {
    // Проверяем попадание точки в элемент с расширенной областью касания
    const bounds = this.getElementBounds(element);
    const touchRadius = this.touchAreaSize / 2;
    
    return x >= bounds.left - touchRadius && x <= bounds.right + touchRadius && 
           y >= bounds.top - touchRadius && y <= bounds.bottom + touchRadius;
  }

  isPointInElement(x, y, element) {
    // Проверяем попадание точки в элемент
    const bounds = this.getElementBounds(element);
    return x >= bounds.left && x <= bounds.right && 
           y >= bounds.top && y <= bounds.bottom;
  }

  isPointInSection(coords, section) {
    // Проверяем попадание точки в секцию
    return coords.x >= section.x1 && coords.x <= section.x2 && 
           coords.y >= section.y1 && coords.y <= section.y2;
  }

  getElementBounds(element) {
    // Получаем границы элемента с учетом трансформации
    if (!this.app || !this.app.renderer2d) return { left: 0, top: 0, right: 0, bottom: 0 };
    
    const transform = this.app.renderer2d.transform;
    if (!transform) return { left: 0, top: 0, right: 0, bottom: 0 };
    
    const dims = element.getDimensions();
    const left = transform.offsetX + dims.x * transform.scale;
    const top = transform.offsetY + dims.y * transform.scale;
    const right = left + dims.width * transform.scale;
    const bottom = top + dims.height * transform.scale;
    
    return { left, top, right, bottom };
  }

  moveElement(element, newX, newY) {
    // Перемещаем элемент с проверкой ограничений
    if (!element || !element.moveTo) return;
    
    const appCoords = this.convertCanvasToAppCoords(newX, newY);
    
    if (element.type === 'vertical') {
      // Проверяем ограничения для вертикальных элементов (стоек)
      const limits = element.findLimits();
      const constrainedX = Math.max(limits.left, Math.min(limits.right, appCoords.x));
      
      // Проверяем, что позиция действительно изменилась
      if (Math.abs(constrainedX - element.x) > 1) {
        element.moveTo(constrainedX);
        
        // Перестраиваем секции
        if (this.app && this.app.cabinet) {
          this.app.cabinet.rebuildSections();
        }
      }
    } else if (element.type === 'horizontal') {
      // Проверяем ограничения для горизонтальных элементов (полок)
      const limits = element.findLimits();
      const constrainedY = Math.max(limits.top, Math.min(limits.bottom, appCoords.y));
      
      // Проверяем, что позиция действительно изменилась
      if (Math.abs(constrainedY - element.y) > 1) {
        element.moveTo(constrainedY);
        
        // Перестраиваем секции
        if (this.app && this.app.cabinet) {
          this.app.cabinet.rebuildSections();
        }
      }
    }
  }

  highlightElement(element) {
    // Подсветка выбранного элемента
    if (this.app && this.app.highlightElement) {
      this.app.highlightElement(element);
    }
  }

  convertCanvasToAppCoords(canvasX, canvasY) {
    // Преобразование координат canvas в координаты приложения
    if (!this.app || !this.app.renderer2d || !this.app.renderer2d.transform) {
      return { x: canvasX, y: canvasY };
    }
    
    const transform = this.app.renderer2d.transform;
    const x = (canvasX - transform.offsetX) / transform.scale;
    const y = (canvasY - transform.offsetY) / transform.scale;
    
    return { x, y };
  }

  calculateDistance(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  }

  // =========================== 
  // ВИЗУАЛЬНАЯ ОБРАТНАЯ СВЯЗЬ
  // ===========================

  showTouchIndicator(x, y) {
    if (!this.touchIndicator) return;
    
    this.touchIndicator.style.left = x + 'px';
    this.touchIndicator.style.top = y + 'px';
    this.touchIndicator.classList.add('active');
  }

  updateTouchIndicator(x, y) {
    if (!this.touchIndicator) return;
    
    this.touchIndicator.style.left = x + 'px';
    this.touchIndicator.style.top = y + 'px';
  }

  hideTouchIndicator() {
    if (!this.touchIndicator) return;
    
    this.touchIndicator.classList.remove('active');
  }

  // =========================== 
  // СБРОС СОСТОЯНИЯ
  // ===========================

  resetTouchState() {
    this.touches.clear();
    this.editMode = false;
    this.selectedElement = null;
    this.dragOffset = { x: 0, y: 0 };
    this.initialPinchDistance = null;
    this.lastPinchDistance = null;
    
    // Убираем подсветку
    if (this.app && this.app.clearHighlight) {
      this.app.clearHighlight();
    }
  }

  // =========================== 
  // ОЧИСТКА
  // ===========================

  destroy() {
    if (this.canvas) {
      this.canvas.removeEventListener('touchstart', this.handleTouchStart);
      this.canvas.removeEventListener('touchmove', this.handleTouchMove);
      this.canvas.removeEventListener('touchend', this.handleTouchEnd);
      this.canvas.removeEventListener('touchcancel', this.handleTouchCancel);
    }
    
    if (this.touchIndicator && this.touchIndicator.parentNode) {
      this.touchIndicator.parentNode.removeChild(this.touchIndicator);
    }
    
    this.resetTouchState();
    this.isInitialized = false;
  }
}

// Экспорт
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TouchHandler;
} else {
  window.TouchHandler = TouchHandler;
}
