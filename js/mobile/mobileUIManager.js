/**
 * Оптимизированный Mobile UI Manager
 * Версия 2.0 - Полностью переработанная мобильная версия
 */

class MobileUIManager {
  constructor() {
    this.isInitialized = false;
    this.isExpanded = false;
    this.settingsOpen = false;
    
    // Проверяем, что мы на мобильном устройстве
    if (!this.isMobileDevice()) {
      return;
    }
    
    this.init();
  }

  init() {
    if (this.isInitialized) return;

    console.log('🚀 Инициализация оптимизированного мобильного UI...');
    
    // Тестовый элемент для проверки
    const testDiv = document.createElement('div');
    testDiv.style.cssText = `
      position: fixed;
      top: 50px;
      right: 50px;
      width: 200px;
      height: 100px;
      background: red;
      color: white;
      z-index: 999999;
      padding: 20px;
      border-radius: 10px;
      font-size: 16px;
      text-align: center;
    `;
    testDiv.textContent = 'ТЕСТ - Мобильный UI работает!';
    document.body.appendChild(testDiv);
    
    this.setupViewport();
    this.loadMobileStyles();
    this.createMobileElements();
    this.setupEventListeners();
    this.optimizeForMobile();
    
    // Устанавливаем начальный размер канваса
    setTimeout(() => {
      this.updateCanvasSize();
    }, 100);
    
    this.isInitialized = true;
    console.log('✅ Мобильный UI инициализирован');
  }

  // =========================== 
  // ИНИЦИАЛИЗАЦИЯ
  // ===========================

