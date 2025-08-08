/**
 * Мобильный UI менеджер - рефакторинг
 * Упрощенная и оптимизированная версия
 */

class MobileUIManager {
  constructor() {
    this.isInitialized = false;
    this.settingsPanelOpen = false;
    
    this.init();
  }

  init() {
    if (this.isInitialized || !this.isMobile()) return;

    this.setupViewport();
    this.createMobileInterface();
    this.setupEventListeners();
    
    this.isInitialized = true;
  }

  // Проверка мобильного устройства
  isMobile() {
    return window.innerWidth <= 768 || 'ontouchstart' in window;
  }

  // Настройка viewport
  setupViewport() {
    let viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      viewport = document.createElement('meta');
      viewport.name = 'viewport';
      document.head.appendChild(viewport);
    }
    viewport.content = 'width=device-width, initial-scale=1.0, user-scalable=no, viewport-fit=cover';
  }

  // Создание мобильного интерфейса
  createMobileInterface() {
    this.createToolbar();
    this.createNotificationArea();
    this.hideSidebar();
  }

  // Скрытие оригинального сайдбара
  hideSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      sidebar.style.display = 'none';
    }
    
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.style.width = '100vw';
      mainContent.style.height = '100vh';
    }
  }

  // Создание панели инструментов (только основные кнопки)
  createToolbar() {
    if (document.querySelector('.mobile-toolbar')) return;
    
    const toolbar = document.createElement('div');
    toolbar.className = 'mobile-toolbar';
    
    const tools = [
      { id: 'shelf', icon: this.getShelfIcon(), label: 'Полка' },
      { id: 'rod', icon: this.getRodIcon(), label: 'Штанга' },
      { id: 'undo', icon: this.getUndoIcon(), label: 'Отмена' },
      { id: 'view', icon: this.getViewIcon(), label: 'Вид' },
      { id: 'settings', icon: this.getSettingsIcon(), label: 'Меню' }
    ];

    toolbar.innerHTML = tools.map(tool => `
      <button class="mobile-tool-btn" data-tool="${tool.id}">
        ${tool.icon}
        <span>${tool.label}</span>
      </button>
    `).join('');

    document.body.appendChild(toolbar);
  }

  // Создание области уведомлений
  createNotificationArea() {
    if (document.querySelector('.mobile-notifications')) return;
    
    const notificationArea = document.createElement('div');
    notificationArea.className = 'mobile-notifications';
    document.body.appendChild(notificationArea);
  }

  // Настройка обработчиков событий
  setupEventListeners() {
    // Обработчик панели инструментов
    document.addEventListener('click', (e) => {
      const toolBtn = e.target.closest('.mobile-tool-btn');
      if (toolBtn) {
        const tool = toolBtn.dataset.tool;
        this.handleToolClick(tool, toolBtn);
      }

      // Закрытие панели настроек
      const closeBtn = e.target.closest('.mobile-close-btn');
      if (closeBtn) {
        this.hideSettingsPanel();
      }

      // Клик по оверлею
      if (e.target.classList.contains('mobile-settings-overlay')) {
        this.hideSettingsPanel();
      }
    });

    // Обработчик изменения ориентации
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.handleOrientationChange(), 100);
    });

    window.addEventListener('resize', () => {
      if (!this.isMobile()) {
        this.destroy();
      }
    });
  }

  // Обработка кликов по инструментам
  handleToolClick(tool, button) {
    // Сброс активных состояний
    document.querySelectorAll('.mobile-tool-btn').forEach(btn => {
      btn.classList.remove('active');
    });

    switch (tool) {
      case 'shelf':
        this.activateAddMode('shelf', button);
        break;
      case 'rod':
        this.activateAddMode('rod', button);
        break;
      case 'undo':
        this.executeUndo();
        break;
      case 'view':
        this.toggleView();
        break;
      case 'settings':
        this.toggleSettingsPanel();
        break;
    }
  }

  // Активация режима добавления
  activateAddMode(mode, button) {
    if (window.app && window.app.setAddMode) {
      window.app.setAddMode(mode);
      button.classList.add('active');
      this.showNotification(`Режим добавления ${mode === 'shelf' ? 'полки' : 'штанги'} активирован`);
      this.hideSettingsPanel(); // Автозакрытие панели настроек
    }
  }

  // Выполнение отмены
  executeUndo() {
    if (window.app && window.app.undo) {
      window.app.undo();
      this.showNotification('Действие отменено');
    }
  }

  // Переключение вида
  toggleView() {
    const view2d = document.getElementById('view2d');
    const view3d = document.getElementById('view3d');
    
    if (view2d && view3d) {
      if (view2d.classList.contains('active')) {
        view3d.click();
        this.showNotification('Переключено на 3D вид');
      } else {
        view2d.click();
        this.showNotification('Переключено на 2D вид');
      }
    }
  }

  // Переключение панели настроек
  toggleSettingsPanel() {
    if (this.settingsPanelOpen) {
      this.hideSettingsPanel();
    } else {
      this.showSettingsPanel();
    }
  }

  // Показ панели настроек
  showSettingsPanel() {
    if (!document.querySelector('.mobile-settings-panel')) {
      this.createSettingsPanel();
    }
    
    document.body.classList.add('mobile-settings-open');
    this.settingsPanelOpen = true;
    
    const settingsBtn = document.querySelector('[data-tool="settings"]');
    if (settingsBtn) {
      settingsBtn.classList.add('active');
    }
  }

  // Скрытие панели настроек
  hideSettingsPanel() {
    document.body.classList.remove('mobile-settings-open');
    this.settingsPanelOpen = false;
    
    const settingsBtn = document.querySelector('[data-tool="settings"]');
    if (settingsBtn) {
      settingsBtn.classList.remove('active');
    }
  }

  // Создание панели настроек
  createSettingsPanel() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;

    const panel = document.createElement('div');
    panel.className = 'mobile-settings-panel';
    
    // Overlay
    const overlay = document.createElement('div');
    overlay.className = 'mobile-settings-overlay';
    document.body.appendChild(overlay);

    // Извлекаем только основные настройки
    const sidebarContent = sidebar.querySelector('.sidebar-content');
    const controls = Array.from(sidebarContent.querySelectorAll('.control-group')).slice(0, 4); // Только основные размеры
    const viewToggle = sidebarContent.querySelector('.view-toggle');
    const applyBtn = sidebarContent.querySelector('#apply') || 
                    sidebarContent.querySelector('.canvas-btn');

    panel.innerHTML = `
      <div class="mobile-settings-header">
        <h3>Настройки PRKI</h3>
        <button class="mobile-close-btn">
          ${this.getCloseIcon()}
        </button>
      </div>
      <div class="mobile-settings-content">
        ${viewToggle ? viewToggle.outerHTML : ''}
        ${controls.map(control => control.outerHTML).join('')}
        ${applyBtn ? `<div class="control-group">${applyBtn.outerHTML}</div>` : ''}
      </div>
    `;

    document.body.appendChild(panel);

    // Автозакрытие после действий
    panel.addEventListener('click', (e) => {
      const btn = e.target.closest('button:not(.mobile-close-btn)');
      if (btn) {
        setTimeout(() => this.hideSettingsPanel(), 300);
      }
    });
  }

  // Показ уведомления
  showNotification(message, duration = 2500) {
    const notification = document.createElement('div');
    notification.className = 'mobile-notification';
    notification.textContent = message;
    
    const container = document.querySelector('.mobile-notifications');
    if (container) {
      container.appendChild(notification);
      
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, duration);
    }
  }

  // Обработка изменения ориентации
  handleOrientationChange() {
    if (window.app && window.app.renderer2d) {
      window.app.renderer2d.updateCanvas();
    }
  }

  // Иконки (SVG)
  getShelfIcon() {
    return `<svg width="18" height="18" fill="none" viewBox="0 0 24 24">
      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h18"/>
    </svg>`;
  }

  getRodIcon() {
    return `<svg width="18" height="18" fill="none" viewBox="0 0 24 24">
      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v18"/>
    </svg>`;
  }

  getUndoIcon() {
    return `<svg width="18" height="18" fill="none" viewBox="0 0 24 24">
      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v6h6"/>
      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v6l6-6"/>
    </svg>`;
  }

  getViewIcon() {
    return `<svg width="18" height="18" fill="none" viewBox="0 0 24 24">
      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7Z"/>
    </svg>`;
  }

  getSettingsIcon() {
    return `<svg width="18" height="18" fill="none" viewBox="0 0 24 24">
      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065Z"/>
      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
    </svg>`;
  }

  getCloseIcon() {
    return `<svg width="20" height="20" fill="none" viewBox="0 0 24 24">
      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
    </svg>`;
  }

  // Очистка при уничтожении
  destroy() {
    const mobileElements = document.querySelectorAll(
      '.mobile-toolbar, .mobile-settings-panel, .mobile-settings-overlay, .mobile-notifications'
    );
    mobileElements.forEach(el => el.remove());
    
    document.body.classList.remove('mobile-settings-open');
    
    // Восстановление сайдбара
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      sidebar.style.display = '';
    }
    
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.style.width = '';
      mainContent.style.height = '';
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