  setupViewport() {
    let viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      viewport = document.createElement('meta');
      viewport.name = 'viewport';
      document.head.appendChild(viewport);
    }
    viewport.content = 'width=device-width, initial-scale=1.0, user-scalable=no, viewport-fit=cover';
  }

  loadMobileStyles() {
    // Загружаем оптимизированные мобильные стили
    if (!document.getElementById('mobile-optimized-styles')) {
      const link = document.createElement('link');
      link.id = 'mobile-optimized-styles';
      link.rel = 'stylesheet';
      link.href = 'css/mobile-optimized.css';
      document.head.appendChild(link);
    }
  }

  createMobileElements() {
    this.createToolbar();
    this.createSettingsPanel();
    this.createNotifications();
    this.createOverlay();
    this.createSwipeIndicator();
    this.createCanvasControls();
  }

  // =========================== 
  // СОЗДАНИЕ ЭЛЕМЕНТОВ
  // ===========================

  createToolbar() {
    if (document.querySelector('.mobile-toolbar')) {
      console.log('Панель инструментов уже существует');
      return;
    }
    
    console.log('Создание выдвижной панели...');
    
    const toolbar = document.createElement('div');
    toolbar.className = 'mobile-toolbar';
    
    // Принудительно задаем стили через JavaScript (обязательно!)
    Object.assign(toolbar.style, {
      position: 'fixed',
      bottom: '0px',
      left: '0px',
      right: '0px',
      width: '100vw',
      margin: '0px',
      background: 'rgba(255, 0, 0, 0.8)', // Временно красный фон для отладки
      backdropFilter: 'blur(20px)',
      borderTop: '2px solid red', // Временно красная граница
      borderRadius: '20px 20px 0 0',
      boxShadow: '0 -8px 32px rgba(0, 0, 0, 0.5)', // Увеличиваем тень
      zIndex: '99999', // Увеличиваем z-index
      transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
      transform: 'translate3d(0, calc(100% - 200px), 0)', // Поднимаем выше
      minHeight: '400px', // Увеличиваем высоту
      display: 'flex',
      flexDirection: 'column',
      paddingBottom: 'max(env(safe-area-inset-bottom), 20px)',
      boxSizing: 'border-box',
      overflowX: 'hidden'
    });
    
    toolbar.innerHTML = `
      <!-- Хендл для перетаскивания -->
      <div class="mobile-toolbar-handle"></div>
      
      <!-- Основные кнопки (всегда видимые) -->
      <div class="mobile-toolbar-main">
        <button class="mobile-tool-btn" data-tool="shelf" title="Добавить полку">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h18"/>
          </svg>
          <span>Полка</span>
        </button>
        
        <button class="mobile-tool-btn" data-tool="stand" title="Добавить стойку">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v18"/>
          </svg>
          <span>Стойка</span>
        </button>
        
        <button class="mobile-tool-btn" data-tool="rod" title="Добавить штангу">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor" fill="none"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor" fill="none"/>
          </svg>
          <span>Штанга</span>
        </button>
        
        <button class="mobile-tool-btn" data-tool="undo" title="Отменить действие">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3"/>
          </svg>
          <span>Отмена</span>
        </button>
        
        <button class="mobile-tool-btn" data-tool="settings" title="Изменить габариты">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065Z"/>
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
          </svg>
          <span>Габариты</span>
        </button>
      </div>
      
      <!-- Дополнительные кнопки (показываются при раскрытии) -->
      <div class="mobile-toolbar-extended">
        <button class="mobile-tool-btn" data-tool="redo" title="Повторить действие">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l6-6m0 0l-6-6m6 6H9a6 6 0 000 12h3"/>
          </svg>
          <span>Повтор</span>
        </button>
        
        <button class="mobile-tool-btn" data-tool="reset" title="Сбросить всё">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"/>
          </svg>
          <span>Сброс</span>
        </button>
        
        <button class="mobile-tool-btn" data-tool="delete" title="Удалить элементы">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/>
          </svg>
          <span>Удалить</span>
        </button>
        
        <button class="mobile-tool-btn" data-tool="export" title="Экспорт проекта">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"/>
          </svg>
          <span>Экспорт</span>
        </button>
        
        <button class="mobile-tool-btn" data-tool="help" title="Справка">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"/>
          </svg>
          <span>Справка</span>
        </button>
        
        <button class="mobile-tool-btn" data-tool="save" title="Сохранить проект">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 3v10l-5-3-5 3V3m11 18v-7a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1z"/>
          </svg>
          <span>Сохранить</span>
        </button>
      </div>
    `;

document.body.appendChild(toolbar);
console.log('✅ Выдвижная панель создана и добавлена на страницу');
console.log('📍 Позиция панели:', {
  bottom: toolbar.style.bottom,
  transform: toolbar.style.transform,
      zIndex: toolbar.style.zIndex,
      display: toolbar.style.display
    });
    
    // Добавляем обработчики для шторки
    this.setupToolbarHandlers(toolbar);
  }

  setupToolbarHandlers(toolbar) {
    const handle = toolbar.querySelector('.mobile-toolbar-handle');
    
    // Обработчик клика по хендлу
    handle.addEventListener('click', () => {
      this.toggleToolbar();
    });
    
    // Обработчик свайпов
    let startY = 0;
    let currentY = 0;
    let isDragging = false;
    
    const handleStart = (e) => {
      startY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
      isDragging = true;
    };
    
    const handleMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      
      currentY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
      const deltaY = currentY - startY;
      
      // Определяем направление свайпа
      if (Math.abs(deltaY) > 50) {
        if (deltaY < 0 && !this.isExpanded) {
          // Свайп вверх - раскрываем
          this.toggleToolbar(true);
        } else if (deltaY > 0 && this.isExpanded) {
          // Свайп вниз - сворачиваем
          this.toggleToolbar(false);
        }
        isDragging = false;
      }
    };
    
    const handleEnd = () => {
      isDragging = false;
    };
    
    // Мышь
    handle.addEventListener('mousedown', handleStart);
    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleEnd);
    
    // Тач
    handle.addEventListener('touchstart', handleStart, { passive: true });
    document.addEventListener('touchmove', handleMove, { passive: false });
    document.addEventListener('touchend', handleEnd);
  }

  toggleToolbar(forceState = null) {
    const toolbar = document.querySelector('.mobile-toolbar');
    if (!toolbar) return;
    
    if (forceState !== null) {
      this.isExpanded = forceState;
    } else {
      this.isExpanded = !this.isExpanded;
    }
    
    if (this.isExpanded) {
      toolbar.classList.add('expanded');
      toolbar.style.transform = 'translate3d(0, 0, 0)';
      console.log('📱 Панель инструментов раскрыта');
      this.showNotification('Доступны дополнительные инструменты');
    } else {
      toolbar.classList.remove('expanded');
      toolbar.style.transform = 'translate3d(0, calc(100% - 120px), 0)';
      console.log('📱 Панель инструментов свернута');
      this.showNotification('Панель свернута - основные инструменты доступны');
    }
    
    // Обновляем размер канваса
    this.updateCanvasSize();
  }

  createSettingsPanel() {
    if (document.querySelector('.mobile-settings-panel')) {
      console.log('Панель настроек уже существует');
      return;
    }
    
    console.log('Создание панели настроек...');
    
    const panel = document.createElement('div');
    panel.className = 'mobile-settings-panel';
    panel.innerHTML = `
      <div class="mobile-settings-header">
        <h3>Габариты шкафа</h3>
        <button class="mobile-close-btn" title="Закрыть">
          <svg fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <div class="mobile-settings-content">
        <div class="control-group">
          <label class="control-label">Ширина (мм)</label>
          <input type="number" id="mobile-width" class="input-field" value="800" min="132" max="2000">
        </div>
        
        <div class="control-group">
          <label class="control-label">Высота (мм)</label>
          <input type="number" id="mobile-height" class="input-field" value="1800" min="132" max="3000">
        </div>
        
        <div class="control-group">
          <label class="control-label">Глубина (мм)</label>
          <input type="number" id="mobile-depth" class="input-field" value="500" min="100" max="1000">
        </div>
        
        <div class="control-group">
          <label class="control-label">Цоколь (мм)</label>
          <input type="number" id="mobile-base" class="input-field" value="100" min="60" max="200">
        </div>
        
        <div class="control-group">
          <button id="mobile-apply" class="btn-primary">
            <svg fill="none" viewBox="0 0 24 24" style="width: 20px; height: 20px; margin-right: 8px;">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m4.5 12.75 6 6 9-13.5"/>
            </svg>
            Применить изменения
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(panel);
    console.log('Панель настроек создана и добавлена');
  }

  createNotifications() {
    if (document.querySelector('.mobile-notifications')) return;
    
    const notifications = document.createElement('div');
    notifications.className = 'mobile-notifications';
    document.body.appendChild(notifications);
  }

  createOverlay() {
    if (document.querySelector('.mobile-settings-overlay')) {
      console.log('Оверлей уже существует');
      return;
    }
    
    console.log('Создание оверлея...');
    
    const overlay = document.createElement('div');
    overlay.className = 'mobile-settings-overlay';
    document.body.appendChild(overlay);
    
    console.log('Оверлей создан и добавлен');
  }

  createCanvasControls() {
    if (document.querySelector('.mobile-canvas-controls')) {
      console.log('Кнопки на канвасе уже существуют');
      return;
    }
    
    console.log('Создание кнопок на канвасе...');
    
    const canvasControls = document.createElement('div');
    canvasControls.className = 'mobile-canvas-controls';
    canvasControls.innerHTML = `
      <button class="mobile-canvas-btn" id="mobile-toggle-dimensions" title="Показать/скрыть размеры">
        <svg fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"/>
        </svg>
      </button>
      
      <button class="mobile-canvas-btn" id="mobile-toggle-view" title="Переключить 2D/3D">
        <svg fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7Z"/>
        </svg>
      </button>
    `;
    
    document.body.appendChild(canvasControls);
    console.log('Кнопки на канвасе созданы');
  }

  createSwipeIndicator() {
    if (document.querySelector('.swipe-indicator')) return;
    
    const indicator = document.createElement('div');
    indicator.className = 'swipe-indicator pulse';
    indicator.title = 'Свайпните влево для настроек';
    document.body.appendChild(indicator);
    
    // Убираем анимацию после первого использования
    setTimeout(() => {
      indicator.classList.remove('pulse');
    }, 5000);
  }

  // =========================== 
  // ОБРАБОТЧИКИ СОБЫТИЙ
  // ===========================

  setupEventListeners() {
    console.log('Настройка обработчиков событий...');
    
    // Используем делегирование событий для надежности
    document.body.addEventListener('click', (e) => {
      const toolBtn = e.target.closest('.mobile-tool-btn');
      const expandBtn = e.target.closest('.mobile-expand-btn');
      
      if (toolBtn && toolBtn.dataset.tool) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Нажата кнопка:', toolBtn.dataset.tool);
        this.handleToolClick(toolBtn.dataset.tool, toolBtn);
        return;
      }
      
      if (expandBtn && expandBtn.dataset.tool === 'expand') {
        e.preventDefault();
        e.stopPropagation();
        console.log('Нажата кнопка разворота');
        this.handleToolClick('expand', expandBtn);
        return;
      }
      
      // Обработка других кнопок
      if (e.target.closest('.mobile-close-btn')) {
        e.preventDefault();
        this.closeSettings();
        return;
      }
      
      if (e.target.closest('.mobile-settings-overlay')) {
        e.preventDefault();
        this.closeSettings();
        return;
      }
      
      if (e.target.closest('#mobile-apply')) {
        e.preventDefault();
        this.applySettings();
        return;
      }
      
      // Обработчики кнопок на канвасе
      if (e.target.closest('#mobile-toggle-dimensions')) {
        e.preventDefault();
        this.toggleDimensions();
        return;
      }
      
      if (e.target.closest('#mobile-toggle-view')) {
        e.preventDefault();
        this.toggleView();
        return;
      }
    });

    // Синхронизация с основными полями
    this.syncInputs();

    // Обработчик изменения ориентации
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.handleOrientationChange(), 100);
    });
  }

  syncInputs() {
    // Синхронизируем мобильные поля с основными
    const pairs = [
      ['width', 'mobile-width'],
      ['height', 'mobile-height'],
      ['depth', 'mobile-depth'],
      ['base', 'mobile-base']
    ];

    pairs.forEach(([mainId, mobileId]) => {
      const mainInput = document.getElementById(mainId);
      const mobileInput = document.getElementById(mobileId);
      
      if (mainInput && mobileInput) {
        // Синхронизируем значения при загрузке
        mobileInput.value = mainInput.value;
        
        // Синхронизируем изменения
        mainInput.addEventListener('input', () => {
          mobileInput.value = mainInput.value;
        });
        
        mobileInput.addEventListener('input', () => {
          mainInput.value = mobileInput.value;
        });
      }
    });
  }

  updateCanvasSize() {
    const canvasContainer = document.querySelector('.canvas-container');
    if (!canvasContainer) return;
    
    // Рассчитываем высоту канваса в зависимости от состояния панели
    if (this.isExpanded) {
      // Панель раскрыта - оставляем меньше места для канваса
      canvasContainer.style.height = 'calc(100vh - 320px)';
    } else {
      // Панель свернута - больше места для канваса
      canvasContainer.style.height = 'calc(100vh - 120px)';
    }
    
    // Обновляем размеры canvas элементов
    const canvas = document.getElementById('canvas');
    const canvas3d = document.getElementById('canvas3d');
    
    if (canvas) {
      // Обновляем размеры 2D canvas
      const rect = canvasContainer.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      
      // Пуведомляем рендерер о изменении размера
      if (window.app && window.app.renderer2d && window.app.renderer2d.updateCanvas) {
        window.app.renderer2d.updateCanvas();
      }
      
      // Перерисовываем
      if (window.app && window.app.render) {
        window.app.render();
      }
    }
    
    if (canvas3d) {
      // Обновляем размеры 3D canvas
      const rect = canvasContainer.getBoundingClientRect();
      canvas3d.width = rect.width;
      canvas3d.height = rect.height;
      
      // Пуведомляем 3D рендерер о изменении
      if (window.app && window.app.renderer3d && window.app.renderer3d.updateSize) {
        window.app.renderer3d.updateSize();
      }
    }
    
    console.log(`📱 Обновлен размер канваса: ${canvasContainer.style.height}`);
  }

  handleToolClick(tool, button) {
    console.log('🔧 Нажата кнопка:', tool);
    
    // Убираем активное состояние со всех кнопок
    document.querySelectorAll('.mobile-tool-btn').forEach(btn => {
      btn.classList.remove('active');
    });

    switch (tool) {
      case 'shelf':
        this.activateTool('shelf', button);
        break;
        
      case 'stand':
        this.activateTool('stand', button);
        break;
        
      case 'rod':
        this.activateTool('rod', button);
        break;
        
      case 'undo':
        this.executeUndo();
        break;
        
      case 'redo':
        this.executeRedo();
        break;
        
      case 'view':
        this.toggleView();
        break;
        
  toggleDimensions() {
    console.log('Переключение размеров через канвас');
    
    const dimensionsBtn = document.getElementById('mobile-toggle-dimensions');
    
    if (window.toggleDimensions) {
      window.toggleDimensions();
      
      // Обновляем визуальное состояние кнопки
      if (dimensionsBtn) {
        const isActive = dimensionsBtn.classList.toggle('active');
        this.showNotification(isActive ? 'Размеры показаны' : 'Размеры скрыты');
      }
    } else {
      console.error('Функция toggleDimensions не найдена');
      this.showNotification('Ошибка: не удалось переключить размеры');
    }
  }

  toggleView() {
    console.log('Переключение вида 2D/3D');
    
    const viewBtn = document.getElementById('mobile-toggle-view');
    
    if (window.switchView) {
      // Проверяем текущий вид
      const view2d = document.getElementById('view2d');
      const view3d = document.getElementById('view3d');
      
      if (view2d && view3d) {
        if (view2d.classList.contains('active')) {
          window.switchView('3d');
          this.showNotification('Переключено на 3D вид');
          if (viewBtn) viewBtn.classList.add('active');
        } else {
          window.switchView('2d');
          this.showNotification('Переключено на 2D вид');
          if (viewBtn) viewBtn.classList.remove('active');
        }
      }
    } else {
      console.error('Функция switchView не найдена');
      this.showNotification('Ошибка: не удалось переключить вид');
    }
  }
        
      case 'help':
        this.showHelp();
        break;
        
      case 'save':
        this.saveProject(button);
        break;
        
      case 'delete':
        this.deleteMode(button);
        break;
        
      case 'export':
        this.exportProject(button);
        break;
        
      case 'reset':
        this.resetProject(button);
        break;
        
      default:
        console.log('Неизвестный инструмент:', tool);
    }
  }

  activateTool(mode, button) {
    console.log('Активация инструмента:', mode);
    
    if (window.app && window.setMode) {
      window.setMode(mode);
      button.classList.add('active');
      
      const modeText = {
        'shelf': 'полки',
        'stand': 'стойки',
        'rod': 'штанги'
      };
      
      this.showNotification(`Режим добавления ${modeText[mode] || mode} активирован. Кликните на секцию шкафа.`);
    } else {
      console.error('Основное приложение не готово');
      this.showNotification('Ошибка: приложение еще не загружено');
    }
  }

  executeUndo() {
    if (window.app && window.app.undo) {
      window.app.undo();
      this.showNotification('Действие отменено');
    }
  }

  executeRedo() {
    console.log('Выполнение повтора');
    if (window.redo) {
      window.redo();
      this.showNotification('Действие повторено');
    } else {
      console.error('Функция redo не найдена');
      this.showNotification('Ошибка: не удалось повторить действие');
    }
  }

  toggleView() {
    console.log('Переключение вида');
    if (window.switchView) {
      // Проверяем текущий вид
      const view2d = document.getElementById('view2d');
      const view3d = document.getElementById('view3d');
      
      if (view2d && view3d) {
        if (view2d.classList.contains('active')) {
          window.switchView('3d');
          this.showNotification('Переключено на 3D вид');
        } else {
          window.switchView('2d');
          this.showNotification('Переключено на 2D вид');
        }
      }
    } else {
      console.error('Функция switchView не найдена');
      this.showNotification('Ошибка: не удалось переключить вид');
    }
  }

  toggleDimensions(button) {
    console.log('Переключение размеров');
    if (window.toggleDimensions) {
      window.toggleDimensions();
      const isActive = button.classList.toggle('active');
      this.showNotification(isActive ? 'Размеры показаны' : 'Размеры скрыты');
    } else {
      console.error('Функция toggleDimensions не найдена');
      this.showNotification('Ошибка: не удалось переключить размеры');
    }
  }

  resetProject(button) {
    console.log('Сброс проекта');
    if (window.reset && typeof window.reset === 'function') {
      window.reset();
      this.showNotification('Проект сброшен');
    } else {
      console.error('Функция reset не найдена');
      this.showNotification('Ошибка: не удалось сбросить проект');
    }
  }

  deleteMode(button) {
    console.log('Режим удаления');
    if (window.deleteMode && typeof window.deleteMode === 'function') {
      window.deleteMode();
      button.classList.add('active');
      this.showNotification('Режим удаления активирован');
    } else {
      console.error('Функция deleteMode не найдена');
      this.showNotification('Ошибка: не удалось активировать режим удаления');
    }
  }

  exportProject(button) {
    console.log('Экспорт проекта');
    // Пока простое сохранение JSON
    try {
      if (window.app && window.app.cabinet) {
        const projectData = window.app.cabinet.toJSON();
        const blob = new Blob([JSON.stringify(projectData, null, 2)], {
          type: 'application/json'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `shkaf-project-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.showNotification('Проект экспортирован');
      } else {
        throw new Error('Проект не найден');
      }
    } catch (error) {
      console.error('Ошибка экспорта:', error);
      this.showNotification('Ошибка экспорта');
    }
  }

  openSettings() {
    console.log('Открытие настроек');
    
    // Проверяем, что панель существует
    const panel = document.querySelector('.mobile-settings-panel');
    const overlay = document.querySelector('.mobile-settings-overlay');
    
    if (!panel) {
      console.error('Панель настроек не найдена!');
      // Пытаемся создать панель
      this.createSettingsPanel();
      this.createOverlay();
    }
    
    if (!overlay) {
      console.error('Оверлей не найден!');
      this.createOverlay();
    }
    
    this.settingsOpen = true;
    document.body.classList.add('mobile-settings-open');
    
    console.log('Класс mobile-settings-open добавлен к body');
    this.showNotification('Настройки габаритов открыты');
  }

  closeSettings() {
    this.settingsOpen = false;
    document.body.classList.remove('mobile-settings-open');
    
    // Убираем активное состояние с кнопки настроек
    const settingsBtn = document.querySelector('[data-tool="settings"]');
    if (settingsBtn) {
      settingsBtn.classList.remove('active');
    }
  }

  applySettings() {
    console.log('Применение настроек');
    
    // Используем существующую функцию применения размеров
    if (window.applyDimensions) {
      window.applyDimensions();
      this.closeSettings();
      this.showNotification('Габариты применены успешно');
    } else {
      console.error('Функция applyDimensions не найдена');
      this.showNotification('Ошибка: не удалось применить настройки');
    }
  }

  // =========================== 
  // УВЕДОМЛЕНИЯ
  // ===========================

  showNotification(message, duration = 2500) {
    const container = document.querySelector('.mobile-notifications');
    if (!container) return;
    
    const notification = document.createElement('div');
    notification.className = 'mobile-notification';
    notification.textContent = message;
    
    container.appendChild(notification);
    
    // Автоматическое удаление
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, duration);
  }

  // =========================== 
  // ОПТИМИЗАЦИЯ
  // ===========================

  optimizeForMobile() {
    // Отключаем контекстное меню
    document.addEventListener('contextmenu', (e) => {
      if (e.target.closest('#canvas')) {
        e.preventDefault();
      }
    });

    // Предотвращаем zoom при двойном тапе
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (event) => {
      const now = (new Date()).getTime();
      if (now - lastTouchEnd <= 300) {
        event.preventDefault();
      }
      lastTouchEnd = now;
    }, false);

    // Оптимизируем canvas для touch
    const canvas = document.getElementById('canvas');
    if (canvas) {
      canvas.style.touchAction = 'none';
    }
  }

  handleOrientationChange() {
    // Обновляем размеры при изменении ориентации
    setTimeout(() => {
      this.updateCanvasSize();
      
      if (window.app && window.app.renderer2d && window.app.renderer2d.updateCanvas) {
        window.app.renderer2d.updateCanvas();
      }
      
      if (window.app && window.app.render) {
        window.app.render();
      }
    }, 300);
  }

  // =========================== 
  // ОТЛАДКА И ТЕСТИРОВАНИЕ
  // ===========================
  
  // Метод для тестирования через консоль
  testOpenSettings() {
    console.log('🖼️ Тестовое открытие панели');
    this.openSettings();
  }
  
  testCloseSettings() {
    console.log('🖼️ Тестовое закрытие панели');
    this.closeSettings();
  }

  isMobileDevice() {
    const isMobile = window.innerWidth <= 768 || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    console.log('Проверка мобильного устройства:', {
      innerWidth: window.innerWidth,
      hasTouch: 'ontouchstart' in window,
      maxTouchPoints: navigator.maxTouchPoints,
      isMobile: isMobile
    });
    return isMobile;
  }

  showHelp() {
    console.log('Открытие справки');
    this.showNotification('Нажмите на секцию для добавления элементов. Перетаскивайте их для редактирования.');
  }

  saveProject(button) {
    console.log('Сохранение проекта');
    // Пока простое сохранение в localStorage
    try {
      if (window.app && window.app.cabinet) {
        const projectData = window.app.cabinet.toJSON();
        localStorage.setItem('shkaf-project', JSON.stringify(projectData));
        this.showNotification('Проект сохранен');
      } else {
        throw new Error('Проект не найден');
      }
    } catch (error) {
      console.error('Ошибка сохранения:', error);
      this.showNotification('Ошибка сохранения');
    }
  }
  destroy() {
    const mobileElements = document.querySelectorAll(
      '.mobile-toolbar, .mobile-settings-panel, .mobile-notifications, .mobile-settings-overlay, .mobile-canvas-controls'
    );
    mobileElements.forEach(el => el.remove());
    
    const mobileStyles = document.getElementById('mobile-optimized-styles');
    if (mobileStyles) {
      mobileStyles.remove();
    }
    
    this.isInitialized = false;
  }
}

// Экспорт
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MobileUIManager;
} else {
  window.MobileUIManager = MobileUIManager;
}
